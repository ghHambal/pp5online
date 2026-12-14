import { getActiveLeavePermission, closeLeavePermission, getStudentByCode, getTeacherByCode, createLeavePermissionByAnyTeacher, getSystemConfig } from './api.js'
import { renderLeaveMonitorWidget } from './leave-monitor.js?v=10.18.25'
import { formatLeaveCountdown } from './leave-time.js'
import { showToast, getFriendlyErrorMessage } from './ui.js'
import { setContent, setTitle, setActiveNav, _htmlEsc } from './teacher-views-utils.js'
import { supabase } from './supabase.js'
import { getPrayerFaceEmbeddings, getPrayerFaceModel, preparePrayerFaceLiveness, renderPrayerFaceOverlays } from './prayer-face.js'
import { isScanMethodEnabled } from './scan-methods.js'

let html5QrcodeScanner = null
let scannerTimerInterval = null
let isProcessingLeaveCheck = false
let stopLeaveFaceLoop = null
let leaveFaceOnlyStream = null

function startLeaveFaceLoop(video, scope, { qrEnabled = true } = {}) {
  stopLeaveFaceLoop?.()
  let active = true
  let busy = false
  let timer = null
  let model = null
  let livenessReady = false
  const seenAt = new Map()
  const faceCandidates = new Map()
  let liveFaceMatches = []
  const overlays = document.getElementById('leave-face-overlays')
  const status = document.getElementById('leave-face-status')
  if (!video || !overlays || !scope) return
  overlays.classList.remove('hidden')
  if (status) { status.textContent = 'กำลังเตรียมระบบตรวจจับใบหน้า…'; status.classList.remove('hidden') }
  const cosine = (left, right) => {
    let dot = 0, leftNorm = 0, rightNorm = 0
    for (let i = 0; i < Math.min(left.length, right.length); i++) {
      const a = Number(left[i]), b = Number(right[i])
      dot += a * b; leftNorm += a * a; rightNorm += b * b
    }
    return leftNorm && rightNorm ? dot / Math.sqrt(leftNorm * rightNorm) : 0
  }
  stopLeaveFaceLoop = () => {
    active = false
    if (timer) clearTimeout(timer)
    liveFaceMatches = []
    seenAt.clear()
    faceCandidates.clear()
    overlays.replaceChildren()
    overlays.classList.add('hidden')
    status?.classList.add('hidden')
    stopLeaveFaceLoop = null
  }
  const step = async () => {
    if (!active || !video.isConnected) return
    if (isProcessingLeaveCheck || busy) { timer = setTimeout(step, 350); return }
    busy = true
    try {
      if (!model) model = await getPrayerFaceModel({ onProgress: text => { if (active && status) status.textContent = text } })
      if (!active) return
      if (!livenessReady) {
        await preparePrayerFaceLiveness(text => { if (active && status) status.textContent = text })
        if (!active) return
        livenessReady = true
      }
      const faces = await getPrayerFaceEmbeddings(model, video)
      if (!active) return
      const now = Date.now()
      const fresh = []
      const frameResults = new Map()
      const matchesThisFrame = []
      faces.forEach((face, index) => {
        const cached = liveFaceMatches.find(item => now - item.checkedAt < 1400 && cosine(face.embedding, item.embedding) >= 0.94)
        if (cached) { frameResults.set(index, cached.result); matchesThisFrame.push(cached) }
        else fresh.push({ face, index })
      })
      if (fresh.length) {
        const { data, error } = await supabase.rpc('prayer_face_match_room_leave_scan_batch', {
          p_embeddings: fresh.map(item => item.face.embedding),
          p_academic_year: scope.academicYear,
          p_semester: scope.semester,
        })
        if (error) throw error
        for (const result of data || []) {
          const item = fresh[Number(result.face_index)]
          if (!item) continue
          frameResults.set(item.index, result)
          matchesThisFrame.push({ embedding: [...item.face.embedding], result, checkedAt: now })
        }
      }
      const overlayFaces = faces.map((face, index) => {
        const matchResult = frameResults.get(index)
        return {
          ...face,
          matchResult,
          student: matchResult?.matched ? { ...matchResult.student, similarity: matchResult.similarity } : undefined,
        }
      })
      liveFaceMatches = matchesThisFrame
      renderPrayerFaceOverlays(overlays, overlayFaces, video)
      if (status) status.textContent = qrEnabled
        ? (faces.length ? 'กำลังตรวจใบหน้าพร้อมกับสแกน QR Code' : 'กำลังค้นหาใบหน้า · สแกน QR Code ได้พร้อมกัน')
        : (faces.length ? 'กำลังตรวจใบหน้า' : 'กำลังค้นหาใบหน้า · หันหน้าเข้ากล้อง')
      const matchedIds = new Set()
      for (const face of overlayFaces) {
        const student = face.student
        if (!student) continue
        matchedIds.add(student.id)
        const previous = faceCandidates.get(student.id)
        const count = previous && now - previous.seenAt < 3500 ? previous.count + 1 : 1
        faceCandidates.set(student.id, { count, seenAt: now, student })
      }
      for (const [id, candidate] of faceCandidates) {
        if (!matchedIds.has(id) || now - candidate.seenAt >= 3500) faceCandidates.delete(id)
      }
      if (!isProcessingLeaveCheck) {
        const stable = overlayFaces.find(({ student }) => {
          if (!student) return false
          const candidate = faceCandidates.get(student.id)
          return candidate?.count >= 2 && now - (seenAt.get(student.id) || 0) >= 4500
        })
        if (stable) {
          seenAt.set(stable.student.id, now)
          if (status) status.textContent = `พบ ${stable.student.full_name} · กำลังตรวจสอบใบอนุญาต`
          void processLeaveCheck(stable.student.student_code)
        }
      }
    } catch (error) {
      if (active && status) status.textContent = `ตรวจจับใบหน้าไม่ได้ · ${error.message || 'ลองจัดแสงและหันหน้าตรง'}`
    } finally {
      busy = false
      if (active) timer = setTimeout(step, 900)
    }
  }
  void step()
}

