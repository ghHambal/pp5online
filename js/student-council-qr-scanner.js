import { supabase } from './supabase.js'
import { getFriendlyErrorMessage } from './ui.js?v=10.22.1298'
import { startPrayerCamera } from './prayer-camera.js?v=10.22.1298'

export async function openStudentAttendanceQrScanner(student, { returnLabel = 'เรียบร้อย · กลับหน้าโปรไฟล์', onSuccess = null } = {}) {
  document.getElementById('student-attendance-checkin-modal')?.remove()
  const modal = document.createElement('div')
  modal.id = 'student-attendance-checkin-modal'
  modal.className = 'fixed inset-0 z-[320] flex items-center justify-center bg-slate-950/75 p-4'
  modal.innerHTML = `
    <section class="w-full max-w-md overflow-hidden rounded-3xl border border-[var(--line-soft,#f3f4f6)] bg-[var(--surface,#ffffff)] shadow-2xl">
      <header class="flex items-center justify-between gap-3 border-b border-[var(--line-soft,#f3f4f6)] px-5 py-4">
        <div class="min-w-0 text-left"><h3 class="text-base font-extrabold text-[var(--ink,#111827)]">สแกน QR เช็กชื่อ</h3>
          <p data-student-name class="mt-1 truncate text-sm text-[var(--muted,#4b5563)]"></p></div>
        <button type="button" data-close class="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-2xl text-[var(--muted,#6b7280)] hover:bg-[var(--surface-2,#f3f4f6)]" aria-label="ปิด">×</button>
      </header>
      <div data-scan-stage class="p-5 text-center">
        <div id="student-attendance-camera" class="mx-auto min-h-64 w-full overflow-hidden rounded-2xl bg-gray-950"></div>
        <p data-message role="status" aria-live="polite" class="mt-3 text-sm font-semibold text-[var(--ink-2,#374151)]">กำลังขอเปิดกล้อง...</p>
        <button type="button" data-retry class="mt-3 hidden min-h-11 w-full rounded-xl bg-[var(--primary,#047857)] px-4 text-sm font-bold text-white hover:opacity-95">ลองเปิดกล้องอีกครั้ง</button>
        <button type="button" data-close class="mt-3 min-h-11 w-full rounded-xl border border-[var(--line,#e5e7eb)] px-4 text-sm font-bold text-[var(--ink-2,#374151)] hover:bg-[var(--surface-2,#f9fafb)]">ปิดกล้อง</button>
      </div>
      <div data-result role="status" aria-live="assertive" class="hidden p-6 text-center">
        <div data-result-icon class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--ok-soft,#d1fae5)] text-5xl font-black text-[var(--ok,#065f46)]">✓</div>
        <h4 data-result-title class="mt-4 text-2xl font-extrabold text-[var(--ok,#064e3b)]">เช็กชื่อสำเร็จ</h4>
        <p data-result-message class="mt-2 text-sm leading-relaxed text-[var(--ink-2,#374151)]"></p>
        <p data-result-detail class="mt-3 rounded-xl bg-[var(--ok-soft,#ecfdf5)] px-4 py-3 text-sm font-semibold text-[var(--ok,#064e3b)]"></p>
        <button type="button" data-close data-return-btn class="mt-5 min-h-12 w-full rounded-xl bg-[var(--primary,#047857)] px-4 text-sm font-extrabold text-white hover:opacity-95">เรียบร้อย</button>
      </div>
    </div>`
  document.body.appendChild(modal)
  const returnBtn = modal.querySelector('[data-return-btn]')
  if (returnBtn) returnBtn.textContent = returnLabel
  const studentName = modal.querySelector('[data-student-name]')
  if (studentName) studentName.textContent = student?.full_name || 'สแกน QR ที่ครูแสดง'
  let scanner = null
  let submitted = false
  let closed = false
  const stopScanner = instance => {
    if (!instance) return
    try { Promise.resolve(instance.stop()).catch(() => {}) } catch {}
    try { instance.clear?.() } catch {}
  }
  const close = () => {
    if (closed) return
    closed = true
    const currentScanner = scanner
    scanner = null
    modal.remove()
    stopScanner(currentScanner)
  }
  modal.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', close))
  modal.addEventListener('click', event => { if (event.target === modal) close() })
  const showResult = data => {
    const stage = modal.querySelector('[data-scan-stage]')
    const result = modal.querySelector('[data-result]')
    const icon = modal.querySelector('[data-result-icon]')
    const title = modal.querySelector('[data-result-title]')
    const message = modal.querySelector('[data-result-message]')
    const detail = modal.querySelector('[data-result-detail]')
    const preserved = data?.status === 'status_preserved'
    const alreadyChecked = data?.status === 'already_checked_in'
    const dutyCheckin = data?.duty_type && ['assembly', 'dhuhr', 'asr'].includes(data.duty_type)
    const activityCheckin = Boolean(data?.activity_id)
    if (stage) stage.classList.add('hidden')
    if (result) result.classList.remove('hidden')
    if (preserved) {
      icon.className = 'mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--gold-soft,#fef3c7)] text-5xl font-black text-[var(--gold-ink,#92400e)]'
      icon.textContent = '✓'
      title.className = 'mt-4 text-2xl font-extrabold text-[var(--gold-ink,#78350f)]'
      title.textContent = dutyCheckin ? 'รับการเช็คอินแล้ว' : activityCheckin ? 'รับการเช็คชื่อกิจกรรมแล้ว' : 'รับการสแกนแล้ว'
      message.textContent = dutyCheckin
        ? `ระบบคงสถานะเวรเดิมที่ผู้ดูแลบันทึกไว้ (${data.attendance_status || 'มีสถานะแล้ว'})`
        : activityCheckin ? 'ระบบบันทึกการเข้าร่วมกิจกรรมนี้ไว้แล้ว' : 'ระบบคงสถานะเช็กชื่อเดิมที่ครูกำหนดไว้ ไม่ได้เปลี่ยนเป็น “มาเรียน”'
      detail.className = 'mt-3 rounded-xl bg-[var(--gold-soft,#fffbeb)] px-4 py-3 text-sm font-semibold text-[var(--gold-ink,#78350f)]'
    } else {
      icon.className = 'mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--ok-soft,#d1fae5)] text-5xl font-black text-[var(--ok,#065f46)]'
      title.className = 'mt-4 text-2xl font-extrabold text-[var(--ok,#064e3b)]'
      title.textContent = dutyCheckin
        ? (alreadyChecked ? 'เช็คอินเวรแล้ว' : 'เช็คอินเวรสำเร็จ')
        : activityCheckin ? (alreadyChecked ? 'เช็คชื่อกิจกรรมแล้ว' : 'เช็คชื่อกิจกรรมสำเร็จ')
          : (alreadyChecked ? 'เช็กชื่อเรียบร้อยแล้ว' : 'เช็กชื่อสำเร็จ')
      message.textContent = dutyCheckin
        ? (alreadyChecked ? 'ระบบบันทึกการปฏิบัติงานของคุณไว้แล้ว' : 'ระบบบันทึกสถานะมาปฏิบัติงานของคุณเรียบร้อยแล้ว')
        : activityCheckin ? (alreadyChecked ? 'ระบบบันทึกการเข้าร่วมกิจกรรมของคุณไว้แล้ว' : 'ระบบบันทึกการเข้าร่วมกิจกรรมของคุณเรียบร้อยแล้ว')
          : (alreadyChecked ? 'ระบบบันทึกชื่อของคุณไว้แล้ว' : 'ระบบบันทึกสถานะมาเรียนของคุณเรียบร้อยแล้ว')
      detail.className = 'mt-3 rounded-xl bg-[var(--ok-soft,#ecfdf5)] px-4 py-3 text-sm font-semibold text-[var(--ok,#064e3b)]'
    }
    if (dutyCheckin) {
      const dutyLabels = { assembly: 'กิจกรรมเข้าแถว', dhuhr: 'เวรช่วงละหมาดดุฮรี', asr: 'เวรช่วงละหมาดอัศรี' }
      const date = data.duty_date ? new Date(`${data.duty_date}T00:00:00`) : null
      detail.textContent = [dutyLabels[data.duty_type], date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' }) : ''].filter(Boolean).join(' · ')
      return
    }
    if (activityCheckin) {
      const date = data.activity_date ? new Date(`${data.activity_date}T00:00:00`) : null
      detail.textContent = [data.activity_title, date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' }) : ''].filter(Boolean).join(' · ')
      return
    }
    const periodCount = Array.isArray(data?.session_numbers) ? data.session_numbers.length : 0
    const className = String(data?.class_name ?? '').trim()
    detail.textContent = [className, periodCount ? `บันทึก ${periodCount} คาบ` : 'บันทึกการเช็กชื่อแล้ว'].filter(Boolean).join(' · ')
  }

  const handleDecoded = async decodedText => {
    if (submitted || closed) return
    const decoded = String(decodedText ?? '').trim()
    const attendanceMatch = decoded.match(/^PP5ATT:([0-9a-f-]{36})$/i)
    const dutyMatch = decoded.match(/^PP5CDUTY:([0-9a-f-]{36})$/i)
    const activityMatch = decoded.match(/^PP5CACT:([0-9a-f-]{36})$/i)
    const message = modal.querySelector('[data-message]')
    if (!attendanceMatch && !dutyMatch && !activityMatch) {
      if (message) message.textContent = 'QR นี้ไม่ใช่ QR เช็กชื่อหรือเช็คอินเวร/กิจกรรมของ ปพ.5 กรุณาสแกน QR ที่ผู้ดูแลแสดง'
      return
    }
    submitted = true
    if (message) message.textContent = 'สแกนแล้ว · กำลังบันทึกการเช็คอิน...'
    const currentScanner = scanner
    scanner = null
    stopScanner(currentScanner)
    try {
      const { data, error } = activityMatch
        ? await supabase.rpc('submit_council_activity_qr_checkin', { p_token: activityMatch[1] })
        : dutyMatch
          ? await supabase.rpc('submit_council_daily_duty_qr_checkin', { p_token: dutyMatch[1] })
          : await supabase.rpc('submit_attendance_qr_checkin', { p_token: attendanceMatch[1] })
      if (error) throw error
      if (typeof onSuccess === 'function') onSuccess(data)
      if (!closed) showResult(data)
    } catch (err) {
      submitted = false
      if (closed) return
      if (message) message.textContent = 'เช็กชื่อไม่สำเร็จ: ' + getFriendlyErrorMessage(err)
      modal.querySelector('[data-retry]')?.classList.remove('hidden')
    }
  }

  const startScanner = async () => {
    if (closed || submitted) return
    const message = modal.querySelector('[data-message]')
    const retry = modal.querySelector('[data-retry]')
    if (message) message.textContent = 'กำลังขอเปิดกล้อง...'
    retry?.classList.add('hidden')
    try {
      const startedScanner = await startPrayerCamera('student-attendance-camera', handleDecoded)
      if (closed || submitted) stopScanner(startedScanner)
      else {
        scanner = startedScanner
        if (message) message.textContent = 'เปิดกล้องแล้ว · เล็งไปที่ QR เช็กชื่อ เวร หรือกิจกรรมที่ผู้ดูแลแสดง'
      }
    } catch (err) {
      if (closed) return
      if (message) message.textContent = 'เปิดกล้องไม่สำเร็จ: ' + getFriendlyErrorMessage(err)
      retry?.classList.remove('hidden')
    }
  }
  modal.querySelector('[data-retry]')?.addEventListener('click', startScanner)
  await startScanner()
}
