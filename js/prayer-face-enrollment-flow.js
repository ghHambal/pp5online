import { supabase } from './supabase.js'
import { showToast } from './ui.js'
import {
  averagePrayerFaceEmbeddings,
  getPrayerFaceEmbedding,
  getPrayerFaceModel,
  PRAYER_FACE_MODEL_VERSION,
  startPrayerFaceCamera,
  stopPrayerFaceCamera,
} from './prayer-face.js'

const CONSENT_VERSION = '2026-12-face-consent-v2'
const CONSENT_TEXT = 'ยินยอมให้ระบบสร้างและใช้แม่แบบตัวเลขจากใบหน้า เพื่อระบุตัวนักเรียนในวัตถุประสงค์ที่เลือก ได้แก่ เช็คชื่อและบันทึกการมาเรียน, ตรวจการออกนอกห้อง, เลือกรายชื่อก่อนบันทึกคะแนน, เช็คชื่อกิจกรรมสภาและ YLA, เช็คชื่อกิจกรรมและกีฬา, บันทึกหรือค้นหารายการชำระเงิน/เงินออม และเช็คอินกีฬา/ฟุตซอล ระบบประมวลผลภาพจากกล้องบนอุปกรณ์และไม่เก็บภาพหรือวิดีโอ ใช้แม่แบบเฉพาะในขอบเขตรายชื่อและสิทธิ์ของงานนั้น ไม่ใช้แทนการยืนยันคะแนนหรือรายการเงิน หากไม่ยินยอมยังใช้ QR Code หรือวิธีบันทึกอื่นได้ ถอนความยินยอมได้จากโปรไฟล์หรือแจ้งครูที่ปรึกษา แม่แบบจะใช้เฉพาะวัตถุประสงค์ที่เลือกและเก็บตราบที่ความยินยอมยังมีผล ส่วนประวัติการให้/ถอนเก็บตามระยะเวลาที่โรงเรียนกำหนดเพื่อการตรวจสอบ'
const PURPOSES = [
  ['prayer_attendance', 'เช็คชื่อเข้าร่วมละหมาดดุฮรีและอัศรี'],
  ['class_attendance', 'เช็คชื่อเข้าเรียนรายคาบ'],
  ['room_leave', 'ตรวจตัวตนเมื่อขอออกนอกห้อง'],
  ['grade_selection', 'ค้นหานักเรียนเพื่อเลือกรายชื่อก่อนกรอกคะแนน'],
  ['sports_attendance', 'เช็คชื่อกิจกรรม/กีฬาสีและบันทึกการเข้าร่วม'],
  ['sports_transactions', 'ค้นหานักเรียนก่อนบันทึกการชำระเงิน/ค่าบำรุง'],
  ['council_attendance', 'เช็คชื่อกิจกรรมและเวรสภานักเรียน'],
  ['council_savings', 'ค้นหาสมาชิกก่อนบันทึกเงินออม'],
  ['council_yla_attendance', 'เช็คชื่อผู้เข้าร่วมกิจกรรม YLA'],
  ['futsal_attendance', 'เช็คอินกิจกรรม/รายงานตัวฟุตซอล'],
  ['futsal_match_attendance', 'รายงานตัวก่อนแข่งขันฟุตซอล'],
  ['futsal_event_attendance', 'เช็คอินเข้าจุดลงทะเบียนฟุตซอล'],
]
const ENROLLMENT_ANGLES = [
  { label: 'หน้าตรง', instruction: 'มองตรงเข้ากล้อง', direction: 'center' },
  { label: 'หันขวา', instruction: 'หันหน้าไปทางขวาช้า ๆ', direction: 'right' },
  { label: 'หันซ้าย', instruction: 'หันหน้าไปทางซ้ายช้า ๆ', direction: 'left' },
]
const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch]))
const rpc = async (name, args) => {
  const { data, error } = await supabase.rpc(name, args)
  if (error) throw error
  return data
}