const CAMERA_ICON_SM = `
  <svg aria-hidden="true" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14.5 4.5 13 3H8L6.5 4.5H4A2.5 2.5 0 0 0 1.5 7v10A2.5 2.5 0 0 0 4 19.5h16A2.5 2.5 0 0 0 22.5 17V7A2.5 2.5 0 0 0 20 4.5h-5.5Z"/>
    <circle cx="12" cy="12" r="4"/>
  </svg>
`

// ฟังก์ชันสังเคราะห์เสียงแจ้งเตือนความสำเร็จ (Success sound)
function playSuccessBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.type = 'sine'
    osc.frequency.setValueAtTime(880, ctx.currentTime) // A5 (เสียงสูงใส)
    gain.gain.setValueAtTime(0.1, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 0.15)
  } catch (e) {
    console.warn('Play audio failed:', e)
  }
}

// ฟังก์ชันสังเคราะห์เสียงแจ้งเตือนข้อผิดพลาด (Failure sound)
function playFailureBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.type = 'sawtooth' // เสียงหยักหยาบ
    osc.frequency.setValueAtTime(150, ctx.currentTime) // เสียงทุ้มต่ำเตือนภัย
    gain.gain.setValueAtTime(0.15, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 0.4)
  } catch (e) {
    console.warn('Play audio failed:', e)
  }
}

function pauseLeaveScannerForModal() {
  try {
    if (html5QrcodeScanner?.pause) html5QrcodeScanner.pause(true)
  } catch (err) {
    console.warn('Pause scanner error:', err)
  }
}

function resumeLeaveScannerAfterModal() {
  try {
    if (html5QrcodeScanner?.resume) html5QrcodeScanner.resume()
  } catch (err) {
    console.warn('Resume scanner error:', err)
  }
}

function closeLeaveScanModal({ resume = true } = {}) {
  const modal = document.getElementById('leave-scan-modal')
  if (modal) modal.remove()
  if (scannerTimerInterval) {
    clearInterval(scannerTimerInterval)
    scannerTimerInterval = null
  }
  isProcessingLeaveCheck = false
  if (resume) resumeLeaveScannerAfterModal()
}

function renderLeaveScanModal(contentHtml, { tone = 'indigo', maxWidth = 'max-w-md' } = {}) {
  document.getElementById('leave-scan-modal')?.remove()
  const toneClass = {
    indigo: 'border-indigo-100',
    emerald: 'border-emerald-100',
    red: 'border-red-100',
    amber: 'border-amber-100'
  }[tone] || 'border-gray-100'
  const modal = document.createElement('div')
  modal.id = 'leave-scan-modal'
  modal.className = 'fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/65 p-4 animate-fade'
  modal.innerHTML = `
    <div class="w-full ${maxWidth} max-h-[92vh] overflow-y-auto rounded-3xl bg-white border ${toneClass} shadow-2xl">
      ${contentHtml}
    </div>
  `
  document.body.appendChild(modal)
  return modal
}

function renderLeaveScanLoadingModal(studentCode) {
  renderLeaveScanModal(`
    <div class="p-6 text-center space-y-4">
      <div class="mx-auto w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center">
        <svg class="animate-spin h-6 w-6 text-indigo-500" viewBox="0 0 24 24" fill="none">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg>
      </div>
      <div>
        <h4 class="font-extrabold text-gray-800 text-lg">กำลังตรวจสอบใบอนุญาต</h4>
        <p class="text-xs text-gray-400 mt-1">รหัสนักเรียน <span class="font-mono font-bold text-gray-600">${_htmlEsc(studentCode)}</span></p>
      </div>
    </div>
  `)
}

async function renderLeaveScanNotFoundModal(studentCode) {
  let student = null
  try {
    student = await getStudentByCode(studentCode)
  } catch (err) {
    console.warn('getStudentByCode error:', err)
  }

  const modal = renderLeaveScanModal(`
    <div class="p-6 text-center space-y-5">
      <div class="mx-auto w-16 h-16 rounded-3xl bg-red-50 flex items-center justify-center text-4xl">🔴</div>
      <div class="space-y-1">
        <h4 class="font-extrabold text-red-700 text-lg">ไม่พบใบอนุญาตออกนอกห้องเรียน</h4>
        <p class="text-xs text-red-500 leading-relaxed">
          ${student
            ? `<strong>${_htmlEsc(student.full_name)}</strong> (<span class="font-mono">${_htmlEsc(studentCode)}</span>) ยังไม่ได้รับการอนุมัติ หรือเดินทางกลับเข้าห้องเรียนแล้ว`
            : `นักเรียนรหัส <strong class="font-mono text-sm">${_htmlEsc(studentCode)}</strong> ยังไม่ได้รับการอนุมัติ หรือเดินทางกลับเข้าห้องเรียนแล้ว`
          }
        </p>
      </div>
      ${student ? `
        <button id="btn-leave-scan-issue-new" type="button" class="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md transition">
          🚪 ออกใบอนุญาตใหม่ให้นักเรียนคนนี้
        </button>
      ` : ''}
      <button id="btn-leave-scan-next" type="button" class="w-full py-3 rounded-2xl bg-gray-900 hover:bg-gray-950 text-white text-xs font-bold shadow-md transition">
        สแกนใหม่
      </button>
    </div>
  `, { tone: 'red' })
  modal.querySelector('#btn-leave-scan-next')?.addEventListener('click', () => closeLeaveScanModal())
  modal.querySelector('#btn-leave-scan-issue-new')?.addEventListener('click', () => {
    closeLeaveScanModal({ resume: false })
    renderIssueLeaveByAnyTeacherModal(student)
  })
}

