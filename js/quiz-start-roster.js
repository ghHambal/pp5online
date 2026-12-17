import { getClassStudents, getAttendanceByDate } from './api.js'
import { showToast, getFriendlyErrorMessage } from './ui.js'
import { _htmlEsc } from './teacher-views-utils.js'

const todayInBangkok = () => new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit',
}).format(new Date())

export async function openQuizStartRosterPicker(quiz, providedStudents = null) {
  document.getElementById('quiz-start-roster-modal')?.remove()
  const returnFocusTo = document.activeElement
  const modal = document.createElement('div')
  modal.id = 'quiz-start-roster-modal'
  modal.className = 'quiz-makeup-overlay'
  modal.setAttribute('role', 'dialog')
  modal.setAttribute('aria-modal', 'true')
  modal.setAttribute('aria-labelledby', 'quiz-start-roster-title')
  modal.innerHTML = `
    <section class="qm-dialog">
      <header class="qm-header">
        <div class="qm-heading">
          <svg class="qm-heading-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 5.5h8M8 9h8m-8 3.5h5M5.5 3.5h13A1.5 1.5 0 0 1 20 5v15l-4-2.5L12 20l-4-2.5L4 20V5a1.5 1.5 0 0 1 1.5-1.5Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <div class="qm-heading-copy"><h2 id="quiz-start-roster-title">เลือกนักเรียนเข้าสอบ</h2>
            <p class="quiz-makeup-subtitle">${_htmlEsc(quiz.title)}<span>เอาเครื่องหมายออกจากผู้ที่ไม่เข้าสอบ</span></p></div>
        </div>
        <button type="button" data-close class="qm-icon-button" aria-label="ปิดหน้าต่าง"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
      </header>
      <div class="qm-body">
        <div class="qm-notice" role="note"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 8v4m0 4h.01M10.3 3.9 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3l-7.5-13.1a2 2 0 0 0-3.4 0Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg><p>เลือกได้ว่าจะเปิดสอบให้ทั้งห้อง เฉพาะผู้ที่มีสถานะมาเรียนวันนี้ หรือกำหนดรายชื่อเอง รายชื่อที่ไม่เลือกจะเริ่มสอบไม่ได้</p></div>
        <div class="quiz-start-roster-modes" role="group" aria-label="กลุ่มนักเรียนเข้าสอบ">
          <button type="button" class="qm-secondary-button" data-mode="all" aria-pressed="true">👥 ทั้งห้อง</button>
          <button type="button" class="qm-secondary-button" data-mode="today" aria-pressed="false">✅ มาเรียนวันนี้</button>
          <button type="button" class="qm-secondary-button" data-mode="custom" aria-pressed="false">☑️ เลือกรายคน</button>
        </div>
        <div class="qm-settings"><div class="qm-settings-copy"><span class="qm-settings-label">รายชื่อนักเรียน</span><span id="quiz-start-roster-help" class="qm-settings-help">ทุกคนในห้องถูกเลือก</span></div>
          <button type="button" id="quiz-start-roster-toggle-all" class="qm-select-all" aria-pressed="true">ยกเลิกทั้งหมด</button></div>
        <section class="qm-roster" aria-labelledby="quiz-start-roster-list-title">
          <div class="qm-roster-heading"><div><h3 id="quiz-start-roster-list-title">ตรวจรายชื่อก่อนเริ่มสอบ</h3><p id="quiz-start-roster-count" class="qm-roster-count" aria-live="polite">กำลังโหลดรายชื่อ</p></div></div>
          <label class="qm-search-wrap" for="quiz-start-roster-search"><span class="qm-visually-hidden">ค้นหานักเรียน</span><input id="quiz-start-roster-search" type="search" placeholder="ค้นหาชื่อหรือเลขประจำตัว" autocomplete="off" /></label>
          <div id="quiz-start-roster-list" class="qm-roster-list" aria-live="polite" aria-busy="true"><div class="qm-list-state"><span class="qm-loader" aria-hidden="true"></span><span>กำลังโหลดรายชื่อนักเรียน</span></div></div>
        </section>
      </div>
      <footer class="qm-footer"><span class="qm-footer-summary"><strong id="quiz-start-roster-selected">กำลังโหลดรายชื่อ</strong><span id="quiz-start-roster-subtitle">ตรวจสอบรายชื่อก่อนเปิดสอบ</span></span>
        <div class="qm-footer-actions"><button type="button" data-close class="qm-cancel-button">ยกเลิก</button><button id="quiz-start-roster-submit" type="button" class="qm-submit-button" disabled><span class="qm-submit-label">เริ่มสอบ</span><span class="qm-submit-loader" aria-hidden="true"></span></button></div>
      </footer>
    </section>`
  document.body.appendChild(modal)

  let resolveResult
  const resultPromise = new Promise(resolve => { resolveResult = resolve })
  const close = value => {
    if (!modal.isConnected) return
    modal.remove()
    if (returnFocusTo?.isConnected) returnFocusTo.focus()
    resolveResult(value)
  }
  modal.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => close(null)))
  modal.addEventListener('click', event => { if (event.target === modal) close(null) })
  modal.addEventListener('keydown', event => {
    if (event.key === 'Escape') { close(null); return }
    if (event.key !== 'Tab') return
    const focusable = [...modal.querySelectorAll('button:not(:disabled), input:not(:disabled)')]
    const first = focusable[0]
    const last = focusable.at(-1)
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
  })

  const list = modal.querySelector('#quiz-start-roster-list')
  const submit = modal.querySelector('#quiz-start-roster-submit')
  const toggleAll = modal.querySelector('#quiz-start-roster-toggle-all')
  const selectedIds = new Set()
  let students = []
  let presentIds = new Set()
  let mode = 'all'
  let rosterError = ''
  let saving = false

  const update = () => {
    const count = mode === 'all' ? students.length : selectedIds.size
    modal.querySelector('#quiz-start-roster-count').textContent = `${students.length} คนในห้อง · ${presentIds.size} คนมาเรียนวันนี้`
    modal.querySelector('#quiz-start-roster-selected').textContent = count ? `จะเปิดสอบให้ ${count} คน` : 'ยังไม่ได้เลือกนักเรียน'
    modal.querySelector('#quiz-start-roster-subtitle').textContent = mode === 'today' ? 'นับสถานะมาเรียนหรือมาสายของวันนี้' : mode === 'all' ? 'นักเรียนทุกคนในห้องเข้าสอบได้' : 'เอาเครื่องหมายออกจากผู้ที่ไม่เข้าสอบ'
    modal.querySelector('#quiz-start-roster-help').textContent = mode === 'today'
      ? `เลือกผู้มีสถานะมาเรียนหรือมาสายวันนี้ ${presentIds.size} คน`
      : mode === 'all' ? 'ทุกคนในห้องถูกเลือก' : `เลือกแล้ว ${selectedIds.size} จาก ${students.length} คน`
    submit.disabled = saving || students.length === 0 || count === 0 || Boolean(rosterError)
    toggleAll.disabled = saving || students.length === 0
    const allSelected = students.length > 0 && selectedIds.size === students.length
    toggleAll.setAttribute('aria-pressed', String(allSelected))
    toggleAll.textContent = allSelected ? 'ยกเลิกทั้งหมด' : 'เลือกทั้งหมด'
    modal.querySelectorAll('[data-mode]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)))
  }

  const renderStudents = () => {
    if (rosterError) {
      list.innerHTML = `<div class="qm-list-state qm-list-error">${_htmlEsc(rosterError)}</div>`
      list.setAttribute('aria-busy', 'false')
      update()
      return
    }
    const search = modal.querySelector('#quiz-start-roster-search').value.trim().toLocaleLowerCase()
    const rows = students.filter(student => !search || `${student.full_name ?? ''} ${student.student_code ?? ''}`.toLocaleLowerCase().includes(search)).map(student => {
      const id = Number(student.id)
      const selected = selectedIds.has(id)
      const imageUrl = student.image_url ?? student.photo_url
      const avatar = imageUrl
        ? `<span class="qm-avatar"><img src="${_htmlEsc(imageUrl)}" alt="" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'"/><svg class="qm-avatar-fallback" style="display:none" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="3.5" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 20c.6-3.4 3.5-5.5 7.5-5.5s6.9 2.1 7.5 5.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></span>`
        : `<span class="qm-avatar"><svg class="qm-avatar-fallback" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="3.5" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 20c.6-3.4 3.5-5.5 7.5-5.5s6.9 2.1 7.5 5.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></span>`
      const attended = presentIds.has(id)
      return `<button type="button" class="qm-student-row" data-student-id="${id}" aria-pressed="${selected}" aria-label="${_htmlEsc(student.full_name ?? 'ไม่ระบุชื่อ')}, เลขประจำตัว ${_htmlEsc(student.student_code ?? '')}, ${attended ? 'มาเรียนวันนี้' : 'ไม่มีสถานะมาเรียนวันนี้'}, ${selected ? 'เลือกเข้าสอบ' : 'ไม่เลือกเข้าสอบ'}">${avatar}<span class="qm-student-copy"><span class="qm-student-name">${_htmlEsc(student.full_name ?? 'ไม่ระบุชื่อ')}</span><span class="qm-student-code">${_htmlEsc(student.student_code ?? '')}${attended ? ' · มาเรียนวันนี้' : ''}</span></span><span class="qm-student-state"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m4.5 10.2 3.4 3.4 7.6-7.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${selected ? 'เข้าสอบ' : 'ไม่เข้าสอบ'}</span></span></button>`
    })
    list.innerHTML = rows.length ? rows.join('') : `<div class="qm-list-state">${students.length ? 'ไม่พบรายชื่อนักเรียนที่ตรงกับคำค้น' : 'ห้องนี้ยังไม่มีรายชื่อนักเรียน'}</div>`
    list.setAttribute('aria-busy', 'false')
    list.querySelectorAll('.qm-student-row').forEach(row => row.addEventListener('click', () => {
      const id = Number(row.dataset.studentId)
      mode = 'custom'
      if (selectedIds.has(id)) selectedIds.delete(id)
      else selectedIds.add(id)
      renderStudents()
      list.querySelector(`[data-student-id="${id}"]`)?.focus()
    }))
    update()
  }

  modal.querySelectorAll('[data-mode]').forEach(button => button.addEventListener('click', () => {
    mode = button.dataset.mode
    if (mode === 'all') students.forEach(student => selectedIds.add(Number(student.id)))
    if (mode === 'today') {
      selectedIds.clear()
      presentIds.forEach(id => selectedIds.add(id))
    }
    if (mode === 'custom' && selectedIds.size === 0) students.forEach(student => selectedIds.add(Number(student.id)))
    renderStudents()
  }))
  toggleAll.addEventListener('click', () => {
    mode = 'custom'
    if (students.length && selectedIds.size === students.length) selectedIds.clear()
    else students.forEach(student => selectedIds.add(Number(student.id)))
    renderStudents()
  })
  modal.querySelector('#quiz-start-roster-search').addEventListener('input', renderStudents)
  modal.querySelector('#quiz-start-roster-search').focus()

  try {
    students = providedStudents ?? await getClassStudents(quiz.class_id)
    try {
      const attendance = await getAttendanceByDate(quiz.class_id, todayInBangkok())
      presentIds = new Set((attendance ?? [])
        .filter(row => ['present', 'late'].includes(String(row.status ?? '').toLowerCase()))
        .map(row => Number(row.student_id)))
    } catch (attendanceError) {
      showToast(`โหลดเช็คชื่อวันนี้ไม่สำเร็จ: ${getFriendlyErrorMessage(attendanceError)} — ยังเลือกนักเรียนเองได้`, 'warning')
    }
    students.forEach(student => selectedIds.add(Number(student.id)))
    list.setAttribute('aria-busy', 'false')
    renderStudents()
  } catch (error) {
    rosterError = `โหลดข้อมูลนักเรียนหรือเช็คชื่อวันนี้ไม่สำเร็จ: ${getFriendlyErrorMessage(error)}`
    list.setAttribute('aria-busy', 'false')
    renderStudents()
    showToast(rosterError, 'error')
  }

  submit.addEventListener('click', async () => {
    if (submit.disabled) return
    saving = true
    submit.classList.add('is-loading')
    submit.querySelector('.qm-submit-label').textContent = 'กำลังเริ่มสอบ'
    update()
    const result = mode === 'all' ? { studentIds: null, studentCount: students.length } : { studentIds: [...selectedIds], studentCount: selectedIds.size }
    close(result)
  })

  return resultPromise
}