function assessEnrollmentFrame(video, face, yawBaseline, expectedDirection) {
  const [x, y, width, height] = face.box?.map(Number) ?? []
  if (![x, y, width, height].every(Number.isFinite) || width < 96 || height < 96) {
    return { ok: false, reason: 'ขยับเข้าใกล้กล้องอีกเล็กน้อย' }
  }
  if (face.confidence < 0.78) return { ok: false, reason: 'ใบหน้ายังไม่ชัดพอ · มองตรงและจัดแสง' }
  if (x < 4 || y < 4 || x + width > video.videoWidth - 4 || y + height > video.videoHeight - 4) {
    return { ok: false, reason: 'จัดใบหน้าให้อยู่ครบในกรอบ' }
  }

  const landmarks = face.landmarks ?? []
  const eyeDistance = Math.abs(Number(landmarks[1]?.[0]) - Number(landmarks[0]?.[0]))
  const eyeMidpoint = (Number(landmarks[0]?.[0]) + Number(landmarks[1]?.[0])) / 2
  const noseX = Number(landmarks[2]?.[0])
  if (!eyeDistance || !Number.isFinite(eyeMidpoint) || !Number.isFinite(noseX)) {
    return { ok: false, reason: 'กำลังตรวจตำแหน่งใบหน้า · มองกล้องอีกครั้ง' }
  }
  const yaw = (noseX - eyeMidpoint) / eyeDistance
  const relativeYaw = yaw - yawBaseline
  const poseReady = expectedDirection === 'center'
    ? Math.abs(relativeYaw) <= 0.2
    : expectedDirection === 'right' ? relativeYaw >= 0.23 : relativeYaw <= -0.23
  if (!poseReady) return { ok: false, reason: expectedDirection === 'center' ? 'มองตรงเข้ากล้อง' : 'หันหน้าไปตามลูกศรช้า ๆ' }

  const qualityCanvas = document.createElement('canvas')
  qualityCanvas.width = 80
  qualityCanvas.height = 80
  const qualityContext = qualityCanvas.getContext('2d', { willReadFrequently: true })
  qualityContext.drawImage(video, x, y, width, height, 0, 0, 80, 80)
  const pixels = qualityContext.getImageData(0, 0, 80, 80).data
  const gray = new Float32Array(80 * 80)
  let brightness = 0
  for (let index = 0, pixel = 0; pixel < gray.length; pixel += 1, index += 4) {
    gray[pixel] = pixels[index] * 0.299 + pixels[index + 1] * 0.587 + pixels[index + 2] * 0.114
    brightness += gray[pixel]
  }
  brightness /= gray.length
  if (brightness < 43) return { ok: false, reason: 'ภาพมืดไป · เพิ่มแสงที่ใบหน้า' }
  if (brightness > 225) return { ok: false, reason: 'ภาพสว่างจ้าไป · หลีกเลี่ยงแสงย้อน' }
  let laplacianSum = 0
  let laplacianSquaredSum = 0
  let count = 0
  for (let row = 1; row < 79; row += 1) {
    for (let column = 1; column < 79; column += 1) {
      const offset = row * 80 + column
      const value = 4 * gray[offset] - gray[offset - 1] - gray[offset + 1] - gray[offset - 80] - gray[offset + 80]
      laplacianSum += value
      laplacianSquaredSum += value * value
      count += 1
    }
  }
  const sharpness = laplacianSquaredSum / count - (laplacianSum / count) ** 2
  if (sharpness < 22) return { ok: false, reason: 'ภาพยังเบลอ · ถือกล้องให้นิ่งสักครู่' }
  return { ok: true, yaw, box: [x, y, width, height] }
}