function renderIssueLeaveByAnyTeacherModal(student) {
  const REASONS = ['🚽 ไปห้องน้ำ', '💊 ไปห้องพยาบาล', '🏢 ไปฝ่ายปกครอง/ธุรการ', '✏️ อื่นๆ']
  const DURATIONS = [5, 10, 15, 30]
  let selectedReason = REASONS[0]
  let selectedDuration = 10

  const modal = renderLeaveScanModal(`
    <div class="p-5 sm:p-6 space-y-4">
      <div class="flex items-center justify-between border-b border-gray-100 pb-3">
        <h3 class="font-bold text-gray-800 text-sm">🚪 ออกใบอนุญาตออกนอกห้องเรียน</h3>
        <button id="btn-issue-leave-close" class="text-gray-400 hover:text-gray-700 text-lg">✕</button>
      </div>
      <div class="rounded-2xl border border-indigo-100 bg-indigo-50 px-3 py-2 text-[11px] text-indigo-700 leading-relaxed">
        ใช้สำหรับกรณีนักเรียนมาขอออกห้องกับครูท่านอื่นที่ไม่ใช่ครูผู้สอนคาบนี้ (เช่น ครูเวร) — จะไม่นับรวมในโควต้าจำนวนคนออกพร้อมกันของห้องเรียนใด แต่จะนับรวมในโควต้ารายสัปดาห์ของนักเรียนตามปกติ
      </div>

      <div class="flex items-center gap-3 bg-gray-50 p-3 rounded-2xl border border-gray-100">
        <div class="w-12 h-16 rounded-xl overflow-hidden bg-gray-150 border border-gray-250 flex-shrink-0">
          ${student.image_url
            ? `<img src="${_htmlEsc(student.image_url)}" class="w-full h-full object-cover" />`
            : `<div class="w-full h-full flex items-center justify-center text-xl font-bold text-gray-400 bg-gray-200">👤</div>`
          }
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">นักเรียนผู้ขออนุญาต</p>
          <h4 class="font-extrabold text-gray-800 text-sm truncate mt-0.5">${_htmlEsc(student.full_name)}</h4>
          <p class="text-[11px] text-gray-400 font-mono">${_htmlEsc(student.student_code)}</p>
        </div>
      </div>

      <div class="space-y-2">
        <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider">1. เหตุผลของการขออนุญาต</label>
        <div class="grid grid-cols-2 gap-2">
          ${REASONS.map((r, i) => `
            <button class="btn-issue-reason text-xs font-semibold px-3 py-2 border rounded-xl transition text-center
              ${i === 0 ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}"
              data-reason="${r}">${r}
            </button>
          `).join('')}
        </div>
        <input type="text" id="input-issue-custom-reason" class="hidden w-full border border-gray-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-indigo-500" placeholder="กรุณาระบุเหตุผลการขออนุญาต..." />
      </div>

      <div class="space-y-2">
        <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider">2. ระยะเวลาที่อนุญาต</label>
        <div class="grid grid-cols-5 gap-1.5">
          ${DURATIONS.map((d) => `
            <button class="btn-issue-duration text-[11px] font-semibold py-2 border rounded-xl transition text-center
              ${d === 10 ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}"
              data-duration="${d}">${d} น.
            </button>
          `).join('')}
          <button class="btn-issue-duration text-[11px] font-semibold py-2 border rounded-xl transition text-center bg-white text-gray-600 border-gray-200 hover:border-gray-400"
            data-duration="custom">ระบุเอง...
          </button>
        </div>
        <div id="div-issue-custom-duration" class="hidden flex items-center gap-2 mt-2">
          <input type="number" id="input-issue-custom-duration" min="1" max="180" class="flex-1 border border-gray-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-indigo-500" placeholder="ระบุนาที (เช่น 20)..." />
          <span class="text-xs text-gray-500 font-medium">นาที</span>
        </div>
      </div>

      <div class="space-y-2">
        <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider">3. รหัสครูผู้ออกใบอนุญาต</label>
        <input type="text" id="input-issuer-teacher-code" class="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm font-mono focus:outline-none focus:border-indigo-500" placeholder="กรอกรหัสครู 4 หลักของท่าน..." />
        <p class="text-[10px] text-gray-400">ใช้ยืนยันตัวตนครูผู้ออกใบอนุญาตจริง (ไม่จำเป็นต้องเป็นครูผู้สอนคาบนี้)</p>
      </div>

      <button id="btn-issue-leave-submit" class="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md transition-all">
        🚪 อนุมัติให้ออกนอกห้อง
      </button>
    </div>
  `, { tone: 'indigo', maxWidth: 'max-w-sm' })

  const customReasonInput = modal.querySelector('#input-issue-custom-reason')
  modal.querySelectorAll('.btn-issue-reason').forEach(btn => {
    btn.addEventListener('click', () => {
      modal.querySelectorAll('.btn-issue-reason').forEach(b => {
        b.className = 'btn-issue-reason text-xs font-semibold px-3 py-2 border rounded-xl bg-white text-gray-600 border-gray-200 hover:border-gray-400 text-center'
      })
      btn.className = 'btn-issue-reason text-xs font-semibold px-3 py-2 border rounded-xl bg-indigo-600 text-white border-indigo-600 text-center'
      selectedReason = btn.dataset.reason
      if (selectedReason === '✏️ อื่นๆ') {
        customReasonInput.classList.remove('hidden')
        customReasonInput.focus()
      } else {
        customReasonInput.classList.add('hidden')
      }
    })
  })

  const customDurationDiv = modal.querySelector('#div-issue-custom-duration')
  const customDurationInput = modal.querySelector('#input-issue-custom-duration')
  modal.querySelectorAll('.btn-issue-duration').forEach(btn => {
    btn.addEventListener('click', () => {
      modal.querySelectorAll('.btn-issue-duration').forEach(b => {
        b.className = 'btn-issue-duration text-[11px] font-semibold py-2 border rounded-xl bg-white text-gray-600 border-gray-200 hover:border-gray-400 text-center'
      })
      btn.className = 'btn-issue-duration text-[11px] font-semibold py-2 border rounded-xl bg-indigo-600 text-white border-indigo-600 text-center'
      const durValue = btn.dataset.duration
      if (durValue === 'custom') {
        customDurationDiv.classList.remove('hidden')
        customDurationInput.focus()
      } else {
        customDurationDiv.classList.add('hidden')
        selectedDuration = parseInt(durValue)
      }
    })
  })

  modal.querySelector('#btn-issue-leave-close').addEventListener('click', () => closeLeaveScanModal())

  const submitBtn = modal.querySelector('#btn-issue-leave-submit')
  submitBtn.addEventListener('click', async () => {
    if (submitBtn.disabled) return

    let reasonText = selectedReason
    if (selectedReason === '✏️ อื่นๆ') {
      reasonText = customReasonInput.value.trim()
      if (!reasonText) {
        showToast('กรุณาระบุเหตุผลในการขออนุญาต', 'warning')
        return
      }
    }

    let durationVal = selectedDuration
    const activeDurationBtn = modal.querySelector('.btn-issue-duration.bg-indigo-600')
    if (activeDurationBtn && activeDurationBtn.dataset.duration === 'custom') {
      const customMin = parseInt(customDurationInput.value.trim())
      if (isNaN(customMin) || customMin <= 0) {
        showToast('กรุณาระบุระยะเวลากรอกเป็นจำนวนนาทีที่ถูกต้อง (มากกว่า 0)', 'warning')
        return
      }
      durationVal = customMin
    }

    const teacherCode = modal.querySelector('#input-issuer-teacher-code').value.trim()
    if (!teacherCode) {
      showToast('กรุณากรอกรหัสครูผู้ออกใบอนุญาต', 'warning')
      return
    }

    try {
      submitBtn.disabled = true
      submitBtn.textContent = 'กำลังตรวจสอบรหัสครู...'
      submitBtn.classList.add('opacity-70', 'cursor-not-allowed')

      const issuingTeacher = await getTeacherByCode(teacherCode)
      if (!issuingTeacher) {
        showToast('ไม่พบรหัสครูนี้ในระบบ กรุณาตรวจสอบอีกครั้ง', 'error')
        submitBtn.disabled = false
        submitBtn.textContent = '🚪 อนุมัติให้ออกนอกห้อง'
        submitBtn.classList.remove('opacity-70', 'cursor-not-allowed')
        return
      }

      submitBtn.textContent = 'กำลังบันทึก...'
      await createLeavePermissionByAnyTeacher(student.id, issuingTeacher.id, reasonText, durationVal)
      playSuccessBeep()
      showToast(`ออกใบอนุญาตให้ ${student.full_name} เรียบร้อย โดย ${issuingTeacher.full_name}`, 'success')
      processLeaveCheck(student.student_code)
    } catch (err) {
      playFailureBeep()
      showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      submitBtn.disabled = false
      submitBtn.textContent = '🚪 อนุมัติให้ออกนอกห้อง'
      submitBtn.classList.remove('opacity-70', 'cursor-not-allowed')
    }
  })
}

