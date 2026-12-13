import { supabase } from './supabase.js'
import { showToast } from './ui.js'
import { getPrayerFaceEmbedding, getPrayerFaceEmbeddings, getPrayerFaceModel, preparePrayerFaceLiveness, averagePrayerFaceEmbeddings, PRAYER_FACE_MODEL_VERSION, renderPrayerFaceOverlays, startPrayerFaceCamera, stopPrayerFaceCamera } from './prayer-face.js'

const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch]))
const rpc = async (name, args = {}) => {
  const { data, error } = await supabase.rpc(name, args)
  if (error) throw error
  return data
}
const toast = (message, type = 'info') => showToast(message, type)

export async function renderPrayerFaceEnrollment(root) {
  if (!root) return
  let access = null
  let adminData = null
  let selectedStudent = null
  let stream = null
  let model = null
  let samples = []
  let sampleIndex = 0
  let verificationTimer = null
  let verificationBusy = false
  let verificationMatchCount = 0

  const releaseCamera = () => {
    if (verificationTimer) clearInterval(verificationTimer)
    verificationTimer = null
    verificationBusy = false
    verificationMatchCount = 0
    const video = root.querySelector('#prayer-face-video, #prayer-face-verify-video')
    stopPrayerFaceCamera(video, stream)
    stream = null
    samples = []
    sampleIndex = 0
  }

  const closeCapture = () => {
    releaseCamera()
    selectedStudent = null
    const capture = root.querySelector('#prayer-face-capture')
    if (capture) capture.innerHTML = ''
    root.querySelector('#prayer-face-search')?.focus()
  }

  const render = () => {
    root.innerHTML = `<div class="space-y-4">
      <section class="rounded-2xl border border-indigo-100 bg-indigo-50 p-4 text-sm text-indigo-950">
        <h2 class="font-extrabold">ลงทะเบียนใบหน้าเพื่อสแกนละหมาด</h2>
        <p class="mt-1 text-xs leading-relaxed">ใช้ข้อมูลนักเรียนเดิมใน PP5 · เก็บเฉพาะแม่แบบตัวเลข ไม่เก็บภาพจากกล้อง · แม่แบบเดียวใช้ได้ทั้งดุฮรีและอัศรี</p>
      </section>
      ${access?.is_admin ? `<section class="rounded-2xl border border-gray-200 bg-white p-4">
        <h3 class="font-bold text-gray-800">มอบสิทธิ์ครูที่ปรึกษา</h3>
        <p class="mt-1 text-xs text-gray-500">ครูจะลงทะเบียนได้เฉพาะห้องที่แอดมินมอบหมาย และผูกแม่แบบกับนักเรียนกลางใน PP5</p>
        <div class="mt-3 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
          <select id="prayer-face-room" class="min-h-11 rounded-xl border border-gray-200 px-3 text-sm"><option value="">เลือกห้องที่ปรึกษา</option>${(adminData?.rooms ?? []).map(r=>`<option value="${esc(r.main_room)}">${esc(r.main_room)}</option>`).join('')}</select>
          <button id="prayer-face-grant" type="button" class="min-h-11 rounded-xl bg-indigo-600 px-4 text-sm font-bold text-white disabled:opacity-50" disabled>มอบสิทธิ์</button>
        </div>
        <p id="prayer-face-room-advisors" class="mt-2 text-xs text-gray-500">เลือกห้องเพื่อดูครูที่ปรึกษาปัจจุบันจากข้อมูล PP5</p>
        <div class="mt-3 space-y-2">${(adminData?.grants ?? []).map(g=>`<div class="flex items-center justify-between gap-2 rounded-xl bg-gray-50 px-3 py-2 text-sm"><span><b>${esc(g.teacher_name)}</b><span class="ml-2 text-xs text-gray-500">${esc(g.teacher_code)} · ห้อง ${esc(g.main_room)}</span></span><button type="button" data-revoke-face-access="${esc(g.profile_id)}" data-room="${esc(g.main_room)}" class="shrink-0 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700">ถอนสิทธิ์</button></div>`).join('') || '<p class="text-xs text-gray-400">ยังไม่มีครูที่ได้รับสิทธิ์</p>'}</div>
      </section>` : ''}
      <section class="rounded-2xl border border-gray-200 bg-white p-4">
        <label for="prayer-face-search" class="text-sm font-bold text-gray-800">ค้นหานักเรียนจากรายชื่อ PP5</label>
        <div class="mt-2 flex gap-2"><input id="prayer-face-search" type="search" autocomplete="off" placeholder="พิมพ์ชื่อหรือรหัสนักเรียนอย่างน้อย 2 ตัว" class="min-h-11 min-w-0 flex-1 rounded-xl border border-gray-200 px-3 text-sm"><button id="prayer-face-search-btn" class="min-h-11 rounded-xl bg-emerald-600 px-4 text-sm font-bold text-white">ค้นหา</button></div>
        <div id="prayer-face-students" class="mt-3 space-y-2"></div>
        <div id="prayer-face-capture" class="mt-4"></div>
      </section>
    </div>`
    bind()
  }

  const bind = () => {
    const roomSelect = root.querySelector('#prayer-face-room')
    const grantButton = root.querySelector('#prayer-face-grant')
    roomSelect?.addEventListener('change', () => {
      const room = adminData?.rooms?.find(item => item.main_room === roomSelect.value)
      const teachers = room?.teachers ?? []
      const advisorInfo = root.querySelector('#prayer-face-room-advisors')
      if (advisorInfo) advisorInfo.textContent = teachers.length
        ? `ครูที่ปรึกษาห้องนี้: ${teachers.map(t => `${t.full_name} (${t.teacher_code})`).join(', ')}`
        : 'ห้องนี้ยังไม่มีครูที่ปรึกษาที่มีบัญชีในระบบ จึงยังมอบสิทธิ์ไม่ได้'
      grantButton.disabled = !roomSelect.value || !teachers.length
    })
    grantButton?.addEventListener('click', async () => {
      grantButton.disabled = true
      try {
        const result = await rpc('prayer_face_grant_room_advisors', { p_main_room: roomSelect.value })
        toast(`มอบสิทธิ์ห้อง ${result.main_room} ให้ครูที่ปรึกษาแล้ว`, 'success')
        access = await rpc('prayer_face_my_enrollment_access')
        adminData = await rpc('prayer_face_enrollment_admin_data')
        render()
      } catch (error) { toast(error.message || 'มอบสิทธิ์ไม่สำเร็จ', 'error'); grantButton.disabled = false }
    })
    root.querySelectorAll('[data-revoke-face-access]').forEach(button => button.addEventListener('click', async () => {
      button.disabled = true
      try {
        await rpc('prayer_face_set_enrollment_access', { p_profile_id: button.dataset.revokeFaceAccess, p_main_room: button.dataset.room, p_enabled: false })
        access = await rpc('prayer_face_my_enrollment_access')
        adminData = await rpc('prayer_face_enrollment_admin_data')
        render()
      } catch (error) { toast(error.message || 'ถอนสิทธิ์ไม่สำเร็จ', 'error'); button.disabled = false }
    }))
    const search = async () => {
      const list = root.querySelector('#prayer-face-students')
      list.innerHTML = '<p class="py-4 text-center text-sm text-gray-400">กำลังค้นหา…</p>'
      try {
        const students = await rpc('prayer_face_enrollment_students', { p_query: root.querySelector('#prayer-face-search').value })
        list.innerHTML = students.length ? students.map(s=>`<button type="button" data-student="${s.id}" class="flex w-full items-center gap-3 rounded-xl border border-gray-100 p-3 text-left hover:border-emerald-300 hover:bg-emerald-50">
          ${s.image_url ? `<img src="${esc(s.image_url)}" alt="" class="h-12 w-10 rounded-lg object-cover">` : '<span class="grid h-12 w-10 place-items-center rounded-lg bg-gray-100">👤</span>'}
          <span class="min-w-0 flex-1"><b class="block truncate text-sm text-gray-800">${esc(s.full_name)}</b><span class="text-xs text-gray-500">${esc(s.student_code)} · ${esc(s.main_room || '—')}</span></span>
          <span class="rounded-full px-2 py-1 text-[11px] font-bold ${!s.has_consent ? 'bg-amber-100 text-amber-800' : s.has_current_template ? 'bg-emerald-100 text-emerald-800' : s.has_template ? 'bg-sky-100 text-sky-800' : 'bg-gray-100 text-gray-600'}">${!s.has_consent ? 'รอความยินยอม' : s.has_current_template ? 'พร้อมใช้' : s.has_template ? 'ลงทะเบียนใหม่' : 'ยังไม่มีแม่แบบ'}</span>
        </button>`).join('') : '<p class="rounded-xl bg-gray-50 p-4 text-center text-sm text-gray-500">ไม่พบนักเรียนในห้องที่คุณได้รับสิทธิ์</p>'
        list.querySelectorAll('[data-student]').forEach(button => button.addEventListener('click', async () => {
          button.disabled = true
          try {
            selectedStudent = students.find(s => Number(s.id) === Number(button.dataset.student))
            const { openPrayerFaceEnrollmentFlow } = await import('./prayer-face-enrollment-flow.js')
            await openPrayerFaceEnrollmentFlow(selectedStudent, { source: 'advisor', onChange: () => search() })
          } catch (error) { toast(error.message || 'เปิดหน้าลงทะเบียนใบหน้าไม่สำเร็จ', 'error') }
          finally { button.disabled = false }
        }))
      } catch (error) { list.innerHTML = `<p class="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">ค้นหาไม่สำเร็จ: ${esc(error.message)}</p>` }
    }
    root.querySelector('#prayer-face-search-btn')?.addEventListener('click', search)
    root.querySelector('#prayer-face-search')?.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); search() } })
  }

  const showCapture = () => {
    releaseCamera()
    const target = root.querySelector('#prayer-face-capture')
    target.innerHTML = `<div class="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
      <div class="flex items-start justify-between gap-3"><div><h3 class="font-extrabold text-gray-900">ลงทะเบียน · ${esc(selectedStudent.full_name)}</h3><p class="mt-1 text-xs text-gray-600">${esc(selectedStudent.student_code)} · ห้อง ${esc(selectedStudent.main_room || selectedStudent.religion_room || '—')}</p></div><button type="button" id="prayer-face-cancel" class="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-bold">ยกเลิก</button></div>
      ${selectedStudent.has_template ? '<p class="mt-3 rounded-xl bg-amber-100 p-3 text-xs font-semibold text-amber-900">ระบบเปลี่ยนมาใช้ YuNet + SFace แล้ว แม่แบบเดิมใช้กับรุ่นใหม่นี้ไม่ได้ กรุณาลงทะเบียนใหม่ ระบบจะแทนที่แม่แบบเดิม</p>' : '<p class="mt-3 rounded-xl bg-slate-100 p-3 text-xs text-slate-700">ใช้ YuNet ตรวจจับและ SFace สร้างแม่แบบในเครื่อง ภาพจากกล้องไม่ถูกบันทึก</p>'}
      <div id="prayer-face-camera-box" class="relative mt-3 hidden aspect-[4/5] max-h-[68svh] overflow-hidden rounded-2xl bg-slate-950 sm:aspect-[4/3]">
        <video id="prayer-face-video" autoplay playsinline muted class="absolute inset-0 h-full w-full object-cover"></video>
        <div class="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden="true">
          <svg viewBox="0 0 300 420" class="h-[88%] w-[72%] overflow-visible drop-shadow-[0_1px_3px_rgba(15,23,42,.9)]">
            <path d="M150 28 C91 28 55 74 55 145 C55 235 93 326 150 354 C207 326 245 235 245 145 C245 74 209 28 150 28Z" fill="none" stroke="white" stroke-opacity=".92" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round" />
            <path d="M91 166 Q118 150 139 165 M161 165 Q183 150 209 166 M150 166 L145 218 Q150 225 158 218 M124 258 Q150 272 176 258" fill="none" stroke="white" stroke-opacity=".86" stroke-width="3" stroke-linecap="round" />
          </svg>
          <span class="absolute bottom-3 rounded-full bg-slate-950/70 px-3 py-1.5 text-xs font-semibold text-white">จัดใบหน้าให้อยู่ในเส้นประ</span>
        </div>
      </div>
      <p id="prayer-face-status" class="mt-3 text-sm text-gray-700">ถ่ายตัวอย่าง 3 มุม: หน้าตรง, หันซ้ายเล็กน้อย, หันขวาเล็กน้อย ระบบจะสร้างเวกเตอร์ SFace ในเครื่องและไม่เก็บภาพ โดยตรวจ liveness ตอนสแกนเช็กชื่อ · โหลดโมเดลครั้งแรกอาจใช้เวลาสักครู่</p>
      <div class="mt-3 flex flex-wrap gap-2"><button type="button" id="prayer-face-start" class="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white">เปิดกล้อง</button><button type="button" id="prayer-face-sample" class="hidden rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white">ถ่ายตัวอย่าง 1/3 · หน้าตรง</button></div>
      <label class="mt-4 flex items-start gap-2 rounded-xl border border-white bg-white p-3 text-xs leading-relaxed text-gray-700"><input type="checkbox" id="prayer-face-confirmed" class="mt-0.5"><span>ยืนยันว่าได้รับอนุญาตและได้แจ้งวัตถุประสงค์การใช้แม่แบบใบหน้าเพื่อสแกนการเข้าร่วมละหมาดแล้ว</span></label>
      <button type="button" id="prayer-face-save" class="mt-3 hidden w-full rounded-xl bg-emerald-700 px-4 py-3 text-sm font-extrabold text-white disabled:opacity-50" disabled>บันทึกแม่แบบใบหน้า</button>
    </div>`
    target.querySelector('#prayer-face-cancel').addEventListener('click', closeCapture)
    target.querySelector('#prayer-face-start').addEventListener('click', async event => {
      const button = event.currentTarget
      const status = target.querySelector('#prayer-face-status')
      const report = message => { button.textContent = message; status.textContent = message }
      button.disabled = true; report('กำลังเริ่มระบบสแกนใบหน้า…')
      try {
        model = await getPrayerFaceModel({ onProgress: report })
        const video = target.querySelector('#prayer-face-video')
        target.querySelector('#prayer-face-camera-box').classList.remove('hidden')
        stream = await startPrayerFaceCamera(video)
        button.classList.add('hidden')
        target.querySelector('#prayer-face-sample').classList.remove('hidden')
        target.querySelector('#prayer-face-status').textContent = 'กล้องพร้อมแล้ว · ขยับเข้าใกล้หรือถอยออกจนใบหน้าอยู่พอดีในเส้นประ แล้วถ่ายตามมุมที่แสดง'
      } catch (error) { report(error.message || 'เปิดกล้องไม่สำเร็จ'); toast(error.message || 'เปิดกล้องไม่สำเร็จ', 'error'); button.disabled = false; button.textContent = 'ลองเปิดกล้องอีกครั้ง' }
    })
    target.querySelector('#prayer-face-sample').addEventListener('click', async event => {
      const button = event.currentTarget
      button.disabled = true
      const status = target.querySelector('#prayer-face-status')
      status.textContent = 'กำลังอ่านภาพในเครื่อง…'
      try {
        const result = await getPrayerFaceEmbedding(model, target.querySelector('#prayer-face-video'), { requireLiveness: false })
        samples[sampleIndex] = result.embedding
        sampleIndex += 1
        if (sampleIndex >= 3) {
          button.classList.add('hidden')
          target.querySelector('#prayer-face-save').classList.remove('hidden')
          status.textContent = 'ได้ตัวอย่างครบ 3 มุมแล้ว ตรวจ checkbox เพื่อยืนยันก่อนบันทึก'
        } else {
          const angle = ['หน้าตรง', 'หันซ้ายเล็กน้อย', 'หันขวาเล็กน้อย'][sampleIndex]
          button.textContent = `ถ่ายตัวอย่าง ${sampleIndex + 1}/3 · ${angle}`
          status.textContent = `เก็บตัวอย่างแล้ว ${sampleIndex}/3 · ปรับมุมหน้า ${angle}`
          button.disabled = false
        }
      } catch (error) { status.textContent = error.message || 'อ่านใบหน้าไม่สำเร็จ'; button.disabled = false }
    })
    const confirm = target.querySelector('#prayer-face-confirmed')
    const save = target.querySelector('#prayer-face-save')
    confirm.addEventListener('change', () => { save.disabled = !confirm.checked })
    save.addEventListener('click', async () => {
      if (selectedStudent.has_template && !window.confirm(`แทนที่แม่แบบใบหน้าของ ${selectedStudent.full_name} ใช่หรือไม่?`)) return
      save.disabled = true; save.textContent = 'กำลังบันทึกแม่แบบ…'
      try {
        const embedding = averagePrayerFaceEmbeddings(samples)
        await rpc('prayer_face_save_template', {
          p_student_id: Number(selectedStudent.id), p_embedding: embedding,
          p_model_version: PRAYER_FACE_MODEL_VERSION, p_enrollment_confirmed: confirm.checked,
        })
        selectedStudent = { ...selectedStudent, has_template: true, has_current_template: true }
        releaseCamera()
        toast('ลงทะเบียนใบหน้าแล้ว ใช้ได้ทั้งดุฮรีและอัศรี', 'success')
        showVerification()
        root.querySelector('#prayer-face-search-btn')?.click()
      } catch (error) { toast(error.message || 'บันทึกไม่สำเร็จ', 'error'); save.disabled = false; save.textContent = 'ลองบันทึกอีกครั้ง' }
    })
  }

  const showVerification = () => {
    releaseCamera()
    const target = root.querySelector('#prayer-face-capture')
    target.innerHTML = `<div class="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
      <div class="flex items-start justify-between gap-3"><div><h3 class="font-extrabold text-gray-900">ทดสอบแม่แบบใบหน้า</h3><p class="mt-1 text-xs text-gray-600">${esc(selectedStudent.student_code)} · ${esc(selectedStudent.full_name)}</p></div><button type="button" id="prayer-face-verify-done" class="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-bold">เสร็จ</button></div>
      <p class="mt-3 rounded-xl bg-white p-3 text-xs leading-relaxed text-gray-700">เปิดกล้องและให้คนที่ลงทะเบียนยืนหน้ากล้อง ระบบจะทดสอบกับแม่แบบของรหัสนี้โดยตรง การทดสอบไม่บันทึกการเช็กชื่อและไม่เก็บภาพ</p>
      <div id="prayer-face-verify-camera-box" class="relative mt-3 hidden aspect-[4/5] max-h-[68svh] overflow-hidden rounded-2xl bg-slate-950 sm:aspect-[4/3]">
        <video id="prayer-face-verify-video" autoplay playsinline muted class="absolute inset-0 h-full w-full object-cover"></video>
        <div id="prayer-face-verify-overlays" class="pointer-events-none absolute inset-0"></div>
      </div>
      <p id="prayer-face-verify-status" role="status" aria-live="polite" class="mt-3 rounded-xl bg-white p-3 text-sm text-gray-700">พร้อมทดสอบ · ใช้คนและอุปกรณ์เดียวกับที่จะใช้สแกนจริง</p>
      <div class="mt-3 flex flex-wrap gap-2"><button type="button" id="prayer-face-verify-start" class="min-h-11 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white">ทดสอบกับกล้อง</button><button type="button" id="prayer-face-verify-stop" class="hidden min-h-11 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-bold text-gray-700">หยุดทดสอบ</button><button type="button" id="prayer-face-re-register" class="min-h-11 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-bold text-gray-700">ลงทะเบียนใหม่</button></div>
    </div>`
    target.querySelector('#prayer-face-verify-done').addEventListener('click', closeCapture)
    target.querySelector('#prayer-face-re-register').addEventListener('click', showCapture)
    const start = target.querySelector('#prayer-face-verify-start')
    const stop = target.querySelector('#prayer-face-verify-stop')
    const status = target.querySelector('#prayer-face-verify-status')
    const formatMatchDiagnostics = result => {
      const similarity = result.similarity != null && Number.isFinite(Number(result.similarity)) ? `คะแนน ${Math.round(Number(result.similarity) * 100)}%` : null
      const runnerUp = result.second_similarity != null && Number.isFinite(Number(result.second_similarity)) ? `อันดับถัดไป ${Math.round(Number(result.second_similarity) * 100)}%` : null
      const distance = result.distance != null && Number.isFinite(Number(result.distance)) ? `ระยะห่าง ${Number(result.distance).toFixed(2)} (ยิ่งต่ำยิ่งใกล้)` : null
      return [similarity, runnerUp, distance].filter(Boolean).join(' · ')
    }
    const stopTest = () => {
      releaseCamera()
      target.querySelector('#prayer-face-verify-camera-box')?.classList.add('hidden')
      target.querySelector('#prayer-face-verify-overlays')?.replaceChildren()
      start.classList.remove('hidden')
      start.disabled = false
      start.textContent = 'ทดสอบอีกครั้ง'
      stop.classList.add('hidden')
    }
    stop.addEventListener('click', stopTest)
    start.addEventListener('click', async () => {
      verificationMatchCount = 0
      start.disabled = true
      start.textContent = 'กำลังเปิดกล้อง…'
      try {
        const report = message => { start.textContent = message; status.textContent = message }
        model = model || await getPrayerFaceModel({ onProgress: report })
        await preparePrayerFaceLiveness(report)
        const video = target.querySelector('#prayer-face-verify-video')
        target.querySelector('#prayer-face-verify-camera-box').classList.remove('hidden')
        stream = await startPrayerFaceCamera(video)
        start.classList.add('hidden')
        stop.classList.remove('hidden')
        status.textContent = 'กำลังตรวจใบหน้า · หันหน้าตรงและให้เห็นใบหน้าเพียงคนเดียว'
        verificationTimer = setInterval(async () => {
          if (verificationBusy || !stream || video.readyState < 2) return
          verificationBusy = true
          try {
            const detected = await getPrayerFaceEmbeddings(model, video)
            if (detected.length !== 1) {
              verificationMatchCount = 0
              renderPrayerFaceOverlays(target.querySelector('#prayer-face-verify-overlays'), detected, video)
              status.textContent = detected.length > 1
                ? 'พบหลายใบหน้า · ให้มีคนอยู่หน้ากล้องทีละคน'
                : 'ยังตรวจใบหน้าไม่ผ่าน · มองกล้อง ปรับแสง และถือกล้องให้นิ่ง'
              return
            }
            const result = await rpc('prayer_face_verify_template', {
              p_student_id: Number(selectedStudent.id),
              p_embedding: detected[0].embedding,
            })
            renderPrayerFaceOverlays(target.querySelector('#prayer-face-verify-overlays'), [{ ...detected[0], student: result.matched ? selectedStudent : null }], video)
            if (result.matched) {
              verificationMatchCount += 1
              status.textContent = verificationMatchCount >= 2
                ? `ทดสอบผ่าน · จับคู่กับ ${selectedStudent.student_code} ${selectedStudent.full_name} ได้ต่อเนื่อง · ${formatMatchDiagnostics(result)}`
                : `พบแม่แบบตรงกัน · กำลังยืนยันซ้ำอีกครั้ง… ${formatMatchDiagnostics(result)}`
              if (verificationMatchCount >= 2) {
                clearInterval(verificationTimer)
                verificationTimer = null
                stopPrayerFaceCamera(video, stream)
                stream = null
                target.querySelector('#prayer-face-verify-camera-box')?.classList.add('hidden')
                target.querySelector('#prayer-face-verify-overlays')?.replaceChildren()
                stop.classList.add('hidden')
                start.classList.remove('hidden')
                start.disabled = false
                start.textContent = 'ทดสอบอีกครั้ง'
              }
            } else {
              verificationMatchCount = 0
              const reason = {
                below_threshold: 'คะแนนความเหมือนยังต่ำกว่าเกณฑ์',
                ambiguous: 'ใบหน้าใกล้เคียงกับแม่แบบอื่นด้วย',
                different_student: 'ใบหน้าที่เห็นจับคู่กับรหัสนี้ไม่ได้',
                template_outdated: 'แม่แบบนี้สร้างด้วยสูตรเดิมและต้องลงทะเบียนใหม่',
                no_active_template: 'ไม่พบแม่แบบที่ใช้งานอยู่',
              }[result.reason] || 'ยังยืนยันแม่แบบนี้ไม่ได้'
              const diagnostics = formatMatchDiagnostics(result)
              status.textContent = `${reason}${diagnostics ? ` · ${diagnostics}` : ''} · ลองจัดหน้าและแสงใหม่ หรือถ่ายตัวอย่างลงทะเบียนอีกครั้ง`
            }
          } catch (error) {
            verificationMatchCount = 0
            status.textContent = error.message || 'ทดสอบแม่แบบไม่สำเร็จ'
          } finally { verificationBusy = false }
        }, 1200)
      } catch (error) {
        releaseCamera()
        target.querySelector('#prayer-face-verify-camera-box')?.classList.add('hidden')
        status.textContent = error.message || 'เปิดกล้องเพื่อทดสอบไม่สำเร็จ'
        start.disabled = false
        start.textContent = 'ลองเปิดกล้องอีกครั้ง'
      }
    })
  }

  try {
    access = await rpc('prayer_face_my_enrollment_access')
    if (!access?.is_admin && !(access?.rooms?.length)) throw new Error('บัญชีนี้ยังไม่ได้รับสิทธิ์ลงทะเบียนใบหน้า')
    if (access.is_admin) adminData = await rpc('prayer_face_enrollment_admin_data')
    render()
  } catch (error) {
    root.innerHTML = `<div class="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center"><p class="font-bold text-amber-900">ยังเปิดหน้าลงทะเบียนใบหน้าไม่ได้</p><p class="mt-2 text-sm text-amber-800">${esc(error.message)}</p><p class="mt-2 text-xs text-amber-700">ต้องสร้างตารางและ RPC จาก migration ก่อน แล้วแอดมินมอบสิทธิ์ครูที่ปรึกษา</p></div>`
  }
}