function makeEnrollmentThumbnail(video, faceBox) {
  const canvas = document.createElement('canvas')
  canvas.width = 144
  canvas.height = 180
  const context = canvas.getContext('2d')
  const sourceWidth = video.videoWidth
  const sourceHeight = video.videoHeight
  const targetRatio = canvas.width / canvas.height
  const [faceX, faceY, faceWidth, faceHeight] = faceBox
  const cropHeight = Math.min(sourceHeight, faceHeight * 1.9)
  const cropWidth = Math.min(sourceWidth, cropHeight * targetRatio)
  let cropX = faceX + faceWidth / 2 - cropWidth / 2
  let cropY = faceY + faceHeight * 0.42 - cropHeight / 2
  cropX = Math.max(0, Math.min(sourceWidth - cropWidth, cropX))
  cropY = Math.max(0, Math.min(sourceHeight - cropHeight, cropY))
  context.drawImage(video, cropX, cropY, cropWidth, cropHeight, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/jpeg', 0.68)
}

export async function openPrayerFaceEnrollmentFlow(student, { source = 'advisor', onChange = null } = {}) {
  if (!student?.id) return
  const root = document.createElement('div')
  root.className = 'fixed inset-0 z-[10020] flex items-center justify-center bg-slate-950/65 p-3 sm:p-5'
  root.innerHTML = `<section role="dialog" aria-modal="true" aria-labelledby="prayer-face-flow-title" class="max-h-[94svh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6">
    <div id="prayer-face-flow-content"></div>
  </section>`
  document.body.append(root)

  let stream = null
  let model = null
  let samples = []
  let sampleThumbnails = []
  let sampleIndex = 0
  let busy = false
  let captureBusy = false
  let captureTimer = null
  let captureGeneration = 0
  let frontYawBaseline = 0
  let stableFrames = 0
  let previousStableBox = null
  let closed = false
  let status = null
  const body = root.querySelector('#prayer-face-flow-content')
  const videoId = 'prayer-face-flow-video'
  const close = () => {
    if (closed) return
    closed = true
    captureGeneration += 1
    if (captureTimer) clearTimeout(captureTimer)
    stopPrayerFaceCamera(root.querySelector(`#${videoId}`), stream)
    stream = null
    samples = []
    sampleThumbnails = []
    root.remove()
  }
  root.addEventListener('click', event => { if (event.target === root) close() })
  root.addEventListener('keydown', event => { if (event.key === 'Escape') close() })
  const attachHistory = () => {
    const button = body.querySelector('[data-history]')
    const panel = body.querySelector('[data-history-panel]')
    button?.addEventListener('click', async () => {
      panel.classList.toggle('hidden')
      if (panel.dataset.loaded === 'true' || panel.classList.contains('hidden')) return
      panel.textContent = 'กำลังโหลดประวัติ…'
      try {
        const entries = await rpc('prayer_face_consent_history', { p_student_id: Number(student.id) })
        if (closed) return
        panel.dataset.loaded = 'true'
        panel.innerHTML = entries.length ? `<div class="space-y-2">${entries.map(entry => {
          const detail = entry.details || {}
          const date = new Intl.DateTimeFormat('th-TH', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Bangkok' }).format(new Date(entry.created_at))
          const purposeLabels = (detail.purpose_scopes || []).map(key => PURPOSES.find(([value]) => value === key)?.[1] || key)
          return `<article class="rounded-lg border border-slate-200 bg-white p-3 text-xs"><p class="font-bold text-slate-800">${entry.action === 'consent_granted' ? 'ให้ความยินยอม' : 'ถอนความยินยอม'} · ${esc(date)}</p><p class="mt-1 text-slate-600">ผู้บันทึก: ${esc(entry.actor_name)} · ${esc(detail.actor_type || '—')} · รุ่นข้อความ ${esc(entry.consent_version)}</p>${purposeLabels.length ? `<p class="mt-1 text-slate-600">วัตถุประสงค์ที่เลือก: ${esc(purposeLabels.join(' / '))}</p>` : ''}${detail.guardian_name ? `<p class="mt-1 text-slate-600">ผู้ปกครอง: ${esc(detail.guardian_name)} (${esc(detail.guardian_relationship)})</p>` : ''}${detail.evidence_method ? `<p class="text-slate-600">หลักฐาน: ${esc(detail.evidence_method)} ${esc(detail.evidence_reference || '')}</p>` : ''}<details class="mt-2"><summary class="cursor-pointer font-semibold text-indigo-700">ดูข้อความที่บันทึก</summary><p class="mt-2 leading-relaxed text-slate-600">${esc(entry.consent_text)}</p></details></article>`
        }).join('')}</div>` : '<p class="rounded-lg bg-white p-3 text-xs text-slate-500">ยังไม่มีประวัติความยินยอม</p>'
      } catch (error) { panel.innerHTML = `<p class="rounded-lg bg-rose-50 p-3 text-xs text-rose-700">โหลดประวัติไม่สำเร็จ: ${esc(error.message)}</p>` }
    })
  }

  const renderConsent = ({ amend = false } = {}) => {
    const staff = source !== 'student_profile'
    body.innerHTML = `<header class="flex items-start justify-between gap-3">
      <div><h2 id="prayer-face-flow-title" class="text-lg font-extrabold text-slate-900">ลงทะเบียนใบหน้า · ${esc(student.full_name)}</h2>
        <p class="mt-1 text-xs text-slate-500">${esc(student.student_code || '')} · ห้อง ${esc(student.main_room || student.religion_room || '—')}</p></div>
      <button type="button" data-close class="grid h-10 w-10 shrink-0 place-items-center rounded-full text-2xl text-slate-500 hover:bg-slate-100" aria-label="ปิด">×</button>
    </header>
    <div class="mt-4 rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-sm leading-relaxed text-emerald-950">
      <h3 class="font-bold">อ่านรายละเอียดก่อนให้ความยินยอม</h3>
      <p class="mt-2">${esc(CONSENT_TEXT)}</p>
      <ul class="mt-3 list-disc space-y-1 pl-5 text-xs">
        <li>ภาพจากกล้องใช้ประมวลผลในอุปกรณ์ ระบบเก็บเฉพาะแม่แบบตัวเลขใบหน้า ไม่เก็บภาพหรือวิดีโอ</li>
        <li>แม่แบบจะจับคู่เฉพาะงานที่เลือกและเฉพาะรายชื่อที่ผู้สแกนมีสิทธิ์ดูแล ไม่ส่งแม่แบบใบหน้าไปยังอุปกรณ์สแกนงานทั่วไป</li>
        <li>การจับคู่ช่วยระบุตัวนักเรียนเท่านั้น ครูยังตรวจและยืนยันการลงคะแนนหรือรายการเงินด้วยตนเอง</li>
        <li>หากไม่ยินยอม นักเรียนยังใช้ QR Code หรือวิธีเช็คชื่ออื่นได้</li>
        <li>ถอนความยินยอมได้ภายหลัง ระบบจะลบแม่แบบออกจากการจับคู่ แต่คงประวัติการให้/ถอนเพื่อการตรวจสอบ</li>
      </ul>
    </div>
    <fieldset class="mt-4 space-y-2"><legend class="text-sm font-bold text-slate-800">เลือกวัตถุประสงค์ที่ยินยอม</legend>
      <p class="text-xs text-slate-500">เลือกได้เฉพาะงานที่อนุญาตให้ใช้ใบหน้า หากไม่เลือก งานนั้นยังใช้ QR หรือวิธีเดิมได้</p>
      ${PURPOSES.map(([key,label]) => `<label class="flex items-start gap-3 rounded-xl border border-slate-200 p-3 text-sm"><input type="checkbox" name="face-purpose" value="${key}" class="mt-1" ${status?.purpose_scopes?.includes(key) ? 'checked' : ''}><span>${esc(label)}</span></label>`).join('')}
    </fieldset>
    <fieldset class="mt-4 space-y-2">
      <legend class="text-sm font-bold text-slate-800">ฐานความยินยอม</legend>
      <label class="flex items-start gap-3 rounded-xl border border-slate-200 p-3 text-sm"><input type="radio" name="face-basis" value="adult_self" class="mt-1"><span>นักเรียนอายุครบ 20 ปี หรือมีความสามารถตามกฎหมายในการให้ความยินยอมด้วยตนเอง</span></label>
      <label class="flex items-start gap-3 rounded-xl border border-slate-200 p-3 text-sm"><input type="radio" name="face-basis" value="minor_guardian" class="mt-1"><span>นักเรียนยังเป็นผู้เยาว์ ต้องได้รับความยินยอมจากผู้ใช้อำนาจปกครองด้วย</span></label>
    </fieldset>
    <div data-guardian-fields class="mt-3 hidden space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-3">
      <p class="text-xs leading-relaxed text-amber-950">${staff ? 'บันทึกเฉพาะเมื่อโรงเรียนได้รับความยินยอมโดยชัดแจ้งแล้ว และใส่ข้อมูลอ้างอิงหลักฐานที่ตรวจสอบย้อนกลับได้' : 'ให้ผู้ปกครองอ่านรายละเอียดและเป็นผู้ยืนยันในขณะนี้ โดยใช้บัญชีนักเรียนเพื่อบันทึกเวลาและผู้ดำเนินการ'}</p>
      <label class="block text-xs font-semibold text-slate-700">ชื่อผู้ปกครอง / ผู้ใช้อำนาจปกครอง<input data-guardian-name maxlength="120" class="mt-1 min-h-11 w-full rounded-xl border border-slate-200 px-3 text-sm" autocomplete="name"></label>
      <label class="block text-xs font-semibold text-slate-700">ความสัมพันธ์กับนักเรียน<input data-guardian-relation maxlength="80" class="mt-1 min-h-11 w-full rounded-xl border border-slate-200 px-3 text-sm" placeholder="เช่น บิดา มารดา ผู้ปกครอง"></label>
      ${staff ? `<label class="block text-xs font-semibold text-slate-700">หลักฐานที่โรงเรียนตรวจสอบ<select data-evidence-method class="mt-1 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"><option value="signed_school_form">แบบยินยอมลงนามที่โรงเรียนเก็บ</option><option value="school_channel">ข้อความ/ช่องทางติดต่อที่โรงเรียนตรวจสอบได้</option></select></label>
        <label class="block text-xs font-semibold text-slate-700">เลขที่เอกสาร วันที่ หรือข้อมูลอ้างอิง<input data-evidence-reference maxlength="240" class="mt-1 min-h-11 w-full rounded-xl border border-slate-200 px-3 text-sm" placeholder="เช่น แบบฟอร์มเลขที่… ลงวันที่…"></label>` : ''}
      <label class="flex items-start gap-2 rounded-lg bg-white p-3 text-xs leading-relaxed text-slate-700"><input data-guardian-confirmed type="checkbox" class="mt-0.5"><span>${staff ? 'ข้าพเจ้ายืนยันว่าได้รับและตรวจสอบหลักฐานความยินยอมจากผู้ใช้อำนาจปกครองแล้ว' : 'ข้าพเจ้าเป็นผู้ปกครอง/ผู้ใช้อำนาจปกครอง ได้อ่านรายละเอียดและยินยอมให้ใช้ข้อมูลตามวัตถุประสงค์ข้างต้น'}</span></label>
    </div>
    <label class="mt-3 flex items-start gap-2 rounded-xl border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700"><input data-student-assent type="checkbox" class="mt-0.5"><span>${staff ? 'นักเรียนได้รับคำอธิบายและแสดงความยินยอมโดยชัดแจ้ง (หากกฎหมายกำหนดให้ผู้ปกครองเป็นผู้ให้ความยินยอม นักเรียนยังได้รับคำอธิบายตามวัย)' : 'นักเรียนได้อ่านคำอธิบายและยินยอมให้ใช้แม่แบบใบหน้าตามวัตถุประสงค์นี้'}</span></label>
    <p data-consent-error class="mt-3 hidden rounded-lg bg-rose-50 p-3 text-xs text-rose-700" role="alert"></p>
    <button type="button" data-history class="mt-3 min-h-10 rounded-lg px-2 text-xs font-semibold text-indigo-700 underline">ดูประวัติความยินยอม</button><div data-history-panel class="hidden mt-2 rounded-xl bg-slate-50 p-3"></div>
    <div class="mt-4 flex flex-wrap justify-end gap-2"><button type="button" data-close class="min-h-11 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700">ยกเลิก</button><button type="button" data-consent-submit class="min-h-11 rounded-xl bg-emerald-700 px-4 text-sm font-bold text-white disabled:opacity-50">บันทึกความยินยอมและดำเนินการ</button></div>`
    body.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', close))
    attachHistory()
    const guardianFields = body.querySelector('[data-guardian-fields]')
    body.querySelectorAll('[name="face-basis"]').forEach(radio => radio.addEventListener('change', () => {
      guardianFields.classList.toggle('hidden', radio.value !== 'minor_guardian' || !radio.checked)
    }))
    body.querySelector('[data-consent-submit]').addEventListener('click', async event => {
      const button = event.currentTarget
      const basis = body.querySelector('[name="face-basis"]:checked')?.value
      const purposeScopes = [...body.querySelectorAll('[name="face-purpose"]:checked')].map(input => input.value)
      const studentAssent = body.querySelector('[data-student-assent]').checked
      const guardianConfirmed = body.querySelector('[data-guardian-confirmed]')?.checked === true
      const guardianName = body.querySelector('[data-guardian-name]')?.value.trim() || ''
      const guardianRelationship = body.querySelector('[data-guardian-relation]')?.value.trim() || ''
      const evidenceMethod = basis === 'minor_guardian'
        ? (staff ? (body.querySelector('[data-evidence-method]')?.value || null) : 'guardian_present_student_profile')
        : null
      const evidenceReference = basis === 'minor_guardian' ? (body.querySelector('[data-evidence-reference]')?.value.trim() || null) : null
      const errorBox = body.querySelector('[data-consent-error]')
      let message = ''
      if (!purposeScopes.length) message = 'เลือกอย่างน้อยหนึ่งวัตถุประสงค์ หรือยกเลิกหากไม่ต้องการใช้ใบหน้า'
      else if (!basis) message = 'เลือกฐานความยินยอมก่อน'
      else if (basis === 'adult_self' && !studentAssent) message = 'กรุณายืนยันความยินยอมของนักเรียน'
      else if (basis === 'minor_guardian' && (!guardianConfirmed || !guardianName || !guardianRelationship)) message = 'กรอกชื่อและความสัมพันธ์ พร้อมยืนยันความยินยอมของผู้ปกครอง'
      else if (staff && basis === 'minor_guardian' && !evidenceReference) message = 'ใส่ข้อมูลอ้างอิงหลักฐานที่โรงเรียนตรวจสอบได้'
      if (message) { errorBox.textContent = message; errorBox.classList.remove('hidden'); return }
      button.disabled = true
      button.textContent = 'กำลังบันทึกหลักฐาน…'
      try {
        await rpc('prayer_face_record_consent_v2', {
          p_student_id: Number(student.id),
          p_consent_version: CONSENT_VERSION,
          p_purpose_scopes: purposeScopes,
          p_subject_basis: basis,
          p_student_assent: studentAssent,
          p_guardian_confirmed: guardianConfirmed,
          p_guardian_name: guardianName || null,
          p_guardian_relationship: guardianRelationship || null,
          p_evidence_method: evidenceMethod,
          p_evidence_reference: evidenceReference,
        })
        if (closed) return
        status = await rpc('prayer_face_enrollment_status', { p_student_id: Number(student.id) })
        onChange?.(status)
        renderCapture()
      } catch (error) {
        errorBox.textContent = error.message || 'บันทึกความยินยอมไม่สำเร็จ'
        errorBox.classList.remove('hidden')
        button.disabled = false
        button.textContent = 'บันทึกความยินยอมและดำเนินการ'
      }
    })
  }

  const renderCapture = () => {
    captureGeneration += 1
    if (captureTimer) clearTimeout(captureTimer)
    stopPrayerFaceCamera(root.querySelector(`#${videoId}`), stream)
    stream = null
    samples = []
    sampleThumbnails = []
    sampleIndex = 0
    captureBusy = false
    frontYawBaseline = 0
    stableFrames = 0
    previousStableBox = null
    body.innerHTML = `<header class="flex items-start justify-between gap-3"><div><h2 id="prayer-face-flow-title" class="text-lg font-extrabold text-slate-900">ลงทะเบียนใบหน้า · ${esc(student.full_name)}</h2><p class="mt-1 text-xs text-slate-500">${esc(student.student_code || '')} · แม่แบบใช้ได้ทั้งดุฮรีและอัศรี</p></div><button type="button" data-close class="grid h-10 w-10 shrink-0 place-items-center rounded-full text-2xl text-slate-500 hover:bg-slate-100" aria-label="ปิด">×</button></header>
      <p class="mt-3 rounded-xl bg-emerald-50 p-3 text-xs leading-relaxed text-emerald-950">บันทึกความยินยอมแล้ว · วัตถุประสงค์: ${esc((status?.purpose_scopes || []).map(key => PURPOSES.find(([value]) => value === key)?.[1] || key).join(' / '))} · ระบบสร้างแม่แบบตัวเลขบนอุปกรณ์ ภาพตัวอย่างจะแสดงชั่วคราวในหน้านี้และลบทิ้งเมื่อปิด ไม่ส่งหรือบันทึกภาพลงฐานข้อมูล</p>
      <ul class="mt-3 grid grid-cols-3 gap-2" data-angle-steps aria-label="ขั้นตอนถ่ายตัวอย่างใบหน้า">${ENROLLMENT_ANGLES.map((angle, index) => `<li data-step="${index}" class="flex min-h-10 items-center justify-center rounded-full bg-slate-100 px-2 text-center text-[11px] font-bold text-slate-500">${index + 1}. ${angle.label}</li>`).join('')}</ul>
      <div class="relative mt-3 hidden aspect-[4/5] max-h-[60svh] overflow-hidden rounded-2xl bg-slate-950 sm:max-h-[68svh]" data-camera-box>
        <video id="${videoId}" autoplay playsinline muted class="absolute inset-0 h-full w-full object-cover"></video>
        <div class="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden="true">
          <svg viewBox="0 0 300 420" class="h-[88%] w-[72%] drop-shadow-[0_1px_3px_rgba(15,23,42,.9)]"><path d="M150 28 C91 28 55 74 55 145 C55 235 93 326 150 354 C207 326 245 235 245 145 C245 74 209 28 150 28Z" fill="none" stroke="white" stroke-width="4" stroke-dasharray="10 8"/><path d="M91 166 Q118 150 139 165 M161 165 Q183 150 209 166 M150 166 L145 218 Q150 225 158 218 M124 258 Q150 272 176 258" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/></svg>
          <div data-direction-arrow class="absolute left-3 top-1/2 hidden -translate-y-1/2 text-5xl font-semibold leading-none text-amber-300 drop-shadow" aria-hidden="true"></div>
        </div>
        <div class="pointer-events-none absolute inset-x-0 top-0 flex min-h-14 items-center justify-center gap-3 bg-slate-950/75 px-3 py-2 text-center text-sm font-bold text-white"><span data-instruction-arrow aria-hidden="true"></span><span data-angle-instruction>มองตรงเข้ากล้อง</span></div>
        <div class="pointer-events-none absolute inset-x-0 bottom-0 bg-slate-950/75 px-3 py-2 text-center text-xs font-semibold text-white" data-live-status>จัดใบหน้าให้อยู่ในเส้นประ</div>
      </div>
      <div class="mt-3 grid grid-cols-3 gap-2" data-sample-strip aria-label="ภาพตัวอย่างที่เก็บชั่วคราว"></div>
      <p data-status class="mt-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-700" role="status" aria-live="polite">อยู่ในที่สว่าง มองตรง แล้วหันตามลูกศรทีละด้าน ระบบจะเก็บภาพเองเมื่อหน้าชัดและนิ่ง</p>
      <div class="mt-3 flex flex-wrap gap-2"><button type="button" data-camera-start class="min-h-11 rounded-xl bg-indigo-600 px-4 text-sm font-bold text-white">เปิดกล้องและเริ่มอัตโนมัติ</button><button type="button" data-save class="hidden min-h-11 rounded-xl bg-emerald-800 px-4 text-sm font-bold text-white">บันทึกแม่แบบใบหน้า</button>${status?.consent_active ? '<button type="button" data-amend-consent class="min-h-11 rounded-xl border border-indigo-200 px-4 text-sm font-semibold text-indigo-700">เลือกวัตถุประสงค์ใหม่</button>' : ''}${source === 'student_profile' && status?.consent_active ? '<button type="button" data-withdraw class="min-h-11 rounded-xl border border-rose-200 px-4 text-sm font-semibold text-rose-700">ถอนความยินยอมและลบแม่แบบ</button>' : ''}</div>
      <button type="button" data-history class="mt-3 min-h-10 rounded-lg px-2 text-xs font-semibold text-indigo-700 underline">ดูประวัติความยินยอม</button><div data-history-panel class="hidden mt-2 rounded-xl bg-slate-50 p-3"></div>
      <button type="button" data-close class="mt-4 min-h-11 w-full rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700">เสร็จ</button>`
    body.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', close))
    attachHistory()
    body.querySelector('[data-amend-consent]')?.addEventListener('click', () => renderConsent({ amend: true }))
    const startButton = body.querySelector('[data-camera-start]')
    const saveButton = body.querySelector('[data-save]')
    const message = body.querySelector('[data-status]')
    const angleInstruction = body.querySelector('[data-angle-instruction]')
    const instructionArrow = body.querySelector('[data-instruction-arrow]')
    const directionArrow = body.querySelector('[data-direction-arrow]')
    const liveStatus = body.querySelector('[data-live-status]')
    const sampleStrip = body.querySelector('[data-sample-strip]')
    const renderSteps = () => {
      body.querySelectorAll('[data-step]').forEach(item => {
        const index = Number(item.dataset.step)
        const angle = ENROLLMENT_ANGLES[index]
        item.textContent = `${index < sampleIndex ? '✓' : index + 1}. ${angle.label}`
        item.className = `flex min-h-10 items-center justify-center rounded-full px-2 text-center text-[11px] font-bold ${index < sampleIndex ? 'bg-emerald-100 text-emerald-800' : index === sampleIndex && sampleIndex < ENROLLMENT_ANGLES.length ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-100 text-slate-500'}`
      })
    }
    const renderThumbnails = () => {
      sampleStrip.replaceChildren()
      ENROLLMENT_ANGLES.forEach((angle, index) => {
        const figure = document.createElement('figure')
        figure.className = `overflow-hidden rounded-xl border ${sampleThumbnails[index] ? 'border-emerald-200 bg-emerald-50' : 'border-slate-200 bg-slate-50'}`
        if (sampleThumbnails[index]) {
          const image = document.createElement('img')
          image.src = sampleThumbnails[index]
          image.alt = `ภาพตัวอย่าง ${angle.label}`
          image.className = 'aspect-[4/5] w-full object-cover'
          figure.append(image)
        } else {
          const placeholder = document.createElement('div')
          placeholder.className = 'grid aspect-[4/5] place-items-center text-xs font-semibold text-slate-500'
          placeholder.textContent = 'รอภาพ'
          figure.append(placeholder)
        }
        const caption = document.createElement('figcaption')
        caption.className = 'truncate px-1 py-1.5 text-center text-[10px] font-semibold text-slate-700'
        caption.textContent = sampleThumbnails[index] ? `✓ ${angle.label}` : angle.label
        figure.append(caption)
        sampleStrip.append(figure)
      })
    }
    const setDirectionPrompt = () => {
      const angle = ENROLLMENT_ANGLES[sampleIndex]
      if (!angle) return
      angleInstruction.textContent = angle.instruction
      instructionArrow.innerHTML = angle.direction === 'center' ? '' : angle.direction === 'left'
        ? '<svg viewBox="0 0 24 24" class="h-7 w-7" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="m14 5-7 7 7 7"/><path d="m21 5-7 7 7 7"/></svg>'
        : '<svg viewBox="0 0 24 24" class="h-7 w-7" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="m10 5 7 7-7 7"/><path d="m3 5 7 7-7 7"/></svg>'
      directionArrow.classList.toggle('hidden', angle.direction === 'center')
      directionArrow.classList.toggle('left-3', angle.direction === 'left')
      directionArrow.classList.toggle('right-3', angle.direction === 'right')
      directionArrow.innerHTML = angle.direction === 'center' ? '' : angle.direction === 'left'
        ? '<svg viewBox="0 0 40 24" class="h-10 w-14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 4 8 12l12 8M32 4 20 12l12 8"/></svg>'
        : '<svg viewBox="0 0 40 24" class="h-10 w-14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m20 4 12 8-12 8M8 4l12 8-12 8"/></svg>'
    }
    renderSteps()
    renderThumbnails()
    setDirectionPrompt()
    startButton.addEventListener('click', async () => {
      if (busy) return
      busy = true; startButton.disabled = true; message.textContent = 'กำลังเตรียมโมเดลและกล้อง…'
      try {
        model = model || await getPrayerFaceModel({ onProgress: text => { message.textContent = text } })
        if (closed) return
        const video = root.querySelector(`#${videoId}`)
        const nextStream = await startPrayerFaceCamera(video)
        if (closed) { stopPrayerFaceCamera(video, nextStream); return }
        stream = nextStream
        body.querySelector('[data-camera-box]').classList.remove('hidden')
        startButton.classList.add('hidden')
        message.textContent = 'กล้องพร้อม · ระบบจะเก็บภาพให้อัตโนมัติเมื่อใบหน้าชัดและนิ่ง'
        const generation = ++captureGeneration
        const captureFrame = async () => {
          if (closed || generation !== captureGeneration || !stream || sampleIndex >= ENROLLMENT_ANGLES.length) return
          if (captureBusy || busy) { captureTimer = setTimeout(captureFrame, 250); return }
          captureBusy = true
          try {
            const video = root.querySelector(`#${videoId}`)
            const face = await getPrayerFaceEmbedding(model, video, { requireLiveness: false })
            if (closed || generation !== captureGeneration || !stream) return
            const angle = ENROLLMENT_ANGLES[sampleIndex]
            const quality = assessEnrollmentFrame(video, face, frontYawBaseline, angle.direction)
            if (!quality.ok) {
              stableFrames = 0
              previousStableBox = null
              liveStatus.textContent = quality.reason
              message.textContent = `${angle.instruction} · ${quality.reason}`
              return
            }
            const [x, y, width, height] = quality.box
            const stable = previousStableBox
              && Math.abs((x + width / 2) - (previousStableBox[0] + previousStableBox[2] / 2)) < width * 0.045
              && Math.abs((y + height / 2) - (previousStableBox[1] + previousStableBox[3] / 2)) < height * 0.045
              && Math.abs(width - previousStableBox[2]) < width * 0.08
              && Math.abs(height - previousStableBox[3]) < height * 0.08
            stableFrames = stable ? stableFrames + 1 : 1
            previousStableBox = quality.box
            liveStatus.textContent = stableFrames < 3 ? `ภาพผ่านเกณฑ์ · อยู่นิ่งอีก ${3 - stableFrames} จังหวะ` : 'ภาพชัดและนิ่ง · กำลังเก็บตัวอย่าง'
            message.textContent = liveStatus.textContent
            if (stableFrames >= 3) {
              const thumbnail = makeEnrollmentThumbnail(video, quality.box)
              samples[sampleIndex] = face.embedding
              sampleThumbnails[sampleIndex] = thumbnail
              if (sampleIndex === 0) frontYawBaseline = quality.yaw
              sampleIndex += 1
              stableFrames = 0
              previousStableBox = null
              renderSteps()
              renderThumbnails()
              if (sampleIndex < ENROLLMENT_ANGLES.length) {
                setDirectionPrompt()
                liveStatus.textContent = `เก็บภาพแล้ว · ถัดไป ${ENROLLMENT_ANGLES[sampleIndex].instruction}`
                message.textContent = liveStatus.textContent
              } else {
                captureGeneration += 1
                if (captureTimer) clearTimeout(captureTimer)
                angleInstruction.textContent = 'เก็บครบทั้ง 3 มุมแล้ว'
                instructionArrow.innerHTML = ''
                directionArrow.classList.add('hidden')
                liveStatus.textContent = 'เก็บครบ 3 มุมแล้ว · ตรวจภาพตัวอย่างด้านล่างก่อนบันทึกแม่แบบ'
                message.textContent = 'เก็บภาพครบแล้ว · ภาพย่ออยู่ในหน้านี้ชั่วคราว ไม่ได้ส่งขึ้นระบบ'
                startButton.textContent = 'เก็บครบแล้ว'
                saveButton.classList.remove('hidden')
              }
            }
          } catch (error) {
            if (closed || generation !== captureGeneration) return
            stableFrames = 0
            previousStableBox = null
            liveStatus.textContent = error.message || 'ยังจับใบหน้าไม่ได้ · จัดแสงและมองกล้อง'
            message.textContent = liveStatus.textContent
          } finally {
            captureBusy = false
            if (!closed && generation === captureGeneration && stream && sampleIndex < ENROLLMENT_ANGLES.length) captureTimer = setTimeout(captureFrame, 420)
          }
        }
        void captureFrame()
      } catch (error) {
        message.textContent = error.message || 'เปิดกล้องไม่สำเร็จ'
        startButton.disabled = false
      } finally { busy = false }
    })
    saveButton.addEventListener('click', async () => {
      if (busy || samples.length !== 3) return
      busy = true; saveButton.disabled = true; saveButton.textContent = 'กำลังบันทึก…'
      try {
        await rpc('prayer_face_save_template', {
          p_student_id: Number(student.id),
          p_embedding: averagePrayerFaceEmbeddings(samples),
          p_model_version: PRAYER_FACE_MODEL_VERSION,
          p_enrollment_confirmed: true,
        })
        captureGeneration += 1
        if (captureTimer) clearTimeout(captureTimer)
        stopPrayerFaceCamera(root.querySelector(`#${videoId}`), stream)
        stream = null
        samples = []
        sampleThumbnails = []
        try {
          status = await rpc('prayer_face_enrollment_status', { p_student_id: Number(student.id) })
        } catch (refreshError) {
          console.warn('Face enrollment was saved, but status refresh failed:', refreshError)
          status = { ...status, consent_active: true, has_template: true, has_current_template: true }
        }
        onChange?.(status)
        showToast('ลงทะเบียนใบหน้าแล้ว ใช้ได้ทั้งดุฮรีและอัศรี', 'success')
        body.innerHTML = `<div class="py-6 text-center"><div class="text-4xl">✅</div><h2 id="prayer-face-flow-title" class="mt-3 text-lg font-extrabold text-emerald-900">ลงทะเบียนสำเร็จ</h2><p class="mt-2 text-sm text-slate-600">${esc(student.full_name)} · แม่แบบถูกผูกกับบัญชีนักเรียนแล้ว</p><button type="button" data-done class="mt-5 min-h-11 rounded-xl bg-emerald-700 px-6 text-sm font-bold text-white">เสร็จ</button></div>`
        body.querySelector('[data-done]').addEventListener('click', close)
      } catch (error) {
        message.textContent = error.message || 'บันทึกแม่แบบไม่สำเร็จ'
        saveButton.disabled = false; saveButton.textContent = 'ลองบันทึกอีกครั้ง'
      } finally { busy = false }
    })
    body.querySelector('[data-withdraw]')?.addEventListener('click', async event => {
      const trigger = event.currentTarget
      let panel = body.querySelector('[data-withdraw-panel]')
      if (panel) { panel.remove(); trigger.textContent = 'ถอนความยินยอมและลบแม่แบบ'; return }
      trigger.textContent = 'ยกเลิกการถอน'
      panel = document.createElement('div')
      panel.dataset.withdrawPanel = ''
      panel.className = 'mt-3 space-y-3 rounded-xl border border-rose-200 bg-rose-50 p-3'
      panel.innerHTML = `<p class="text-sm font-bold text-rose-900">ยืนยันถอนความยินยอม</p><p class="text-xs leading-relaxed text-rose-900">เมื่อยืนยัน ระบบจะลบแม่แบบออกจากการจับคู่ และยังเช็คชื่อด้วย QR Code ได้ตามปกติ</p>
        <label class="flex items-start gap-2 rounded-lg bg-white p-3 text-xs"><input data-withdraw-student type="checkbox" class="mt-0.5"><span>ขอยืนยันการถอนความยินยอมสำหรับข้อมูลใบหน้าของฉัน</span></label>
        ${status?.subject_basis === 'minor_guardian' ? `<div class="space-y-2 rounded-lg bg-white p-3"><p class="text-xs font-semibold text-slate-800">เนื่องจากลงทะเบียนโดยความยินยอมของผู้ปกครอง กรุณาให้ผู้ปกครองยืนยันการถอนด้วย</p><input data-withdraw-guardian-name maxlength="120" class="min-h-10 w-full rounded-lg border border-slate-200 px-3 text-sm" placeholder="ชื่อผู้ปกครอง"><input data-withdraw-guardian-relation maxlength="80" class="min-h-10 w-full rounded-lg border border-slate-200 px-3 text-sm" placeholder="ความสัมพันธ์กับนักเรียน"><label class="flex items-start gap-2 text-xs"><input data-withdraw-guardian-confirmed type="checkbox" class="mt-0.5"><span>ผู้ปกครองยืนยันให้ถอนความยินยอม</span></label></div>` : ''}
        <p data-withdraw-error class="hidden rounded-lg bg-white p-2 text-xs text-rose-700" role="alert"></p><button type="button" data-withdraw-submit class="min-h-10 rounded-lg bg-rose-700 px-4 text-sm font-bold text-white">ยืนยันถอนและลบแม่แบบ</button>`
      trigger.insertAdjacentElement('afterend', panel)
      panel.querySelector('[data-withdraw-submit]').addEventListener('click', async submitEvent => {
        const submit = submitEvent.currentTarget
        const guardianName = panel.querySelector('[data-withdraw-guardian-name]')?.value.trim() || null
        const guardianRelationship = panel.querySelector('[data-withdraw-guardian-relation]')?.value.trim() || null
        const guardianConfirmed = panel.querySelector('[data-withdraw-guardian-confirmed]')?.checked === true
        const error = panel.querySelector('[data-withdraw-error]')
        if (!panel.querySelector('[data-withdraw-student]').checked) { error.textContent = 'กรุณายืนยันการถอนความยินยอม'; error.classList.remove('hidden'); return }
        if (status?.subject_basis === 'minor_guardian' && (!guardianConfirmed || !guardianName || !guardianRelationship)) { error.textContent = 'กรุณากรอกชื่อและความสัมพันธ์ พร้อมให้ผู้ปกครองยืนยัน'; error.classList.remove('hidden'); return }
        submit.disabled = true
      try {
        await rpc('prayer_face_withdraw_consent', {
          p_student_id: Number(student.id),
          p_guardian_confirmed: guardianConfirmed,
          p_guardian_name: guardianName,
          p_guardian_relationship: guardianRelationship,
        })
        showToast('ถอนความยินยอมและลบแม่แบบแล้ว', 'success')
        onChange?.({ ...status, consent_active: false, has_current_template: false, has_template: false })
        close()
        } catch (requestError) { error.textContent = requestError.message || 'ถอนความยินยอมไม่สำเร็จ'; error.classList.remove('hidden'); submit.disabled = false }
      })
    })
  }

  body.innerHTML = '<div class="py-8 text-center text-sm text-slate-500">กำลังตรวจสอบสิทธิ์และสถานะความยินยอม…</div>'
  try {
    status = await rpc('prayer_face_enrollment_status', { p_student_id: Number(student.id) })
    if (closed) return
    if (status.consent_active) renderCapture()
    else renderConsent()
  } catch (error) {
    body.innerHTML = `<div class="rounded-xl bg-amber-50 p-4 text-sm text-amber-900"><h2 class="font-bold">ยังเปิดการลงทะเบียนไม่ได้</h2><p class="mt-2">${esc(error.message || 'ตรวจสอบสิทธิ์ไม่สำเร็จ')}</p><button data-close class="mt-4 min-h-11 rounded-xl bg-white px-4 font-semibold">ปิด</button></div>`
    body.querySelector('[data-close]')?.addEventListener('click', close)
  }
}