function renderLeaveScanErrorModal(message) {
  const modal = renderLeaveScanModal(`
    <div class="p-6 text-center space-y-5">
      <div class="mx-auto w-16 h-16 rounded-3xl bg-red-50 flex items-center justify-center text-4xl">⚠️</div>
      <div class="space-y-1">
        <h4 class="font-extrabold text-red-700 text-lg">ตรวจสอบไม่สำเร็จ</h4>
        <p class="text-xs text-red-500 leading-relaxed">${_htmlEsc(message || 'เกิดข้อผิดพลาดในการดึงข้อมูลใบอนุญาต')}</p>
      </div>
      <button id="btn-leave-scan-next" type="button" class="w-full py-3 rounded-2xl bg-gray-900 hover:bg-gray-950 text-white text-xs font-bold shadow-md transition">
        สแกนใหม่
      </button>
    </div>
  `, { tone: 'red' })
  modal.querySelector('#btn-leave-scan-next')?.addEventListener('click', () => closeLeaveScanModal())
}

function renderLeaveScanSuccessReturnedModal(leave) {
  const modal = renderLeaveScanModal(`
    <div class="p-6 text-center space-y-5">
      <div class="mx-auto w-16 h-16 rounded-3xl bg-emerald-50 flex items-center justify-center text-4xl">🟢</div>
      <div class="space-y-1">
        <h4 class="font-extrabold text-emerald-700 text-lg">บันทึกส่งกลับห้องเรียบร้อย</h4>
        <p class="text-xs text-emerald-600 leading-relaxed">
          ${_htmlEsc(leave.students?.full_name || 'นักเรียน')} ได้กลับเข้าห้องเรียนแล้ว พร้อมสแกนคนถัดไป
        </p>
      </div>
      <button id="btn-leave-scan-next" type="button" class="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition">
        สแกนคนถัดไป
      </button>
    </div>
  `, { tone: 'emerald' })
  modal.querySelector('#btn-leave-scan-next')?.addEventListener('click', () => closeLeaveScanModal())
}

function renderLeaveScanPermitModal(leave) {
  const start = new Date(leave.created_at)
  const allowedMin = leave.allowed_duration

  if (scannerTimerInterval) clearInterval(scannerTimerInterval)

  const countdownState = () => {
    const countdown = formatLeaveCountdown(leave.created_at, allowedMin, new Date())
    const isOverdue = countdown.isOverdue
    return {
      countdown,
      statusTitle: isOverdue ? '🔴 เกินเวลาอนุญาต' : '🟢 อยู่ในเวลาอนุญาต',
      statusColorCls: isOverdue ? 'bg-red-50 border-red-200 text-red-700' : 'bg-emerald-50 border-emerald-200 text-emerald-700',
      timerCls: isOverdue
        ? `text-red-600 ${countdown.isBeyondLimit ? '' : 'animate-pulse'}`
        : 'text-emerald-600',
      tone: isOverdue ? 'red' : 'emerald'
    }
  }

  const initial = countdownState()
  const modal = renderLeaveScanModal(`
    <div class="p-5 sm:p-6 space-y-5">
      <div class="flex items-start justify-between gap-3 border-b border-gray-100 pb-4">
        <span id="leave-scan-status-badge" class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${initial.statusColorCls}">
          ${initial.statusTitle}
        </span>
        <div class="text-right">
          <span id="leave-scan-timer-label" class="text-xs text-gray-400 block">${initial.countdown.label}</span>
          <span id="leave-scan-timer-text" class="text-3xl font-black font-mono ${initial.timerCls}">${initial.countdown.timerText}</span>
        </div>
      </div>

      <div class="flex gap-4">
        <div class="w-20 h-24 rounded-2xl overflow-hidden bg-gray-100 border border-gray-100 flex-shrink-0 shadow-sm">
          ${leave.students?.image_url
            ? `<img src="${_htmlEsc(leave.students.image_url)}" class="w-full h-full object-cover" />`
            : `<div class="w-full h-full flex items-center justify-center text-2xl font-bold text-gray-400">👤</div>`
          }
        </div>
        <div class="min-w-0 flex-1 space-y-1">
          <p class="text-xs text-gray-400">ข้อมูลนักเรียน</p>
          <h4 class="font-extrabold text-gray-800 text-base truncate">${_htmlEsc(leave.students?.full_name || 'ไม่ระบุชื่อ')}</h4>
          <p class="text-xs text-gray-500 font-mono">${_htmlEsc(leave.students?.student_code || '-')}</p>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3 bg-gray-50 rounded-2xl p-4 text-xs">
        <div class="space-y-0.5">
          <span class="text-gray-400 block">ครูผู้อนุมัติ</span>
          <span class="font-bold text-gray-700 block truncate">${_htmlEsc(leave.teachers?.full_name || 'ไม่ระบุ')}</span>
        </div>
        <div class="space-y-0.5">
          <span class="text-gray-400 block">เหตุผล</span>
          <span class="font-bold text-gray-700 block truncate" title="${_htmlEsc(leave.reason)}">${_htmlEsc(leave.reason)}</span>
        </div>
        <div class="space-y-0.5">
          <span class="text-gray-400 block">เริ่มออก</span>
          <span class="font-bold text-gray-700 block">${start.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })} น.</span>
        </div>
        <div class="space-y-0.5">
          <span class="text-gray-400 block">ระยะเวลา</span>
          <span class="font-bold text-gray-700 block">${allowedMin} นาที</span>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button id="btn-inspector-return" type="button" class="py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition">
          ✅ บันทึกกลับเข้าห้อง
        </button>
        <button id="btn-leave-scan-next" type="button" class="py-3 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs transition">
          สแกนคนถัดไป
        </button>
      </div>
    </div>
  `, { tone: initial.tone })

  const updateTimer = () => {
    const state = countdownState()
    const badge = modal.querySelector('#leave-scan-status-badge')
    const label = modal.querySelector('#leave-scan-timer-label')
    const timer = modal.querySelector('#leave-scan-timer-text')
    if (badge) {
      badge.className = `inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${state.statusColorCls}`
      badge.textContent = state.statusTitle
    }
    if (label) label.textContent = state.countdown.label
    if (timer) {
      timer.className = `text-3xl font-black font-mono ${state.timerCls}`
      timer.textContent = state.countdown.timerText
    }
    if (state.countdown.isBeyondLimit && scannerTimerInterval) {
      clearInterval(scannerTimerInterval)
      scannerTimerInterval = null
    }
  }

  modal.querySelector('#btn-leave-scan-next')?.addEventListener('click', () => closeLeaveScanModal())
  modal.querySelector('#btn-inspector-return')?.addEventListener('click', async e => {
    const btn = e.currentTarget
    if (btn.disabled) return
    btn.disabled = true
    btn.textContent = 'กำลังบันทึก...'
    btn.classList.add('opacity-70', 'cursor-not-allowed')
    try {
      if (scannerTimerInterval) {
        clearInterval(scannerTimerInterval)
        scannerTimerInterval = null
      }
      await closeLeavePermission(leave.id, 'returned')
      showToast('บันทึกการส่งกลับเข้าห้องเรียบร้อย', 'success')
      renderLeaveScanSuccessReturnedModal(leave)
    } catch (err) {
      btn.disabled = false
      btn.textContent = '✅ บันทึกกลับเข้าห้อง'
      btn.classList.remove('opacity-70', 'cursor-not-allowed')
      showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
    }
  })

  updateTimer()
  scannerTimerInterval = setInterval(updateTimer, 1000)
}

export async function renderStudentLeaveScanner(teacher) {
  setActiveNav('student-leave-scanner')
  setTitle('ตรวจสอบใบอนุญาตออกนอกห้อง')
  
  // ล้างทรัพยากรเก่าที่ค้างอยู่ (ถ้ามี)
  cleanupLeaveScanner()
  
  setContent(`
    <div class="max-w-6xl mx-auto space-y-6 animate-fade pb-12">
      <div class="mb-4">
        <h3 class="text-lg font-bold text-gray-800">📋 ตรวจสอบใบอนุญาตออกนอกห้อง</h3>
        <p class="text-xs text-gray-400 mt-0.5">เปิดกล้องครั้งเดียว ระบบสแกน QR Code และตรวจจับใบหน้าให้พร้อมกันเพื่อตรวจสอบใบอนุญาต</p>
      </div>

      <div class="inline-flex flex-wrap gap-1.5 rounded-2xl bg-gray-100 p-1 border border-gray-200">
        <button id="leave-view-scan-tab" type="button"
          class="px-4 py-2 rounded-xl bg-white text-indigo-700 shadow-sm text-xs font-bold transition flex items-center gap-1.5">
          ${CAMERA_ICON_SM}
          <span>สแกนใบอนุญาต</span>
        </button>
        <button id="leave-view-monitor-tab" type="button"
          class="px-4 py-2 rounded-xl text-gray-500 hover:text-gray-700 text-xs font-bold transition">
          📊 ติดตามข้อมูล
        </button>
      </div>

      <div id="leave-scanner-panel" class="max-w-xl mx-auto space-y-6">
        <!-- สแกนเนอร์กล้อง & ค้นหาด้วยรหัส -->
        <div class="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm space-y-4">
        <div class="flex items-center justify-between">
          <label class="flex items-center gap-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider">
            ${CAMERA_ICON_SM}
            <span id="leave-camera-mode-label">กล้องสแกน QR Code และใบหน้า</span>
          </label>
          <div class="flex items-center gap-2">
            <button id="btn-toggle-scanner" class="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white rounded-2xl font-bold text-xs shadow-md transition-all flex items-center gap-1.5">
              ${CAMERA_ICON_SM}
              <span>เปิดกล้อง</span>
            </button>
            <button id="btn-switch-leave-camera" type="button" class="hidden px-3 py-2 border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 rounded-2xl font-bold text-xs transition disabled:opacity-50" aria-label="สลับกล้องหน้าและกล้องหลัง">
              สลับเป็นกล้องหน้า
            </button>
          </div>
        </div>

        <!-- กล่องแสดงภาพกล้อง -->
        <div class="relative aspect-square bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 max-w-sm mx-auto flex items-center justify-center shadow-inner">
          <div id="leave-camera-reader" class="w-full h-full rounded-2xl overflow-hidden"></div>
          
          <!-- Custom Square Viewfinder Overlay -->
          <div id="scanner-viewfinder" class="hidden absolute inset-0 pointer-events-none z-10 flex items-center justify-center overflow-hidden">
            <!-- Dark semi-transparent background -->
            <div class="absolute inset-0 bg-black/35"></div>
            <!-- Viewfinder Frame -->
            <div class="relative w-48 h-48 rounded-3xl border-2 border-white/20 bg-transparent shadow-[0_0_0_9999px_rgba(0,0,0,0.4)] flex items-center justify-center overflow-hidden">
              <!-- Neon Corner Brackets -->
              <div class="absolute top-0 left-0 w-5 h-5 border-t-[3px] border-l-[3px] border-indigo-400 rounded-tl-md"></div>
              <div class="absolute top-0 right-0 w-5 h-5 border-t-[3px] border-r-[3px] border-indigo-400 rounded-tr-md"></div>
              <div class="absolute bottom-0 left-0 w-5 h-5 border-b-[3px] border-l-[3px] border-indigo-400 rounded-bl-md"></div>
              <div class="absolute bottom-0 right-0 w-5 h-5 border-b-[3px] border-r-[3px] border-indigo-400 rounded-br-md"></div>
              <!-- Laser Sweeper Line -->
              <div class="w-full h-[2px] bg-indigo-400 opacity-90 absolute top-0 shadow-[0_0_8px_rgba(129,140,248,0.85)] animate-laser-move"></div>
            </div>
          </div>

          <div id="leave-face-overlays" class="hidden absolute inset-0 z-20 pointer-events-none"></div>
          <div id="leave-face-status" class="hidden absolute bottom-3 left-3 right-3 z-30 pointer-events-none rounded-xl bg-slate-950/75 px-3 py-2 text-center text-xs font-semibold text-white" aria-live="polite"></div>

          <div id="scanner-overlay" class="absolute inset-0 pointer-events-none flex items-center justify-center">
            <p id="scanner-placeholder-text" class="text-xs text-gray-400 text-center px-6">กดปุ่ม "เปิดกล้อง" หรือป้อนรหัสประจำตัวด้านล่างเพื่อตรวจสอบ</p>
          </div>
        </div>

        <style>
          @keyframes laser-sweep {
            0% { top: 0%; opacity: 0.3; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { top: 100%; opacity: 0.3; }
          }
          .animate-laser-move {
            animation: laser-sweep 2.8s infinite ease-in-out;
          }
        </style>

        <!-- ค้นหาแบบแมนนวล (ป้อนรหัส) -->
        <div class="pt-2 border-t border-gray-100 flex gap-2">
          <input type="text" id="input-search-student-code" class="flex-1 border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-indigo-500" placeholder="ป้อนรหัสประจำตัวนักเรียน..." />
          <button id="btn-search-leave-code" class="px-5 py-2 rounded-xl bg-gray-800 hover:bg-gray-900 text-white font-bold text-xs shadow-md transition-all">
            🔍 ตรวจสอบ
          </button>
        </div>
      </div>

      <!-- พื้นที่แสดงผลลัพธ์การตรวจสอบ -->
      <div id="leave-scan-result" class="hidden">
        <!-- จัดการแสดงผลด้วย _renderScanResult -->
      </div>
      </div>

      <div id="leave-monitor-panel" class="hidden">
        <div id="leave-monitor-widget"></div>
      </div>
    </div>
  `)

  // ผูก Event
  const searchInput = document.getElementById('input-search-student-code')
  const searchBtn = document.getElementById('btn-search-leave-code')
  const toggleScannerBtn = document.getElementById('btn-toggle-scanner')
  const switchCameraBtn = document.getElementById('btn-switch-leave-camera')
  const placeholderText = document.getElementById('scanner-placeholder-text')
  const scanTab = document.getElementById('leave-view-scan-tab')
  const monitorTab = document.getElementById('leave-view-monitor-tab')
  const scannerPanel = document.getElementById('leave-scanner-panel')
  const monitorPanel = document.getElementById('leave-monitor-panel')
  const monitorWidget = document.getElementById('leave-monitor-widget')

  let faceScanScope = null
  try {
    const config = await getSystemConfig()
    const academicYear = Number(config?.academicYear ?? config?.academic_year)
    const semester = Number(config?.semester)
    if (!Number.isInteger(academicYear) || !Number.isInteger(semester)) throw new Error('ไม่พบปีการศึกษา/ภาคเรียนปัจจุบัน')
    faceScanScope = { academicYear, semester }
  } catch (error) {
    showToast(getFriendlyErrorMessage(error), 'error')
  }

  searchBtn.addEventListener('click', () => {
    const code = searchInput.value.trim()
    if (!code) {
      showToast('กรุณากรอกรหัสนักเรียน', 'warning')
      return
    }
    processLeaveCheck(code)
  })

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const code = searchInput.value.trim()
      if (code) processLeaveCheck(code)
    }
  })

  let isScanning = false
  let cameraRestarting = false
  let cameraFacingMode = 'environment'
  const setMode = async (mode) => {
    const isMonitor = mode === 'monitor'
    scanTab.className = isMonitor
      ? 'px-4 py-2 rounded-xl text-gray-500 hover:text-gray-700 text-xs font-bold transition'
      : 'px-4 py-2 rounded-xl bg-white text-indigo-700 shadow-sm text-xs font-bold transition'
    monitorTab.className = isMonitor
      ? 'px-4 py-2 rounded-xl bg-white text-indigo-700 shadow-sm text-xs font-bold transition'
      : 'px-4 py-2 rounded-xl text-gray-500 hover:text-gray-700 text-xs font-bold transition'
    scannerPanel.classList.toggle('hidden', isMonitor)
    monitorPanel.classList.toggle('hidden', !isMonitor)
    if (isMonitor) {
      if (isScanning) await stopScanner()
      await renderLeaveMonitorWidget(monitorWidget, {
        title: '🚪 ติดตามใบอนุญาตออกนอกห้อง',
        subtitle: 'รายการที่ฉันเป็นผู้อนุญาต พร้อมแดชบอร์ดแนวโน้ม',
        teacherId: teacher.id,
        analyticsDays: 14,
        externalUrl: 'public-monitor.html'
      })
    }
  }
  scanTab.addEventListener('click', () => setMode('scan'))
  monitorTab.addEventListener('click', () => setMode('monitor'))

  toggleScannerBtn.addEventListener('click', async () => {
    if (isScanning) {
      await stopScanner()
    } else {
      await startScanner()
    }
  })

  switchCameraBtn.addEventListener('click', async () => {
    if (!isScanning || cameraRestarting) return
    if (isProcessingLeaveCheck) {
      showToast('รอให้ตรวจสอบรายการปัจจุบันเสร็จก่อน แล้วจึงสลับกล้องได้', 'warning')
      return
    }
    cameraRestarting = true
    switchCameraBtn.disabled = true
    const previousFacingMode = cameraFacingMode
    cameraFacingMode = previousFacingMode === 'environment' ? 'user' : 'environment'
    placeholderText.textContent = cameraFacingMode === 'user' ? 'กำลังเปิดกล้องหน้า…' : 'กำลังเปิดกล้องหลัง…'
    placeholderText.classList.remove('hidden')
    try {
      await stopScanner({ preserveSwitchControl: true })
      const started = await startScanner()
      if (!started) throw new Error('เปิดกล้องที่เลือกไม่สำเร็จ')
    } catch (error) {
      cameraFacingMode = previousFacingMode
      await stopScanner()
      const restored = await startScanner()
      showToast(restored ? 'สลับกล้องไม่สำเร็จ จึงกลับไปใช้กล้องเดิม' : getFriendlyErrorMessage(error), 'warning')
    } finally {
      cameraRestarting = false
      switchCameraBtn.disabled = false
    }
  })

  // เริ่มต้นสร้าง Scanner
  async function startScanner() {
    try {
      const qrEnabled = await isScanMethodEnabled('room_leave', 'qr')
      let faceEnabled = await isScanMethodEnabled('room_leave', 'face')
      if (!qrEnabled && !faceEnabled) throw new Error('ผู้ดูแลปิดทั้งการสแกน QR Code และใบหน้าสำหรับงานนี้ไว้')
      const modeLabel = document.getElementById('leave-camera-mode-label')
      const cameraLabel = cameraFacingMode === 'user' ? 'กล้องหน้า' : 'กล้องหลัง'
      if (modeLabel) modeLabel.textContent = `${qrEnabled && faceEnabled ? 'กล้องสแกน QR Code และใบหน้า' : qrEnabled ? 'กล้องสแกน QR Code' : 'กล้องสแกนใบหน้า'} · ${cameraLabel}`
      if (faceEnabled && !faceScanScope) {
        if (!qrEnabled) throw new Error('โหลดภาคเรียนปัจจุบันไม่สำเร็จ จึงเริ่มสแกนใบหน้าไม่ได้')
        faceEnabled = false
        showToast('ตรวจใบหน้าไม่ได้เพราะโหลดภาคเรียนปัจจุบันไม่สำเร็จ แต่ยังสแกน QR ได้', 'warning')
      }
      placeholderText.textContent = 'กำลังเตรียมกล้อง...'
      const viewfinder = document.getElementById('scanner-viewfinder')
      const reader = document.getElementById('leave-camera-reader')
      let video
      if (qrEnabled) {
        const Html5Qrcode = await loadHtml5QrcodeLib()
        html5QrcodeScanner = new Html5Qrcode('leave-camera-reader')
        await html5QrcodeScanner.start(
          { facingMode: cameraFacingMode },
          { fps: 25, aspectRatio: 1.0 },
          decodedText => processLeaveCheck(decodedText),
          () => {}
        )
        video = reader.querySelector('video')
        if (viewfinder) viewfinder.classList.toggle('hidden', faceEnabled)
      } else {
        video = document.createElement('video')
        video.autoplay = true
        video.playsInline = true
        video.muted = true
        video.className = 'h-full w-full object-cover'
        reader.replaceChildren(video)
        leaveFaceOnlyStream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: { facingMode: { ideal: cameraFacingMode }, width: { ideal: 960 }, height: { ideal: 720 } },
        })
        video.srcObject = leaveFaceOnlyStream
        await video.play()
      }
      if (faceEnabled && video) startLeaveFaceLoop(video, faceScanScope, { qrEnabled })
      else if (faceEnabled) showToast('เปิดกล้องแล้ว แต่ไม่พบภาพวิดีโอสำหรับตรวจใบหน้า', 'warning')

      isScanning = true
      toggleScannerBtn.innerHTML = `${CAMERA_ICON_SM}<span>ปิดกล้อง</span>`
      toggleScannerBtn.className = 'px-3.5 py-2 bg-red-500 hover:bg-red-600 active:scale-[0.98] text-white rounded-2xl font-bold text-xs shadow-md transition-all flex items-center gap-1.5'
      switchCameraBtn.textContent = cameraFacingMode === 'user' ? 'สลับเป็นกล้องหลัง' : 'สลับเป็นกล้องหน้า'
      switchCameraBtn.classList.remove('hidden')
      placeholderText.classList.add('hidden')
      return true
    } catch (err) {
      stopLeaveFaceLoop?.()
      leaveFaceOnlyStream?.getTracks?.().forEach(track => track.stop())
      leaveFaceOnlyStream = null
      if (html5QrcodeScanner) { try { await html5QrcodeScanner.stop() } catch {}; html5QrcodeScanner = null }
      console.error(err)
      showToast('ไม่สามารถเปิดใช้งานกล้องได้: ' + (getFriendlyErrorMessage(err)), 'error')
      placeholderText.textContent = 'ไม่สามารถเปิดกล้องได้: ' + (getFriendlyErrorMessage(err))
      isScanning = false
      toggleScannerBtn.innerHTML = `${CAMERA_ICON_SM}<span>เปิดกล้อง</span>`
      toggleScannerBtn.className = 'px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white rounded-2xl font-bold text-xs shadow-md transition-all flex items-center gap-1.5'
      switchCameraBtn.classList.add('hidden')
      return false
    }
  }

  async function stopScanner({ preserveSwitchControl = false } = {}) {
    stopLeaveFaceLoop?.()
    leaveFaceOnlyStream?.getTracks?.().forEach(track => track.stop())
    leaveFaceOnlyStream = null
    const scanner = html5QrcodeScanner
    html5QrcodeScanner = null
    if (scanner) {
      try { await scanner.stop() } catch (err) { console.warn('Stop scanner error:', err) }
      try { await scanner.clear() } catch (err) { console.warn('Clear scanner error:', err) }
    }
    isScanning = false
    if (!preserveSwitchControl) {
      toggleScannerBtn.innerHTML = `${CAMERA_ICON_SM}<span>เปิดกล้อง</span>`
      toggleScannerBtn.className = 'px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white rounded-2xl font-bold text-xs shadow-md transition-all flex items-center gap-1.5'
      switchCameraBtn.classList.add('hidden')
      placeholderText.textContent = 'กล้องถูกปิดใช้งานแล้ว'
      placeholderText.classList.remove('hidden')
      document.getElementById('scanner-viewfinder')?.classList.add('hidden')
    }
  }
}

// โหลดฐานข้อมูลสแกนเนอร์
async function loadHtml5QrcodeLib() {
  if (window.Html5Qrcode) return window.Html5Qrcode
  return new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = 'https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js'
    s.onload = () => resolve(window.Html5Qrcode)
    s.onerror = () => reject(new Error('ดาวน์โหลดตัวอ่านสแกนเนอร์ไม่สำเร็จ'))
    document.head.appendChild(s)
  })
}

// ฟังก์ชันดึงและประมวลผลการเช็คใบอนุญาต
async function processLeaveCheck(studentCode) {
  const resultDiv = document.getElementById('leave-scan-result')
  if (!resultDiv) return
  if (isProcessingLeaveCheck) return

  isProcessingLeaveCheck = true
  pauseLeaveScannerForModal()
  resultDiv.classList.add('hidden')
  resultDiv.innerHTML = ''
  renderLeaveScanLoadingModal(studentCode)

  try {
    const leave = await getActiveLeavePermission(studentCode)
    
    // ถ้าไม่พบประวัติใบอนุญาตที่กำลังทำงานอยู่
    if (!leave) {
      playFailureBeep()
      await renderLeaveScanNotFoundModal(studentCode)
      return
    }

    // สังเคราะห์เสียงความสำเร็จ
    playSuccessBeep()
    renderLeaveScanPermitModal(leave)

  } catch (err) {
    console.error(err)
    playFailureBeep()
    renderLeaveScanErrorModal(err.message || 'เกิดข้อผิดพลาดในการดึงข้อมูลใบอนุญาต')
  }
}

// ล้างการทำงานกล้องและเวลาเมื่อครูเปลี่ยนหน้าจอ
export function cleanupLeaveScanner() {
  document.getElementById('leave-scan-modal')?.remove()
  isProcessingLeaveCheck = false
  stopLeaveFaceLoop?.()
  leaveFaceOnlyStream?.getTracks?.().forEach(track => track.stop())
  leaveFaceOnlyStream = null

  if (scannerTimerInterval) {
    clearInterval(scannerTimerInterval)
    scannerTimerInterval = null
  }
  
  if (html5QrcodeScanner) {
    html5QrcodeScanner.stop().catch(() => {})
    html5QrcodeScanner = null
  }
}

// ผูกฟังก์ชันล้างค่ากับหน้าจอภายนอก
window.addEventListener('hashchange', cleanupLeaveScanner)
window._cleanupLeaveScanner = cleanupLeaveScanner
