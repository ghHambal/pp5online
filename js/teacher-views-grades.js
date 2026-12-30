import { getClassScoreRounding, saveClassScoreRounding } from './api.js'
import { isBonus, isGradeColumn, normalizeRounding, scoreForGrade, sortScoreColumns } from './score-display.js'
import {
  getScoreColumns, createScoreColumn, updateScoreColumn, deleteScoreColumn,
  updateColumnSortOrders,
  getStudentScores, saveStudentScore, saveStudentScoreFormula, getSystemConfig, getAcademicTerms, getMyClasses,
  detectAssignmentKind, getSheetColumnOptionsForTypes,
  getClassStudents, getLifeSkillColumns, fillPrayerScoresForReligionClass, getVocationalMoralScores,
  syncAutoAttendanceScoreColumns, setColumnAutoAttendanceSync,
  getReadingScoreColumns, getReadingScores,
  getTeacherExamRequests, updateExamResult, reviewExamRequest,
  updateClassStudentSpecialResult, exportClassGradesToGradeOnline,
  applyScoreOverride,
} from './api.js'
import { getRegradeConfig, isLiveGradeSubmitWindowOpen, submitClassGradesToRegrade } from './regrade-api.js'
import { showToast, getFriendlyErrorMessage } from './ui.js'
import { supabase } from './supabase.js'
import { renderScoreColumns, evalFormula, assignBonusVars } from './teacher-score-columns.js'
import { openScoreScanner } from './score-qr-scanner.js'
import { publishGradebookUpdate, subscribeGradebookUpdates } from './gradebook-sync.js'
import { downloadGradeOnlineXlsx } from './gradeonline-xlsx.js'
import { isLifeSkillGroup } from './skill-groups.js'
import {
  VOCATIONAL_MORAL_COLUMNS, VOCATIONAL_COURSE_MAX, VOCATIONAL_MORAL_MAX,
  formatMoralPoints, vocationalCoursePoints, vocationalMoralApplies, vocationalMoralTotal, vocationalMoralVisible,
} from './vocational-moral.js'
import {
  setContent, setTitle, setActiveNav, _htmlEsc, _fmtDate, _readingGrade, applyReadingGradesFromConfig,
} from './teacher-views-utils.js'

export async function renderGrades(teacher) {
  setActiveNav('grades')
  setTitle('บันทึกคะแนน', 'scores')
  setContent(`<div class="flex justify-center py-20 text-gray-400">
    <svg class="animate-spin h-6 w-6 mr-3 text-indigo-400" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg> กำลังโหลดรายการห้องเรียน...</div>`)
  if (!teacher?.id) {
    setContent(`<div class="text-center py-20 text-gray-400"><p class="text-5xl mb-4">⚠️</p><p>ไม่พบข้อมูลครู กรุณาลองรีเฟรชหน้าใหม่</p></div>`)
    return
  }
  try {
    const [classes, cfg, terms] = await Promise.all([
      getMyClasses(teacher.id),
      getSystemConfig().catch(() => ({})),
      getAcademicTerms().catch(() => []),
    ])
    const currentYear = parseInt(cfg.academicYear ?? cfg.academic_year ?? 2568)
    const currentSemester = parseInt(cfg.semester ?? 1)
    const termKey = c => `${c.academic_year != null && Number.isFinite(+c.academic_year) ? +c.academic_year : currentYear}:${c.semester != null && Number.isFinite(+c.semester) ? +c.semester : currentSemester}`
    const termLabel = key => {
      const [year, semester] = key.split(':')
      return `ภาคเรียนที่ ${semester}/${year}`
    }
    const currentKey = `${currentYear}:${currentSemester}`
    const knownTermKeys = (terms ?? []).map(t => `${t.academic_year}:${t.semester}`)
    const termKeys = [...new Set([currentKey, ...knownTermKeys, ...classes.map(termKey)])].sort((a, b) => {
      if (a === currentKey) return -1
      if (b === currentKey) return 1
      return b.localeCompare(a, undefined, { numeric: true })
    })
    const savedTermKey = localStorage.getItem(`pp5_teacher_grade_term_${teacher.id}`)
    const initialTermKey = termKeys.includes(savedTermKey) ? savedTermKey : currentKey

    const renderTermClasses = selectedKey => {
      const selectedClasses = classes.filter(c => termKey(c) === selectedKey)
      const isHistory = selectedKey !== currentKey
      const list = document.getElementById('grade-history-class-list')
      if (!list) return
      list.innerHTML = selectedClasses.length ? selectedClasses.map(c => `
        <article class="rounded-2xl border ${isHistory ? 'border-amber-200 bg-amber-50/30' : 'border-gray-100 bg-white'} p-4 shadow-sm flex items-center justify-between gap-3">
          <div class="min-w-0">
            <p class="text-xs text-gray-400 font-mono">${_htmlEsc(c.master_subjects?.subject_code ?? '—')} · ${_htmlEsc(termLabel(selectedKey))}</p>
            <h3 class="font-bold text-gray-800 truncate mt-1">${_htmlEsc(c.master_subjects?.subject_name ?? '—')}</h3>
            <p class="text-sm text-gray-500 truncate">ห้อง ${_htmlEsc(c.class_name ?? '—')}</p>
          </div>
          <div class="flex gap-2 flex-shrink-0">
            <button class="grade-history-open px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold" data-class-id="${c.id}">📝 คะแนน</button>
            <button class="grade-history-pp5 px-3 py-2 rounded-xl border border-violet-200 text-violet-700 hover:bg-violet-50 text-xs font-semibold" data-class-id="${c.id}">📄 ปพ.5</button>
          </div>
        </article>`).join('') : `<div class="rounded-2xl border border-dashed border-gray-200 p-10 text-center text-sm text-gray-400">ภาคเรียนนี้ยังไม่มีห้องเรียน</div>`

      list.querySelectorAll('.grade-history-open').forEach(btn => btn.addEventListener('click', () => {
        const cls = classes.find(c => c.id === Number(btn.dataset.classId))
        if (!cls) return
        window._backToClasses = () => renderGrades(teacher)
        renderGradesGrid(teacher, cls)
      }))
      list.querySelectorAll('.grade-history-pp5').forEach(btn => btn.addEventListener('click', async () => {
        const classId = Number(btn.dataset.classId)
        const { openPP5Doc } = await import('./pp5-doc.js')
        await openPP5Doc(classId)
      }))
    }

    setContent(`<div class="animate-fade space-y-4">
      <div class="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div><h2 class="font-bold text-indigo-900">📝 บันทึกคะแนน</h2><p class="text-xs text-indigo-600 mt-1">เลือกภาคเรียนเพื่อเปิดคะแนนและเอกสาร ปพ.5 ของภาคเรียนนั้น</p></div>
          <label class="flex items-center gap-2 text-xs font-semibold text-indigo-700 whitespace-nowrap">
            <span>กำลังดู</span>
            <select id="grade-history-term" class="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm font-semibold text-indigo-700">
              ${termKeys.map(key => `<option value="${_htmlEsc(key)}" ${key === initialTermKey ? 'selected' : ''}>${_htmlEsc(termLabel(key))}${key === currentKey ? ' (ปัจจุบัน)' : ' (ย้อนหลัง)'}</option>`).join('')}
            </select>
          </label>
        </div>
      </div>
      <div id="grade-history-note" class="text-xs text-gray-500"></div>
      <div id="grade-history-class-list" class="space-y-3"></div>
    </div>`)
    const termSelect = document.getElementById('grade-history-term')
    const renderSelected = () => {
      const selectedKey = termSelect.value
      const note = document.getElementById('grade-history-note')
      if (note) note.textContent = selectedKey === currentKey
        ? 'แสดงห้องเรียนของภาคเรียนปัจจุบัน'
        : 'โหมดข้อมูลย้อนหลัง: แก้ไขคะแนน ร เป็น 0 ได้ และเปิด/ดาวน์โหลด ปพ.5 ของภาคเรียนเดิมได้ โดยไม่ปะปนกับภาคเรียนปัจจุบัน'
      renderTermClasses(selectedKey)
    }
    termSelect.addEventListener('change', () => {
      localStorage.setItem(`pp5_teacher_grade_term_${teacher.id}`, termSelect.value)
      renderSelected()
    })
    termSelect.value = initialTermKey
    renderSelected()
  } catch (err) {
    console.error('[renderGrades] โหลดรายการห้องเรียนไม่สำเร็จ', err)
    setContent(`<div class="text-center py-20 text-red-400"><p class="text-4xl mb-3">⚠️</p><p>โหลดรายการห้องเรียนไม่สำเร็จ</p></div>`)
  }
}

let _gradebookSyncCleanup = null

// ─── Grade Book Grid ──────────────────────────────────────────────────────────
// คำนวณเกรด จากเปอร์เซ็นต์
function _pctToGrade(pct) {
  if (pct >= 80) return 4.0
  if (pct >= 75) return 3.5
  if (pct >= 70) return 3.0
  if (pct >= 65) return 2.5
  if (pct >= 60) return 2.0
  if (pct >= 55) return 1.5
  if (pct >= 50) return 1.0
  return 0
}
// คะแนนคุณลักษณะจากเกรด
function _gradeToKhuna(grade) {
  if (grade >= 3.5) return { label: 'ดีเยี่ยม', cls: 'text-emerald-600' }
  if (grade >= 2.5) return { label: 'ดี',       cls: 'text-blue-600' }
  if (grade >= 1.0) return { label: 'ผ่าน',     cls: 'text-amber-500' }
  return { label: 'ไม่ผ่าน', cls: 'text-red-600' }
}

// ─── ส่งเข้า GradeOnline (ระบบทะเบียนภายนอก) — ใช้ฟรี 1 ห้องต่อครู, ระดับสนับสนุน 2+ ไม่จำกัด ──
// แพทเทิร์นเดียวกับ _checkStudentCareRoomAccess ในหน้าเช็คชื่อ (js/teacher-views-attendance.js)
// แค่แยกคีย์ localStorage เป็นคนละก้อน เพราะเป็นฟีเจอร์คนละตัว โควต้าไม่ปนกัน
function _checkGradeOnlineRoomAccess(teacherId, className, isSupported) {
  if (isSupported) return { allowed: true, claimedRoom: null }
  let claimedRoom = null
  try { claimedRoom = localStorage.getItem(`pp5_gradeonline_room_${teacherId}`) } catch (e) {}
  if (!claimedRoom || claimedRoom === className) return { allowed: true, claimedRoom }
  return { allowed: false, claimedRoom }
}

function _claimGradeOnlineRoom(teacherId, className) {
  try { localStorage.setItem(`pp5_gradeonline_room_${teacherId}`, className) } catch (e) {}
}

function _openGradeOnlineRoomPaywall(claimedRoom, wantedRoom) {
  document.getElementById('gol-room-paywall')?.remove()
  const paywall = document.createElement('div')
  paywall.id = 'gol-room-paywall'
  paywall.className = 'fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60'
  paywall.innerHTML = `
    <div class="bg-white w-full max-w-sm rounded-2xl shadow-2xl flex flex-col p-6 text-center gap-4 relative">
      <button id="gol-pw-close" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl leading-none">✕</button>
      <div class="text-6xl mt-4">🔒</div>
      <p class="font-bold text-gray-800 text-lg">ใช้ครบโควต้าห้องฟรีแล้ว</p>
      <p class="text-sm text-gray-500 leading-relaxed max-w-xs mx-auto">
        ฟีเจอร์ส่งคะแนนเข้า GradeOnline ใช้ได้ฟรี <b>1 ห้องเรียน</b> ต่อครู 1 คน — ตอนนี้ผูกกับห้อง <b>${_htmlEsc(claimedRoom)}</b> ไว้แล้ว
        ${wantedRoom ? `<br><br>ต้องการใช้กับห้อง <b>${_htmlEsc(wantedRoom)}</b> เพิ่ม` : ''}<br><br>
        ร่วมสนับสนุนระบบระดับ 2 ขึ้นไปเพื่อใช้ได้ไม่จำกัดจำนวนห้องครับ (สรุปเกรดเข้าระบบแก้ค้างเก่ายังส่งได้ตามปกติ)
      </p>
      <button id="gol-pw-donate" class="mt-2 w-full py-3.5 rounded-2xl text-white font-bold text-sm shadow-lg hover:opacity-90 transition bg-gradient-to-r from-amber-500 to-orange-500">⭐ ดูรายละเอียด/สนับสนุนโครงการ</button>
    </div>`
  document.body.appendChild(paywall)
  paywall.querySelector('#gol-pw-close').addEventListener('click', () => paywall.remove())
  paywall.querySelector('#gol-pw-donate').addEventListener('click', () => {
    paywall.remove()
    document.getElementById('btn-donate-float')?.click()
  })
}

// แสดงรหัสอ้างอิง (share_code) + ปุ่มบุ๊กมาร์กสำหรับดึงไปกรอกในหน้า GradeOnline
// ใช้โค้ดแทนการเดา selector ห้อง/วันที่ของหน้าเว็บภายนอก (ต่างจากฝั่งเช็คชื่อที่หน้าระบบดูแล
// มีตัวกรองห้อง/วันที่ให้ script อ่านค่าเองได้ แต่หน้า GradeOnline ไม่มี)
function _openGradeOnlineResultModal(shareCode, count) {
  document.getElementById('gol-result-modal')?.remove()
  const wrap = document.createElement('div')
  wrap.id = 'gol-result-modal'
  wrap.className = 'fixed inset-0 z-[95] flex items-center justify-center bg-black/60 p-4'
  wrap.innerHTML = `
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm max-h-[85vh] flex flex-col">
      <div class="px-4 py-3 border-b flex items-center justify-between flex-shrink-0">
        <h3 class="font-bold text-gray-800 text-sm">📤 ส่งคะแนนเข้า GradeOnline</h3>
        <button id="gol-result-close" class="text-gray-400 hover:text-gray-700 text-lg leading-none">✕</button>
      </div>
      <div class="overflow-y-auto flex-1 px-4 py-4 space-y-4 text-sm text-gray-600">
        <p class="text-xs text-emerald-700 bg-emerald-50 rounded-lg px-3 py-2">เตรียมคะแนนไว้แล้ว ${count} คน — ใช้รหัสด้านล่างตอนกดปุ่มบุ๊กมาร์กในหน้า GradeOnline</p>
        <div class="text-center bg-gray-50 rounded-xl py-3">
          <p class="text-[11px] text-gray-400 mb-1">รหัสอ้างอิง</p>
          <p class="text-2xl font-mono font-bold tracking-widest text-indigo-700">${_htmlEsc(shareCode)}</p>
        </div>
        <div class="text-center space-y-2">
          <p class="text-xs">ยังไม่เคยติดตั้ง? <b>ลากปุ่มนี้</b> ไปวางที่แถบบุ๊กมาร์กของเบราว์เซอร์ (ทำครั้งเดียว)</p>
          <a
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-bold shadow-lg"
            style="cursor:grab"
            href="javascript:(function(){var s=document.createElement('script');s.src='https://ghhambal.github.io/pp5online/js/gradeonline-bridge-push.js?v='+Date.now();document.body.appendChild(s);})();"
            onclick="alert('อย่ากดปุ่มนี้ตรงๆ นะครับ — ให้ลาก (drag) ปุ่มนี้ไปวางที่แถบบุ๊กมาร์กด้านบนของเบราว์เซอร์แทน'); return false;"
          >📥 ดึงคะแนนเข้า GradeOnline</a>
        </div>
        <ol class="space-y-1.5 text-xs list-decimal list-inside">
          <li>เปิดหน้า GradeOnline (azizstan.net) ไปที่วิชา/ห้องที่ต้องการกรอกคะแนน</li>
          <li>กดปุ่มบุ๊กมาร์กที่ลากไว้ แล้ววางรหัสอ้างอิงด้านบนตอนที่ระบบถาม</li>
          <li>สคริปต์จะกรอกคะแนนรวม+เกรดให้ทีละคนแบบไม่รีบ — <b>ตรวจสอบให้ดีก่อนกดปุ่มบันทึกของ GradeOnline เอง</b> (ไม่บันทึกให้อัตโนมัติ)</li>
        </ol>
        <p class="text-[11px] text-gray-400 text-center">ไม่เห็นแถบบุ๊กมาร์ก? กด ⌘/Ctrl+Shift+B เพื่อเปิดก่อน</p>
      </div>
    </div>`
  document.body.appendChild(wrap)
  const close = () => wrap.remove()
  wrap.querySelector('#gol-result-close').onclick = close
  wrap.onclick = e => { if (e.target === wrap) close() }
}

export async function renderGradesGrid(teacher, classData) {
  _gradebookSyncCleanup?.()
  _gradebookSyncCleanup = null
  window._currentGradeTeacher = teacher
  setActiveNav('grades')
  setTitle('บันทึกคะแนน', 'scores')
  const ms = classData.master_subjects
  const subjectGroup = ms?.subject_group ?? ''

  setContent(`<div class="flex justify-center py-12 text-gray-400">
    <svg class="animate-spin h-6 w-6 text-indigo-400 mr-3" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg> กำลังโหลด...</div>`)

  try {
    // ถ้า virtual class มี source ต้องอยู่ภาคเรียนเดียวกันเท่านั้น
    // ป้องกันการเปิดห้องเก่าแล้วไปอ่าน/แก้คะแนนของ source ในภาคเรียนปัจจุบัน
    let scoreClassId = classData.id
    if (classData.source_class_id) {
      const { data: sourceClass } = await supabase
        .from('classes').select('id, academic_year, semester')
        .eq('id', classData.source_class_id).maybeSingle()
      const targetHasTerm = classData.academic_year != null && classData.semester != null
      const sourceHasTerm = sourceClass?.academic_year != null && sourceClass?.semester != null
      if (sourceClass && (!targetHasTerm || (sourceHasTerm
        && +sourceClass.academic_year === +classData.academic_year
        && +sourceClass.semester === +classData.semester))) {
        scoreClassId = sourceClass.id
      }
    }
    const columnsPromise = getScoreColumns(scoreClassId)
    const [students, rawCols, rawScoreRows, [midSheetOpts, finSheetOpts, regularSheetOpts], sysCfg, allMyClasses, regradeCfg] = await Promise.all([
      getClassStudents(classData.id),
      columnsPromise,
      columnsPromise.then(cols => getStudentScores(scoreClassId, cols)),
      getSheetColumnOptionsForTypes(classData.id, ['กลางภาค', 'ปลายภาค', 'ระหว่างเรียน']),
      ['ACDMVOC', 'AGMVOC'].includes(subjectGroup) ? getSystemConfig() : getSystemConfig().catch(() => ({})),
      teacher ? getMyClasses(teacher.id).catch(()=>[]) : Promise.resolve([]),
      getRegradeConfig().catch(()=>({})),
    ])
    const classYear = parseInt(classData.academic_year ?? sysCfg.academicYear ?? 2568)
    const classSemester = parseInt(classData.semester ?? sysCfg.semester ?? 1)
    const currentYear = parseInt(sysCfg.academicYear ?? 2568)
    const currentSemester = parseInt(sysCfg.semester ?? 1)
    const isHistoricalTerm = classYear !== currentYear || classSemester !== currentSemester
    // ปุ่มส่งสรุปเกรดแสดงเฉพาะในช่วงวันที่แอดมินกำหนดครบทั้งวันเริ่มและวันสิ้นสุด
    const showRegradeSubmitBtn = isLiveGradeSubmitWindowOpen(regradeCfg)
    applyReadingGradesFromConfig(sysCfg)

    // ตรวจหาวิชาเดียวกันในห้องอื่น (หน่วงหลัง render)
    if (classData.course_id && rawCols.length === 0) {
      setTimeout(async () => {
        try {
          const sameSubject = allMyClasses.filter(c => {
            if (c.id === classData.id || c.course_id !== classData.course_id) return false
            const targetYear = classData.academic_year ?? currentYear
            const targetSemester = classData.semester ?? currentSemester
            return (c.academic_year ?? currentYear) === targetYear
              && (c.semester ?? currentSemester) === targetSemester
          })
          const withCols = (await Promise.all(
            sameSubject.map(async c => {
              const cols = await getScoreColumns(c.id).catch(()=>[])
              return cols.length ? { ...c, cols } : null
            })
          )).filter(Boolean)
          if (!withCols.length) return
          document.getElementById('grade-same-subj-popup')?.remove()
          const popup = document.createElement('div')
          popup.id = 'grade-same-subj-popup'
          popup.className = 'fixed inset-0 z-[190] flex items-center justify-center p-6'
          popup.style.background = 'rgba(0,0,0,0.45)'
          popup.innerHTML = `
            <div class="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden">
              <div class="bg-gradient-to-br from-indigo-500 to-purple-500 px-6 py-5 text-center">
                <div class="text-3xl mb-2">📋</div>
                <h3 class="text-white font-bold text-base">พบวิชาเดียวกันในอีกห้อง</h3>
                <p class="text-indigo-100 text-xs mt-1">ยังไม่มีคอลัมน์คะแนน — ต้องการคัดลอกจากห้องที่มีอยู่แล้วไหม?</p>
              </div>
              <div class="p-5 space-y-2 max-h-60 overflow-y-auto">
                ${withCols.map(c => `
                <div class="flex items-center justify-between gap-3 p-3 rounded-xl border border-gray-100 bg-gray-50">
                  <div class="min-w-0">
                    <p class="text-sm font-semibold text-gray-800 truncate">${c.class_name}</p>
                    <p class="text-xs text-gray-400">${c.cols.length} คอลัมน์</p>
                  </div>
                  <button class="grade-copy-cols flex-shrink-0 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition"
                    data-src="${c.id}">
                    คัดลอก
                  </button>
                </div>`).join('')}
              </div>
              <div class="px-5 pb-5">
                <button id="grade-ssp-close" class="w-full py-2.5 rounded-2xl border border-gray-200 text-gray-500 text-sm hover:bg-gray-50 transition">ปิด</button>
              </div>
            </div>`
          document.body.appendChild(popup)
          popup.querySelector('#grade-ssp-close').addEventListener('click', () => popup.remove())
          popup.querySelectorAll('.grade-copy-cols').forEach(btn => {
            btn.addEventListener('click', async () => {
              const src = withCols.find(c => c.id === parseInt(btn.dataset.src))
              btn.disabled = true; btn.textContent = '⏳'
              try {
                for (const col of src.cols) {
                  await createScoreColumn({ class_id: classData.id, assignment_name: col.assignment_name,
                    assignment_type: col.assignment_type, sheet_column: col.sheet_column ?? '', max_score: col.max_score })
                }
                showToast(`คัดลอก ${src.cols.length} คอลัมน์จาก ${src.class_name} ✅`, 'success')
                popup.remove()
                renderGradesGrid(teacher, classData)
              } catch (err) {
                showToast('คัดลอกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
                btn.disabled = false; btn.textContent = 'คัดลอก'
              }
            })
          })
        } catch {}
      }, 600)
    }

    // โหลดข้อมูลคะแนนอ่านคิดวิเคราะห์ → สร้าง evalMap ต่อ studentId
    const _rsYear = classYear
    const _rsSem  = classSemester
    const moralTerm = vocationalMoralApplies(sysCfg, classYear, classSemester)
    const includesMoral = moralTerm && subjectGroup === 'ACDMVOC'
    const showsMoral = moralTerm && vocationalMoralVisible(sysCfg, subjectGroup)
    let moralLoadFailed = false
    const moralPromise = includesMoral || showsMoral
      ? getVocationalMoralScores(classData.id).catch(error => {
        console.error('getVocationalMoralScores failed', error)
        moralLoadFailed = true
        return {}
      })
      : Promise.resolve({})
    const isLifeSkillClass = isLifeSkillGroup(classData?.skill_group)
    const isReligionClass = ['AGM', 'AGMVOC'].includes(subjectGroup)
    let scoreRows = rawScoreRows
    let priorityColumnNames = []

    if (isLifeSkillClass) {
      // The database now copies central scores in the advisor's save transaction.
      // Opening a gradebook must not write stale scores back over a concurrent save.
      const lifeColumns = await getLifeSkillColumns(
        classData.academic_year ?? _rsYear, classData.semester ?? _rsSem, 'สามัญ')
      priorityColumnNames = lifeColumns.slice(0, 3).map(c => c.name)
    } else if (isReligionClass) {
      if (isHistoricalTerm) {
        // ข้อมูลย้อนหลังต้องนิ่ง: ไม่เติมคะแนนจาก prayer_records/attendance ของค่ากลางปัจจุบัน
        priorityColumnNames = ['คะแนนมาเรียน', 'คะแนนละหมาด']
      } else {
        const result = await fillPrayerScoresForReligionClass(classData.id, {
          semesterStart: sysCfg.semester_start,
          semesterEnd: sysCfg.semester_end,
          attendanceScoreMode: sysCfg.attendanceScoreMode ?? 'recorded',
        })
        priorityColumnNames = result.columnNames ?? ['คะแนนมาเรียน', 'คะแนนละหมาด']
        scoreRows = await getStudentScores(classData.id)
      }
    }

    // คอลัมน์คะแนนที่ครูเปิด "ดึงคะแนนจากเช็คชื่ออัตโนมัติ" เอง (ไม่ผูกกับกลุ่มวิชา)
    try {
    if (!isHistoricalTerm) {
      const autoSyncResult = await syncAutoAttendanceScoreColumns(classData.id, {
        attendanceScoreMode: sysCfg.attendanceScoreMode ?? 'recorded',
      })
      if (autoSyncResult.columns > 0) {
        scoreRows = await getStudentScores(classData.id)
        if (autoSyncResult.skipped > 0) {
          showToast(`ดึงคะแนนมาเรียนอัตโนมัติแล้ว (ข้าม ${autoSyncResult.skipped} รายการที่เคยแก้คะแนนด้วยมือ)`, 'success')
        }
      }
    }
    } catch (err) {
      console.error('syncAutoAttendanceScoreColumns failed', err)
    }

    let _rsCols = [], _rsRows = []
    try {
      _rsCols = await getReadingScoreColumns(_rsYear, _rsSem)
      _rsRows = _rsCols.length
        ? await getReadingScores(_rsCols.map(c=>c.id), students.map(s => s.id))
        : []
      if (!_rsCols.length) showToast(`ไม่พบหัวข้อคะแนนอ่านคิดวิเคราะห์ ภาค ${_rsSem}/${_rsYear}`, 'warning')
      else if (!_rsRows.length) showToast(`ไม่พบคะแนนอ่านคิดวิเคราะห์ของนักเรียนห้องนี้ ภาค ${_rsSem}/${_rsYear}`, 'warning')
    } catch (err) {
      console.error('load reading evaluation failed', err)
      showToast(`โหลดผลประเมินการอ่านไม่สำเร็จ: ${getFriendlyErrorMessage(err)}`, 'error')
    }
    const _rsTotals = {}
    for (const r of _rsRows) {
      _rsTotals[r.student_id] = (_rsTotals[r.student_id] ?? 0) + (parseFloat(r.score) || 0)
    }
    const readingEvalMap = {}
    const _rsMaxTotal = _rsCols.reduce((sum, col) => sum + (parseFloat(col.max_score) || 0), 0)
    for (const [sidStr, total] of Object.entries(_rsTotals)) {
      const score100 = _rsMaxTotal > 0 ? total / _rsMaxTotal * 100 : 0
      const g = _readingGrade(score100)
      readingEvalMap[parseInt(sidStr)] = { score100, label: g.label, cls: g.cls }
    }

    let allCols = priorityColumnNames.length ? await getScoreColumns(scoreClassId) : rawCols
    if (allCols.length === 0) {
      const mkCol = (type, n) => createScoreColumn({
        class_id: classData.id, assignment_name: `คะแนนที่ ${n}`,
        max_score: 20, assignment_type: type, sheet_column: '',
      })
      for (let i = 1; i <= 5; i++) await mkCol('midterm', i)
      for (let i = 1; i <= 5; i++) await mkCol('final', i)
      allCols = await getScoreColumns(classData.id)
    }
    allCols = sortScoreColumns(allCols, priorityColumnNames)
    const moralByStudent = await moralPromise
    const moralTotal = sid => vocationalMoralTotal(moralByStudent[sid])
    const missingMoralCount = includesMoral ? students.filter(s => moralTotal(s.id) == null).length : 0
    const lockedScoreColumnIds = new Set(
      priorityColumnNames.length
        ? allCols.filter(c => priorityColumnNames.includes(c.assignment_name)).map(c => c.id)
        : []
    )
    const _isLockedScoreColumn = colOrId => {
      const id = typeof colOrId === 'object' ? colOrId?.id : colOrId
      return lockedScoreColumnIds.has(id)
    }
    const _lockedColTitle = c =>
      c.assignment_name === 'คะแนนละหมาด'
        ? 'คะแนนระบบกลาง (แก้ไขไม่ได้)\nคะแนนนี้มาจากการบันทึกของครูที่ปรึกษาศาสนา\nหากคะแนนว่าง = ครูที่ปรึกษาศาสนายังไม่ได้บันทึกในสัปดาห์นั้น'
        : 'คะแนนระบบกลาง: แก้ไขไม่ได้'

    // แยก column_type
    const bonusCols    = allCols.filter(isBonus)
    const derivedCols  = allCols.filter(c => c.column_type === 'derived')
    const overrideCols = allCols.filter(c => c.column_type === 'override')
    const gradeCols    = allCols.filter(isGradeColumn)
    const regularCols  = allCols.filter(c => (c.column_type ?? 'regular') === 'regular' && !isBonus(c))
    const colById = Object.fromEntries(allCols.map(c => [c.id, c]))
    // midCols/finalCols เฉพาะ regular (ไม่นับ bonus/derived ซ้ำ)
    const midCols   = regularCols.filter(c => c.assignment_type !== 'final' && c.assignment_type !== 'ปลายภาค')
    const finalCols = regularCols.filter(c => c.assignment_type === 'final' || c.assignment_type === 'ปลายภาค')
    const bonusWithVars = assignBonusVars(bonusCols)

    // ── โหลด/บันทึกสถานะ toggle ต่อครู ────────────────────────────────────────
    const _toggleKey    = `gradeToggles_${teacher?.id ?? 'guest'}_${classData.id}`
    const _savedToggles = (() => { try { return JSON.parse(localStorage.getItem(_toggleKey) ?? '{}') } catch { return {} } })()
    const _saveToggles  = () => { try { localStorage.setItem(_toggleKey, JSON.stringify({ columnRoundSettings, toggleForceGrade, toggleKhuna, toggleRead, showBonusCols, toggleScoreColors })) } catch {} }

    let showBonusCols    = _savedToggles.showBonusCols    ?? false
    let showFormulaLink  = false

    const scoreMap = {}
    for (const r of scoreRows) {
      if (!scoreMap[r.student_id]) scoreMap[r.student_id] = {}
      scoreMap[r.student_id][r.score_column_id] = {
        orig: r.original_score, retake: r.retake_score,
        final: r.final_score ?? r.original_score,
        history: r.score_history ?? [],
        score_formula: r.score_formula ?? null,
        score_formula_refs: r.score_formula_refs ?? [],
      }
    }
    // โหลดค่า "บังคับเกรด" ที่เคยบันทึกไว้จริงใน class_students.special_result เข้ามาตั้งต้น
    // (เดิมค่านี้ไม่เคย load/save ลงฐานข้อมูลเลย เป็นแค่ state ชั่วคราวในหน้าจอ รีเฟรชแล้วหาย)
    for (const s of students) {
      if (!s.special_result) continue
      if (!scoreMap[s.id]) scoreMap[s.id] = {}
      scoreMap[s.id]['__force'] = s.special_result
    }
    const _getScore = (sid, colId) => scoreMap[sid]?.[colId]?.final ?? scoreMap[sid]?.[colId]?.orig ?? null
    const _rawScore = (sid, colId) => {
      const value = _getScore(sid, colId)
      return value == null || value === '' ? 0 : (Number(value) || 0)
    }
    const _hasStoredGradeScore = (sid, col) => {
      if (col.column_type === 'derived') return true
      const value = _getScore(sid, col.id)
      return value !== null && value !== '' && Number.isFinite(Number(value))
    }
    const _isGradeComplete = sid => gradeCols.length > 0 && gradeCols.every(col => _hasStoredGradeScore(sid, col))
      && (!includesMoral || (_groupMax(gradeCols) > 0 && moralTotal(sid) != null))
    const _hasHistory = (sid, colId) => (scoreMap[sid]?.[colId]?.history?.length ?? 0) > 1
    const _groupTotal = (sid, cols) => cols.reduce((s,c) => s + (parseFloat(_getScore(sid,c.id)) || 0), 0)
    const _groupMax   = (cols) => cols.reduce((s,c) => s + (parseFloat(c.max_score)||0), 0)

    // สูตรรายช่องจะ override สูตรทั้งคอลัมน์เฉพาะนักเรียนคนนั้น; สูตรคอลัมน์เดิมยังคงบวกคะแนนพิเศษตามเดิม
    const _effectiveScore = (sid, col, visiting = new Set()) => {
      const key = `${sid}:${col.id}`
      if (visiting.has(key)) return null
      const next = new Set(visiting); next.add(key)
      const record = scoreMap[sid]?.[col.id]
      if (record?.score_formula) {
        const refs = record.score_formula_refs ?? []
        const values = refs.map(ref => _scoreValue(ref.student_id ?? sid, ref.col_id, next))
        // Keep a formula cell visually empty until at least one referenced score exists.
        // A real entered zero is still a value and remains visible.
        if (refs.length && values.every(value => value == null || value === '')) return null
        const vars = Object.fromEntries(refs.map((ref, index) => [ref.var, values[index]]))
        const calculated = evalFormula(record.score_formula, vars)
        if (calculated == null || !Number.isFinite(calculated)) return null
        return Math.max(0, col.max_score ? Math.min(calculated, Number(col.max_score)) : calculated)
      }
      const stored = _getScore(sid, col.id)
      const hasRaw = stored != null && stored !== ''
      const raw = _rawScore(sid, col.id)
      if (!col.bonus_formula) return hasRaw ? raw : null
      if (!hasRaw && bonusWithVars.every(b => {
        const value = _getScore(sid, b.id)
        return value == null || value === ''
      })) return null
      const bvars = Object.fromEntries(bonusWithVars.map(b => [b.var, _rawScore(sid, b.id)]))
      const bonus = evalFormula(col.bonus_formula, bvars) ?? 0
      return col.max_score ? Math.min(raw + bonus, col.max_score) : raw + bonus
    }
    const _scoreValue = (sid, colId, visiting = new Set()) => {
      const col = colById[colId]
      if (!col) return null
      const key = `${sid}:${col.id}`
      if (visiting.has(key)) return null
      const next = new Set(visiting); next.add(key)
      if (col.column_type === 'derived') return _calcDerived(col, sid, next)
      return _effectiveScore(sid, col, visiting)
    }
    const _displayScore = (sid, col) => {
      const value = _effectiveScore(sid, col)
      return value == null ? '' : value
    }
    const _groupTotalEff = (sid, cols) => cols.reduce((s,c) => s + _effectiveScore(sid, c), 0)

    // derived: คำนวณจาก formula + bonus scores
    const _calcDerived = (col, sid, visiting = new Set()) => {
      if (!col.formula) return 0
      const refs = col.formula_refs ?? []
      const values = refs.map(ref => _scoreValue(ref.student_id ?? sid, ref.col_id, visiting))
      if (refs.length && values.every(value => value == null || value === '')) return null
      const vars = Object.fromEntries(refs.map((ref, index) => [ref.var, values[index] ?? 0]))
      return evalFormula(col.formula, vars) ?? 0
    }

    // ตั้งค่าปัดเลขแยกทีละคอลัมน์ — คีย์: 'mid_subtotal'/'fin_subtotal'/'total' สำหรับผลรวม,
    // column.id ตรงๆ สำหรับคอลัมน์กลางภาค/ปลายภาค/อื่นๆ/พิเศษ, `derived_${column.id}` สำหรับคอลัมน์สูตร
    // true = ปัดเป็นจำนวนเต็ม, false/ไม่มีคีย์ = แสดงทศนิยมแบบเดิม (ไม่กระทบคะแนนจริงที่บันทึกไว้)
    let roundingLoadError = false
    const sharedRounding = await getClassScoreRounding(classData.id).catch(() => { roundingLoadError = true; return null })
    let columnRoundSettings = normalizeRounding(sharedRounding ?? _savedToggles.columnRoundSettings ?? { total: _savedToggles.toggleRound ?? true })
    let forcedGradeColor = columnRoundSettings.forcedGradeColor === 'black' ? 'black' : 'red'
    const _isColRounded = key => !!columnRoundSettings[key]
    // สำหรับช่องกรอกคะแนนเอง (mid/final/override/bonus) — ปัดแค่ตอนแสดงผล ไม่แตะค่าที่บันทึกจริง
    const _fmtEntryScore = (colId, v) => {
      if (v === '' || v == null) return v ?? ''
      if (!_isColRounded(colId)) return v
      const n = parseFloat(v)
      return Number.isFinite(n) ? Math.round(n) : v
    }
    // สำหรับผลรวม/คอลัมน์คำนวณสูตร — ปิด = ทศนิยมตามเดิม, เปิด = ปัดจำนวนเต็ม
    const _fmtAgg = (key, val, decimals = 1) => _isColRounded(key) ? Math.round(val) : Number(val.toFixed(decimals))
    let toggleForceGrade= _savedToggles.toggleForceGrade ?? false
    let toggleKhuna     = _savedToggles.toggleKhuna      ?? true
    let toggleRead      = _savedToggles.toggleRead       ?? true
    let toggleScoreColors = _savedToggles.toggleScoreColors ?? false
    const _defaultForceGrades = ['0','ร','มส','มผ']
    const forceGradeOptions = sysCfg.forceGradeOptions
      ? String(sysCfg.forceGradeOptions).split(',').map(s=>s.trim()).filter(Boolean)
      : _defaultForceGrades

    const _scoreColorStyle = (col, value) => {
      if (!toggleScoreColors || value === '' || value == null || !Number.isFinite(Number(value)) || !(Number(col.max_score) > 0)) return ''
      const ratio = Math.max(0, Math.min(1, Number(value) / Number(col.max_score)))
      const hue = Math.round(ratio * 120)
      return `background-color:hsl(${hue} 72% 88%);color:hsl(${hue} 55% 24%);`
    }
    const _applyScoreColor = (input, col, value) => {
      const cell = input?.closest('td')
      if (!cell) return
      cell.style.cssText = `width:${cell.offsetWidth || colW}px;min-width:${colW}px;height:30px;${_scoreColorStyle(col, value)}`
    }

    const _calcGradeRow = (sid) => {
      const midMax = _groupMax(midCols), finMax = _groupMax(finalCols)
      const drvMax = derivedCols.reduce((s,c) => s + (parseFloat(c.max_score)||0), 0)
      const midRaw = _groupTotalEff(sid, midCols), finRaw = _groupTotalEff(sid, finalCols)
      const drvRaw = derivedCols.reduce((s,c) => s + (_calcDerived(c, sid) || 0), 0)
      const courseMax = midMax + finMax + drvMax
      const courseRaw = midRaw + finRaw + drvRaw
      const moral = includesMoral ? moralTotal(sid) : null
      const allMax = includesMoral ? VOCATIONAL_COURSE_MAX + VOCATIONAL_MORAL_MAX : courseMax
      const coursePoints = includesMoral ? vocationalCoursePoints(courseRaw, courseMax) : courseRaw
      const allRaw = coursePoints + (moral ?? 0)
      // คะแนนรวมที่เปิดการปัดต้องใช้ค่าที่ปัดแล้วคำนวณเกรดด้วย
      const total = _fmtAgg('total', allRaw, 1)
      const gradeTotal = scoreForGrade(columnRoundSettings, allRaw)
      const pct   = allMax > 0 ? gradeTotal / allMax * 100 : 0
      const grade = _pctToGrade(pct)
      const khuna = includesMoral && !_isGradeComplete(sid)
        ? { label: '—', cls: 'text-gray-400' }
        : _gradeToKhuna(grade)
      return { midRaw, finRaw, pct, total, grade, khuna, allMax, coursePoints }
    }

    const _displayGrade = (sid, grade) => scoreMap[sid]?.['__force']
      || (includesMoral && !_isGradeComplete(sid) ? '—' : (grade > 0 ? grade.toFixed(1) : '0'))

    const _buildGradeOnlineRecords = () => {
      const incomplete = []
      const records = students.map(s => {
        const { pct, grade } = _calcGradeRow(s.id)
        const forced = scoreMap[s.id]?.['__force'] || ''
        const forcedText = String(forced).trim()
        const forcedIsNumeric = forcedText !== '' && Number.isFinite(Number(forcedText))
        // GradeOnline requires a numeric grade to have a real total score.
        // Do not export incomplete rows as 0/0 because its validator treats
        // that pair as a numeric grade without an accompanying score.
        if (!_isGradeComplete(s.id) && (!forcedText || forcedIsNumeric)) {
          incomplete.push(s)
          return null
        }
        return {
          studentCode: s.student_code, studentName: s.full_name,
          // GradeOnline allows special results such as ร/มส without a score.
          total: forcedText && !forcedIsNumeric ? '' : Math.round(pct * 10) / 10,
          grade: forced || (grade > 0 ? String(grade) : '0'),
        }
      }).filter(Boolean)
      return { records, incomplete }
    }

    const stickyL = 'sticky left-0 z-20 bg-white border border-gray-200'
    const stickyM = 'sticky z-20 bg-white border border-gray-200'
    const thBase  = 'border border-gray-200 text-center text-xs'
    const nameW = 160, colW = 76

    const _tBtn = (id, label, on, onCls = 'bg-emerald-500 text-white shadow-sm', offCls = 'bg-gray-100 text-gray-500 hover:bg-gray-200') =>
      `<button class="grade-toggle text-[11px] px-3 py-1.5 rounded-lg font-semibold transition-all select-none whitespace-nowrap ${on ? onCls : offCls}"
        data-toggle="${id}">${label}</button>`

    const _showSheetColPopup = (el, colId) => {
      if (_isLockedScoreColumn(colId)) {
        showToast('คอลัมน์นี้เป็นคะแนนระบบกลาง ครูไม่สามารถแก้คอลัมน์ Sheet ได้', 'warning')
        return
      }
      const col = [...midCols, ...finalCols].find(c => c.id === colId)
      const isFinal = col?.assignment_type === 'final'

      // ตรวจชื่อคอลัมน์ว่าเป็นประเภทสอบหรือเปล่า
      const kind = detectAssignmentKind(col?.assignment_name || '')
      const isExam = kind === 'กลางภาค' || kind === 'ปลายภาค' || kind === 'สอบปรับ'

      // ถ้าชื่อบ่งบอกว่าเป็นสอบ → ใช้ config กลางภาค/ปลายภาค (อาจ fixed)
      // ถ้าไม่ใช่สอบ → ใช้ config ระหว่างเรียน (เลือกได้อิสระ)
      let cfg
      if (isExam && isFinal) cfg = finSheetOpts
      else if (isExam && !isFinal) cfg = midSheetOpts
      else cfg = regularSheetOpts.cols.length > 0 ? regularSheetOpts : (isFinal ? finSheetOpts : midSheetOpts)

      const opts = cfg.cols
      const isFixed = cfg.isFixed
      document.querySelectorAll('.sheet-col-popup').forEach(p=>p.remove())

      // ถ้า fixed + 1 คอลัมน์ → auto-set เลย ไม่ต้อง popup
      if (isFixed && opts.length === 1) {
        const fixedVal = opts[0]
        if (el.textContent.trim() !== fixedVal) {
          updateScoreColumn(colId, { sheet_column: fixedVal }).catch(()=>{})
          el.textContent = fixedVal
          const col = [...midCols,...finalCols].find(c=>c.id===colId)
          if (col) col.sheet_column = fixedVal
        }
        return
      }

      const rect = el.getBoundingClientRect()
      const cur = el.textContent.trim()
      const popup = document.createElement('div')
      popup.className = 'sheet-col-popup fixed z-[100] bg-white border border-gray-200 rounded-xl shadow-xl p-3'
      popup.style.cssText = `top:${rect.bottom+4}px;left:${Math.max(4,rect.left-20)}px;min-width:${opts.length>0?220:180}px`
      const colLabel = col?.assignment_name || (isFinal ? 'ปลายภาค' : 'กลางภาค')
      popup.innerHTML = `
        <p class="text-[10px] text-gray-400 mb-2">Sheet → <span class="font-medium text-gray-700">${colLabel}</span>
          ${isFixed?'<span class="ml-1 text-amber-500 text-[9px]">🔒 กำหนดโดยแอดมิน</span>':''}</p>
        ${opts.length > 0 ? `
        <div class="grid grid-cols-5 gap-1 mb-2 max-h-32 overflow-y-auto">
          ${opts.map(opt=>`<button class="scp-opt text-[11px] font-mono py-1.5 rounded-lg border transition-all
            ${opt===cur?'border-blue-500 bg-blue-50 text-blue-700 font-bold':'border-gray-200 text-gray-600 hover:border-blue-300 hover:bg-blue-50'}"
            data-val="${opt}" ${isFixed?'':''}>${opt}</button>`).join('')}
        </div>` : ''}
        ${!isFixed?`<input id="scp-inp" type="text" value="${cur==='—'?'':cur}" placeholder="${opts.length>0?'หรือพิมพ์เอง...':'เช่น EK'}" maxlength="6"
          class="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm font-mono uppercase text-center focus:outline-none focus:border-blue-400"/>`
          :`<input id="scp-inp" type="hidden" value="${opts[0]||cur}"/>`}
        <div class="flex gap-2 mt-2">
          <button id="scp-cancel" class="flex-1 py-1 rounded-lg border border-gray-200 text-xs text-gray-500">ยกเลิก</button>
          <button id="scp-save" class="flex-1 py-1 rounded-lg bg-blue-600 text-white text-xs font-medium">บันทึก</button>
        </div>`
      document.body.appendChild(popup)
      const inp = popup.querySelector('#scp-inp')
      inp.focus(); inp.select()
      inp.addEventListener('input', e=>{e.target.value=e.target.value.toUpperCase()})
      popup.querySelectorAll('.scp-opt').forEach(btn=>{
        btn.addEventListener('click',()=>{
          inp.value = btn.dataset.val
          popup.querySelectorAll('.scp-opt').forEach(b=>{
            b.className = b.className.replace('border-blue-500 bg-blue-50 text-blue-700 font-bold','border-gray-200 text-gray-600')
          })
          btn.className = btn.className.replace('border-gray-200 text-gray-600','border-blue-500 bg-blue-50 text-blue-700 font-bold')
        })
      })
      const doSave = async () => {
        const val = inp.value.trim().toUpperCase()||null
        try {
          await updateScoreColumn(colId,{sheet_column:val})
          el.textContent=val||'—'
          const col=[...midCols,...finalCols].find(c=>c.id===colId)
          if(col)col.sheet_column=val
          popup.remove()
        } catch { showToast('บันทึกไม่สำเร็จ','error') }
      }
      inp.addEventListener('keydown',e=>{if(e.key==='Enter')doSave()})
      popup.querySelector('#scp-save').addEventListener('click',doSave)
      popup.querySelector('#scp-cancel').addEventListener('click',()=>popup.remove())
      setTimeout(()=>{
        const h=e=>{if(!popup.contains(e.target)&&e.target!==el){popup.remove();document.removeEventListener('click',h)}}
        document.addEventListener('click',h)
      },100)
    }

    const _showMaxScorePopup = (el, colId) => {
      if (_isLockedScoreColumn(colId)) {
        showToast('คอลัมน์นี้เป็นคะแนนระบบกลาง ครูไม่สามารถแก้คะแนนเต็มได้', 'warning')
        return
      }
      document.querySelectorAll('.max-score-popup').forEach(p=>p.remove())
      const col=[...midCols,...finalCols].find(c=>c.id===colId)
      const rect=el.getBoundingClientRect()
      const popup=document.createElement('div')
      popup.className='max-score-popup fixed z-[100] bg-white border border-gray-200 rounded-xl shadow-xl p-3'
      popup.style.cssText=`top:${rect.bottom+4}px;left:${Math.max(4,rect.left-20)}px;min-width:160px`
      popup.innerHTML=`
        <p class="text-[10px] text-gray-400 mb-1.5">คะแนนเต็มของคอลัมน์นี้</p>
        <input id="msp-inp" type="number" value="${col?.max_score||0}" min="1" max="9999"
          class="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm text-center focus:outline-none focus:border-blue-400"/>
        <div class="flex gap-2 mt-2">
          <button id="msp-cancel" class="flex-1 py-1 rounded-lg border border-gray-200 text-xs text-gray-500">ยกเลิก</button>
          <button id="msp-save" class="flex-1 py-1 rounded-lg bg-blue-600 text-white text-xs font-medium">บันทึก</button>
        </div>`
      document.body.appendChild(popup)
      const inp=popup.querySelector('#msp-inp')
      inp.focus();inp.select()
      const doSave=async()=>{
        const val=Math.max(1,parseFloat(inp.value)||1)
        try{
          await updateScoreColumn(colId,{max_score:val})
          if(col)col.max_score=val
          popup.remove();_renderGrid()
        }catch{showToast('บันทึกไม่สำเร็จ','error')}
      }
      inp.addEventListener('keydown',e=>{if(e.key==='Enter')doSave()})
      popup.querySelector('#msp-save').addEventListener('click',doSave)
      popup.querySelector('#msp-cancel').addEventListener('click',()=>popup.remove())
      setTimeout(()=>{
        const h=e=>{if(!popup.contains(e.target)&&e.target!==el){popup.remove();document.removeEventListener('click',h)}}
        document.addEventListener('click',h)
      },100)
    }

    const _showStudentGradeDetail = (s, sMap, calc) => {
      document.getElementById('sg-detail-modal')?.remove()
      const {midRaw,finRaw,total,grade,khuna,allMax,coursePoints}=calc
      const midMax=_groupMax(midCols),finMax=_groupMax(finalCols)
      const scoreRow=col=>{
        const v=sMap[col.id]?.final??sMap[col.id]?.orig??null
        const pct=v!=null&&col.max_score>0?(v/col.max_score*100).toFixed(0):'—'
        return `<tr class="border-b border-gray-50">
          <td class="py-1.5 px-3 text-gray-700 text-xs">${col.assignment_name||'—'}</td>
          <td class="py-1.5 px-3 text-center text-xs font-mono text-blue-600">${v??'—'}</td>
          <td class="py-1.5 px-3 text-center text-xs text-gray-400">/${col.max_score||0}</td>
          <td class="py-1.5 px-3 text-center text-xs text-gray-500">${pct}%</td>
        </tr>`
      }
      const modal=document.createElement('div')
      modal.id='sg-detail-modal'
      modal.className='fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4'
      modal.innerHTML=`<div class="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[85vh] flex flex-col">
        <div class="flex items-center gap-3 p-4 border-b flex-shrink-0">
          ${s.image_url?`<img src="${s.image_url}" class="w-9 h-11 rounded-lg object-cover border border-gray-200 shadow-sm"/>`
            :'<div class="w-9 h-11 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center text-lg">👤</div>'}
          <div class="flex-1 min-w-0">
            <p class="font-bold text-gray-800 truncate">${s.full_name}</p>
            <p class="text-xs text-gray-400">${s.student_code}</p>
          </div>
          <div class="text-right mr-2">
            <p class="text-2xl font-bold text-purple-700">${_htmlEsc(_displayGrade(s.id, grade))}</p>
            <p class="text-xs font-medium ${khuna.cls}">${khuna.label}</p>
          </div>
          <button id="sg-close" class="text-gray-400 hover:text-gray-600 text-2xl leading-none">×</button>
        </div>
        <div class="overflow-auto flex-1 p-4 space-y-4">
          ${midCols.length>0?`<div>
            <h4 class="font-semibold text-blue-700 text-sm mb-2">📘 กลางภาค</h4>
            <table class="w-full text-xs rounded-xl overflow-hidden border border-blue-100">
              <thead><tr class="bg-blue-50 text-gray-500">
                <th class="py-1.5 px-3 text-left">ชื่องาน</th>
                <th class="py-1.5 px-3 text-center">คะแนน</th>
                <th class="py-1.5 px-3 text-center">เต็ม</th>
                <th class="py-1.5 px-3 text-center">%</th>
              </tr></thead>
              <tbody>${midCols.map(scoreRow).join('')}</tbody>
              <tfoot><tr class="bg-blue-50 font-bold">
                <td class="py-1.5 px-3 text-blue-700">รวม</td>
                <td class="py-1.5 px-3 text-center text-blue-700">${_fmtAgg('mid_subtotal', midRaw, 1)}</td>
                <td class="py-1.5 px-3 text-center text-gray-400">/${midMax}</td>
                <td class="py-1.5 px-3 text-center text-blue-700">${midMax>0?(midRaw/midMax*100).toFixed(1):0}%</td>
              </tr></tfoot>
            </table>
          </div>`:''}
          ${finalCols.length>0?`<div>
            <h4 class="font-semibold text-purple-700 text-sm mb-2">📙 ปลายภาค</h4>
            <table class="w-full text-xs rounded-xl overflow-hidden border border-purple-100">
              <thead><tr class="bg-purple-50 text-gray-500">
                <th class="py-1.5 px-3 text-left">ชื่องาน</th>
                <th class="py-1.5 px-3 text-center">คะแนน</th>
                <th class="py-1.5 px-3 text-center">เต็ม</th>
                <th class="py-1.5 px-3 text-center">%</th>
              </tr></thead>
              <tbody>${finalCols.map(scoreRow).join('')}</tbody>
              <tfoot><tr class="bg-purple-50 font-bold">
                <td class="py-1.5 px-3 text-purple-700">รวม</td>
                <td class="py-1.5 px-3 text-center text-purple-700">${_fmtAgg('fin_subtotal', finRaw, 1)}</td>
                <td class="py-1.5 px-3 text-center text-gray-400">/${finMax}</td>
                <td class="py-1.5 px-3 text-center text-purple-700">${finMax>0?(finRaw/finMax*100).toFixed(1):0}%</td>
              </tr></tfoot>
            </table>
          </div>`:''}
          ${showsMoral && !_scoresHidden ? `<div class="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">
            <h4 class="mb-1 font-semibold">คะแนนคุณธรรม</h4>
            ${VOCATIONAL_MORAL_COLUMNS.map(c => `<p>${c.label} ${formatMoralPoints(moralByStudent[s.id]?.[c.key])}/${c.max}</p>`).join('')}
          </div>` : ''}
          <div class="bg-gradient-to-br from-amber-50 to-purple-50 rounded-2xl p-5 text-center border border-amber-100">
            <p class="text-xs text-gray-500 mb-2">คะแนนรวมทั้งภาค</p>
            ${includesMoral && !_scoresHidden ? `<p class="mb-1 text-xs text-gray-600">คะแนนรายวิชา ${formatMoralPoints(coursePoints)}/${VOCATIONAL_COURSE_MAX} · คุณธรรมเต็ม ${VOCATIONAL_MORAL_MAX}</p>` : ''}
            <p class="text-4xl font-extrabold text-amber-700 mb-1">${total>0?total:'—'}<span class="text-base font-normal text-gray-400">/${allMax || '—'}</span></p>
            <p class="text-2xl font-bold text-purple-700">เกรด ${_htmlEsc(_displayGrade(s.id, grade))}
              <span class="text-sm font-semibold ${khuna.cls}"> — ${khuna.label}</span></p>
          </div>
        </div>
      </div>`
      document.body.appendChild(modal)
      modal.querySelector('#sg-close').addEventListener('click',()=>modal.remove())
      modal.addEventListener('click',e=>{if(e.target===modal)modal.remove()})
    }

    let gradeFilterQuery = ''
    let gradeCompletionFilter = 'all'
    let gradeResultFilter = 'all'
    let _scoresHidden = false
    let _savedScoreData = null

    const _studentMatchesGradeFilter = s => {
      const query = gradeFilterQuery.trim().toLowerCase()
      if (query) {
        const haystack = `${s.student_code ?? ''} ${s.full_name ?? ''}`.toLowerCase()
        if (!haystack.includes(query)) return false
      }
      const complete = _isGradeComplete(s.id)
      if (gradeCompletionFilter === 'incomplete' && complete) return false
      if (gradeCompletionFilter === 'complete' && !complete) return false
      if (gradeResultFilter !== 'all') {
        const forced = String(scoreMap[s.id]?.['__force'] ?? '').trim()
        const { grade } = _calcGradeRow(s.id)
        if (gradeResultFilter === 'flagged' && !forced && !(complete && grade === 0)) return false
        if (gradeResultFilter === 'special' && !forced) return false
      }
      return true
    }

    const _updateGradeFilterUi = () => {
      const active = !!gradeFilterQuery.trim()
        || gradeCompletionFilter !== 'all'
        || gradeResultFilter !== 'all'
      const badge = document.getElementById('grade-filter-badge')
      const filterBtn = document.getElementById('btn-grade-filter')
      if (badge) badge.classList.toggle('hidden', !active)
      if (filterBtn) {
        filterBtn.classList.toggle('bg-indigo-50', active)
        filterBtn.classList.toggle('border-indigo-300', active)
        filterBtn.classList.toggle('text-indigo-700', active)
      }
      const summary = document.getElementById('grade-filter-summary')
      if (summary) {
        const visible = students.filter(_studentMatchesGradeFilter).length
        summary.textContent = active ? `แสดง ${visible} จาก ${students.length} คน` : `ทั้งหมด ${students.length} คน`
      }
    }

    const _applyGradeFilters = () => {
      const wrap = document.getElementById('grade-grid-wrap')
      if (!wrap) return
      wrap.querySelectorAll('tr[data-sid]').forEach(row => {
        const student = students.find(s => Number(s.id) === Number(row.dataset.sid))
        row.style.display = student && _studentMatchesGradeFilter(student) ? '' : 'none'
      })
      _updateGradeFilterUi()
    }

    const _hideScoreElements = () => {
      const wrap = document.getElementById('grade-grid-wrap')
      if (!wrap) return
      _savedScoreData = []
      wrap.querySelectorAll('.grade-input').forEach(inp => {
        _savedScoreData.push({ el: inp, type: 'input', val: inp.value })
        inp.value = ''
      })
      wrap.querySelectorAll('[id^="gmid-"],[id^="gfin-"],[id^="gtotal-"],[id^="ggrade-"],[id^="gkhuna-"],[id^="gread-"],.grade-derived-td,.grade-moral-td').forEach(el => {
        _savedScoreData.push({ el, type: 'text', val: el.innerHTML })
        el.innerHTML = '—'
      })
      window._pp5HideScores = true
    }

    const _restoreScoreElements = () => {
      window._pp5HideScores = false
      _savedScoreData?.forEach(({ el, type, val }) => {
        if (type === 'input') el.value = val
        else el.innerHTML = val
      })
      _savedScoreData = null
    }

    const _renderToggleBar = () => {
      const bar = document.getElementById('grade-togglebar')
      if (!bar) return
      bar.innerHTML = `
        <div class="relative flex w-full items-center justify-between gap-3 px-4 py-2 bg-white">
          <div class="min-w-0">
            <p class="text-[11px] font-semibold text-gray-500">มุมมองและคำสั่งเพิ่มเติม</p>
            <p class="text-[10px] text-gray-400 hidden sm:block">คำสั่งเหล่านี้เปลี่ยนการแสดงผลหรือส่งออกข้อมูลเท่านั้น</p>
          </div>
          <button id="btn-grade-more" type="button"
            class="ml-auto flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition">
            ⚙️ ตัวเลือกเพิ่มเติม <span class="text-[10px]">▾</span>
          </button>
          <div id="grade-more-menu" class="hidden absolute right-4 top-[calc(100%-1px)] z-[70] w-[min(92vw,470px)] max-h-[min(70vh,520px)] overflow-y-auto rounded-2xl border border-gray-200 bg-white p-3 shadow-2xl">
            <div class="mb-3">
              <p class="px-1 mb-1.5 text-[10px] font-bold uppercase tracking-wide text-gray-400">การแสดงผล</p>
              <div class="flex flex-wrap gap-1.5">
                <button id="btn-hide-scores" type="button" class="text-[11px] px-3 py-1.5 rounded-lg font-semibold transition ${_scoresHidden ? 'bg-amber-50 text-amber-700 border border-amber-300' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}">
                  👁 ${_scoresHidden ? 'แสดงคะแนน' : 'ซ่อนคะแนน'}
                </button>
                <button id="btn-round-settings" type="button" class="text-[11px] px-3 py-1.5 rounded-lg font-semibold transition bg-gray-100 text-gray-500 hover:bg-gray-200">🔢 ปัดเลข</button>
                ${_tBtn('khuna','คุณลักษณะ',toggleKhuna)}
                ${_tBtn('read','การอ่าน',toggleRead)}
                ${_tBtn('scoreColors','🎨 จัดสีช่องคะแนน',toggleScoreColors,'bg-emerald-500 text-white shadow-sm','bg-gray-100 text-gray-500 hover:bg-gray-200')}
                ${_tBtn('forceGrade','บังคับเกรด',toggleForceGrade,'bg-rose-500 text-white shadow-sm','bg-gray-100 text-gray-500 hover:bg-gray-200')}
                ${_tBtn('bonus','⭐ คะแนนเก็บ/พิเศษ',showBonusCols,'bg-amber-500 text-white shadow-sm','bg-amber-50 text-amber-600 border border-amber-200 hover:bg-amber-100')}
                ${showBonusCols && bonusCols.length ? _tBtn('formula-link','🔗 เชื่อมสูตร',showFormulaLink,'bg-violet-500 text-white shadow-sm','bg-violet-50 text-violet-600 border border-violet-200 hover:bg-violet-100') : ''}
              </div>
            </div>
            <div class="border-t border-gray-100 pt-3">
              <p class="px-1 mb-1.5 text-[10px] font-bold uppercase tracking-wide text-gray-400">ส่งออกและส่งต่อ</p>
              <div class="flex flex-wrap gap-1.5">
                <button id="btn-export-gradeonline-excel" type="button" class="px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-teal-600 text-white shadow-sm hover:bg-teal-700 transition">📥 ดาวน์โหลด Excel GradeOnline</button>
                ${showRegradeSubmitBtn ? `
                <button id="btn-export-gradeonline" type="button" class="px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-purple-600 text-white shadow-sm hover:bg-purple-700 transition">📤 ส่งคะแนนเข้า GradeOnline</button>
                <button id="btn-submit-regrade" type="button" class="px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-pink-600 text-white shadow-sm hover:bg-pink-700 transition" title="ส่งรายชื่อนักเรียนที่ติด 0 หรือผลพิเศษเข้าระบบแก้ค้างเก่า">📤 ส่งแก้ค้างเก่า</button>` : ''}
              </div>
            </div>
          </div>
        </div>`
      document.getElementById('btn-grade-more')?.addEventListener('click', e => {
        e.stopPropagation()
        document.getElementById('grade-more-menu')?.classList.toggle('hidden')
      })
      document.getElementById('grade-more-menu')?.addEventListener('click', e => e.stopPropagation())
      document.getElementById('btn-hide-scores')?.addEventListener('click', function() {
        _scoresHidden = !_scoresHidden
        const wrap = document.getElementById('grade-grid-wrap')
        if (!wrap) return

        if (_scoresHidden) {
          _hideScoreElements()
        } else {
          _restoreScoreElements()
        }
        _renderToggleBar()
      })
      document.getElementById('btn-submit-regrade')?.addEventListener('click', async () => {
        const btn = document.getElementById('btn-submit-regrade')
        const failing = students
          .map(s => {
            const { grade } = _calcGradeRow(s.id)
            const forced = scoreMap[s.id]?.['__force'] ?? ''
            if (includesMoral && forced && Number(forced) > 0) return null
            const gradeFailedAt = forced || (grade === 0 && (!includesMoral || _isGradeComplete(s.id)) ? '0' : '')
            return gradeFailedAt ? { student_id: s.id, grade_failed_at: gradeFailedAt } : null
          })
          .filter(Boolean)
        if (!failing.length) { showToast('ไม่มีนักเรียนติดในห้องนี้ตอนนี้', 'info'); return }
        if (!confirm(`พบนักเรียนติด ${failing.length} คนในห้องนี้ ยืนยันส่งเข้าระบบแก้ค้างเก่าเลยไหม? (รายชื่อที่เคยส่งไปแล้วจะไม่ถูกส่งซ้ำ)`)) return
        btn.disabled = true; btn.textContent = 'กำลังส่ง...'
        try {
          const result = await submitClassGradesToRegrade(classData.id, failing)
          showToast(`ส่งสำเร็จ ✅ พบติด ${result.total_failing} คน — เพิ่มเข้าระบบใหม่ ${result.submitted} คน (ที่เหลือมีอยู่แล้ว)`, 'success')
        } catch (e) {
          showToast('ส่งไม่สำเร็จ: ' + (getFriendlyErrorMessage(e)), 'error')
        } finally {
          btn.disabled = false; btn.textContent = '📤 ส่งแก้ค้างเก่า'
        }
      })
      document.getElementById('btn-export-gradeonline-excel')?.addEventListener('click', () => {
        const btn = document.getElementById('btn-export-gradeonline-excel')
        const { records, incomplete } = _buildGradeOnlineRecords()
        if (incomplete.length) {
          const examples = incomplete.slice(0, 3).map(s => s.full_name).join(', ')
          showToast(`ยังมีนักเรียนกรอกคะแนนไม่ครบ ${incomplete.length} คน${examples ? ` เช่น ${examples}` : ''} — กรุณากรอกให้ครบก่อนส่งออก`, 'error')
          return
        }
        if (!records.length) {
          showToast('ยังไม่มีข้อมูลคะแนนที่พร้อมส่งออก', 'error')
          return
        }
        btn.disabled = true
        try {
          downloadGradeOnlineXlsx({ subjectName: ms?.subject_name, className: classData.class_name, records })
          showToast(`ดาวน์โหลดไฟล์ Excel แล้ว ${records.length} คน — นำเข้าใน GradeOnline ได้เลย`, 'success')
        } finally {
          btn.disabled = false
        }
      })
      // ปุ่มเดียวกัน ส่งคะแนนรวม(เต็ม 100)+เกรดของทั้งห้องเข้า GradeOnline พร้อมกันไปเลย —
      // กันด้วยโควต้าเดียวกับฝั่งเช็คชื่อ (ฟรี 1 ห้อง/ครู, สนับสนุนระดับ 2+ ไม่จำกัด) ไม่บล็อกการส่งเข้า
      // ระบบแก้ค้างเก่าด้านบนถ้าไม่ผ่านโควต้า (อันนั้นเป็นงานส่วนกลางของโรงเรียน ส่งได้ทุกคน)
      document.getElementById('btn-export-gradeonline')?.addEventListener('click', async () => {
        const gBtn = document.getElementById('btn-export-gradeonline')
        const isSupported = (window._pp5DonorTierIndex ?? 0) >= 2
        const access = _checkGradeOnlineRoomAccess(teacher?.id, classData.class_name, isSupported)
        if (!access.allowed) { _openGradeOnlineRoomPaywall(access.claimedRoom, classData.class_name); return }
        const { records, incomplete } = _buildGradeOnlineRecords()
        if (incomplete.length) {
          const examples = incomplete.slice(0, 3).map(s => s.full_name).join(', ')
          showToast(`ยังมีนักเรียนกรอกคะแนนไม่ครบ ${incomplete.length} คน${examples ? ` เช่น ${examples}` : ''} — กรุณากรอกให้ครบก่อนส่งเข้า GradeOnline`, 'error')
          return
        }
        if (!records.length) {
          showToast('ยังไม่มีข้อมูลคะแนนที่พร้อมส่งเข้า GradeOnline', 'error')
          return
        }
        if (!confirm(`เตรียมส่งคะแนนรวม(เต็ม 100)+เกรดของนักเรียน ${records.length} คนในห้องนี้ไปรอที่ GradeOnline ยืนยันไหม?`)) return
        gBtn.disabled = true; gBtn.textContent = 'กำลังเตรียมข้อมูล...'
        try {
          const shareCode = await exportClassGradesToGradeOnline(
            classData.id, teacher?.id, ms?.subject_name, classData.class_name, records)
          if (!isSupported && !access.claimedRoom) _claimGradeOnlineRoom(teacher?.id, classData.class_name)
          _openGradeOnlineResultModal(shareCode, records.length)
        } catch (e) {
          showToast('เตรียมข้อมูลไม่สำเร็จ: ' + (getFriendlyErrorMessage(e)), 'error')
        } finally {
          gBtn.disabled = false; gBtn.textContent = '📤 ส่งคะแนนเข้า GradeOnline'
        }
      })
      document.getElementById('btn-round-settings')?.addEventListener('click', _openRoundSettingsPopup)
      bar.querySelectorAll('.grade-toggle').forEach(btn=>{
        btn.addEventListener('click',()=>{
          const t=btn.dataset.toggle
          if(t==='forceGrade')toggleForceGrade=!toggleForceGrade
          if(t==='khuna')toggleKhuna=!toggleKhuna
          if(t==='read')toggleRead=!toggleRead
          if(t==='scoreColors')toggleScoreColors=!toggleScoreColors
          if(t==='bonus'){
            showBonusCols=!showBonusCols
            if(!showBonusCols) showFormulaLink=false
            if(showBonusCols && bonusCols.length===0){
              showToast('ยังไม่มีคอลัมน์พิเศษ — กด "จัดการคอลัมน์" เพื่อเพิ่ม','info')
            }
          }
          if(t==='formula-link') showFormulaLink=!showFormulaLink
          _saveToggles(); _renderToggleBar(); _renderGrid(); _applyGradeFilters(); if (_scoresHidden) _hideScoreElements()
        })
      })
    }

    // ป๊อบอัพตั้งค่าปัดเลข — เลือกได้อิสระทีละคอลัมน์ (รวมถึงช่องกรอกคะแนนเอง) + ผลรวมย่อย/รวมทั้งหมด
    // แค่ปรับการแสดงผล ไม่กระทบคะแนนจริงที่บันทึกไว้ในฐานข้อมูลเลย
    const _openRoundSettingsPopup = () => {
      document.getElementById('round-settings-popup')?.remove()
      const pop = document.createElement('div')
      pop.id = 'round-settings-popup'
      pop.className = 'fixed inset-0 z-[650] flex items-center justify-center bg-black/40 p-4'
      const _rowHtml = (key, label, maxScore) => `
        <div class="flex items-center justify-between gap-2 py-2 border-b border-gray-50 last:border-0">
          <span class="text-xs text-gray-700 truncate">${_htmlEsc(label ?? '')}${maxScore!=null?` <span class="text-gray-400">(เต็ม ${maxScore})</span>`:''}</span>
          <button type="button" class="round-set-toggle flex-shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${_isColRounded(key) ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-500'}"
            data-key="${key}">${_isColRounded(key) ? 'จำนวนเต็ม' : 'ทศนิยม'}</button>
        </div>`
      pop.innerHTML = `
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm max-h-[85vh] flex flex-col overflow-hidden">
          <div class="px-4 py-3 border-b border-gray-100 flex-shrink-0">
            <h3 class="font-bold text-gray-800 text-sm">🔢 ตั้งค่าการปัดเลขคะแนน</h3>
            <p class="text-[11px] text-gray-500 mt-0.5">คะแนนรายช่องยังเก็บตามจริง ส่วนคะแนนรวมที่เลือกปัดจะใช้คำนวณเกรดด้วย กดบันทึกใช้ร่วมกันเพื่อใช้ในหน้าครู นักเรียน และ ปพ.5</p>
            ${roundingLoadError ? '<p class="text-xs text-red-600 mt-1">ยังโหลดค่าร่วมไม่ได้ กรุณาตรวจการติดตั้ง SQL และการเชื่อมต่อ</p>' : ''}
          </div>
          <div class="overflow-y-auto flex-1 px-4 py-2">
            <p class="text-[11px] font-bold text-amber-600 uppercase tracking-wide mt-2 mb-1">ผลรวม</p>
            <div class="flex items-center justify-between gap-2 py-2 border-b border-gray-100">
              <span class="text-xs text-gray-700">สีเกรดบังคับในเอกสาร ปพ.5</span>
              <button type="button" id="forced-grade-color-toggle" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold ${forcedGradeColor==='red'?'bg-red-500 text-white':'bg-gray-900 text-white'}">${forcedGradeColor==='red'?'สีแดง':'สีดำ'}</button>
            </div>
            ${_rowHtml('mid_subtotal','รวมกลางภาค')}
            ${_rowHtml('fin_subtotal','รวมปลายภาค')}
            ${_rowHtml('total','คะแนนรวมทั้งหมด')}
            ${midCols.length ? `<p class="text-[11px] font-bold text-blue-600 uppercase tracking-wide mt-3 mb-1">คอลัมน์กลางภาค</p>${midCols.map(c=>_rowHtml(c.id, c.assignment_name, c.max_score)).join('')}` : ''}
            ${finalCols.length ? `<p class="text-[11px] font-bold text-purple-600 uppercase tracking-wide mt-3 mb-1">คอลัมน์ปลายภาค</p>${finalCols.map(c=>_rowHtml(c.id, c.assignment_name, c.max_score)).join('')}` : ''}
            ${overrideCols.length ? `<p class="text-[11px] font-bold text-teal-600 uppercase tracking-wide mt-3 mb-1">คอลัมน์อื่นๆ</p>${overrideCols.map(c=>_rowHtml(c.id, c.assignment_name, c.max_score)).join('')}` : ''}
            ${derivedCols.length ? `<p class="text-[11px] font-bold text-indigo-600 uppercase tracking-wide mt-3 mb-1">คอลัมน์คำนวณสูตร</p>${derivedCols.map(c=>_rowHtml(`derived_${c.id}`, c.assignment_name, c.max_score)).join('')}` : ''}
            ${showBonusCols && bonusCols.length ? `<p class="text-[11px] font-bold text-amber-500 uppercase tracking-wide mt-3 mb-1">คะแนนเก็บ/พิเศษ</p>${bonusCols.map(c=>_rowHtml(c.id, c.assignment_name, c.max_score)).join('')}` : ''}
          </div>
          <div class="px-4 py-3 border-t border-gray-100 flex-shrink-0">
            <button id="round-settings-save" class="w-full mb-2 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold">บันทึกใช้ร่วมกัน</button>
            <button id="round-settings-close" class="w-full py-2.5 rounded-xl bg-gray-100 text-gray-600 text-sm font-semibold hover:bg-gray-200">ปิด</button>
          </div>
        </div>`
      document.body.appendChild(pop)
      const _close = () => pop.remove()
      pop.querySelector('#round-settings-save').addEventListener('click', async e => {
        const btn = e.currentTarget
        btn.disabled = true
        btn.textContent = 'กำลังบันทึก…'
        pop.querySelectorAll('.round-set-toggle').forEach(b => { b.disabled = true })
        try {
          await saveClassScoreRounding(classData.id, { ...normalizeRounding(columnRoundSettings), forcedGradeColor })
          roundingLoadError = false
          _saveToggles()
          showToast('บันทึกค่าปัดเลขร่วมสำหรับครู นักเรียน และ ปพ.5 แล้ว', 'success')
          _close()
        } catch (err) {
          showToast('บันทึกค่าร่วมไม่สำเร็จ กรุณาตรวจการติดตั้ง SQL: ' + getFriendlyErrorMessage(err), 'error')
          btn.disabled = false
          btn.textContent = 'บันทึกใช้ร่วมกัน'
          pop.querySelectorAll('.round-set-toggle').forEach(b => { b.disabled = false })
        }
      })
      pop.querySelector('#round-settings-close').addEventListener('click', _close)
      pop.querySelector('#forced-grade-color-toggle').addEventListener('click', e => {
        forcedGradeColor = forcedGradeColor === 'red' ? 'black' : 'red'
        e.currentTarget.className = `px-2.5 py-1 rounded-lg text-[11px] font-semibold ${forcedGradeColor==='red'?'bg-red-500 text-white':'bg-gray-900 text-white'}`
        e.currentTarget.textContent = forcedGradeColor === 'red' ? 'สีแดง' : 'สีดำ'
      })
      pop.addEventListener('click', e => { if (e.target === pop) _close() })
      pop.querySelectorAll('.round-set-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.key
          columnRoundSettings[key] = !columnRoundSettings[key]
          _saveToggles()
          _renderGrid()
          _openRoundSettingsPopup()
        })
      })
    }

    let activeFormulaColumnId = null
    const _toggleFormulaEditor = (col) => {
      // Open the formula editor in the grid itself instead of a modal dialog.
      activeFormulaColumnId = activeFormulaColumnId === col.id ? null : col.id
      _renderGrid()
      if (activeFormulaColumnId != null) {
        const input = document.getElementById('grade-formula-input')
        input?.focus()
        input?.setSelectionRange(input.value.length, input.value.length)
      }
    }

    const _formulaEditorHtml = () => {
      const col = [...midCols, ...finalCols].find(c => c.id === activeFormulaColumnId)
      if (!col) return ''
      const refs = bonusWithVars.map(b => `<button type="button" data-formula-var="${b.var}"
        class="inline-flex items-center gap-1 rounded-lg border border-violet-200 bg-white px-2.5 py-1.5 text-xs hover:bg-violet-50 hover:border-violet-400">
        <span class="font-mono font-bold text-violet-700">${b.var}</span><span>${_htmlEsc(b.assignment_name)}</span>
      </button>`).join('') || '<span class="text-xs text-gray-400">ยังไม่มีคอลัมน์คะแนนพิเศษให้เลือก</span>'
      return `<section class="sticky top-0 z-40 border-b border-violet-200 bg-violet-50/95 p-3 shadow-sm backdrop-blur" data-formula-editor>
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div><h3 class="text-sm font-bold text-violet-900">🔗 สูตรคะแนน: ${_htmlEsc(col.assignment_name)}</h3>
            <p class="text-[11px] text-violet-700">พิมพ์ = เพื่อเริ่มสูตร เช่น =SUM( แล้วคลิกคอลัมน์เพื่อแทรกตัวแปร · สูตรจะบวกเพิ่มและไม่เกินคะแนนเต็ม</p></div>
          <button type="button" id="grade-formula-close" class="rounded-lg px-2 py-1 text-xs text-gray-500 hover:bg-white">ปิด</button>
        </div>
        <div class="mt-2 flex flex-wrap gap-2">
          <input id="grade-formula-input" type="text" value="${_htmlEsc(col.bonus_formula ?? '')}"
            placeholder="พิมพ์ =SUM( หรือ = แล้วเลือกคอลัมน์"
            class="min-w-[240px] flex-1 rounded-lg border border-violet-300 bg-white px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-violet-200" />
          <button type="button" id="grade-formula-test" class="rounded-lg bg-violet-100 px-3 py-2 text-xs font-medium text-violet-800 hover:bg-violet-200">ทดสอบ</button>
          ${col.bonus_formula ? '<button type="button" id="grade-formula-clear" class="rounded-lg border border-red-200 px-3 py-2 text-xs text-red-600 hover:bg-red-50">ลบสูตร</button>' : ''}
          <button type="button" id="grade-formula-save" class="rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-700">บันทึกสูตร</button>
        </div>
        <div id="grade-formula-templates" class="mt-2 hidden flex-wrap items-center gap-1.5">
          <span class="mr-1 text-[11px] text-gray-500">สูตรตัวอย่าง:</span>
          ${['=SUM(', '=MIN(', '=MAX(', '=AVG(', '=IF('].map(t => `<button type="button" data-formula-template="${t}" class="rounded-md border border-violet-200 bg-white px-2 py-1 font-mono text-[11px] text-violet-700 hover:bg-violet-100">${t}</button>`).join('')}
        </div>
        <div class="mt-2 flex flex-wrap items-center gap-1.5"><span class="text-[11px] text-gray-500">คลิกคอลัมน์เพื่อแทรก:</span>${refs}</div>
        <p id="grade-formula-result" class="mt-1 hidden text-xs"></p>
      </section>`
    }

    const _bindFormulaEditor = (wrap) => {
      const col = [...midCols, ...finalCols].find(c => c.id === activeFormulaColumnId)
      if (!col) return
      const input = wrap.querySelector('#grade-formula-input')
      const templates = wrap.querySelector('#grade-formula-templates')
      const insertText = value => {
        const start = input.selectionStart ?? input.value.length
        const end = input.selectionEnd ?? start
        input.setRangeText(value, start, end, 'end')
        input.focus()
        input.dispatchEvent(new Event('input', { bubbles: true }))
      }
      input.addEventListener('input', () => templates.classList.toggle('hidden', !input.value.trim().startsWith('=')))
      templates.classList.toggle('hidden', !input.value.trim().startsWith('='))
      wrap.querySelectorAll('[data-formula-template]').forEach(button => button.addEventListener('click', () => {
        input.value = button.dataset.formulaTemplate
        input.focus(); input.setSelectionRange(input.value.length, input.value.length)
        templates.classList.remove('hidden')
      }))
      wrap.querySelectorAll('[data-formula-var]').forEach(button => button.addEventListener('click', () => insertText(button.dataset.formulaVar)))
      wrap.querySelector('#grade-formula-close').addEventListener('click', () => { activeFormulaColumnId = null; _renderGrid() })
      wrap.querySelector('#grade-formula-test').addEventListener('click', () => {
        const resultEl = wrap.querySelector('#grade-formula-result')
        const result = evalFormula(input.value, Object.fromEntries(bonusWithVars.map(b => [b.var, 5])))
        resultEl.classList.remove('hidden')
        resultEl.className = `mt-1 text-xs ${result == null ? 'text-red-600' : 'text-emerald-700'}`
        resultEl.textContent = result == null ? 'สูตรยังไม่สมบูรณ์หรือไม่ถูกต้อง' : `ตัวอย่างเมื่อแต่ละคอลัมน์มี 5 คะแนน: โบนัสที่ได้ ${result} คะแนน`
      })
      wrap.querySelector('#grade-formula-clear')?.addEventListener('click', async () => {
        try {
          await updateScoreColumn(col.id, { bonus_formula: null, bonus_formula_refs: [] })
          col.bonus_formula = null; col.bonus_formula_refs = []
          activeFormulaColumnId = null
          showToast('ลบสูตรแล้ว ✅', 'success')
          _renderToggleBar(); _renderGrid(); _applyGradeFilters(); if (_scoresHidden) _hideScoreElements()
        } catch { showToast('บันทึกไม่สำเร็จ', 'error') }
      })
      wrap.querySelector('#grade-formula-save').addEventListener('click', async e => {
        const formula = input.value.trim()
        if (!formula) { showToast('กรุณากรอกสูตร', 'warning'); return }
        if (evalFormula(formula, Object.fromEntries(bonusWithVars.map(b => [b.var, 5]))) == null) {
          showToast('สูตรยังไม่สมบูรณ์หรือไม่ถูกต้อง', 'warning'); return
        }
        const btn = e.currentTarget
        btn.disabled = true; btn.textContent = 'กำลังบันทึก…'
        try {
          await updateScoreColumn(col.id, { bonus_formula: formula, bonus_formula_refs: bonusWithVars.map(b => ({ var: b.var, col_id: b.id })) })
          col.bonus_formula = formula; col.bonus_formula_refs = bonusWithVars.map(b => ({ var: b.var, col_id: b.id }))
          activeFormulaColumnId = null
          showToast('บันทึกสูตรแล้ว ✅', 'success')
          _renderToggleBar(); _renderGrid(); _applyGradeFilters(); if (_scoresHidden) _hideScoreElements()
        } catch { showToast('บันทึกไม่สำเร็จ', 'error'); btn.disabled = false; btn.textContent = 'บันทึกสูตร' }
      })
    }

    // คอลัมน์ระบบกลาง (ล็อก) ที่ชื่อซ้ำกันในห้องนี้ — เกิดจากบั๊กสร้างคอลัมน์ซ้ำตอน "สร้างสำเนา"/auto-fill
    // คะแนนของคอลัมน์กลุ่มนี้เป็นค่าที่ระบบคำนวณ/เติมอัตโนมัติเสมอ (ครูไม่ได้กรอกเอง) จึงลบส่วนเกินได้อย่างปลอดภัย
    // เก็บไว้แค่ id ต่ำสุดต่อชื่อ (ตัวที่ระบบจะยังคงเติมคะแนนกลับให้อัตโนมัติในรอบถัดไป) ที่เหลือถือเป็นส่วนเกินให้ลบได้
    const _lockedDupSurplusIds = (() => {
      const byName = {}
      for (const c of allCols) {
        if (!_isLockedScoreColumn(c)) continue
        ;(byName[c.assignment_name] ??= []).push(c)
      }
      const surplus = new Set()
      for (const list of Object.values(byName)) {
        if (list.length <= 1) continue
        list.sort((a, b) => a.id - b.id)
        for (const c of list.slice(1)) surplus.add(c.id)
      }
      return surplus
    })()

    const _openManageColsModal = () => {
      document.getElementById('manage-cols-modal')?.remove()
      const modal = document.createElement('div')
      modal.id = 'manage-cols-modal'
      modal.className = 'fixed inset-0 z-[600] flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4'
      const colRow = (col, group = []) => {
        const locked = _isLockedScoreColumn(col)
        const isDupSurplus = locked && _lockedDupSurplusIds.has(col.id)
        const truelyLocked = locked && !isDupSurplus
        const idx = group.findIndex(c => c.id === col.id)
        const canUp   = !locked && idx > 0 && !_isLockedScoreColumn(group[idx - 1])
        const canDown = !locked && idx >= 0 && idx < group.length - 1
        return `
        <div class="flex items-center gap-2 px-3 py-2 rounded-xl border ${truelyLocked ? 'border-emerald-100 bg-emerald-50/70' : isDupSurplus ? 'border-amber-200 bg-amber-50/70' : 'border-gray-100 hover:border-gray-200 bg-gray-50/60'}">
          ${truelyLocked
            ? `<span class="w-4 text-emerald-500 text-xs flex-shrink-0">🔒</span>`
            : isDupSurplus
              ? `<input type="checkbox" class="mcm-cb w-4 h-4 rounded accent-amber-500 flex-shrink-0" data-colid="${col.id}" title="คอลัมน์ซ้ำ (ระบบสร้างผิดพลาด)" />`
              : `<input type="checkbox" class="mcm-cb w-4 h-4 rounded accent-red-500 flex-shrink-0" data-colid="${col.id}" />`}
          <div class="flex flex-col gap-0.5 flex-shrink-0">
            <button class="mcm-move text-[10px] leading-none px-1 rounded ${canUp ? 'text-gray-400 hover:bg-gray-200' : 'text-gray-200 cursor-default'}"
              data-colid="${col.id}" data-dir="up" ${canUp ? '' : 'disabled'}>▲</button>
            <button class="mcm-move text-[10px] leading-none px-1 rounded ${canDown ? 'text-gray-400 hover:bg-gray-200' : 'text-gray-200 cursor-default'}"
              data-colid="${col.id}" data-dir="down" ${canDown ? '' : 'disabled'}>▼</button>
          </div>
          <span class="flex-1 text-xs text-gray-700 truncate">${col.assignment_name||'—'}${isDupSurplus ? ' <span class="text-amber-600 font-semibold">(ซ้ำ)</span>' : ''}</span>
          <span class="text-[11px] text-gray-400">/${col.max_score||0}</span>
          ${!locked ? `
          <button class="mcm-sync-toggle text-[10px] font-semibold px-1.5 py-0.5 rounded-lg flex-shrink-0 ${col.auto_attendance_sync ? 'bg-emerald-50 text-emerald-700' : 'text-gray-300 hover:bg-gray-100 hover:text-gray-500'}"
            data-colid="${col.id}"
            title="${col.auto_attendance_sync ? 'ปิดใช้งานดึงคะแนนจากเช็คชื่ออัตโนมัติ' : 'เปิดใช้งานดึงคะแนนจากเช็คชื่ออัตโนมัติ — sync ทุกครั้งที่เปิดหน้าบันทึกคะแนน ข้ามคนที่เคยแก้คะแนนด้วยมือ'}">🔄</button>` : ''}
          ${truelyLocked
            ? `<span class="text-[10px] text-emerald-700 font-semibold">ล็อก</span>`
            : `<button class="mcm-del text-gray-300 hover:text-red-400 text-lg transition-colors px-1 rounded hover:bg-red-50"
                data-colid="${col.id}" title="ลบคอลัมน์${isDupSurplus ? 'ซ้ำ' : ''}">🗑</button>`}
        </div>`
      }
      const bonusColRow = col => `
        <div class="flex items-center gap-2 px-3 py-2 rounded-xl border border-amber-100 bg-amber-50/40">
          <input type="text" class="mcm-bonus-name flex-1 text-xs text-amber-800 bg-transparent border-b border-transparent focus:border-amber-300 focus:outline-none px-0.5 min-w-0"
            value="${(col.assignment_name||'').replace(/"/g,'&quot;')}" data-bonusid="${col.id}" />
          <span class="text-[11px] text-amber-400 flex-shrink-0">${col.max_score ? '/'+col.max_score : '∞'}</span>
          <button class="mcm-bonus-del text-gray-300 hover:text-red-400 text-lg transition-colors px-1 rounded hover:bg-red-50 flex-shrink-0"
            data-colid="${col.id}" title="ลบคอลัมน์">🗑</button>
        </div>`
      const overrideColRow = col => `
        <div class="flex items-center gap-2 px-3 py-2 rounded-xl border border-teal-100 bg-teal-50/40">
          <span class="flex-1 text-xs text-teal-800 truncate">${_htmlEsc(col.assignment_name||'—')}</span>
          <span class="text-[10px] text-teal-500 flex-shrink-0 truncate max-w-[90px]" title="เชื่อมกับ: ${_htmlEsc(colById[col.link_column_id]?.assignment_name ?? 'ยังไม่ได้เชื่อม')}">🔗 ${_htmlEsc(colById[col.link_column_id]?.assignment_name ?? '—')}</span>
          <button class="mcm-override-del text-gray-300 hover:text-red-400 text-lg transition-colors px-1 rounded hover:bg-red-50 flex-shrink-0"
            data-colid="${col.id}" title="ลบคอลัมน์">🗑</button>
        </div>`
      modal.innerHTML = `<div class="bg-white w-full sm:max-w-md sm:rounded-2xl rounded-t-2xl shadow-2xl max-h-[80vh] flex flex-col">
        <div class="flex items-center justify-between px-5 py-4 border-b flex-shrink-0">
          <div>
            <h3 class="font-bold text-gray-800">⚙️ จัดการคอลัมน์คะแนน</h3>
            <p class="text-xs text-gray-400 mt-0.5">ลบหรือเพิ่มคอลัมน์คะแนน</p>
          </div>
          <button id="mcm-close" class="text-gray-400 hover:text-gray-600 text-2xl leading-none">×</button>
        </div>
        <div class="overflow-auto flex-1 p-5 space-y-4">
          ${(midCols.length < 5 || finalCols.length < 5) ? `
          <div class="bg-indigo-50 border border-indigo-100 rounded-xl p-3 flex items-center gap-3">
            <span class="text-xl">✨</span>
            <div class="flex-1">
              <p class="text-xs font-medium text-indigo-800">เติมคอลัมน์เริ่มต้นครบ 5+5</p>
              <p class="text-[11px] text-indigo-400">สร้างคอลัมน์เปล่าจนครบกลางภาค 5 + ปลายภาค 5</p>
            </div>
            <button id="mcm-fill-default" class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition flex-shrink-0">เติมให้ครบ</button>
          </div>` : ''}
          <!-- bulk bar -->
          <div id="mcm-bulk-bar" class="hidden flex items-center justify-between gap-3 bg-red-50 border border-red-100 rounded-xl px-3 py-2">
            <p id="mcm-bulk-count" class="text-xs font-semibold text-red-700">เลือก 0 รายการ</p>
            <button id="mcm-bulk-del" class="px-3 py-1.5 rounded-lg bg-red-500 hover:bg-red-600 text-white text-xs font-bold transition">🗑️ ลบที่เลือก</button>
          </div>
          <div>
            <div class="flex items-center justify-between mb-2">
              <h4 class="font-semibold text-blue-700 text-sm">📘 กลางภาค <span class="font-normal text-gray-400">(${midCols.length} คอลัมน์)</span></h4>
            </div>
            <div class="mcm-col-list space-y-1.5">${midCols.map(c => colRow(c, midCols)).join('')}</div>
            <button class="mcm-add mt-2.5 w-full py-2 rounded-xl border-2 border-dashed border-blue-200 text-blue-500 hover:border-blue-400 hover:bg-blue-50 text-sm transition-colors" data-type="midterm">＋ เพิ่มคอลัมน์กลางภาค</button>
          </div>
          <div>
            <div class="flex items-center justify-between mb-2">
              <h4 class="font-semibold text-purple-700 text-sm">📙 ปลายภาค <span class="font-normal text-gray-400">(${finalCols.length} คอลัมน์)</span></h4>
            </div>
            <div class="mcm-col-list space-y-1.5">${finalCols.map(c => colRow(c, finalCols)).join('')}</div>
            <button class="mcm-add mt-2.5 w-full py-2 rounded-xl border-2 border-dashed border-purple-200 text-purple-500 hover:border-purple-400 hover:bg-purple-50 text-sm transition-colors" data-type="final">＋ เพิ่มคอลัมน์ปลายภาค</button>
          </div>
          <div>
            <div class="flex items-center justify-between mb-2">
              <h4 class="font-semibold text-amber-600 text-sm">⭐ คะแนนพิเศษ (Bonus) <span class="font-normal text-gray-400">(${bonusCols.length} คอลัมน์)</span></h4>
            </div>
            <div id="mcm-bonus-list" class="space-y-1.5">${bonusCols.map(bonusColRow).join('')}</div>
            <button id="mcm-add-bonus" class="mt-2.5 w-full py-2 rounded-xl border-2 border-dashed border-amber-200 text-amber-500 hover:border-amber-400 hover:bg-amber-50 text-sm transition-colors">＋ เพิ่มคอลัมน์พิเศษ</button>
          </div>
          <div>
            <div class="flex items-center justify-between mb-2">
              <h4 class="font-semibold text-teal-700 text-sm">🔄 ปรับคะแนน <span class="font-normal text-gray-400">(${overrideCols.length} คอลัมน์)</span></h4>
            </div>
            <p class="text-[11px] text-gray-400 mb-1.5">ไม่นับใน 100 · นักเรียนไม่เห็น · ไม่ลงเอกสาร ปพ.5</p>
            <div id="mcm-override-list" class="space-y-1.5">${overrideCols.map(overrideColRow).join('')}</div>
            <button id="mcm-add-override" class="mt-2.5 w-full py-2 rounded-xl border-2 border-dashed border-teal-200 text-teal-600 hover:border-teal-400 hover:bg-teal-50 text-sm transition-colors">＋ เพิ่มคอลัมน์ปรับคะแนน</button>
          </div>
        </div>
      </div>`
      document.body.appendChild(modal)
      modal.querySelector('#mcm-close').addEventListener('click',()=>modal.remove())
      // ไม่ปิดด้วย backdrop click

      const _mcmConfirm = (message, onConfirm) => {
        document.getElementById('mcm-del-confirm')?.remove()
        const popup = document.createElement('div')
        popup.id = 'mcm-del-confirm'
        popup.className = 'fixed inset-0 z-[700] flex items-center justify-center p-6'
        popup.style.background = 'rgba(0,0,0,0.5)'
        popup.innerHTML = `
          <div class="bg-white rounded-3xl shadow-2xl w-full max-w-xs p-6 text-center">
            <div class="text-3xl mb-3">🗑️</div>
            <h4 class="font-bold text-gray-800 mb-2">ยืนยันการลบ</h4>
            <p class="text-sm text-gray-500 leading-relaxed mb-5">${message}</p>
            <div class="flex gap-3">
              <button id="mcm-conf-no" class="flex-1 py-2.5 rounded-2xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition">ยกเลิก</button>
              <button id="mcm-conf-yes" class="flex-1 py-2.5 rounded-2xl bg-red-500 hover:bg-red-600 text-white text-sm font-bold transition">ลบเลย</button>
            </div>
          </div>`
        document.body.appendChild(popup)
        popup.querySelector('#mcm-conf-no').addEventListener('click', () => popup.remove())
        popup.querySelector('#mcm-conf-yes').addEventListener('click', () => { popup.remove(); onConfirm() })
      }

      const _rerenderColLists = () => {
        modal.querySelectorAll('.mcm-col-list').forEach((el, i) => {
          const grp = i === 0 ? midCols : finalCols
          el.innerHTML = grp.map(c => colRow(c, grp)).join('')
        })
        _rebindModal()
      }

      const _rebindModal = () => {
        // rebind move buttons
        modal.querySelectorAll('.mcm-move').forEach(btn => {
          btn.addEventListener('click', async () => {
            if (btn.disabled) return
            const colId = parseInt(btn.dataset.colid)
            const dir   = btn.dataset.dir
            const grp   = midCols.findIndex(c => c.id === colId) !== -1 ? midCols : finalCols
            const idx   = grp.findIndex(c => c.id === colId)
            const swapIdx = dir === 'up' ? idx - 1 : idx + 1
            if (swapIdx < 0 || swapIdx >= grp.length) return
            if (_isLockedScoreColumn(grp[swapIdx])) return
            // สลับใน array (mutate in-place)
            const a = grp[idx], b = grp[swapIdx]
            grp[idx] = b; grp[swapIdx] = a
            // save sort_order
            const aOrder = a.sort_order ?? (idx + 1) * 10
            const bOrder = b.sort_order ?? (swapIdx + 1) * 10
            a.sort_order = bOrder; b.sort_order = aOrder
            await updateColumnSortOrders([{ id: a.id, sort_order: bOrder }, { id: b.id, sort_order: aOrder }])
            _renderGrid()
            _rerenderColLists()
          })
        })
        // rebind auto-attendance-sync toggle
        modal.querySelectorAll('.mcm-sync-toggle').forEach(btn => {
          btn.addEventListener('click', () => {
            const colId = parseInt(btn.dataset.colid)
            const col = [...midCols, ...finalCols].find(c => c.id === colId)
            if (!col) return
            const next = !col.auto_attendance_sync
            const _doToggle = async () => {
              try {
                await setColumnAutoAttendanceSync(colId, next)
                col.auto_attendance_sync = next
                showToast(next
                  ? 'เปิดใช้งานแล้ว — คะแนนจะดึงจากเช็คชื่อให้อัตโนมัติทุกครั้งที่เปิดหน้านี้ ✅'
                  : 'ปิดใช้งานแล้ว', 'success')
                _rerenderColLists()
              } catch { showToast('บันทึกไม่สำเร็จ', 'error') }
            }
            if (next) {
              _mcmConfirm(
                `เปิดใช้งานดึงคะแนนจากเช็คชื่ออัตโนมัติให้คอลัมน์ <span class="font-semibold">"${col.assignment_name}"</span>?<br/>` +
                `<span class="text-xs text-gray-500">ระบบจะคำนวณ %มาเรียนใส่ให้ทุกครั้งที่เปิดหน้าบันทึกคะแนน — คนที่เคยแก้คะแนนด้วยมือไว้ก่อนจะไม่ถูกทับ</span>`,
                _doToggle,
              )
            } else {
              _doToggle()
            }
          })
        })
        // rebind delete buttons after re-render
        modal.querySelectorAll('.mcm-del').forEach(btn => {
          btn.addEventListener('click', () => {
            const colId = parseInt(btn.dataset.colid)
            const col = [...midCols, ...finalCols].find(c => c.id === colId)
            const isDupSurplus = _lockedDupSurplusIds.has(colId)
            if (_isLockedScoreColumn(colId) && !isDupSurplus) { showToast('คอลัมน์นี้เป็นคะแนนระบบกลาง ครูไม่สามารถลบได้', 'warning'); return }
            _mcmConfirm(
              isDupSurplus
                ? `คอลัมน์นี้เป็น <span class="font-semibold">คอลัมน์ซ้ำ</span> ของ "${col?.assignment_name || ''}" (เกิดจากระบบสร้างคอลัมน์ซ้ำผิดพลาด)<br/><span class="text-xs text-gray-500">คะแนนของคอลัมน์นี้เป็นค่าที่ระบบเติมอัตโนมัติ ลบได้อย่างปลอดภัย — ระบบจะเติมคะแนนกลับให้ถูกต้องในคอลัมน์ที่เหลือของรอบถัดไป</span>`
                : `ต้องการลบ <span class="font-semibold">"${col?.assignment_name || 'คอลัมน์นี้'}"</span> ใช่ไหม?<br/><span class="text-xs text-red-500">คะแนนทั้งหมดของคอลัมน์นี้จะถูกลบด้วย</span>`,
              async () => {
                try {
                  await deleteScoreColumn(colId)
                  const mi = midCols.findIndex(c => c.id === colId)
                  const fi = finalCols.findIndex(c => c.id === colId)
                  if (mi !== -1) midCols.splice(mi, 1)
                  if (fi !== -1) finalCols.splice(fi, 1)
                  showToast('ลบคอลัมน์แล้ว ✅', 'success')
                  _renderGrid()
                  // re-render list inside modal without closing
                  const listArea = modal.querySelector('.overflow-auto')
                  if (listArea) {
                    listArea.querySelector('.space-y-1\\.5')?.remove?.()
                    // re-render mid list
                    modal.querySelectorAll('.mcm-col-list').forEach((el, i) => {
                      const grp = i === 0 ? midCols : finalCols
                      el.innerHTML = grp.map(c => colRow(c, grp)).join('')
                    })
                    _rebindModal()
                  }
                } catch { showToast('ลบไม่สำเร็จ', 'error') }
              }
            )
          })
        })
        // bulk delete bar
        const _updateBulk = () => {
          const checked = [...modal.querySelectorAll('.mcm-cb:checked')]
          const bar = modal.querySelector('#mcm-bulk-bar')
          if (bar) {
            bar.classList.toggle('hidden', checked.length === 0)
            const countEl = bar.querySelector('#mcm-bulk-count')
            if (countEl) countEl.textContent = `เลือก ${checked.length} รายการ`
          }
        }
        modal.querySelectorAll('.mcm-cb').forEach(cb => cb.addEventListener('change', _updateBulk))
        modal.querySelector('#mcm-bulk-del')?.addEventListener('click', () => {
          const checked = [...modal.querySelectorAll('.mcm-cb:checked')]
          if (!checked.length) return
          const names = checked.map(cb => {
            const col = [...midCols, ...finalCols].find(c => c.id === parseInt(cb.dataset.colid))
            return col?.assignment_name ?? `ID ${cb.dataset.colid}`
          }).join(', ')
          _mcmConfirm(
            `ลบ ${checked.length} คอลัมน์:<br/><span class="font-semibold text-sm">${names}</span>`,
            async () => {
              try {
                for (const cb of checked) {
                  const colId = parseInt(cb.dataset.colid)
                  await deleteScoreColumn(colId)
                  const mi = midCols.findIndex(c => c.id === colId)
                  const fi = finalCols.findIndex(c => c.id === colId)
                  if (mi !== -1) midCols.splice(mi, 1)
                  if (fi !== -1) finalCols.splice(fi, 1)
                }
                showToast(`ลบ ${checked.length} คอลัมน์แล้ว ✅`, 'success')
                _renderGrid()
                modal.querySelectorAll('.mcm-col-list').forEach((el, i) => {
                  el.innerHTML = (i === 0 ? midCols : finalCols).map(colRow).join('')
                })
                _rebindModal()
              } catch { showToast('ลบไม่สำเร็จ', 'error') }
            }
          )
        })
      }
      _rebindModal()

      // ── Bonus section: rename on blur ──
      const _bindBonusSection = () => {
        modal.querySelectorAll('.mcm-bonus-name').forEach(inp => {
          inp.addEventListener('blur', async () => {
            const colId = parseInt(inp.dataset.bonusid)
            const newName = inp.value.trim()
            if (!newName) return
            try {
              await updateScoreColumn(colId, { assignment_name: newName })
              const bc = bonusCols.find(c => c.id === colId)
              if (bc) bc.assignment_name = newName
              _renderGrid()
            } catch { showToast('บันทึกไม่สำเร็จ', 'error') }
          })
          inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); inp.blur() } })
        })
        modal.querySelectorAll('.mcm-bonus-del').forEach(btn => {
          btn.addEventListener('click', () => {
            const colId = parseInt(btn.dataset.colid)
            const col = bonusCols.find(c => c.id === colId)
            _mcmConfirm(
              `ลบคอลัมน์พิเศษ <span class="font-semibold">"${col?.assignment_name||'คอลัมน์นี้'}"</span>?<br/><span class="text-xs text-red-500">คะแนนที่บันทึกไว้จะถูกลบด้วย</span>`,
              async () => {
                try {
                  await deleteScoreColumn(colId)
                  const bi = bonusCols.findIndex(c => c.id === colId)
                  if (bi !== -1) bonusCols.splice(bi, 1)
                  showToast('ลบคอลัมน์พิเศษแล้ว ✅', 'success')
                  _renderGrid()
                  const listEl = modal.querySelector('#mcm-bonus-list')
                  if (listEl) { listEl.innerHTML = bonusCols.map(bonusColRow).join(''); _bindBonusSection() }
                } catch { showToast('ลบไม่สำเร็จ', 'error') }
              }
            )
          })
        })
      }
      _bindBonusSection()

      // ── Override section: delete ──
      const _bindOverrideSection = () => {
        modal.querySelectorAll('.mcm-override-del').forEach(btn => {
          btn.addEventListener('click', () => {
            const colId = parseInt(btn.dataset.colid)
            const col = overrideCols.find(c => c.id === colId)
            _mcmConfirm(
              `ลบคอลัมน์ปรับคะแนน <span class="font-semibold">"${col?.assignment_name||'คอลัมน์นี้'}"</span>?<br/><span class="text-xs text-red-500">คะแนนที่บันทึกไว้จะถูกลบด้วย (คะแนนในคอลัมน์หลักที่เคยปรับไปแล้วจะไม่ถูกย้อนกลับ)</span>`,
              async () => {
                try {
                  await deleteScoreColumn(colId)
                  const oi = overrideCols.findIndex(c => c.id === colId)
                  if (oi !== -1) overrideCols.splice(oi, 1)
                  showToast('ลบคอลัมน์ปรับคะแนนแล้ว ✅', 'success')
                  _renderGrid()
                  const listEl = modal.querySelector('#mcm-override-list')
                  if (listEl) { listEl.innerHTML = overrideCols.map(overrideColRow).join(''); _bindOverrideSection() }
                } catch { showToast('ลบไม่สำเร็จ', 'error') }
              }
            )
          })
        })
      }
      _bindOverrideSection()

      // ── Add override column ──
      modal.querySelector('#mcm-add-override')?.addEventListener('click', () => {
        document.getElementById('quick-add-override-mcm')?.remove()
        // เชื่อมกับคอลัมน์หลักได้ทุกหมวด (ระหว่างเรียน/กลางภาค/ปลายภาค) ไม่จำกัดแค่กลางภาคแล้ว
        const linkableCols = regularCols
        const pop = document.createElement('div')
        pop.id = 'quick-add-override-mcm'
        pop.className = 'fixed inset-0 z-[700] flex items-center justify-center bg-black/40 p-4'
        pop.innerHTML = `
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs p-5 space-y-3">
            <h3 class="font-bold text-teal-700">🔄 เพิ่มคอลัมน์ปรับคะแนน</h3>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block">ชื่อคอลัมน์ <span class="text-red-400">*</span></label>
              <input id="qom-name" type="text" placeholder="เช่น คะแนนสอบปรับ"
                class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-200"/>
            </div>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block">เชื่อมกับคอลัมน์หลัก <span class="text-red-400">*</span></label>
              <select id="qom-link" class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-200">
                <option value="">— เลือกคอลัมน์ —</option>
                ${linkableCols.map(c => `<option value="${c.id}">${_htmlEsc(c.assignment_name)} (${_htmlEsc(c.assignment_type ?? '—')} · เต็ม ${c.max_score ?? '—'})</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block">วิธีปรับคะแนน</label>
              <select id="qom-mode" class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-200">
                <option value="max">ใช้คะแนนที่มากกว่า (เขียนทับเฉพาะตอนคะแนนใหม่สูงกว่า)</option>
                <option value="add">บวกเพิ่มจากคะแนนตั้งต้น (คะแนนใหม่ = คะแนนตั้งต้น + คอลัมน์นี้เสมอ)</option>
              </select>
            </div>
            <div class="flex gap-3 pt-1">
              <button id="qom-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
              <button id="qom-save" class="flex-1 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold">เพิ่ม</button>
            </div>
          </div>`
        document.body.appendChild(pop)
        pop.querySelector('#qom-cancel').addEventListener('click', () => pop.remove())
        pop.querySelector('#qom-name').focus()
        pop.querySelector('#qom-save').addEventListener('click', async () => {
          const name = pop.querySelector('#qom-name').value.trim()
          const linkId = Number(pop.querySelector('#qom-link').value) || null
          const mode = pop.querySelector('#qom-mode').value === 'add' ? 'add' : 'max'
          if (!name) { showToast('กรุณากรอกชื่อคอลัมน์', 'warning'); return }
          if (!linkId) { showToast('กรุณาเลือกคอลัมน์ที่จะเชื่อม', 'warning'); return }
          const linked = linkableCols.find(c => c.id === linkId)
          const btn = pop.querySelector('#qom-save')
          btn.disabled = true; btn.textContent = '⏳'
          try {
            await createScoreColumn({ class_id: classData.id, assignment_name: name,
              assignment_type: 'คะแนนพิเศษ', sheet_column: '', max_score: linked?.max_score ?? null,
              column_type: 'override', link_column_id: linkId, override_mode: mode })
            pop.remove()
            modal.remove()
            renderGradesGrid(teacher, classData)
            showToast(`เพิ่ม "${name}" แล้ว ✅`, 'success')
          } catch (err) {
            showToast('เพิ่มไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
            btn.disabled = false; btn.textContent = 'เพิ่ม'
          }
        })
      })

      // ── Add bonus column ──
      modal.querySelector('#mcm-add-bonus')?.addEventListener('click', () => {
        document.getElementById('quick-add-bonus-mcm')?.remove()
        const pop = document.createElement('div')
        pop.id = 'quick-add-bonus-mcm'
        pop.className = 'fixed inset-0 z-[700] flex items-center justify-center bg-black/40 p-4'
        pop.innerHTML = `
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs p-5 space-y-3">
            <h3 class="font-bold text-amber-700">⭐ เพิ่มคอลัมน์พิเศษ</h3>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block">ชื่อคอลัมน์ <span class="text-red-400">*</span></label>
              <input id="qbm-name" type="text" placeholder="เช่น ส่งการบ้าน, ความตั้งใจ"
                class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-200"/>
            </div>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block">คะแนนเต็ม <span class="text-gray-400 font-normal">(ไม่บังคับ)</span></label>
              <input id="qbm-max" type="number" min="0" placeholder="ไม่จำกัด"
                class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-200"/>
            </div>
            <div class="flex gap-3 pt-1">
              <button id="qbm-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
              <button id="qbm-save" class="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold">เพิ่ม</button>
            </div>
          </div>`
        document.body.appendChild(pop)
        pop.querySelector('#qbm-cancel').addEventListener('click', () => pop.remove())
        pop.querySelector('#qbm-name').focus()
        pop.querySelector('#qbm-save').addEventListener('click', async () => {
          const name = pop.querySelector('#qbm-name').value.trim()
          const max  = pop.querySelector('#qbm-max').value ? parseFloat(pop.querySelector('#qbm-max').value) : null
          if (!name) { showToast('กรุณากรอกชื่อคอลัมน์', 'warning'); return }
          const btn = pop.querySelector('#qbm-save')
          btn.disabled = true; btn.textContent = '⏳'
          try {
            const newCol = await createScoreColumn({ class_id: classData.id, assignment_name: name,
              assignment_type: 'คะแนนพิเศษ', sheet_column: '', max_score: max, column_type: 'bonus',
              formula: null, formula_refs: [] })
            pop.remove()
            // reload grid + reopen modal
            modal.remove()
            renderGradesGrid(teacher, classData)
            showToast(`เพิ่ม "${name}" แล้ว ✅`, 'success')
          } catch (err) {
            showToast('เพิ่มไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
            btn.disabled = false; btn.textContent = 'เพิ่ม'
          }
        })
      })

      modal.querySelectorAll('.mcm-add').forEach(btn=>{
        btn.addEventListener('click',()=>{
          modal.remove()
          _openAddColumnModal(classData,btn.dataset.type,()=>renderGradesGrid(teacher,classData))
        })
      })
      modal.querySelector('#mcm-fill-default')?.addEventListener('click',async()=>{
        const btn=modal.querySelector('#mcm-fill-default')
        btn.disabled=true;btn.textContent='กำลังสร้าง...'
        try{
          const needMid=Math.max(0,5-midCols.length)
          const needFin=Math.max(0,5-finalCols.length)
          const mkCol2 = (type, n) => createScoreColumn({
            class_id: classData.id, assignment_name: `คะแนนที่ ${n}`,
            max_score: 20, assignment_type: type, sheet_column: '',
          })
          for (let i = 1; i <= needMid; i++) await mkCol2('midterm', midCols.length + i)
          for (let i = 1; i <= needFin; i++) await mkCol2('final', finalCols.length + i)
          modal.remove()
          renderGradesGrid(teacher,classData)
        }catch{showToast('สร้างคอลัมน์ไม่สำเร็จ','error');btn.disabled=false;btn.textContent='เติมให้ครบ'}
      })
    }

    const _readCell = (sid) => {
      if (!toggleRead) return '<td class="border border-sky-100 text-center text-gray-300 text-[10px]">—</td>'
      const re = readingEvalMap[sid]
      return re
        ? '<td class="border border-sky-100 text-center bg-sky-50/40 text-[11px] font-semibold ' + re.cls + '" id="gread-' + sid + '">' + re.label + '</td>'
        : '<td class="border border-sky-100 text-center text-gray-300 text-[10px]" id="gread-' + sid + '">—</td>'
    }

    const _fmtDate = iso => { const d=new Date(iso); return `${d.getDate()}/${d.getMonth()+1} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}` }

    const _showHistoryPopup = (sid, colId, colName, history) => {
      document.getElementById('score-hist-popup')?.remove()
      if (!history?.length) return
      let calc = '', running = 0
      history.forEach((e, i) => {
        running += e.d
        if (i === 0) calc += String(e.d)
        else calc += (e.d >= 0 ? ` + ${e.d}` : ` − ${Math.abs(e.d)}`)
      })
      calc += ` = ${Math.round(running * 1000) / 1000}`
      const student = students.find(s => s.id === sid)
      const pop = document.createElement('div')
      pop.id = 'score-hist-popup'
      pop.className = 'fixed inset-0 z-[450] flex items-end sm:items-center justify-center p-4'
      pop.style.background = 'rgba(0,0,0,0.4)'
      pop.innerHTML = `
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden">
          <div class="bg-indigo-50 px-5 py-3 border-b border-indigo-100">
            <p class="font-bold text-indigo-700 text-sm">ประวัติคะแนน — ${_htmlEsc(colName)}</p>
            <p class="text-xs text-indigo-400">${_htmlEsc(student?.full_name ?? '')}</p>
          </div>
          <div class="p-4">
            <div class="space-y-1 mb-3 max-h-44 overflow-y-auto">
              ${history.map(e => `
                <div class="flex justify-between items-center text-xs py-1 border-b border-gray-50">
                  <span class="text-gray-400">${_fmtDate(e.at)}</span>
                  <span class="font-semibold ${e.d >= 0 ? 'text-emerald-600' : 'text-rose-600'}">${e.d >= 0 ? '+' : ''}${e.d}</span>
                </div>`).join('')}
            </div>
            <div class="bg-indigo-50 rounded-xl px-3 py-2 text-xs font-mono text-indigo-700 text-center">${calc}</div>
          </div>
          <div class="px-5 pb-4 flex gap-2">
            <button id="hist-reset" class="flex-1 py-2 rounded-xl border border-rose-200 text-rose-600 text-xs hover:bg-rose-50 transition">รีเซ็ตประวัติ</button>
            <button id="hist-close" class="flex-1 py-2 rounded-xl border border-gray-200 text-gray-500 text-xs hover:bg-gray-50 transition">ปิด</button>
          </div>
        </div>`
      document.body.appendChild(pop)
      pop.querySelector('#hist-close').addEventListener('click', () => pop.remove())
      pop.querySelector('#hist-reset').addEventListener('click', async () => {
        const current = scoreMap[sid]?.[colId]?.final
        if (current == null) { pop.remove(); return }
        try {
          const result = await saveStudentScore(classData.id, sid, colId, current, {})
          if (result) {
            if (!scoreMap[sid]) scoreMap[sid] = {}
            scoreMap[sid][colId] = { orig: result.history[0]?.d ?? result.final, retake: null, final: result.final, history: result.history }
            const grWrap = document.getElementById('grade-grid-wrap')
            const inp = grWrap?.querySelector(`.grade-input[data-sid="${sid}"][data-col="${colId}"]`)
            if (inp) inp.value = result.final !== null ? String(result.final) : ''
            inp?.closest('td')?.querySelector('.hist-indicator')?.remove()
            showToast('รีเซ็ตประวัติแล้ว', 'success')
            await _applyOverrideIfNeeded(sid, colId)
          }
        } catch { showToast('ไม่สำเร็จ', 'error') }
        pop.remove()
      })
      pop.addEventListener('click', e => { if (e.target === pop) pop.remove() })
    }

    const _showMassScorePopup = (colId, colName, maxScore) => {
      document.getElementById('mass-score-popup')?.remove()
      const pop = document.createElement('div')
      pop.id = 'mass-score-popup'
      pop.className = 'fixed inset-0 z-[450] flex items-end sm:items-center justify-center p-4'
      pop.style.background = 'rgba(0,0,0,0.4)'
      pop.innerHTML = `
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs overflow-hidden">
          <div class="bg-blue-50 px-5 py-3 border-b border-blue-100">
            <p class="font-bold text-blue-700 text-sm">ตั้งคะแนนทั้งห้อง</p>
            <p class="text-xs text-blue-400">${_htmlEsc(colName)}${maxScore ? ' (เต็ม ' + maxScore + ')' : ''}</p>
          </div>
          <div class="p-4 space-y-2">
            <p class="text-xs text-gray-500">ใส่ตัวเลข หรือ +/- สำหรับสะสม</p>
            <input type="text" id="mass-inp" inputmode="decimal" autocomplete="off"
              class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-center text-xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="+5 / 10 / -2"/>
            <p id="mass-preview" class="text-xs text-center text-gray-400 h-4"></p>
          </div>
          <div class="px-5 pb-5 flex gap-2">
            <button id="mass-cancel" class="flex-1 py-2.5 rounded-2xl border border-gray-200 text-gray-500 text-sm hover:bg-gray-50 transition">ยกเลิก</button>
            <button id="mass-confirm" class="flex-1 py-2.5 rounded-2xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition">ตั้งค่า</button>
          </div>
        </div>`
      document.body.appendChild(pop)
      const inp = pop.querySelector('#mass-inp')
      const preview = pop.querySelector('#mass-preview')
      inp.addEventListener('input', () => {
        const v = inp.value.trim(); if (!v) { preview.textContent = ''; return }
        const num = parseFloat(v); if (isNaN(num)) { preview.textContent = ''; return }
        preview.textContent = /^[+-]/.test(v) ? `บวก/ลบ ${num >= 0 ? '+' : ''}${num} ใน ${students.length} คน` : `ตั้งเป็น ${num} ใน ${students.length} คน`
      })
      pop.querySelector('#mass-cancel').addEventListener('click', () => pop.remove())
      pop.querySelector('#mass-confirm').addEventListener('click', async () => {
        const v = inp.value.trim(); if (!v) { pop.remove(); return }
        const btn = pop.querySelector('#mass-confirm')
        btn.disabled = true; btn.textContent = '⏳'
        let saved = 0, failed = 0, clampedCount = 0
        for (const s of students) {
          const currentHist = scoreMap[s.id]?.[colId]?.history ?? []
          try {
            const result = await saveStudentScore(classData.id, s.id, colId, v, { currentHistory: currentHist, max: maxScore ?? null })
            if (result) {
              if (result.clamped) clampedCount++
              if (!scoreMap[s.id]) scoreMap[s.id] = {}
              scoreMap[s.id][colId] = { orig: result.history[0]?.d ?? result.final, retake: null, final: result.final, history: result.history }
              const grWrap = document.getElementById('grade-grid-wrap')
              const el = grWrap?.querySelector(`.grade-input[data-sid="${s.id}"][data-col="${colId}"]`)
              if (el) { el.value = result.final !== null ? String(result.final) : ''; el.style.boxShadow = '0 0 0 2px #059669'; setTimeout(() => el.style.boxShadow = '', 700) }
              const cell = el?.closest('td')
              if (result.history.length > 1) {
                if (!cell?.querySelector('.hist-indicator')) {
                  const ind = document.createElement('span')
                  ind.className = 'hist-indicator absolute top-0 right-0 text-[7px] text-indigo-400 leading-none cursor-pointer px-0.5 bg-white/80 rounded-bl'
                  ind.textContent = 'Δ'; ind.dataset.sid = s.id; ind.dataset.col = colId
                  cell?.appendChild(ind)
                }
              } else { cell?.querySelector('.hist-indicator')?.remove() }
              saved++
              await _applyOverrideIfNeeded(s.id, colId)
            }
          } catch { failed++ }
        }
        students.forEach(s => {
          const { midRaw: mRaw, finRaw: fRaw, total, grade, khuna } = _calcGradeRow(s.id)
          const midEl = document.getElementById(`gmid-${s.id}`), finEl = document.getElementById(`gfin-${s.id}`)
          if (midEl) midEl.textContent = mRaw > 0 ? _fmtAgg('mid_subtotal', mRaw, 1) : '—'
          if (finEl) finEl.textContent = fRaw > 0 ? _fmtAgg('fin_subtotal', fRaw, 1) : '—'
          const tEl = document.getElementById(`gtotal-${s.id}`), gEl = document.getElementById(`ggrade-${s.id}`), kEl = document.getElementById(`gkhuna-${s.id}`)
          if (tEl) tEl.textContent = total > 0 ? total : '—'
          if (gEl) gEl.textContent = _displayGrade(s.id, grade)
          if (kEl) { kEl.textContent = khuna.label; kEl.className = `border border-emerald-100 text-center bg-emerald-50 text-xs font-medium ${khuna.cls}` }
        })
        showToast(`ตั้งคะแนนสำเร็จ ${saved}/${students.length} คน${clampedCount ? ' (ปรับ ' + clampedCount + ' คนที่เกินคะแนนเต็มอัตโนมัติ)' : ''}${failed ? ' (ล้มเหลว ' + failed + ')' : ''}`, saved > 0 ? 'success' : 'error')
        pop.remove()
      })
      pop.addEventListener('click', e => { if (e.target === pop) pop.remove() })
      setTimeout(() => inp.focus(), 60)
    }

    let activeCellFormula = null
    let gradeSelectionController = null
    const _cellFormulaEditorHtml = () => `<section data-cell-formula-editor class="hidden sticky top-0 z-40 border-b border-violet-200 bg-violet-50/95 p-3 shadow-sm backdrop-blur">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div><div class="text-sm font-bold text-violet-900">สูตรเฉพาะช่องคะแนน</div><p class="text-[11px] text-violet-700">พิมพ์ = แล้วใส่สูตร หรือคลิกหัวคอลัมน์/ช่องคะแนนเพื่อแทรกการอ้างอิง · Enter บันทึก · Esc ยกเลิก</p></div>
        <div class="flex flex-wrap gap-1">${['=SUM(', '=MIN(', '=MAX(', '=AVG(', '=IF('].map(t => `<button type="button" data-cell-template="${t}" class="rounded-md border border-violet-200 bg-white px-2 py-1 font-mono text-[11px] text-violet-700 hover:bg-violet-100">${t}</button>`).join('')}</div>
      </div><div data-cell-refs class="mt-2 flex flex-wrap gap-1 text-[11px] text-gray-600"></div>
    </section>`

    const _renderGrid = () => {
      gradeSelectionController?.abort()
      gradeSelectionController = null
      const midMax = _groupMax(midCols), finMax = _groupMax(finalCols)
      const wrap = document.getElementById('grade-grid-wrap')
      if (!wrap) return

      const head = `
        <tr style="position:sticky;top:0;z-index:31">
          <th class="${stickyL} bg-gray-100 text-gray-500 text-xs" style="width:28px" rowspan="3">#</th>
          <th class="${stickyM} bg-gray-100 text-gray-500 text-xs" style="left:28px;width:64px" rowspan="3">รหัส</th>
          <th class="${stickyM} bg-gray-100 text-gray-500 text-xs text-left px-2" style="left:92px;min-width:${nameW}px" rowspan="3">ชื่อ-นามสกุล</th>
          <th colspan="${midCols.length+1}" class="${thBase} bg-blue-600 text-white font-semibold py-1.5">
            📘 กลางภาค${midMax>0?' (เต็ม '+midMax+')':''}</th>
          <th colspan="${finalCols.length+1}" class="${thBase} bg-purple-600 text-white font-semibold py-1.5">
            📙 ปลายภาค${finMax>0?' (เต็ม '+finMax+')':''}</th>
          ${derivedCols.length ? `<th colspan="${derivedCols.length}" class="${thBase} bg-indigo-600 text-white font-semibold py-1.5">🧮 อ้างอิงสูตร</th>` : ''}
          ${overrideCols.length ? `<th colspan="${overrideCols.length}" class="${thBase} bg-teal-600 text-white font-semibold py-1.5">🔄 ปรับคะแนน</th>` : ''}
          ${showBonusCols ? `<th colspan="${bonusCols.length+1}" class="${thBase} bg-amber-500 text-white font-semibold py-1.5">⭐ คะแนนเก็บ/พิเศษ</th>` : ''}
          ${showsMoral ? `<th colspan="${VOCATIONAL_MORAL_COLUMNS.length}" class="${thBase} bg-emerald-700 text-white font-semibold py-1.5">คุณธรรม (เต็ม ${VOCATIONAL_MORAL_MAX})</th>` : ''}
          <th class="${thBase} bg-amber-50 font-semibold text-amber-700 text-xs" style="min-width:58px" rowspan="3">รวม<div class="text-[9px] font-normal text-amber-400">/${includesMoral ? VOCATIONAL_COURSE_MAX + VOCATIONAL_MORAL_MAX : (_groupMax(gradeCols) || '?')}</div></th>
          <th class="${thBase} bg-purple-50 font-semibold text-purple-700 text-xs" style="min-width:50px" rowspan="3">เกรด</th>
          ${toggleForceGrade?`<th class="${thBase} bg-rose-50 text-rose-600 text-xs" style="min-width:32px;width:32px" rowspan="3"><div class="text-[9px] font-semibold leading-tight">บัง<br/>คับ</div></th>`:''}
          <th class="${thBase} bg-emerald-50 font-medium text-emerald-700 text-xs" style="min-width:72px" rowspan="3">คุณลักษณะ${!toggleKhuna?`<div class="text-[9px] font-normal text-emerald-300">ปิดอยู่</div>`:''}</th>
          <th class="${thBase} bg-sky-50 font-medium text-sky-600 text-xs" style="min-width:82px" rowspan="3">การอ่านฯ<div class="text-[9px] font-normal text-sky-400">${toggleRead?'ผลประเมิน':'ปิดอยู่'}</div></th>
        </tr>
        <tr style="position:sticky;top:24px;z-index:30">
          ${midCols.map(c=>`<th class="${thBase} bg-blue-50" style="width:${colW}px;min-width:${colW}px">
            <div class="flex items-center justify-between gap-0.5 px-0.5">
              <span class="col-sheet-ref font-mono text-[11px] flex-1 text-center rounded px-0.5 py-0.5 ${_isLockedScoreColumn(c) ? 'text-emerald-700 bg-emerald-50 cursor-not-allowed' : 'text-blue-600 cursor-pointer hover:bg-blue-100'}"
                data-colid="${c.id}" title="${_isLockedScoreColumn(c) ? 'คะแนนระบบกลาง: แก้ไขไม่ได้' : 'คลิกเพื่อเลือกคอลัมน์ Sheet'}">${c.sheet_column||'—'}</span>
              <button class="btn-select-grade-col text-blue-400 hover:text-blue-700 text-[10px] leading-none flex-shrink-0" data-colid="${c.id}" title="เลือกทั้งคอลัมน์คะแนน">▤</button>
              <button class="btn-mass-score text-blue-300 hover:text-blue-600 text-[10px] leading-none flex-shrink-0" data-colid="${c.id}" data-colname="${_htmlEsc(c.assignment_name)}" data-max="${c.max_score??''}" title="ตั้งคะแนนทั้งห้อง">🌐</button>
              ${!_isLockedScoreColumn(c) ? `<button class="btn-scan-col text-blue-300 hover:text-blue-600 text-[10px] leading-none flex-shrink-0" data-colid="${c.id}" title="สแกน QR บันทึกคะแนนคอลัมน์นี้">📷</button>` : ''}
              ${showFormulaLink ? `<button class="btn-formula-link text-[10px] leading-none flex-shrink-0 ${c.bonus_formula ? 'text-violet-500' : 'text-gray-300 hover:text-violet-400'}" data-colid="${c.id}" title="${c.bonus_formula ? '🔗 = '+c.bonus_formula : 'เปิดแถบสูตรในตาราง'}">🔗</button>` : ''}
            </div>
          </th>`).join('')}
          <th class="${thBase} bg-blue-50" style="width:30px">
            <button class="btn-add-col text-blue-500 hover:bg-blue-100 rounded-full w-5 h-5 font-bold text-sm leading-none mx-auto block" data-type="midterm">＋</button></th>
          ${finalCols.map(c=>`<th class="${thBase} bg-purple-50" style="width:${colW}px;min-width:${colW}px">
            <div class="flex items-center justify-between gap-0.5 px-0.5">
              <span class="col-sheet-ref font-mono text-[11px] flex-1 text-center rounded px-0.5 py-0.5 ${_isLockedScoreColumn(c) ? 'text-emerald-700 bg-emerald-50 cursor-not-allowed' : 'text-purple-600 cursor-pointer hover:bg-purple-100'}"
                data-colid="${c.id}" title="${_isLockedScoreColumn(c) ? 'คะแนนระบบกลาง: แก้ไขไม่ได้' : 'คลิกเพื่อเลือกคอลัมน์ Sheet'}">${c.sheet_column||'—'}</span>
              <button class="btn-select-grade-col text-purple-400 hover:text-purple-700 text-[10px] leading-none flex-shrink-0" data-colid="${c.id}" title="เลือกทั้งคอลัมน์คะแนน">▤</button>
              <button class="btn-mass-score text-purple-300 hover:text-purple-600 text-[10px] leading-none flex-shrink-0" data-colid="${c.id}" data-colname="${_htmlEsc(c.assignment_name)}" data-max="${c.max_score??''}" title="ตั้งคะแนนทั้งห้อง">🌐</button>
              ${!_isLockedScoreColumn(c) ? `<button class="btn-scan-col text-purple-300 hover:text-purple-600 text-[10px] leading-none flex-shrink-0" data-colid="${c.id}" title="สแกน QR บันทึกคะแนนคอลัมน์นี้">📷</button>` : ''}
              ${showFormulaLink ? `<button class="btn-formula-link text-[10px] leading-none flex-shrink-0 ${c.bonus_formula ? 'text-violet-500' : 'text-gray-300 hover:text-violet-400'}" data-colid="${c.id}" title="${c.bonus_formula ? '🔗 = '+c.bonus_formula : 'เปิดแถบสูตรในตาราง'}">🔗</button>` : ''}
            </div>
          </th>`).join('')}
          <th class="${thBase} bg-purple-50" style="width:30px">
            <button class="btn-add-col text-purple-500 hover:bg-purple-100 rounded-full w-5 h-5 font-bold text-sm leading-none mx-auto block" data-type="final">＋</button></th>
          ${derivedCols.map(c=>`<th class="${thBase} bg-indigo-50" style="width:${colW}px;min-width:${colW}px">
            <span class="text-[10px] text-indigo-400 font-mono block text-center truncate" title="${c.formula??''}">${c.formula??'—'}</span>
          </th>`).join('')}
          ${overrideCols.map(c=>`<th class="${thBase} bg-teal-50" style="width:${colW}px;min-width:${colW}px">
            <div class="flex items-center justify-between gap-0.5 px-0.5">
              <span class="text-[10px] text-teal-500 flex-1 text-center truncate" title="เชื่อมกับ: ${_htmlEsc(colById[c.link_column_id]?.assignment_name ?? 'ยังไม่ได้เชื่อม')}">🔗</span>
              <button class="btn-select-grade-col text-teal-400 hover:text-teal-700 text-[10px] leading-none flex-shrink-0" data-colid="${c.id}" title="เลือกทั้งคอลัมน์คะแนน">▤</button>
              <button class="btn-mass-score text-teal-300 hover:text-teal-600 text-[10px] leading-none flex-shrink-0" data-colid="${c.id}" data-colname="${_htmlEsc(c.assignment_name)}" data-max="${c.max_score??''}" title="ตั้งคะแนนทั้งห้อง">🌐</button>
            </div>
          </th>`).join('')}
          ${showBonusCols ? bonusCols.map(c=>`<th class="${thBase} bg-amber-50" style="width:${colW}px;min-width:${colW}px">
            <div class="flex items-center justify-between gap-0.5 px-0.5">
              <span class="text-[11px] text-amber-500 flex-1 text-center">${c.sheet_column||'—'}</span>
              <button class="btn-select-grade-col text-amber-400 hover:text-amber-700 text-[10px] leading-none flex-shrink-0" data-colid="${c.id}" title="เลือกทั้งคอลัมน์คะแนน">▤</button>
              <button class="btn-mass-score text-amber-300 hover:text-amber-600 text-[10px] leading-none flex-shrink-0" data-colid="${c.id}" data-colname="${_htmlEsc(c.assignment_name)}" data-max="${c.max_score??''}" title="ตั้งคะแนนทั้งห้อง">🌐</button>
              ${!_isLockedScoreColumn(c) ? `<button class="btn-scan-col text-amber-300 hover:text-amber-600 text-[10px] leading-none flex-shrink-0" data-colid="${c.id}" title="สแกน QR บันทึกคะแนนคอลัมน์นี้">📷</button>` : ''}
            </div>
          </th>`).join('') : ''}
          ${showBonusCols ? `<th class="${thBase} bg-amber-50" style="width:30px">
            <button class="btn-add-bonus text-amber-500 hover:bg-amber-100 rounded-full w-5 h-5 font-bold text-sm leading-none mx-auto block">＋</button></th>` : ''}
          ${showsMoral ? VOCATIONAL_MORAL_COLUMNS.map(c => `<th rowspan="2" class="${thBase} min-w-[76px] bg-emerald-50 px-2 text-xs text-emerald-800" title="คะแนนระบบกลาง">
            ${c.label}<span class="block text-[10px] font-normal">/${c.max}</span>
          </th>`).join('') : ''}
        </tr>
        <tr style="position:sticky;top:48px;z-index:30">
          ${midCols.map(c=>`<th class="${thBase} bg-blue-50" style="width:${colW}px;min-width:${colW}px">
            <span class="col-edit formula-ref text-[11px] px-1 rounded block truncate ${_isLockedScoreColumn(c) ? 'text-emerald-800 cursor-not-allowed' : 'text-gray-700 cursor-text hover:bg-blue-50'}"
              contenteditable="${_isLockedScoreColumn(c) ? 'false' : 'true'}" data-colid="${c.id}" data-field="assignment_name" title="${_isLockedScoreColumn(c) ? _lockedColTitle(c) : ''}">${c.assignment_name||'—'}</span>
            <span class="col-max text-[10px] select-none ${_isLockedScoreColumn(c) ? 'text-emerald-700 cursor-not-allowed' : 'text-gray-400 cursor-pointer hover:text-blue-500 hover:underline'}"
              data-colid="${c.id}" title="${_isLockedScoreColumn(c) ? 'คะแนนระบบกลาง: แก้ไขไม่ได้' : 'คลิกเพื่อแก้คะแนนเต็ม'}">/<span class="font-medium">${c.max_score||0}</span></span>
            ${c.assignment_name === 'คะแนนละหมาด' ? `<span class="block text-[8px] text-teal-500 leading-tight mt-0.5 whitespace-nowrap overflow-hidden" title="คะแนนนี้มาจากการบันทึกของครูที่ปรึกษาศาสนา ถ้าคะแนนว่าง แสดงว่าครูยังไม่ได้บันทึก">📋 ครูที่ปรึกษาศาสนา</span>` : ''}</th>`).join('')}
          <th class="${thBase} bg-blue-50" style="width:30px"></th>
          ${finalCols.map(c=>`<th class="${thBase} bg-purple-50" style="width:${colW}px;min-width:${colW}px">
            <span class="col-edit formula-ref text-[11px] px-1 rounded block truncate ${_isLockedScoreColumn(c) ? 'text-emerald-800 cursor-not-allowed' : 'text-gray-700 cursor-text hover:bg-purple-50'}"
              contenteditable="${_isLockedScoreColumn(c) ? 'false' : 'true'}" data-colid="${c.id}" data-field="assignment_name" title="${_isLockedScoreColumn(c) ? _lockedColTitle(c) : ''}">${c.assignment_name||'—'}</span>
            <span class="col-max text-[10px] select-none ${_isLockedScoreColumn(c) ? 'text-emerald-700 cursor-not-allowed' : 'text-gray-400 cursor-pointer hover:text-purple-500 hover:underline'}"
              data-colid="${c.id}" title="${_isLockedScoreColumn(c) ? 'คะแนนระบบกลาง: แก้ไขไม่ได้' : 'คลิกเพื่อแก้คะแนนเต็ม'}">/<span class="font-medium">${c.max_score||0}</span></span>
            ${c.assignment_name === 'คะแนนละหมาด' ? `<span class="block text-[8px] text-teal-500 leading-tight mt-0.5 whitespace-nowrap overflow-hidden" title="คะแนนนี้มาจากการบันทึกของครูที่ปรึกษาศาสนา ถ้าคะแนนว่าง แสดงว่าครูยังไม่ได้บันทึก">📋 ครูที่ปรึกษาศาสนา</span>` : ''}</th>`).join('')}
          <th class="${thBase} bg-purple-50" style="width:30px"></th>
          ${derivedCols.map(c=>`<th class="${thBase} bg-indigo-50" style="width:${colW}px;min-width:${colW}px">
            <span class="text-[11px] text-indigo-700 font-medium block text-center truncate">${c.assignment_name}</span>
            <span class="text-[10px] text-indigo-400">/${c.max_score??'?'}</span>
          </th>`).join('')}
          ${overrideCols.map(c=>`<th class="${thBase} bg-teal-50" style="width:${colW}px;min-width:${colW}px">
            <span class="col-edit formula-ref text-[11px] px-1 rounded block truncate text-teal-700 cursor-text hover:bg-teal-100"
              contenteditable="true" data-colid="${c.id}" data-field="assignment_name">${c.assignment_name||'—'}</span>
            <span class="text-[10px] text-teal-400">/${c.max_score??'?'}</span>
          </th>`).join('')}
          ${showBonusCols ? bonusCols.map(c=>`<th class="${thBase} bg-amber-50" style="width:${colW}px;min-width:${colW}px">
            <span class="col-edit formula-ref text-[11px] px-1 rounded block truncate text-amber-700 cursor-text hover:bg-amber-100"
              contenteditable="true" data-colid="${c.id}" data-field="assignment_name">${c.assignment_name||'—'}</span>
            <span class="text-[10px] text-amber-400">${c.max_score ? '/'+c.max_score : '(ไม่จำกัด)'}</span>
          </th>`).join('') : ''}
          ${showBonusCols ? `<th class="${thBase} bg-amber-50" style="width:30px"></th>` : ''}
        </tr>`

      const body = students.map((s,i) => {
        const { midRaw, finRaw, total, grade, khuna } = _calcGradeRow(s.id)
        const fg = scoreMap[s.id]?.['__force'] ?? ''
        const displayGrade = _displayGrade(s.id, grade)
        return `<tr class="hover:bg-gray-50 transition" data-sid="${s.id}">
          <td class="${stickyL} text-center text-gray-400" style="width:28px">${i+1}</td>
          <td class="${stickyM} text-center font-mono text-gray-600" style="left:28px;width:64px">${s.student_code}</td>
          <td class="${stickyM} px-2 student-name-cell cursor-pointer hover:bg-indigo-50" style="left:92px;min-width:${nameW}px" data-idx="${i}">
            <div class="flex items-center gap-1.5 py-1">
              ${s.image_url?`<img src="${s.image_url}" class="w-6 h-6 rounded object-cover flex-shrink-0"/>`:'<span class="flex-shrink-0">👤</span>'}
              <span class="text-gray-800 text-xs truncate max-w-[100px]">${s.full_name}</span>
            </div>
          </td>
          ${midCols.map(c=>{const v=_displayScore(s.id,c)??'';const hh=_hasHistory(s.id,c.id);return `<td class="border border-gray-100 text-center p-0 relative"
            style="width:${colW}px;min-width:${colW}px;height:30px;${_scoreColorStyle(c,v)}">
            <input class="grade-input w-full h-full text-center text-xs ${_isLockedScoreColumn(c) ? 'bg-emerald-50/60 text-emerald-800 cursor-not-allowed' : 'bg-transparent focus:bg-blue-50 focus:outline-none focus:ring-1 focus:ring-blue-300 focus:rounded'}"
              type="text" inputmode="decimal" value="${_fmtEntryScore(c.id, v)}" placeholder="—"
              data-sid="${s.id}" data-col="${c.id}" data-max="${c.max_score}" ${_isLockedScoreColumn(c) ? 'disabled title="คะแนนระบบกลาง: แก้ไขไม่ได้"' : ''}/>
            ${hh?`<span class="hist-indicator absolute top-0 right-0 text-[7px] text-indigo-400 leading-none cursor-pointer px-0.5 bg-white/80 rounded-bl select-none" data-sid="${s.id}" data-col="${c.id}" title="ดูประวัติคะแนน">Δ</span>`:''}
            </td>`}).join('')}
          <td id="gmid-${s.id}" class="border border-gray-50 bg-blue-50/40 text-center text-[10px] text-blue-600 font-medium" style="width:34px">${midRaw>0?_fmtAgg('mid_subtotal', midRaw, 1):'—'}</td>
          ${finalCols.map(c=>{const v=_displayScore(s.id,c)??'';const hh=_hasHistory(s.id,c.id);return `<td class="border border-gray-100 text-center p-0 relative"
            style="width:${colW}px;min-width:${colW}px;height:30px;${_scoreColorStyle(c,v)}">
            <input class="grade-input w-full h-full text-center text-xs ${_isLockedScoreColumn(c) ? 'bg-emerald-50/60 text-emerald-800 cursor-not-allowed' : 'bg-transparent focus:bg-purple-50 focus:outline-none focus:ring-1 focus:ring-purple-300 focus:rounded'}"
              type="text" inputmode="decimal" value="${_fmtEntryScore(c.id, v)}" placeholder="—"
              data-sid="${s.id}" data-col="${c.id}" data-max="${c.max_score}" ${_isLockedScoreColumn(c) ? 'disabled title="คะแนนระบบกลาง: แก้ไขไม่ได้"' : ''}/>
            ${hh?`<span class="hist-indicator absolute top-0 right-0 text-[7px] text-indigo-400 leading-none cursor-pointer px-0.5 bg-white/80 rounded-bl select-none" data-sid="${s.id}" data-col="${c.id}" title="ดูประวัติคะแนน">Δ</span>`:''}
            </td>`}).join('')}
          <td id="gfin-${s.id}" class="border border-gray-50 bg-purple-50/40 text-center text-[10px] text-purple-600 font-medium" style="width:34px">${finRaw>0?_fmtAgg('fin_subtotal', finRaw, 1):'—'}</td>
          ${derivedCols.map(c=>{const dv=_calcDerived(c,s.id);const disp=dv!==null&&dv!==0?_fmtAgg(`derived_${c.id}`, dv, 2):'—';return `<td class="border border-indigo-100 bg-indigo-50/40 text-center text-xs text-indigo-700 font-medium grade-derived-td" style="width:${colW}px;min-width:${colW}px;height:30px" title="คำนวณจาก: ${c.formula??''}">${disp}</td>`}).join('')}
          ${overrideCols.map(c=>{const v=_displayScore(s.id,c)??'';const hh=_hasHistory(s.id,c.id);return `<td class="border border-teal-100 text-center p-0 relative" style="width:${colW}px;min-width:${colW}px;height:30px;${_scoreColorStyle(c,v)}">
            <input class="grade-input w-full h-full text-center text-xs bg-transparent focus:bg-teal-50 focus:outline-none focus:ring-1 focus:ring-teal-300 focus:rounded"
              type="text" inputmode="decimal" value="${_fmtEntryScore(c.id, v)}" placeholder="—"
              data-sid="${s.id}" data-col="${c.id}" data-max="${c.max_score??9999}"/>
            ${hh?`<span class="hist-indicator absolute top-0 right-0 text-[7px] text-indigo-400 leading-none cursor-pointer px-0.5 bg-white/80 rounded-bl select-none" data-sid="${s.id}" data-col="${c.id}" title="ดูประวัติคะแนน">Δ</span>`:''}
            </td>`}).join('')}
          ${showBonusCols ? bonusCols.map(c=>{const v=_displayScore(s.id,c)??'';const hh=_hasHistory(s.id,c.id);return `<td class="border border-amber-100 text-center p-0 relative" style="width:${colW}px;min-width:${colW}px;height:30px;${_scoreColorStyle(c,v)}">
            <input class="grade-input w-full h-full text-center text-xs bg-transparent focus:bg-amber-50 focus:outline-none focus:ring-1 focus:ring-amber-300 focus:rounded"
              type="text" inputmode="decimal" value="${_fmtEntryScore(c.id, v)}" placeholder="—"
              data-sid="${s.id}" data-col="${c.id}" data-max="${c.max_score??9999}"/>
            ${hh?`<span class="hist-indicator absolute top-0 right-0 text-[7px] text-indigo-400 leading-none cursor-pointer px-0.5 bg-white/80 rounded-bl select-none" data-sid="${s.id}" data-col="${c.id}" title="ดูประวัติคะแนน">Δ</span>`:''}
            </td>`}).join('') : ''}
          ${showBonusCols ? `<td class="border border-amber-50 bg-amber-50/30" style="width:30px;height:30px"></td>` : ''}
          ${showsMoral ? VOCATIONAL_MORAL_COLUMNS.map(c => `<td class="grade-moral-td border border-emerald-100 bg-emerald-50/60 text-center text-xs font-medium text-emerald-800">
            ${formatMoralPoints(moralByStudent[s.id]?.[c.key])}
          </td>`).join('') : ''}
          <td class="border border-amber-100 text-center bg-amber-50 font-bold text-amber-700" id="gtotal-${s.id}" style="min-width:58px">${total>0?total:'—'}</td>
          <td class="border border-purple-100 text-center bg-purple-50 font-bold text-purple-700" id="ggrade-${s.id}" style="min-width:50px">${displayGrade}</td>
          ${toggleForceGrade?`<td class="border border-rose-100 text-center bg-rose-50 cursor-pointer hover:bg-rose-100 transition force-cell" style="min-width:32px;height:30px" data-sid="${s.id}">
            <span class="text-xs font-bold ${fg?'text-rose-600':'text-rose-200'}">${fg||'+'}</span></td>`:''}
          <td class="border border-emerald-100 text-center bg-emerald-50 text-xs font-medium ${toggleKhuna ? khuna.cls : 'text-gray-300'}" id="gkhuna-${s.id}">${toggleKhuna ? khuna.label : '—'}</td>
          ${_readCell(s.id)}
        </tr>`}).join('')

      wrap.innerHTML = `${_formulaEditorHtml()}${_cellFormulaEditorHtml()}<div class="sticky top-0 z-20 flex min-h-8 items-center gap-2 border-b border-gray-200 bg-white/95 px-3 py-1 text-[11px] text-gray-500 backdrop-blur"><span>ลากเลือกหลายช่อง · คลิก ▤ เลือกทั้งคอลัมน์ · Ctrl/Cmd+C คัดลอก · Ctrl/Cmd+V วางคะแนนที่แสดง</span><span data-grade-range-status class="font-medium text-indigo-700"></span><button type="button" data-grade-range-delete class="hidden ml-auto rounded-lg border border-rose-200 px-2 py-1 font-bold text-rose-600 hover:bg-rose-50">🗑 ลบคะแนนที่เลือก</button></div><table class="border-collapse text-xs" style="min-width:max-content">
        <thead>${head}</thead><tbody>${body}</tbody></table>`
      _bindFormulaEditor(wrap)
      const tbl = wrap.querySelector('table')
      gradeSelectionController = new AbortController()
      let gradeRange = null
      let selectingGradeRange = false
      const _gradeRows = () => [...tbl.querySelectorAll('tbody tr')].map(row => [...row.querySelectorAll('.grade-input')])
      const _paintGradeRange = () => {
        const rows = _gradeRows()
        tbl.querySelectorAll('td.grade-range-selected').forEach(td => {
          td.classList.remove('grade-range-selected')
          td.style.boxShadow = ''
        })
        if (!gradeRange) return
        const rMin = Math.min(gradeRange.r1, gradeRange.r2), rMax = Math.max(gradeRange.r1, gradeRange.r2)
        const cMin = Math.min(gradeRange.c1, gradeRange.c2), cMax = Math.max(gradeRange.c1, gradeRange.c2)
        let count = 0
        for (let r = rMin; r <= rMax; r++) for (let c = cMin; c <= cMax; c++) {
          const td = rows[r]?.[c]?.closest('td')
          if (!td) continue
          td.classList.add('grade-range-selected'); td.style.boxShadow = 'inset 0 0 0 2px #6366f1'; count++
        }
        const status = wrap.querySelector('[data-grade-range-status]')
        if (status) status.textContent = `${count} ช่องที่เลือก`
        wrap.querySelector('[data-grade-range-delete]')?.classList.toggle('hidden', !count)
      }
      const _gradeCellPosition = input => {
        const rows = _gradeRows(), row = input.closest('tr')
        const r = rows.findIndex((_, index) => row === tbl.querySelectorAll('tbody tr')[index])
        const c = rows[r]?.indexOf(input) ?? -1
        return r < 0 || c < 0 ? null : { r, c }
      }
      tbl.addEventListener('mousedown', e => {
        if (activeCellFormula) return
        const input = e.target.closest('.grade-input')
        if (!input) return
        const pos = _gradeCellPosition(input)
        if (!pos) return
        e.preventDefault()
        input.focus({ preventScroll: true })
        input.select()
        gradeRange = { r1: pos.r, c1: pos.c, r2: pos.r, c2: pos.c }
        selectingGradeRange = true
        _paintGradeRange()
      })
      tbl.addEventListener('mouseover', e => {
        if (!selectingGradeRange || activeCellFormula) return
        const input = e.target.closest('.grade-input')
        const pos = input && _gradeCellPosition(input)
        if (!pos || !gradeRange || (pos.r === gradeRange.r2 && pos.c === gradeRange.c2)) return
        gradeRange.r2 = pos.r; gradeRange.c2 = pos.c
        _paintGradeRange()
      })
      document.addEventListener('mouseup', () => { selectingGradeRange = false }, { signal: gradeSelectionController.signal })
      tbl.addEventListener('click', e => {
        const button = e.target.closest('.btn-select-grade-col')
        if (!button || activeCellFormula) return
        e.preventDefault(); e.stopPropagation()
        const rows = _gradeRows(), colId = String(button.dataset.colid)
        const c = rows[0]?.findIndex(input => input.dataset.col === colId) ?? -1
        if (c < 0 || !rows.length) return
        gradeRange = { r1: 0, c1: c, r2: rows.length - 1, c2: c }
        _paintGradeRange()
        rows[0]?.[c]?.focus({ preventScroll: true })
      })
      tbl.addEventListener('copy', e => {
        if (!gradeRange || activeCellFormula) return
        const rows = _gradeRows(), rMin = Math.min(gradeRange.r1, gradeRange.r2), rMax = Math.max(gradeRange.r1, gradeRange.r2)
        const cMin = Math.min(gradeRange.c1, gradeRange.c2), cMax = Math.max(gradeRange.c1, gradeRange.c2)
        const text = rows.slice(rMin, rMax + 1).map(row => row.slice(cMin, cMax + 1).map(input => {
          const col = colById[Number(input.dataset.col)]
          const value = col ? _displayScore(Number(input.dataset.sid), col) : null
          return value == null ? '' : String(value)
        }).join('\t')).join('\n')
        e.clipboardData?.setData('text/plain', text)
        e.preventDefault()
      })
      tbl.addEventListener('paste', async e => {
        const focused = e.target.closest('.grade-input')
        if (!focused || activeCellFormula) return
        const text = e.clipboardData?.getData('text/plain')
        if (text == null) return
        e.preventDefault()
        const matrix = text.replace(/\r/g, '').split('\n').map(line => line.split('\t'))
        while (matrix.length > 1 && matrix[matrix.length - 1].length === 1 && matrix[matrix.length - 1][0] === '') matrix.pop()
        if (!matrix.length) return
        const focusedPos = _gradeCellPosition(focused)
        const rows = _gradeRows()
        const anchor = gradeRange ? { r: Math.min(gradeRange.r1, gradeRange.r2), c: Math.min(gradeRange.c1, gradeRange.c2) } : focusedPos
        if (!anchor) return
        const changes = []
        for (let r = 0; r < matrix.length && anchor.r + r < rows.length; r++) {
          for (let c = 0; c < matrix[r].length && anchor.c + c < (rows[anchor.r + r]?.length ?? 0); c++) {
            const input = rows[anchor.r + r][anchor.c + c]
            if (!input || input.disabled || _isLockedScoreColumn(Number(input.dataset.col))) continue
            const value = matrix[r][c].trim()
            if (value !== '' && !/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(value)) {
              showToast('วางได้เฉพาะคะแนนตัวเลขหรือช่องว่าง สูตรจะวางเป็นค่าคะแนนที่แสดงอยู่', 'warning')
              return
            }
            changes.push({ input, value })
          }
        }
        if (!changes.length) return
        const saving = document.getElementById('grade-saving')
        saving?.classList.remove('hidden')
        let savedCount = 0
        try {
          for (const { input, value } of changes) {
            const sid = Number(input.dataset.sid), colId = Number(input.dataset.col)
            const max = parseFloat(input.dataset.max)
            const previous = _getScore(sid, colId)
            if (!scoreMap[sid]) scoreMap[sid] = {}
            if (!scoreMap[sid][colId]?.score_formula && ((value === '' && previous == null) || (value !== '' && previous != null && Number(value) === Number(previous)))) continue
            const result = await saveStudentScore(classData.id, sid, colId, value === '' ? null : value, {
              currentHistory: scoreMap[sid]?.[colId]?.history ?? [], max: Number.isFinite(max) ? max : null,
            })
            if (!result) continue
            const { final, history, clamped } = result
            scoreMap[sid][colId] = { orig: history[0]?.d ?? final, retake: null, final, history, score_formula: null, score_formula_refs: [] }
            savedCount++
            if (clamped) showToast(`คะแนนเกินคะแนนเต็ม ปรับให้เป็น ${final} อัตโนมัติ`, 'warning')
            await _applyOverrideIfNeeded(sid, colId)
          }
          if (savedCount) {
            _renderGrid(); _applyGradeFilters(); if (_scoresHidden) _hideScoreElements()
            showToast(`วางคะแนนสำเร็จ ${savedCount} ช่อง`, 'success')
          }
        } catch (err) {
          showToast('วางคะแนนได้บางส่วน แต่มีรายการบันทึกไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
          _renderGrid(); _applyGradeFilters(); if (_scoresHidden) _hideScoreElements()
        } finally { saving?.classList.add('hidden') }
      })
      wrap.querySelector('[data-grade-range-delete]')?.addEventListener('click', async () => {
        if (!gradeRange || activeCellFormula) return
        const rows = _gradeRows(), rMin = Math.min(gradeRange.r1, gradeRange.r2), rMax = Math.max(gradeRange.r1, gradeRange.r2)
        const cMin = Math.min(gradeRange.c1, gradeRange.c2), cMax = Math.max(gradeRange.c1, gradeRange.c2)
        const targets = []
        for (let r = rMin; r <= rMax; r++) for (let c = cMin; c <= cMax; c++) {
          const input = rows[r]?.[c]
          if (input && !input.disabled && !_isLockedScoreColumn(Number(input.dataset.col)) && _getScore(Number(input.dataset.sid), Number(input.dataset.col)) != null) targets.push(input)
        }
        if (!targets.length) { showToast('ช่วงที่เลือกไม่มีคะแนนที่ลบได้', 'info'); return }
        if (!confirm(`ล้างคะแนน ${targets.length} ช่องที่เลือกใช่หรือไม่?`)) return
        const btn = wrap.querySelector('[data-grade-range-delete]'), saving = document.getElementById('grade-saving')
        btn.disabled = true; saving?.classList.remove('hidden')
        let removed = 0
        try {
          for (const input of targets) {
            const sid = Number(input.dataset.sid), colId = Number(input.dataset.col), record = scoreMap[sid]?.[colId]
            const result = await saveStudentScore(classData.id, sid, colId, null, { currentHistory: record?.history ?? [], max: Number(input.dataset.max) || null })
            if (!result) continue
            scoreMap[sid][colId] = { orig: null, retake: null, final: null, history: result.history ?? [], score_formula: null, score_formula_refs: [] }
            removed++
          }
          _renderGrid(); _applyGradeFilters(); if (_scoresHidden) _hideScoreElements()
          showToast(`ลบคะแนนแล้ว ${removed} ช่อง`, 'success')
        } catch (err) {
          _renderGrid(); _applyGradeFilters(); if (_scoresHidden) _hideScoreElements()
          showToast(`ลบได้ ${removed} ช่อง แต่มีรายการไม่สำเร็จ: ${getFriendlyErrorMessage(err)}`, 'error')
        } finally { saving?.classList.add('hidden'); btn.disabled = false }
      })
      const cellFormulaPanel = wrap.querySelector('[data-cell-formula-editor]')
      const _renderCellFormulaRefs = () => {
        const list = cellFormulaPanel?.querySelector('[data-cell-refs]')
        if (!list || !activeCellFormula) return
        list.innerHTML = activeCellFormula.refs.map(ref => {
          const col = colById[ref.col_id]
          const student = students.find(s => Number(s.id) === Number(ref.student_id ?? activeCellFormula.sid))
          return `<span class="rounded-full bg-white border border-violet-200 px-2 py-1"><b class="font-mono text-violet-700">${ref.var}</b> = ${_htmlEsc(col?.assignment_name ?? 'คอลัมน์')} · ${ref.student_id ? _htmlEsc(student?.full_name ?? 'นักเรียน') : 'แถวเดียวกัน'}</span>`
        }).join('') || '<span>คลิกหัวคอลัมน์เพื่ออ้างอิงคะแนนของนักเรียนแถวนี้ หรือคลิกช่องอื่นเพื่ออ้างอิงช่องนั้นโดยตรง</span>'
      }
      const _beginCellFormula = inp => {
        const sid = Number(inp.dataset.sid), colId = Number(inp.dataset.col)
        if (activeCellFormula?.input === inp) return
        const record = scoreMap[sid]?.[colId]
        activeCellFormula = { input: inp, sid, colId, refs: [...(record?.score_formula_refs ?? [])] }
        cellFormulaPanel?.classList.remove('hidden')
        _renderCellFormulaRefs()
      }
      const _insertCellFormulaRef = (colId, sid = activeCellFormula?.sid) => {
        if (!activeCellFormula || !sid || !colById[colId]) return
        const used = new Set(activeCellFormula.refs.map(r => r.var))
        const variable = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].find(letter => !used.has(letter))
        if (!variable) { showToast('สูตรนี้อ้างอิงได้สูงสุด 26 ช่อง', 'warning'); return }
        const ref = { var: variable, col_id: Number(colId) }
        if (Number(sid) !== activeCellFormula.sid) ref.student_id = Number(sid)
        activeCellFormula.refs.push(ref)
        const input = activeCellFormula.input
        const start = input.selectionStart ?? input.value.length, end = input.selectionEnd ?? start
        input.setRangeText(variable, start, end, 'end')
        input.focus(); input.dispatchEvent(new Event('input', { bubbles: true }))
        _renderCellFormulaRefs()
      }
      cellFormulaPanel?.querySelectorAll('[data-cell-template]').forEach(button => button.addEventListener('mousedown', e => e.preventDefault()))
      cellFormulaPanel?.querySelectorAll('[data-cell-template]').forEach(button => button.addEventListener('click', () => {
        if (!activeCellFormula) return
        const inp = activeCellFormula.input
        inp.value = button.dataset.cellTemplate; inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length)
        inp.dispatchEvent(new Event('input', { bubbles: true }))
      }))
      tbl.addEventListener('input', e => {
        const input = e.target.closest('.grade-input')
        if (!input) return
        if (input.value.trim().startsWith('=')) _beginCellFormula(input)
        else if (activeCellFormula?.input === input) { activeCellFormula = null; cellFormulaPanel?.classList.add('hidden') }
      })
      tbl.addEventListener('mousedown', e => {
        if (!activeCellFormula) return
        const refTarget = e.target.closest('.formula-ref, .col-sheet-ref')
        const scoreTarget = e.target.closest('.grade-input')
        if (refTarget) {
          e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation()
          _insertCellFormulaRef(Number(refTarget.dataset.colid)); return
        }
        if (scoreTarget && scoreTarget !== activeCellFormula.input) {
          e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation()
          _insertCellFormulaRef(Number(scoreTarget.dataset.col), Number(scoreTarget.dataset.sid))
        }
      }, true)
      tbl.addEventListener('keydown', e => {
        const input = e.target.closest('.grade-input')
        if (!input || activeCellFormula?.input !== input) return
        if (e.key === 'Escape') {
          e.preventDefault(); activeCellFormula = null; cellFormulaPanel?.classList.add('hidden')
          input.value = _fmtEntryScore(input.dataset.col, _getScore(Number(input.dataset.sid), Number(input.dataset.col)) ?? '')
          input.blur()
        }
        if (e.key === 'Enter') { e.preventDefault(); input.blur() }
      }, true)

      // ── คอลัมน์ปรับคะแนน: เทียบ/บวกกับคอลัมน์ที่เชื่อมไว้ (link_column_id) ตามโหมด
      // override_mode ของคอลัมน์นี้ — ใช้ applyScoreOverride ตัวกลางร่วมกับหน้าตรวจคำร้องสอบซ่อม/แก้ ──
      const _applyOverrideIfNeeded = async (sid, overrideColId) => {
        const col = colById[overrideColId]
        if (!col || col.column_type !== 'override' || !col.link_column_id) return
        const overrideScore = scoreMap[sid]?.[overrideColId]?.final
        if (overrideScore == null) return
        const mainColId = col.link_column_id
        const mainMax = colById[mainColId]?.max_score

        const result = await applyScoreOverride({
          studentId: sid, mainColumnId: mainColId, overrideValue: overrideScore,
          overrideMode: col.override_mode, mainMaxScore: typeof mainMax === 'number' ? mainMax : null,
        })
        if (!result.applied) return
        scoreMap[sid][mainColId] = { orig: result.history[0]?.d ?? result.score, retake: null, final: result.score, history: result.history }

        const mainInp = wrap.querySelector(`.grade-input[data-sid="${sid}"][data-col="${mainColId}"]`)
        if (mainInp) {
          mainInp.value = result.score !== null ? String(_fmtEntryScore(mainColId, result.score)) : ''
          mainInp.style.boxShadow = '0 0 0 2px #059669,0 0 10px rgba(5,150,105,.45)'
          mainInp.style.background = '#f0fdf4'
          setTimeout(() => { mainInp.style.boxShadow = ''; mainInp.style.background = '' }, 900)
        }
        const { midRaw, finRaw, total, grade, khuna } = _calcGradeRow(sid)
        const midEl = document.getElementById(`gmid-${sid}`), finEl = document.getElementById(`gfin-${sid}`)
        if (midEl) midEl.textContent = midRaw > 0 ? _fmtAgg('mid_subtotal', midRaw, 1) : '—'
        if (finEl) finEl.textContent = finRaw > 0 ? _fmtAgg('fin_subtotal', finRaw, 1) : '—'
        const tEl = document.getElementById(`gtotal-${sid}`), gEl = document.getElementById(`ggrade-${sid}`), kEl = document.getElementById(`gkhuna-${sid}`)
        if (tEl) tEl.textContent = total > 0 ? total : '—'
        if (gEl) gEl.textContent = _displayGrade(sid, grade)
        if (kEl) { kEl.textContent = khuna.label; kEl.className = `border border-emerald-100 text-center bg-emerald-50 text-xs font-medium ${khuna.cls}` }
        showToast(`ปรับคะแนนอัตโนมัติ → ${result.score} (จากคอลัมน์ปรับคะแนน) ✅`, 'success')
      }

      // ── Score input + force grade (single listener on table, not wrap) ──
      tbl.addEventListener('focusin', e => {
        const inp = e.target.closest('.grade-input')
        if (!inp) return
        const sid = Number(inp.dataset.sid), colId = Number(inp.dataset.col)
        const record = scoreMap[sid]?.[colId]
        const raw = _getScore(sid, colId)
        inp.value = record?.score_formula ?? (raw == null ? '' : String(raw))
        if (record?.score_formula) {
          _beginCellFormula(inp)
          inp.setSelectionRange(inp.value.length, inp.value.length)
        }
      })
      tbl.addEventListener('focusout', e => {
        const inp = e.target.closest('.grade-input')
        if (!inp) return
        const sid = Number(inp.dataset.sid), col = colById[Number(inp.dataset.col)]
        if (inp.value.trim().startsWith('=')) return
        const shown = col ? _displayScore(sid, col) : inp.value
        inp.value = _fmtEntryScore(inp.dataset.col, shown)
      })
      tbl.addEventListener('change', async e => {
        const gradeInp=e.target.closest('.grade-input')
        const forceInp=e.target.closest('.force-input')
        if (gradeInp) {
          const sid=parseInt(gradeInp.dataset.sid),colId=parseInt(gradeInp.dataset.col),max=parseFloat(gradeInp.dataset.max)
          if (_isLockedScoreColumn(colId)) {
            showToast('คะแนนนี้มาจากระบบกลาง ครูไม่สามารถแก้ไขได้', 'warning')
            gradeInp.value = scoreMap[sid]?.[colId]?.final ?? ''
            return
          }
          let val=gradeInp.value.trim()
          const cellFormula = activeCellFormula?.input === gradeInp ? activeCellFormula : null
          if (val.startsWith('=')) {
            const refs = cellFormula?.refs ?? scoreMap[sid]?.[colId]?.score_formula_refs ?? []
            const visiting = new Set([`${sid}:${colId}`])
            const values = refs.map(ref => _scoreValue(Number(ref.student_id ?? sid), Number(ref.col_id), visiting))
            const vars = Object.fromEntries(refs.map((ref, index) => [ref.var, values[index]]))
            const calculated = evalFormula(val, vars)
            if (calculated == null || !Number.isFinite(calculated)) {
              showToast('สูตรยังไม่สมบูรณ์ หรืออ้างอิงวนกลับมาที่ช่องนี้', 'warning')
              gradeInp.focus(); return
            }
            const resultValue = refs.length && values.every(value => value == null || value === '')
              ? null
              : Math.max(0, Number.isFinite(max) ? Math.min(calculated, max) : calculated)
            gradeInp.style.outline='2px solid #6366f1'; gradeInp.style.outlineOffset='1px'
            document.getElementById('grade-saving')?.classList.remove('hidden')
            try {
              const saved = await saveStudentScoreFormula(sid, colId, val, refs, resultValue)
              const old = scoreMap[sid]?.[colId] ?? {}
              scoreMap[sid][colId] = { ...old, final: saved.final, score_formula: val, score_formula_refs: refs }
              activeCellFormula = null; cellFormulaPanel?.classList.add('hidden')
              showToast(`บันทึกสูตรในช่อง ${colById[colId]?.assignment_name ?? ''} แล้ว ✅`, 'success')
              _renderGrid(); _applyGradeFilters(); if (_scoresHidden) _hideScoreElements()
            } catch (err) {
              showToast('บันทึกสูตรไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
              gradeInp.focus()
            } finally { document.getElementById('grade-saving')?.classList.add('hidden') }
            return
          }
          if (cellFormula) { activeCellFormula = null; cellFormulaPanel?.classList.add('hidden') }
          const previous = _getScore(sid, colId)
          if (!scoreMap[sid]?.[colId]?.score_formula && ((val === '' && previous == null) || (val !== '' && previous != null && Number(val) === Number(previous)))) return
          const currentHist = scoreMap[sid]?.[colId]?.history ?? []
          if(!scoreMap[sid])scoreMap[sid]={}
          gradeInp.style.outline='2px solid #6366f1';gradeInp.style.outlineOffset='1px'
          document.getElementById('grade-saving')?.classList.remove('hidden')
          try{
            const result = await saveStudentScore(classData.id,sid,colId,val===''?null:val,{currentHistory:currentHist,max:isNaN(max)?null:max})
            if(!result){gradeInp.value=scoreMap[sid][colId]?.final??'';return}
            const{final,history,clamped}=result
            scoreMap[sid][colId]={orig:history[0]?.d??final,retake:null,final,history,score_formula:null,score_formula_refs:[]}
            gradeInp.value = _fmtEntryScore(colId, _displayScore(sid, colById[colId]))
            _applyScoreColor(gradeInp, colById[colId], final)
            gradeInp.title = ''
            if(clamped) showToast(`คะแนนเกินคะแนนเต็ม ปรับให้เป็น ${final} อัตโนมัติ`,'warning')
            // update hist indicator
            const cell=gradeInp.closest('td')
            if(history.length>1){
              if(!cell?.querySelector('.hist-indicator')){
                const ind=document.createElement('span')
                ind.className='hist-indicator absolute top-0 right-0 text-[7px] text-indigo-400 leading-none cursor-pointer px-0.5 bg-white/80 rounded-bl select-none'
                ind.textContent='Δ';ind.dataset.sid=sid;ind.dataset.col=colId;ind.title='ดูประวัติคะแนน'
                cell?.appendChild(ind)
              }
            }else{cell?.querySelector('.hist-indicator')?.remove()}
            gradeInp.style.outline=''
            gradeInp.style.boxShadow='0 0 0 2px #059669,0 0 10px rgba(5,150,105,.45)'
            gradeInp.style.background='#f0fdf4'
            setTimeout(()=>{gradeInp.style.boxShadow='';gradeInp.style.background=''},900)
            const{midRaw:mRaw,finRaw:fRaw,total,grade,khuna}=_calcGradeRow(sid)
            const midEl=document.getElementById(`gmid-${sid}`)
            const finEl=document.getElementById(`gfin-${sid}`)
            if(midEl)midEl.textContent=mRaw>0?_fmtAgg('mid_subtotal', mRaw, 1):'—'
            if(finEl)finEl.textContent=fRaw>0?_fmtAgg('fin_subtotal', fRaw, 1):'—'
            const tEl=document.getElementById(`gtotal-${sid}`)
            const gEl=document.getElementById(`ggrade-${sid}`)
            const kEl=document.getElementById(`gkhuna-${sid}`)
            if(tEl)tEl.textContent=total>0?total:'—'
            if(gEl)gEl.textContent=_displayGrade(sid, grade)
            if(kEl){kEl.textContent=khuna.label;kEl.className=`border border-emerald-100 text-center bg-emerald-50 text-xs font-medium ${khuna.cls}`}
            await _applyOverrideIfNeeded(sid,colId)
          }catch{showToast('บันทึกไม่สำเร็จ','error')}
          finally{document.getElementById('grade-saving')?.classList.add('hidden')}
        }
      })

      // ── Delta preview on input ──
      tbl.addEventListener('input', e => {
        const inp = e.target.closest('.grade-input'); if (!inp) return
        const v = inp.value.trim()
        if (!/^[+-]/.test(v)) { inp.title = ''; return }
        const sid = parseInt(inp.dataset.sid), colId = parseInt(inp.dataset.col)
        const current = scoreMap[sid]?.[colId]?.final ?? 0
        const delta = parseFloat(v); if (isNaN(delta)) { inp.title = ''; return }
        const next = Math.round((current + delta) * 1000) / 1000
        inp.title = `${current} ${delta >= 0 ? '+' : '−'} ${Math.abs(delta)} = ${next}`
      })

      // ── Hist indicator + mass score popup ──
      tbl.addEventListener('click', e => {
        const histInd = e.target.closest('.hist-indicator')
        if (histInd) {
          const sid = parseInt(histInd.dataset.sid), colId = parseInt(histInd.dataset.col)
          const hist = scoreMap[sid]?.[colId]?.history ?? []
          const col = [...midCols, ...finalCols, ...bonusCols].find(c => c.id === colId)
          _showHistoryPopup(sid, colId, col?.assignment_name ?? '', hist)
          return
        }
        const massBtn = e.target.closest('.btn-mass-score')
        if (massBtn) {
          _showMassScorePopup(parseInt(massBtn.dataset.colid), massBtn.dataset.colname, massBtn.dataset.max ? parseFloat(massBtn.dataset.max) : null)
          return
        }
        const scanBtn = e.target.closest('.btn-scan-col')
        if (scanBtn) {
          openScoreScanner({ classId: classData.id, className: classData.class_name, initialColumnId: parseInt(scanBtn.dataset.colid) })
          return
        }
      })

      // ── Force grade popup (click on force-cell) ──
      tbl.addEventListener('click', e => {
        const cell = e.target.closest('.force-cell')
        if (!cell) return
        const sid = parseInt(cell.dataset.sid)
        document.getElementById('force-grade-popup')?.remove()
        const current = scoreMap[sid]?.['__force'] ?? ''
        const pop = document.createElement('div')
        pop.id = 'force-grade-popup'
        pop.className = 'fixed inset-0 z-[400] flex items-end sm:items-center justify-center p-4'
        pop.style.background = 'rgba(0,0,0,0.4)'
        const st = students.find(s=>s.id===sid)
        pop.innerHTML = `
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs overflow-hidden">
            <div class="bg-rose-50 px-5 py-3 border-b border-rose-100">
              <p class="font-bold text-rose-700 text-sm">บังคับเกรด</p>
              <p class="text-xs text-rose-400">${st?.full_name??''}</p>
            </div>
            <div class="p-4">
              <div class="grid grid-cols-4 gap-2 mb-3">
                ${forceGradeOptions.map(g=>`
                  <button class="force-pick py-2.5 rounded-xl text-sm font-bold border transition
                    ${g===current ? 'bg-rose-500 text-white border-rose-500' : 'bg-white text-rose-600 border-rose-200 hover:bg-rose-50'}"
                    data-grade="${g}">${g}</button>`).join('')}
                <button class="force-pick py-2.5 rounded-xl text-sm font-medium border border-gray-200 text-gray-400 hover:bg-gray-50 col-span-4"
                  data-grade="">ล้างค่า (ใช้เกรดปกติ)</button>
              </div>
            </div>
          </div>`
        document.body.appendChild(pop)
        pop.addEventListener('click', async e2 => {
          const btn = e2.target.closest('.force-pick')
          if (!btn && e2.target === pop) { pop.remove(); return }
          if (!btn) return
          const grade = btn.dataset.grade
          btn.disabled = true
          try {
            await updateClassStudentSpecialResult(st?.enrollment_id, grade)
          } catch (err) {
            showToast('บันทึกบังคับเกรดไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
            btn.disabled = false
            return
          }
          if(!scoreMap[sid])scoreMap[sid]={}
          scoreMap[sid]['__force'] = grade
          if (st) st.special_result = grade || null
          const {grade: calcGrade} = _calcGradeRow(sid)
          const gEl = document.getElementById(`ggrade-${sid}`)
          if(gEl) gEl.textContent = _displayGrade(sid, calcGrade)
          // update cell
          const span = cell.querySelector('span')
          if(span){span.textContent=grade||'+';span.className=`text-xs font-bold ${grade?'text-rose-600':'text-rose-200'}`}
          pop.remove()
        })
      })
      // ── Keyboard nav: Arrow + Enter + Tab ──
      tbl.addEventListener('keydown',e=>{
        const inp=e.target.closest('.grade-input');if(!inp)return
        const navKeys=['Tab','Enter','ArrowUp','ArrowDown','ArrowLeft','ArrowRight']
        if(!navKeys.includes(e.key))return
        e.preventDefault()
        const allInputs=[...wrap.querySelectorAll('.grade-input')]
        const sids=[...new Set(allInputs.map(i=>i.dataset.sid))]
        const cols=[...new Set(allInputs.map(i=>i.dataset.col))]
        const nCols=cols.length
        const idx=allInputs.indexOf(inp)
        const row=Math.floor(idx/nCols), col=idx%nCols
        let tr=row, tc=col
        switch(e.key){
          case 'Enter': case 'ArrowDown':  tr=row<sids.length-1?row+1:row; break
          case 'ArrowUp':   tr=row>0?row-1:0; break
          case 'Tab':       allInputs[idx+(e.shiftKey?-1:1)]?.focus(); return
          case 'ArrowRight': tc=col<nCols-1?col+1:col; break
          case 'ArrowLeft':  tc=col>0?col-1:0; break
        }
        allInputs[tr*nCols+tc]?.focus()
      })
      // ── Inline assignment name edit ──
      wrap.querySelectorAll('.col-edit').forEach(el=>{
        el.addEventListener('blur',async()=>{
          const colId=parseInt(el.dataset.colid),newName=el.textContent.trim()
          if (_isLockedScoreColumn(colId)) return
          try{
            await updateScoreColumn(colId,{assignment_name:newName||null})
            const col=[...midCols,...finalCols,...bonusCols].find(c=>c.id===colId)
            if(col)col.assignment_name=newName
          }catch{showToast('บันทึกไม่สำเร็จ','error')}
        })
        el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();el.blur()}})
      })
      // ── Sheet col ref popup ──
      wrap.querySelectorAll('.col-sheet-ref').forEach(el=>{
        el.addEventListener('click',()=>{
          // While composing an inline cell formula, the captured mousedown handler
          // has already inserted this column reference; do not open Sheet settings.
          if (activeCellFormula) return
          const colId = parseInt(el.dataset.colid)
          if (_isLockedScoreColumn(colId)) {
            showToast('คอลัมน์นี้เป็นคะแนนระบบกลาง ครูไม่สามารถแก้คอลัมน์ Sheet ได้', 'warning')
            return
          }
          _showSheetColPopup(el, colId)
        })
      })
      // ── Max score popup ──
      wrap.querySelectorAll('.col-max').forEach(el=>{
        el.addEventListener('click',()=>{
          const colId = parseInt(el.dataset.colid)
          if (_isLockedScoreColumn(colId)) {
            showToast('คอลัมน์นี้เป็นคะแนนระบบกลาง ครูไม่สามารถแก้คะแนนเต็มได้', 'warning')
            return
          }
          _showMaxScorePopup(el, colId)
        })
      })
      // ── Add col ──
      wrap.querySelectorAll('.btn-add-col').forEach(btn=>{
        btn.addEventListener('click',()=>_openAddColumnModal(classData,btn.dataset.type,()=>renderGradesGrid(teacher,classData)))
      })
      // ── Quick add bonus column ──────────────────────────────────────────────
      wrap.querySelector('.btn-add-bonus')?.addEventListener('click', () => {
        document.getElementById('quick-add-bonus')?.remove()
        const pop = document.createElement('div')
        pop.id = 'quick-add-bonus'
        pop.className = 'fixed inset-0 z-[600] flex items-center justify-center bg-black/40 p-4'
        pop.innerHTML = `
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs p-5 space-y-3">
            <h3 class="font-bold text-amber-700">⭐ เพิ่มคอลัมน์พิเศษ</h3>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block">ชื่อคอลัมน์ <span class="text-red-400">*</span></label>
              <input id="qb-name" type="text" placeholder="เช่น ส่งการบ้าน, ความตั้งใจ"
                class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-200" />
            </div>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block">คะแนนเต็ม <span class="text-gray-400 font-normal">(ไม่บังคับ)</span></label>
              <input id="qb-max" type="number" min="0" placeholder="ไม่จำกัด"
                class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-200" />
            </div>
            <div class="flex gap-3 pt-1">
              <button id="qb-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
              <button id="qb-add" class="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold">เพิ่ม</button>
            </div>
          </div>`
        document.body.appendChild(pop)
        pop.querySelector('#qb-cancel').addEventListener('click', () => pop.remove())
        pop.addEventListener('click', e => { if (e.target === pop) pop.remove() })
        const nameEl = pop.querySelector('#qb-name')
        nameEl.focus()
        pop.querySelector('#qb-add').addEventListener('click', async () => {
          const name = nameEl.value.trim()
          const max  = pop.querySelector('#qb-max').value ? parseFloat(pop.querySelector('#qb-max').value) : null
          if (!name) { showToast('กรุณากรอกชื่อคอลัมน์', 'warning'); return }
          const btn = pop.querySelector('#qb-add')
          btn.disabled = true; btn.textContent = '⏳'
          try {
            await createScoreColumn({ class_id: classData.id, assignment_name: name,
              assignment_type: 'คะแนนพิเศษ', sheet_column: '',
              max_score: max, column_type: 'bonus', formula: null, formula_refs: [] })
            showToast(`เพิ่ม "${name}" แล้ว ✅`, 'success')
            pop.remove()
            renderGradesGrid(teacher, classData)
          } catch (err) {
            showToast('เพิ่มไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
            btn.disabled = false; btn.textContent = 'เพิ่ม'
          }
        })
      })
      // ── Formula link buttons ──
      wrap.querySelectorAll('.btn-formula-link').forEach(btn=>{
        btn.addEventListener('click',()=>{
          const colId=parseInt(btn.dataset.colid)
          const col=[...midCols,...finalCols].find(c=>c.id===colId)
          if(col) _toggleFormulaEditor(col)
        })
      })
      // ── Student grade detail ──
      wrap.querySelectorAll('.student-name-cell').forEach(cell=>{
        cell.addEventListener('click',()=>{
          const s=students[parseInt(cell.dataset.idx)]
          _showStudentGradeDetail(s,scoreMap[s.id]??{},_calcGradeRow(s.id))
        })
      })
    }

    setContent(`
    <div class="flex flex-col overflow-hidden animate-fade" style="height:calc(100vh - 64px)">
      <div class="flex items-center gap-3 px-4 py-3 bg-white border-b shadow-sm flex-shrink-0 flex-wrap">
        <button onclick="if(window._backToClasses)window._backToClasses();else window._navTo('my-classes')" class="text-sm text-indigo-600 hover:text-indigo-800 font-medium">← กลับ</button>
        <div class="flex-1 min-w-0">
          <h2 class="font-bold text-gray-800">📝 บันทึกคะแนน</h2>
          <p class="text-xs text-gray-400">${ms?.subject_name??'—'} · ${classData.class_name} · ${students.length} คน</p>
        </div>
        <div id="grade-saving" class="hidden bg-indigo-600 text-white text-xs px-3 py-1.5 rounded-full shadow-lg">💾 กำลังบันทึก...</div>
        <div class="flex items-center gap-1.5 flex-wrap justify-end">
        <button id="btn-grade-filter" type="button" class="relative flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition flex-shrink-0">
          🔍 <span class="hidden sm:inline text-xs">ค้นหา/กรอง</span><span id="grade-filter-badge" class="hidden absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-indigo-500 ring-2 ring-white"></span>
        </button>
        <button id="btn-scan-score" class="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-sky-200 text-sm text-sky-600 hover:bg-sky-50 transition flex-shrink-0">
          📷 <span class="hidden sm:inline text-xs">สแกนคะแนน</span>
        </button>
        <button id="btn-ai-score" class="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-violet-200 text-sm text-violet-700 hover:bg-violet-50 transition flex-shrink-0">🤖 <span class="hidden sm:inline text-xs">เพิ่มคะแนนด้วย AI</span></button>
        <button id="btn-copy-cols" class="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-indigo-200 text-sm text-indigo-600 hover:bg-indigo-50 transition flex-shrink-0">
          📋 <span class="hidden sm:inline text-xs">คัดลอกคอลัมน์</span>
        </button>
        <button id="btn-manage-cols" class="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition flex-shrink-0">
          ⚙️ <span class="hidden sm:inline text-xs">จัดการคอลัมน์</span>
        </button>
        </div>
      </div>
      <div id="grade-filterbar" class="hidden border-b border-indigo-100 bg-indigo-50/50 px-4 py-2.5 flex-shrink-0">
        <div class="flex items-center gap-2 flex-wrap">
          <label class="relative flex-1 min-w-[190px] max-w-md">
            <span class="sr-only">ค้นหาชื่อหรือรหัสนักเรียน</span>
            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">⌕</span>
            <input id="grade-filter-search" type="search" autocomplete="off" placeholder="ค้นหาชื่อหรือรหัสนักเรียน" class="w-full rounded-xl border border-indigo-100 bg-white py-2 pl-8 pr-3 text-xs text-gray-700 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100" />
          </label>
          <select id="grade-filter-completion" class="rounded-xl border border-indigo-100 bg-white px-3 py-2 text-xs text-gray-600 outline-none focus:border-indigo-400">
            <option value="all">สถานะคะแนน: ทั้งหมด</option>
            <option value="incomplete">ยังกรอกไม่ครบ</option>
            <option value="complete">กรอกครบแล้ว</option>
          </select>
          <select id="grade-filter-result" class="rounded-xl border border-indigo-100 bg-white px-3 py-2 text-xs text-gray-600 outline-none focus:border-indigo-400">
            <option value="all">ผลการเรียน: ทั้งหมด</option>
            <option value="flagged">ติด 0/ผลพิเศษ</option>
            <option value="special">มีผลพิเศษ</option>
          </select>
          <span id="grade-filter-summary" class="text-[11px] font-semibold text-indigo-600 whitespace-nowrap"></span>
          <button id="grade-filter-clear" type="button" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-gray-500 hover:bg-white hover:text-indigo-600 transition">ล้างตัวกรอง</button>
        </div>
      </div>
      ${includesMoral || moralLoadFailed ? `<div class="border-b border-emerald-100 bg-emerald-50 px-4 py-2 text-xs text-emerald-900" role="status">
        ${includesMoral ? 'คะแนนรวมเต็ม 100 · เทียบคะแนนรายวิชาเป็น 80 คะแนน · คุณธรรม 20 คะแนน' : ''}
        ${moralLoadFailed ? ' · โหลดคะแนนคุณธรรมไม่สำเร็จ กรุณาเปิดหน้าคะแนนใหม่' : (missingMoralCount ? ` · รอคะแนนคุณธรรมจากระบบกลาง ${missingMoralCount} คน` : '')}
      </div>` : ''}
      <div id="grade-togglebar" class="flex border-b border-gray-100 bg-white flex-shrink-0 min-h-[42px]"></div>
      <div class="flex-1 overflow-auto" id="grade-grid-wrap"></div>
    </div>`)
    document.getElementById('btn-grade-filter')?.addEventListener('click', () => {
      document.getElementById('grade-filterbar')?.classList.toggle('hidden')
      document.getElementById('grade-filter-search')?.focus()
    })
    document.getElementById('grade-filter-search')?.addEventListener('input', e => {
      gradeFilterQuery = e.target.value
      _applyGradeFilters()
    })
    document.getElementById('grade-filter-completion')?.addEventListener('change', e => {
      gradeCompletionFilter = e.target.value
      _applyGradeFilters()
    })
    document.getElementById('grade-filter-result')?.addEventListener('change', e => {
      gradeResultFilter = e.target.value
      _applyGradeFilters()
    })
    document.getElementById('grade-filter-clear')?.addEventListener('click', () => {
      gradeFilterQuery = ''
      gradeCompletionFilter = 'all'
      gradeResultFilter = 'all'
      const search = document.getElementById('grade-filter-search')
      const completion = document.getElementById('grade-filter-completion')
      const result = document.getElementById('grade-filter-result')
      if (search) search.value = ''
      if (completion) completion.value = 'all'
      if (result) result.value = 'all'
      _applyGradeFilters()
    })
    document.getElementById('btn-manage-cols')?.addEventListener('click', _openManageColsModal)
    document.getElementById('btn-copy-cols')?.addEventListener('click', () => _openCopyColsPopup(classData, allMyClasses))
    document.getElementById('btn-scan-score')?.addEventListener('click', () => {
      openScoreScanner({ classId: classData.id, className: classData.class_name })
    })
    document.getElementById('btn-ai-score')?.addEventListener('click', () => {
      const modal = document.createElement('div')
      modal.className = 'fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-3'
      const aiColumnRows = allCols.map(col => {
        const locked = _isLockedScoreColumn(col)
        const unavailable = locked || ['derived', 'override'].includes(col.column_type)
        const reason = locked ? 'คะแนนระบบ · เลือกไม่ได้' : col.column_type === 'derived' ? 'คอลัมน์คำนวณ · เลือกไม่ได้' : col.column_type === 'override' ? 'คอลัมน์ปรับคะแนน · เลือกไม่ได้' : ''
        const max = Number(col.max_score), fixedMax = Number.isFinite(max) && max > 0
        return `<div class="flex items-center gap-2 rounded-lg border border-gray-100 px-2.5 py-2 ${unavailable ? 'bg-gray-50 opacity-60' : 'bg-white hover:border-violet-200'}"><label class="flex min-w-0 flex-1 cursor-${unavailable ? 'not-allowed' : 'pointer'} items-center gap-2 text-xs"><input type="checkbox" data-ai-colid="${col.id}" ${unavailable ? 'disabled' : ''} class="h-4 w-4 flex-shrink-0 rounded border-gray-300 text-violet-600"><span class="min-w-0"><b class="block truncate text-gray-800">${_htmlEsc(col.assignment_name || 'คอลัมน์ไม่มีชื่อ')}</b><small class="text-gray-500">${_htmlEsc(col.assignment_type ?? 'คะแนนพิเศษ')} · ${fixedMax ? `เต็ม ${_htmlEsc(col.max_score)}` : 'ไม่จำกัด'}${reason ? ` · ${reason}` : ''}</small></span></label><input type="number" min="0.01" step="any" data-ai-colmax="${col.id}" value="${fixedMax ? _htmlEsc(col.max_score) : ''}" ${fixedMax ? 'readonly' : 'disabled'} placeholder="เต็ม" title="คะแนนเต็มที่ให้ AI ใช้ประเมิน" class="w-24 rounded-md border border-gray-200 px-2 py-1.5 text-xs ${fixedMax ? 'bg-gray-50 text-gray-500' : ''}"></div>`
      }).join('')
      modal.innerHTML = `<section class="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"><header class="border-b px-5 py-4"><h3 class="font-extrabold text-gray-900">🤖 เพิ่มคะแนนด้วย AI</h3><p class="mt-1 text-xs text-gray-500">เลือกหลายคอลัมน์และนักเรียน → สร้างคำสั่งให้ AI → วางผลคะแนนเพื่อตรวจสอบก่อนบันทึก</p></header><div class="overflow-y-auto p-5 space-y-4"><div><div class="mb-2 flex items-center justify-between gap-3"><b class="text-xs font-bold text-gray-700">เลือกคอลัมน์คะแนนที่จะให้ AI ประเมิน</b><button type="button" data-ai-selectall-cols class="text-xs font-bold text-violet-700">เลือกทุกคอลัมน์</button></div><div data-ai-columns class="grid max-h-56 grid-cols-1 gap-1.5 overflow-y-auto rounded-xl border border-gray-200 bg-gray-50/50 p-2 sm:grid-cols-2">${aiColumnRows || '<p class="p-3 text-xs text-gray-400">ยังไม่มีคอลัมน์คะแนนในห้องนี้</p>'}</div><p class="mt-1 text-[11px] text-gray-500">แสดงคอลัมน์ทั้งหมดในห้องนี้ คอลัมน์ระบบ ล็อก คำนวณ และปรับคะแนนจะแสดงแต่เลือกไม่ได้ ส่วนหัวตารางตัวอย่างเปลี่ยนคอลัมน์ปลายทางได้</p></div><label class="block text-xs font-bold text-gray-600">เกณฑ์หรือข้อมูลประกอบ<textarea data-ai-criteria rows="3" class="mt-1 w-full rounded-lg border px-3 py-2 font-normal" placeholder="วางเกณฑ์การให้คะแนน/สรุปผลงานนักเรียน"></textarea></label><div class="flex items-center justify-between"><b class="text-xs text-gray-700">เลือกนักเรียนที่จะให้ AI ช่วยประเมิน</b><button type="button" data-ai-selectall-students class="text-xs font-bold text-indigo-600">เลือกทั้งหมด</button></div><div data-ai-students class="grid max-h-40 grid-cols-1 gap-1 overflow-y-auto rounded-lg border p-2 sm:grid-cols-2">${students.map(s=>`<label class="flex items-center gap-2 rounded px-2 py-1 text-xs hover:bg-gray-50"><input type="checkbox" data-ai-sid="${s.id}" checked><span>${_htmlEsc(s.student_code)} · ${_htmlEsc(s.full_name)}</span></label>`).join('')}</div><button type="button" data-ai-prompt class="rounded-lg bg-violet-700 px-4 py-2 text-xs font-bold text-white">✨ สร้างคำสั่งและคัดลอก</button><textarea data-ai-output rows="5" class="w-full rounded-lg border px-3 py-2 font-mono text-xs" placeholder="วางกล่องโค้ด JSON เช่น &#96;&#96;&#96;json&#10;[{&quot;student_code&quot;:&quot;26056&quot;,&quot;scores&quot;:{&quot;123&quot;:8,&quot;124&quot;:17}}]&#10;&#96;&#96;&#96;"></textarea><label class="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-[11px] text-amber-900"><input type="checkbox" data-ai-overwrite class="mt-0.5"><span>อนุญาตเขียนทับคะแนนและประวัติเดิมของนักเรียนในคอลัมน์ที่เลือก</span></label><div data-ai-review class="hidden overflow-hidden rounded-xl border border-emerald-200"><div data-ai-review-summary class="border-b border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-900"></div><div class="max-h-64 overflow-auto"><table class="w-full border-collapse text-xs"><thead data-ai-review-head class="sticky top-0 z-10 bg-gray-50"></thead><tbody data-ai-review-rows></tbody></table></div></div><p class="text-[11px] text-gray-500">ระบบจะบันทึกลงคอลัมน์ปลายทางที่เลือกในหัวตาราง และไม่สร้างคอลัมน์ใหม่</p></div><footer class="flex justify-end gap-2 border-t px-5 py-3"><button type="button" data-ai-close class="rounded-lg border px-4 py-2 text-xs font-bold text-gray-600">ปิด</button><button type="button" data-ai-save class="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white">ตรวจคะแนน</button></footer></section>`
      document.body.appendChild(modal)
      const close = () => modal.remove()
      const saveButton = modal.querySelector('[data-ai-save]')
      const reviewPanel = modal.querySelector('[data-ai-review]')
      const reviewHead = modal.querySelector('[data-ai-review-head]')
      const reviewSummary = modal.querySelector('[data-ai-review-summary]')
      const reviewRows = modal.querySelector('[data-ai-review-rows]')
      let pendingAiReview = null
      const clearReview = () => {
        pendingAiReview = null
        reviewPanel.classList.add('hidden')
        reviewHead.innerHTML = ''
        reviewRows.innerHTML = ''
        saveButton.disabled = false
        saveButton.textContent = 'ตรวจคะแนน'
      }
      const getSelectedColumns = () => [...modal.querySelectorAll('[data-ai-colid]:checked')].map(box => {
        const col = allCols.find(item => Number(item.id) === Number(box.dataset.aiColid))
        const maxInput = modal.querySelector(`[data-ai-colmax="${box.dataset.aiColid}"]`)
        return col ? { col, max: Number(maxInput?.value) } : null
      }).filter(Boolean)
      const syncColumnControls = () => {
        modal.querySelectorAll('[data-ai-colid]').forEach(box => {
          const col = allCols.find(item => Number(item.id) === Number(box.dataset.aiColid))
          const maxInput = modal.querySelector(`[data-ai-colmax="${box.dataset.aiColid}"]`)
          if (!maxInput) return
          const fixedMax = Number(col?.max_score)
          maxInput.disabled = box.disabled || (!box.checked && !(Number.isFinite(fixedMax) && fixedMax > 0))
        })
        const selectable = [...modal.querySelectorAll('[data-ai-colid]:not(:disabled)')]
        const allSelected = selectable.length > 0 && selectable.every(box => box.checked)
        modal.querySelector('[data-ai-selectall-cols]').textContent = allSelected ? 'ยกเลิกเลือกคอลัมน์' : 'เลือกทุกคอลัมน์'
      }
      const getPreviousValue = (student, col) => {
        const record = scoreMap[student.id]?.[col.id]
        const value = _displayScore(student.id, col)
        if (record?.score_formula) return `สูตรเดิม (${value === '' ? 'ยังไม่มีผล' : value})`
        return value == null || value === '' ? 'ว่าง' : String(value)
      }
      const refreshReviewMapping = () => {
        if (!pendingAiReview) return
        const reviewState = pendingAiReview
        const targetColumns = reviewState.selectedColumns.map(({ col: sourceCol }) => {
          const selector = modal.querySelector(`[data-ai-review-target="${sourceCol.id}"]`)
          return { sourceCol, targetCol: allCols.find(col => Number(col.id) === Number(selector?.value)) }
        })
        const mappedEntries = reviewState.baseEntries.map(entry => {
          const target = targetColumns.find(item => Number(item.sourceCol.id) === Number(entry.sourceCol.id))
          const col = target?.targetCol
          const rawMax = Number(col?.max_score)
          const max = Number.isFinite(rawMax) && rawMax > 0 ? rawMax : entry.sourceMax
          const current = col ? _displayScore(entry.student.id, col) : null
          const hasFormula = Boolean(col && scoreMap[entry.student.id]?.[col.id]?.score_formula)
          const oldValue = col ? getPreviousValue(entry.student, col) : '—'
          return { ...entry, col, max, oldValue, hasFormula, maxChanged: max !== entry.sourceMax, overwrites: hasFormula || (current != null && current !== '' && Number(current) !== entry.score), valid: Boolean(col && entry.score <= max) }
        })
        const chosenIds = targetColumns.map(item => item.targetCol?.id).filter(id => id != null)
        const hasDuplicateTarget = new Set(chosenIds).size !== chosenIds.length
        const invalidCount = mappedEntries.filter(entry => !entry.valid).length
        const overwriteCount = mappedEntries.filter(entry => entry.overwrites).length
        const maxChangedCount = mappedEntries.filter(entry => entry.maxChanged).length
        const errors = []
        if (hasDuplicateTarget) errors.push('เลือกคอลัมน์ปลายทางซ้ำกัน กรุณาเลือกคอลัมน์ให้ไม่ซ้ำ')
        if (invalidCount) errors.push(`มี ${invalidCount} คะแนนเกินคะแนนเต็มของคอลัมน์ปลายทาง`)
        if (errors.length) {
          reviewSummary.className = 'border-b border-rose-100 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800'
          reviewSummary.textContent = errors.join(' · ')
        } else {
          reviewSummary.className = 'border-b border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-900'
          reviewSummary.textContent = `${mappedEntries.length} ช่องคะแนน · ${reviewState.selectedStudents.length} คน · ${targetColumns.length} คอลัมน์${overwriteCount ? ` · เขียนทับ ${overwriteCount} ช่อง` : ''}${maxChangedCount ? ` · ${maxChangedCount} ช่องมีคะแนนเต็ม AI/ปลายทางต่างกัน` : ''}${overwriteCount && !modal.querySelector('[data-ai-overwrite]').checked ? ' · ติ๊กยืนยันเขียนทับเพื่อบันทึก' : ''}`
        }
        reviewRows.innerHTML = reviewState.selectedStudents.map(student => {
          const cells = reviewState.selectedColumns.map(source => {
            const entry = mappedEntries.find(item => Number(item.student.id) === Number(student.id) && Number(item.sourceCol.id) === Number(source.col.id))
            if (!entry) return '<td class="border-b px-2 py-2 text-right text-gray-400">—</td>'
            const bad = !entry.valid || hasDuplicateTarget
            return `<td class="border-b px-2 py-2 text-right ${bad ? 'bg-rose-50 text-rose-700' : entry.overwrites || entry.maxChanged ? 'bg-amber-50' : ''}"><span class="text-gray-500">${_htmlEsc(entry.oldValue)} → </span><b>${entry.score}/${entry.max}</b>${entry.maxChanged ? `<small class="block text-amber-700">AI ประเมินเต็ม ${entry.sourceMax}</small>` : ''}</td>`
          }).join('')
          return `<tr><td class="sticky left-0 border-b bg-white px-2 py-2 font-medium">${_htmlEsc(student.student_code)} · ${_htmlEsc(student.full_name)}</td>${cells}</tr>`
        }).join('')
        pendingAiReview = { ...reviewState, targetColumns, entries: mappedEntries, overwriteCount, hasDuplicateTarget, invalidCount }
        const cannotSave = errors.length > 0 || (overwriteCount > 0 && !modal.querySelector('[data-ai-overwrite]').checked)
        saveButton.disabled = cannotSave
        saveButton.textContent = cannotSave ? 'แก้ตัวเลือกก่อนบันทึก' : `ยืนยันบันทึก ${mappedEntries.length} คะแนน`
      }
      const renderReview = (selectedColumns, selectedStudents, baseEntries) => {
        reviewHead.innerHTML = `<tr><th class="sticky left-0 z-20 min-w-48 border-b bg-gray-50 px-2 py-2 text-left">นักเรียน</th>${selectedColumns.map(({ col: sourceCol }) => {
          const options = allCols.map(col => {
            const unavailable = _isLockedScoreColumn(col) || ['derived', 'override'].includes(col.column_type)
            const details = col.max_score != null ? ` · เต็ม ${_htmlEsc(col.max_score)}` : ' · ไม่จำกัด'
            return `<option value="${col.id}" ${Number(col.id) === Number(sourceCol.id) ? 'selected' : ''} ${unavailable ? 'disabled' : ''}>${_htmlEsc(col.assignment_name || 'คอลัมน์ไม่มีชื่อ')}${details}${unavailable ? ' · เลือกไม่ได้' : ''}</option>`
          }).join('')
          return `<th class="min-w-52 border-b bg-gray-50 px-2 py-2 text-left"><select data-ai-review-target="${sourceCol.id}" class="w-full min-w-48 rounded-lg border border-violet-200 bg-white px-2 py-1.5 text-xs font-bold text-violet-800" aria-label="เลือกคอลัมน์ปลายทางสำหรับ ${_htmlEsc(sourceCol.assignment_name)}">${options}</select></th>`
        }).join('')}</tr>`
        pendingAiReview = { selectedColumns, selectedStudents, baseEntries }
        reviewPanel.classList.remove('hidden')
        refreshReviewMapping()
      }
      modal.querySelector('[data-ai-close]').addEventListener('click', close)
      modal.addEventListener('click', e => { if (e.target === modal) close() })
      modal.addEventListener('change', e => {
        if (e.target.matches('[data-ai-review-target]')) { refreshReviewMapping(); return }
        if (e.target.matches('[data-ai-overwrite]')) { refreshReviewMapping(); return }
        if (e.target.matches('[data-ai-colid]')) syncColumnControls()
        if (e.target.matches('[data-ai-colid], [data-ai-sid]')) clearReview()
      })
      modal.addEventListener('input', e => {
        if (e.target.matches('[data-ai-output], [data-ai-criteria], [data-ai-colmax]')) clearReview()
      })
      modal.querySelector('[data-ai-selectall-cols]').addEventListener('click', () => {
        clearReview()
        const boxes = [...modal.querySelectorAll('[data-ai-colid]:not(:disabled)')]
        const allSelected = boxes.length > 0 && boxes.every(box => box.checked)
        boxes.forEach(box => { box.checked = !allSelected })
        syncColumnControls()
      })
      modal.querySelector('[data-ai-selectall-students]').addEventListener('click', () => {
        clearReview()
        const boxes = [...modal.querySelectorAll('[data-ai-sid]')], allChecked = boxes.every(box => box.checked)
        boxes.forEach(box => { box.checked = !allChecked })
        modal.querySelector('[data-ai-selectall-students]').textContent = allChecked ? 'เลือกทั้งหมด' : 'ยกเลิกทั้งหมด'
      })
      syncColumnControls()
      modal.querySelector('[data-ai-prompt]').addEventListener('click', async () => {
        clearReview()
        const selected = [...modal.querySelectorAll('[data-ai-sid]:checked')].map(box => students.find(s => String(s.id) === box.dataset.aiSid)).filter(Boolean)
        const selectedColumns = getSelectedColumns(), criteria = modal.querySelector('[data-ai-criteria]').value.trim()
        if (!selected.length || !selectedColumns.length || !criteria) { showToast('เลือกคอลัมน์ นักเรียน และกรอกเกณฑ์ก่อน', 'warning'); return }
        const missingMax = selectedColumns.find(item => !(item.max > 0))
        if (missingMax) { showToast(`ระบุคะแนนเต็มสำหรับคอลัมน์ "${missingMax.col.assignment_name}" ก่อน`, 'warning'); modal.querySelector(`[data-ai-colmax="${missingMax.col.id}"]`)?.focus(); return }
        const columns = selectedColumns.map(({ col, max }) => ({ column_id: String(col.id), name: col.assignment_name, max_score: max }))
        const roster = selected.map(s => JSON.stringify({ student_code: s.student_code, name: s.full_name })).join(',\n')
        const scoreExample = Object.fromEntries(columns.map(column => [column.column_id, 0]))
        const example = JSON.stringify({ student_code: '26056', scores: scoreExample })
        const prompt = `ช่วยประเมินคะแนนงานของวิชา ${ms?.subject_name ?? ''} ตามเกณฑ์นี้อย่างเป็นธรรม: ${criteria}\nคอลัมน์ที่ต้องให้คะแนน (column_id ใช้เป็นคีย์ใน scores):\n${JSON.stringify(columns, null, 2)}\nรายชื่อนักเรียน:\n[${roster}]\nตอบกลับเป็น JSON array เท่านั้น รูปแบบ ${example} โดยให้ครบทุกคอลัมน์ที่เลือกสำหรับนักเรียนทุกคน คะแนนแต่ละคอลัมน์ต้องอยู่ระหว่าง 0 ถึงคะแนนเต็มของคอลัมน์นั้น ให้ครอบ JSON ทั้งหมดไว้ใน Markdown code block ชนิด json เพียงกล่องเดียว (เปิดด้วย \`\`\`json และปิดด้วย \`\`\`) ห้ามมีข้อความหรือคำอธิบายอยู่นอกกล่อง`
        try { await navigator.clipboard.writeText(prompt); showToast('คัดลอกคำสั่งแล้ว นำไปให้ AI ประเมิน จากนั้นวางผล JSON ด้านล่าง', 'success') }
        catch { showToast('สร้างคำสั่งแล้ว แต่คัดลอกอัตโนมัติไม่ได้ กรุณาอนุญาต Clipboard', 'warning') }
      })
      saveButton.addEventListener('click', async () => {
        if (pendingAiReview) {
          refreshReviewMapping()
          const { entries, targetColumns, selectedStudents, overwriteCount, hasDuplicateTarget, invalidCount } = pendingAiReview
          if (hasDuplicateTarget || invalidCount) { showToast('แก้คอลัมน์ปลายทางและคะแนนที่เกินคะแนนเต็มก่อนบันทึก', 'warning'); return }
          if (overwriteCount && !modal.querySelector('[data-ai-overwrite]').checked) { showToast('เลือกยืนยันเขียนทับคะแนนเดิมก่อนบันทึก', 'warning'); return }
          const columnsLabel = targetColumns.map(item => item.targetCol?.assignment_name ?? 'ไม่พบคอลัมน์').join(', ')
          if (!confirm(`บันทึก ${entries.length} คะแนนให้ ${selectedStudents.length} คน ลงคอลัมน์ปลายทางเหล่านี้?\n${columnsLabel}${overwriteCount ? `\nจะเขียนทับคะแนนและประวัติเดิม ${overwriteCount} ช่อง` : ''}`)) return
          const saving = document.getElementById('grade-saving')
          saveButton.disabled = true; saving?.classList.remove('hidden')
          let savedCount = 0
          try {
            for (const entry of entries) {
              const existing = _displayScore(entry.student.id, entry.col)
              const hasFormula = Boolean(scoreMap[entry.student.id]?.[entry.col.id]?.score_formula)
              if (!hasFormula && existing != null && existing !== '' && Number(existing) === entry.score) continue
              const columnMax = Number(entry.col.max_score)
              const effectiveMax = Number.isFinite(columnMax) && columnMax > 0 ? columnMax : entry.max
              const result = await saveStudentScore(classData.id, entry.student.id, entry.col.id, entry.score, { max: effectiveMax })
              if (!result) throw new Error(`บันทึกคะแนนของ ${entry.student.student_code} ในคอลัมน์ ${entry.col.assignment_name} ไม่สำเร็จ`)
              savedCount++
            }
            if (targetColumns.some(item => isBonus(item.targetCol))) { showBonusCols = true; _saveToggles() }
            const unchanged = entries.length - savedCount
            showToast(`บันทึกคะแนนลง ${targetColumns.length} คอลัมน์แล้ว ${savedCount} ช่อง${unchanged ? ` (คะแนนเดิมตรงกัน ${unchanged} ช่อง ไม่ได้เขียนซ้ำ)` : ''}`, 'success')
            close(); renderGradesGrid(teacher, classData)
          } catch (err) {
            showToast(`บันทึกได้ ${savedCount}/${entries.length} ช่อง: ${getFriendlyErrorMessage(err)}`, 'error')
            saveButton.disabled = false
            if (savedCount) renderGradesGrid(teacher, classData)
          } finally { saving?.classList.add('hidden') }
          return
        }

        const selectedStudents = [...modal.querySelectorAll('[data-ai-sid]:checked')].map(box => students.find(s => String(s.id) === box.dataset.aiSid)).filter(Boolean)
        const selectedColumns = getSelectedColumns(), output = modal.querySelector('[data-ai-output]').value.trim()
        if (!selectedStudents.length || !selectedColumns.length || !output) { showToast('เลือกคอลัมน์ นักเรียน และวางผลจาก AI ก่อน', 'warning'); return }
        const missingMax = selectedColumns.find(item => !(item.max > 0))
        if (missingMax) { showToast(`ระบุคะแนนเต็มสำหรับคอลัมน์ "${missingMax.col.assignment_name}" ก่อน`, 'warning'); return }
        let rows
        try { rows = JSON.parse(output.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')) }
        catch { showToast('รูปแบบผลลัพธ์ไม่ใช่ JSON ที่ถูกต้อง', 'error'); return }
        if (!Array.isArray(rows) || rows.length !== selectedStudents.length || rows.some(row => !row || typeof row !== 'object' || Array.isArray(row))) {
          showToast(`ผล AI ต้องเป็นรายการนักเรียนให้ครบ ${selectedStudents.length} คน`, 'error'); return
        }
        const studentByCode = new Map(selectedStudents.map(student => [String(student.student_code), student]))
        const seenStudents = new Set(), baseEntries = []
        for (const row of rows) {
          const student = studentByCode.get(String(row.student_code))
          if (!student || seenStudents.has(String(student.id)) || !row.scores || typeof row.scores !== 'object' || Array.isArray(row.scores)) {
            showToast('ตรวจไม่ผ่าน: รหัสนักเรียนต้องอยู่ในรายชื่อที่เลือกและไม่ซ้ำ พร้อมมี scores แยกตามคอลัมน์', 'error'); return
          }
          seenStudents.add(String(student.id))
          for (const { col, max } of selectedColumns) {
            const rawScore = row.scores[String(col.id)]
            const score = Number(rawScore)
            const validScore = (typeof rawScore === 'number' || (typeof rawScore === 'string' && rawScore.trim() !== '')) && Number.isFinite(score) && score >= 0 && score <= max
            if (!validScore) { showToast(`คะแนนของ ${student.student_code} ในคอลัมน์ "${col.assignment_name}" ต้องอยู่ระหว่าง 0-${max}`, 'error'); return }
            baseEntries.push({ student, sourceCol: col, sourceMax: max, score })
          }
        }
        if (seenStudents.size !== selectedStudents.length) { showToast('ผล AI ต้องมีนักเรียนทุกคนที่เลือก', 'error'); return }
        renderReview(selectedColumns, selectedStudents, baseEntries)
      })
    })

    _renderToggleBar()
    _renderGrid()
    _applyGradeFilters()

    let realtimeRefreshTimer = null
    _gradebookSyncCleanup = subscribeGradebookUpdates(update => {
      const belongsToGrid = allCols.some(col => Number(col.id) === Number(update.columnId))
      if (!belongsToGrid && Number(update.classId) !== Number(scoreClassId)) return
      if (!document.getElementById('grade-grid-wrap')) return
      clearTimeout(realtimeRefreshTimer)
      realtimeRefreshTimer = setTimeout(() => renderGradesGrid(teacher, classData), 120)
    })

  } catch (err) {
    showToast('โหลดข้อมูลไม่สำเร็จ: '+(getFriendlyErrorMessage(err)), 'error')
  }
}

// ─── Copy Columns Popup ───────────────────────────────────────────────────────
async function _openCopyColsPopup(classData, allMyClasses) {
  showToast('กำลังโหลด...', 'info')
  const others = (await Promise.all(
    (allMyClasses ?? []).filter(c => c.id !== classData.id).map(async c => {
      const cols = await getScoreColumns(c.id).catch(() => [])
      return cols.length ? { ...c, cols } : null
    })
  )).filter(Boolean)

  if (!others.length) { showToast('ไม่พบห้องอื่นที่มีคอลัมน์คะแนน', 'info'); return }

  document.getElementById('copy-cols-popup')?.remove()
  const popup = document.createElement('div')
  popup.id = 'copy-cols-popup'
  popup.className = 'fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-6'
  popup.innerHTML = `
    <div class="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden">
      <div class="bg-gradient-to-br from-indigo-500 to-purple-500 px-6 py-5 text-center">
        <div class="text-3xl mb-2">📋</div>
        <h3 class="text-white font-bold text-base">สำเนาคอลัมน์คะแนน</h3>
        <p class="text-indigo-100 text-xs mt-1">เลือกห้องที่ต้องการคัดลอกคอลัมน์จาก</p>
      </div>
      <div class="p-5 space-y-2 max-h-72 overflow-y-auto">
        ${others.map(c => `
        <div class="flex items-center justify-between gap-3 p-3 rounded-xl border border-gray-100 bg-gray-50">
          <div class="min-w-0">
            <p class="text-sm font-semibold text-gray-800 truncate">${c.class_name}</p>
            <p class="text-xs text-gray-400">${c.master_subjects?.subject_name ?? ''} · ${c.cols.length} คอลัมน์</p>
          </div>
          <button class="ccp-btn flex-shrink-0 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition"
            data-src="${c.id}">คัดลอก</button>
        </div>`).join('')}
      </div>
      <div class="px-5 pb-5">
        <button id="ccp-close" class="w-full py-2.5 rounded-2xl border border-gray-200 text-gray-500 text-sm hover:bg-gray-50 transition">ปิด</button>
      </div>
    </div>`
  document.body.appendChild(popup)
  popup.querySelector('#ccp-close').addEventListener('click', () => popup.remove())
  popup.querySelectorAll('.ccp-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const src = others.find(c => c.id === parseInt(btn.dataset.src))
      // confirm mirror
      document.getElementById('ccp-confirm')?.remove()
      const conf = document.createElement('div')
      conf.id = 'ccp-confirm'
      conf.className = 'fixed inset-0 z-[300] flex items-center justify-center p-6'
      conf.style.background = 'rgba(0,0,0,0.5)'
      conf.innerHTML = `<div class="bg-white rounded-3xl shadow-2xl w-full max-w-xs p-6 text-center">
        <div class="text-3xl mb-3">📋</div>
        <h4 class="font-bold text-gray-800 mb-2">ยืนยันการ Mirror</h4>
        <p class="text-sm text-gray-500 leading-relaxed mb-5">
          คอลัมน์ของห้องนี้จะถูกทำให้เหมือน<br/>
          <span class="font-semibold text-indigo-700">${src.class_name}</span><br/>
          <span class="text-xs text-red-500">คอลัมน์ที่ต่างออกไปจะถูกลบหรือเพิ่ม/แก้ไข</span>
        </p>
        <div class="flex gap-3">
          <button id="ccp-conf-no" class="flex-1 py-2.5 rounded-2xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50">ยกเลิก</button>
          <button id="ccp-conf-yes" class="flex-1 py-2.5 rounded-2xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700">ยืนยัน</button>
        </div>
      </div>`
      document.body.appendChild(conf)
      conf.querySelector('#ccp-conf-no').addEventListener('click', () => conf.remove())
      conf.querySelector('#ccp-conf-yes').addEventListener('click', async () => {
        conf.remove(); btn.disabled = true; btn.textContent = '⏳'
        try {
          const existing = await getScoreColumns(classData.id).catch(() => [])
          const srcMap = Object.fromEntries(src.cols.map(c => [c.assignment_name, c]))
          const curMap = Object.fromEntries(existing.map(c => [c.assignment_name, c]))
          // ลบที่ไม่มีในต้นทาง
          for (const col of existing) {
            if (!srcMap[col.assignment_name]) await deleteScoreColumn(col.id).catch(() => {})
          }
          // เพิ่ม/อัปเดตตามต้นทาง
          for (const col of src.cols) {
            if (curMap[col.assignment_name]) {
              await updateScoreColumn(curMap[col.assignment_name].id, {
                assignment_type: col.assignment_type,
                sheet_column:    col.sheet_column ?? '',
                max_score:       col.max_score,
                assignment_name: col.assignment_name,
              }).catch(() => {})
            } else {
              await createScoreColumn({ class_id: classData.id, assignment_name: col.assignment_name,
                assignment_type: col.assignment_type, sheet_column: col.sheet_column ?? '', max_score: col.max_score })
            }
          }
          showToast(`Mirror จาก ${src.class_name} สำเร็จ ✅`, 'success')
          popup.remove()
          renderGradesGrid(window._currentGradeTeacher, classData)
        } catch (err) {
          showToast('Mirror ไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
          btn.disabled = false; btn.textContent = 'คัดลอก'
        }
      })
    })
  })
}

// ─── Course-level Column Modal ────────────────────────────────────────────────
export async function _openCourseColsModal(subjectId, subjectName, allClasses) {
  const courseClasses = allClasses.filter(c => c.course_id === subjectId)
  if (!courseClasses.length) { showToast('ยังไม่มีห้องเรียนในคอร์สนี้', 'warning'); return }

  showToast('กำลังโหลด...', 'info')
  const refClass = courseClasses[0]
  let cols = await getScoreColumns(refClass.id).catch(() => [])

  const TYPE_COLOR_LOCAL = {
    midterm: 'bg-blue-50 text-blue-700', final: 'bg-purple-50 text-purple-700',
    กลางภาค: 'bg-blue-50 text-blue-700', ปลายภาค: 'bg-purple-50 text-purple-700',
  }
  const midCols   = () => cols.filter(c => c.assignment_type === 'midterm' || c.assignment_type === 'กลางภาค')
  const finalCols = () => cols.filter(c => c.assignment_type === 'final'   || c.assignment_type === 'ปลายภาค')

  document.getElementById('course-cols-modal')?.remove()
  const modal = document.createElement('div')
  modal.id = 'course-cols-modal'
  modal.className = 'fixed inset-0 z-[200] flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4'

  const colRow = col => `
    <div class="flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-100 hover:border-gray-200 bg-gray-50/60">
      <input type="checkbox" class="ccm-cb w-4 h-4 rounded accent-red-500 flex-shrink-0" data-name="${_htmlEsc(col.assignment_name)}" />
      <span class="flex-1 text-xs text-gray-700 truncate">${col.assignment_name}</span>
      <span class="text-[11px] text-gray-400">/${col.max_score || 0}</span>
      <button class="ccm-del text-gray-300 hover:text-red-400 text-lg px-1 rounded hover:bg-red-50 transition" data-name="${_htmlEsc(col.assignment_name)}">🗑</button>
    </div>`

  const renderModal = () => {
    modal.innerHTML = `
      <div class="bg-white w-full sm:max-w-md sm:rounded-2xl rounded-t-2xl shadow-2xl max-h-[85vh] flex flex-col">
        <div class="flex justify-center pt-3 pb-1 sm:hidden"><div class="w-10 h-1 rounded-full bg-gray-200"></div></div>
        <div class="px-5 py-4 border-b flex items-start justify-between gap-3 flex-shrink-0">
          <div>
            <h3 class="font-bold text-gray-800">⚙️ คอลัมน์คะแนน</h3>
            <p class="text-xs text-gray-400 mt-0.5">${subjectName} · sync ${courseClasses.length} ห้อง</p>
          </div>
          <button id="ccm-close" class="text-gray-400 hover:text-gray-600 text-2xl leading-none flex-shrink-0">×</button>
        </div>

        <div class="overflow-auto flex-1 p-5 space-y-4">
          <!-- bulk bar -->
          <div id="ccm-bulk-bar" class="hidden flex items-center justify-between gap-3 bg-red-50 border border-red-100 rounded-xl px-3 py-2">
            <p id="ccm-bulk-count" class="text-xs font-semibold text-red-700">เลือก 0 รายการ</p>
            <button id="ccm-bulk-del" class="px-3 py-1.5 rounded-lg bg-red-500 hover:bg-red-600 text-white text-xs font-bold transition">🗑️ ลบที่เลือก</button>
          </div>

          <div>
            <h4 class="font-semibold text-blue-700 text-sm mb-2">📘 กลางภาค <span class="font-normal text-gray-400">(${midCols().length})</span></h4>
            <div class="space-y-1.5">${midCols().map(colRow).join('') || '<p class="text-xs text-gray-300 py-2 text-center">ยังไม่มี</p>'}</div>
            <button class="ccm-add mt-2.5 w-full py-2 rounded-xl border-2 border-dashed border-blue-200 text-blue-500 hover:border-blue-400 hover:bg-blue-50 text-sm transition" data-type="กลางภาค">＋ เพิ่มคอลัมน์กลางภาค</button>
          </div>
          <div>
            <h4 class="font-semibold text-purple-700 text-sm mb-2">📙 ปลายภาค <span class="font-normal text-gray-400">(${finalCols().length})</span></h4>
            <div class="space-y-1.5">${finalCols().map(colRow).join('') || '<p class="text-xs text-gray-300 py-2 text-center">ยังไม่มี</p>'}</div>
            <button class="ccm-add mt-2.5 w-full py-2 rounded-xl border-2 border-dashed border-purple-200 text-purple-500 hover:border-purple-400 hover:bg-purple-50 text-sm transition" data-type="ปลายภาค">＋ เพิ่มคอลัมน์ปลายภาค</button>
          </div>
        </div>
      </div>`

    const _ccmConfirm = (msg, onConfirm) => {
      document.getElementById('ccm-confirm')?.remove()
      const p = document.createElement('div')
      p.id = 'ccm-confirm'
      p.className = 'fixed inset-0 z-[300] flex items-center justify-center p-6'
      p.style.background = 'rgba(0,0,0,0.5)'
      p.innerHTML = `<div class="bg-white rounded-3xl shadow-2xl w-full max-w-xs p-6 text-center">
        <div class="text-3xl mb-3">🗑️</div>
        <h4 class="font-bold text-gray-800 mb-2">ยืนยันการลบ</h4>
        <p class="text-sm text-gray-500 leading-relaxed mb-5">${msg}</p>
        <div class="flex gap-3">
          <button id="ccm-conf-no" class="flex-1 py-2.5 rounded-2xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50">ยกเลิก</button>
          <button id="ccm-conf-yes" class="flex-1 py-2.5 rounded-2xl bg-red-500 text-white text-sm font-bold hover:bg-red-600">ลบเลย</button>
        </div>
      </div>`
      document.body.appendChild(p)
      p.querySelector('#ccm-conf-no').addEventListener('click', () => p.remove())
      p.querySelector('#ccm-conf-yes').addEventListener('click', () => { p.remove(); onConfirm() })
    }

    const _deleteByName = async (names) => {
      // ลบใน refClass แล้ว propagate ไปทุกห้อง
      for (const cls of courseClasses) {
        const clsCols = await getScoreColumns(cls.id).catch(() => [])
        for (const name of names) {
          const found = clsCols.find(c => c.assignment_name === name)
          if (found) await deleteScoreColumn(found.id).catch(() => {})
        }
      }
      cols = await getScoreColumns(refClass.id).catch(() => [])
      showToast(`ลบสำเร็จ — sync ทุก ${courseClasses.length} ห้องแล้ว ✅`, 'success')
      renderModal()
    }

    const _updateBulk = () => {
      const checked = [...modal.querySelectorAll('.ccm-cb:checked')]
      const bar = modal.querySelector('#ccm-bulk-bar')
      if (bar) {
        bar.classList.toggle('hidden', !checked.length)
        const el = bar.querySelector('#ccm-bulk-count')
        if (el) el.textContent = `เลือก ${checked.length} รายการ`
      }
    }

    modal.querySelector('#ccm-close').addEventListener('click', () => modal.remove())
    modal.querySelectorAll('.ccm-cb').forEach(cb => cb.addEventListener('change', _updateBulk))
    modal.querySelector('#ccm-bulk-del')?.addEventListener('click', () => {
      const checked = [...modal.querySelectorAll('.ccm-cb:checked')]
      const names = checked.map(cb => cb.dataset.name)
      _ccmConfirm(`ลบ ${names.length} คอลัมน์จากทุกห้อง?<br/><span class="font-semibold text-sm">${names.join(', ')}</span>`, () => _deleteByName(names))
    })

    modal.querySelectorAll('.ccm-del').forEach(btn => {
      btn.addEventListener('click', () => {
        _ccmConfirm(`ลบ <span class="font-semibold">"${btn.dataset.name}"</span> จากทุก ${courseClasses.length} ห้อง?`, () => _deleteByName([btn.dataset.name]))
      })
    })

    modal.querySelectorAll('.ccm-add').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.type
        // reuse add col modal but propagate to all classes
        document.getElementById('add-col-modal')?.remove()
        const hasSheet = !!(refClass?.google_sheet_id)
        const clr = type === 'ปลายภาค' ? 'purple' : 'blue'
        const addModal = document.createElement('div')
        addModal.id = 'add-col-modal'
        addModal.className = 'fixed inset-0 z-[300] flex items-center justify-center bg-black/50 p-4'
        addModal.innerHTML = `<div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
          <h3 class="font-bold text-gray-800 mb-1">＋ เพิ่มคอลัมน์${type}</h3>
          <p class="text-xs text-gray-400 mb-4">จะเพิ่มใน <b>ทุก ${courseClasses.length} ห้อง</b> ของ ${subjectName}</p>
          <div class="space-y-3">
            <div><label class="block text-sm font-medium text-gray-700 mb-1">ชื่องาน <span class="text-red-400">*</span></label>
              <input id="acol2-name" type="text" placeholder="เช่น คะแนนเก็บ 1"
                class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-${clr}-400"/></div>
            <div class="grid grid-cols-2 gap-3">
              <div><label class="block text-sm font-medium text-gray-700 mb-1">คะแนนเต็ม</label>
                <input id="acol2-max" type="number" min="1" value="20"
                  class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-${clr}-400"/></div>
              ${hasSheet ? `<div><label class="block text-sm font-medium text-gray-700 mb-1">คอลัมน์ Sheet</label>
                <input id="acol2-sheet" type="text" placeholder="EH"
                  class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm font-mono uppercase focus:outline-none focus:border-${clr}-400"/></div>`
              : `<input id="acol2-sheet" type="hidden" value=""/>`}
            </div>
            <div id="acol2-msg" class="hidden text-xs text-red-500"></div>
            <div class="flex gap-3 pt-1">
              <button id="acol2-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
              <button id="acol2-save" class="flex-1 btn-primary py-2.5 rounded-xl text-white text-sm font-semibold">เพิ่มทุกห้อง</button>
            </div>
          </div>
        </div>`
        document.body.appendChild(addModal)
        addModal.querySelector('#acol2-sheet')?.addEventListener('input', e => { e.target.value = e.target.value.toUpperCase() })
        addModal.querySelector('#acol2-cancel').addEventListener('click', () => addModal.remove())
        addModal.querySelector('#acol2-save').addEventListener('click', async () => {
          const name  = addModal.querySelector('#acol2-name').value.trim()
          const max   = parseFloat(addModal.querySelector('#acol2-max').value) || 20
          const sheet = (addModal.querySelector('#acol2-sheet')?.value ?? '').trim().toUpperCase() || null
          const msg   = addModal.querySelector('#acol2-msg')
          if (!name) { msg.textContent = 'กรุณาระบุชื่องาน'; msg.classList.remove('hidden'); return }
          const saveBtn = addModal.querySelector('#acol2-save')
          saveBtn.disabled = true; saveBtn.textContent = '⏳ กำลังเพิ่ม...'
          try {
            for (const cls of courseClasses) {
              const clsCols = await getScoreColumns(cls.id).catch(() => [])
              if (clsCols.some(c => c.assignment_name === name)) continue
              await createScoreColumn({ class_id: cls.id, assignment_name: name,
                assignment_type: type, sheet_column: sheet ?? '', max_score: max })
            }
            addModal.remove()
            showToast(`เพิ่ม "${name}" ใน ${courseClasses.length} ห้องแล้ว ✅`, 'success')
            cols = await getScoreColumns(refClass.id).catch(() => [])
            renderModal()
          } catch (err) {
            msg.textContent = 'เกิดข้อผิดพลาด: ' + (getFriendlyErrorMessage(err)); msg.classList.remove('hidden')
            saveBtn.disabled = false; saveBtn.textContent = 'เพิ่มทุกห้อง'
          }
        })
      })
    })
  }

  document.body.appendChild(modal)
  renderModal()
}

// ─── Add Column Modal ─────────────────────────────────────────────────────────
function _openAddColumnModal(classData, type, onDone) {
  document.getElementById('add-col-modal')?.remove()
  const label    = type === 'final' ? 'ปลายภาค' : 'กลางภาค'
  const clr      = type === 'final' ? 'purple' : 'blue'
  const hasSheet = !!(classData?.google_sheet_id)
  const modal    = document.createElement('div')
  modal.id = 'add-col-modal'
  modal.className = 'fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4'
  modal.innerHTML = `<div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
    <h3 class="font-bold text-gray-800 mb-1">＋ เพิ่มคอลัมน์${label}</h3>
    <p class="text-xs text-gray-400 mb-4">คอลัมน์สำหรับ <b>${label}</b></p>
    <div class="space-y-3">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">ชื่องาน <span class="text-red-400">*</span></label>
        <input id="acol-name" type="text" placeholder="เช่น งานที่ 1"
          class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-${clr}-400"/>
        <button type="button" id="acol-quick-adj" class="mt-1 text-xs text-teal-600 hover:text-teal-800 underline">⚡ ปรับคะแนนเก็บ (คะแนนเต็มกำหนดเอง)</button>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">คะแนนเต็ม</label>
          <input id="acol-max" type="number" min="1" value="20"
            class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-${clr}-400"/>
        </div>
        ${hasSheet ? `
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">คอลัมน์ Sheet</label>
          <input id="acol-sheet" type="text" placeholder="EH"
            class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm font-mono uppercase focus:outline-none focus:border-${clr}-400"/>
        </div>` : `<input id="acol-sheet" type="hidden" value=""/>`}
      </div>
      <div id="acol-msg" class="hidden text-xs text-red-500"></div>
      <div class="flex gap-3 pt-1">
        <button id="acol-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
        <button id="acol-save" class="flex-1 btn-primary py-2.5 rounded-xl text-white text-sm font-semibold">เพิ่มคอลัมน์</button>
      </div>
    </div>
  </div>`
  document.body.appendChild(modal)
  modal.querySelector('#acol-sheet')?.addEventListener('input', e => { e.target.value = e.target.value.toUpperCase() })
  modal.querySelector('#acol-quick-adj').addEventListener('click', () => {
    modal.querySelector('#acol-name').value = `ปรับคะแนนเก็บ (${label})`
    const maxInp = modal.querySelector('#acol-max')
    maxInp.focus(); maxInp.select()
  })
  modal.querySelector('#acol-cancel').addEventListener('click', () => modal.remove())
  // ไม่ปิดด้วย backdrop click
  modal.querySelector('#acol-save').addEventListener('click', async () => {
    const name  = modal.querySelector('#acol-name').value.trim()
    const max   = parseFloat(modal.querySelector('#acol-max').value) || 20
    const sheet = (modal.querySelector('#acol-sheet')?.value ?? '').trim().toUpperCase() || null
    const msg   = modal.querySelector('#acol-msg')
    if (!name) { msg.textContent = 'กรุณาระบุชื่องาน'; msg.classList.remove('hidden'); return }
    const btn = modal.querySelector('#acol-save')
    btn.disabled = true; btn.textContent = 'กำลังเพิ่ม...'
    try {
      await createScoreColumn({ class_id: classData.id, assignment_name: name, max_score: max, sheet_column: sheet ?? '', assignment_type: type })
      modal.remove(); showToast(`เพิ่มคอลัมน์ "${name}" แล้ว`, 'success'); onDone()
    } catch (err) {
      msg.textContent = 'เกิดข้อผิดพลาด: ' + (getFriendlyErrorMessage(err)); msg.classList.remove('hidden')
      btn.disabled = false; btn.textContent = 'เพิ่มคอลัมน์'
    }
  })
}


export async function renderRequests(teacher) {
  setActiveNav('requests')
  setTitle('คำร้องนักเรียน')

  if (!teacher) {
    setContent(`<div class="text-center py-20 text-gray-400"><p class="text-5xl mb-4">🔔</p><p>กรุณาเข้าสู่ระบบ</p></div>`)
    return
  }

  setContent(`<div class="flex justify-center py-16 text-gray-300">
    <svg class="animate-spin h-6 w-6 text-indigo-400" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`)

  const all = await getTeacherExamRequests(teacher.id).catch(()=>[])

  const FILTER_TABS = [
    { key: 'pending',  label: 'รอดำเนินการ', cls: 'text-amber-600'  },
    { key: 'approved', label: 'อนุมัติแล้ว',  cls: 'text-emerald-600'},
    { key: 'attended', label: 'มาสอบแล้ว',    cls: 'text-blue-600'   },
    { key: 'absent',   label: 'ขาดสอบ/ผิดนัด', cls: 'text-red-600'  },
    { key: 'rejected', label: 'ปฏิเสธ',       cls: 'text-red-500'   },
    { key: 'all',      label: 'ทั้งหมด',      cls: 'text-gray-600'  },
  ]

  let _curFilter = 'pending'
  let _curType = null // null = ทุกประเภทการสอบ, มิฉะนั้นคือ request_type (เช่น 'สอบย้อนหลัง'/'สอบปรับคะแนน')
  let _curCol = null // null = ทุกช่องคะแนน, มิฉะนั้นคือ id ของ class_score_columns

  const _matchesFilter = (request, filter) => {
    if (filter === 'all') return true
    if (filter === 'attended') return request.status === 'approved' && request.exam_attended === true
    if (filter === 'absent') return request.status === 'approved' && request.exam_attended === false
    return request.status === filter
  }
  const _filterCount = filter => all.filter(request => _matchesFilter(request, filter)).length

  // รวมประเภทการสอบ (request_type) ที่มีคำร้องอยู่ในลิสต์ที่ส่งเข้ามา ไว้ทำปุ่มกรอง
  const _typesIn = (list) => {
    const map = new Map()
    list.forEach(r => {
      if (!r.request_type) return
      map.set(r.request_type, (map.get(r.request_type) || 0) + 1)
    })
    return [...map.entries()].map(([type, count]) => ({ type, count })).sort((a, b) => b.count - a.count)
  }

  // รวมช่องคะแนน (หัวข้อ) ที่มีคำร้องอยู่ในลิสต์ที่ส่งเข้ามา ไว้ทำปุ่มกรอง — คิดจากรายการ
  // ที่ผ่านตัวกรองสถานะ/ประเภทแล้วเท่านั้น เพื่อไม่โชว์ปุ่มของหัวข้อที่ไม่มีคำร้องเหลือในแท็บนั้น
  const _columnsIn = (list) => {
    const map = new Map()
    list.forEach(r => {
      const col = r.class_score_columns
      if (!col) return
      if (!map.has(col.id)) map.set(col.id, { id: col.id, name: col.assignment_name, count: 0 })
      map.get(col.id).count++
    })
    return [...map.values()].sort((a, b) => b.count - a.count)
  }

  const _fmtDate = (d) => {
    if (!d) return '—'
    const dt = new Date(d)
    return `${dt.getDate()}/${dt.getMonth()+1}/${dt.getFullYear()+543}`
  }

  const _isExamDatePast = (dateStr) => {
    if (!dateStr) return false
    const d = new Date(dateStr); d.setHours(23,59,59,0)
    return d < new Date()
  }

  const _requestCard = (r) => {
    const stu  = r.students
    const cls  = r.classes
    const col  = r.class_score_columns
    // แสดงปุ่มผลสอบทันทีที่อนุมัติ (ไม่ต้องรอวันผ่าน)
    const canResult   = r.status === 'approved' && r.exam_attended == null
    const canEditScore= r.status === 'approved' && r.exam_attended === true

    const statusBadge = r.status === 'pending'
      ? `<span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">⏳ รอดำเนินการ</span>`
      : r.status === 'approved'
        ? `<span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">✅ อนุมัติ</span>`
        : `<span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-red-50 text-red-600 border border-red-200">✕ ปฏิเสธ</span>`

    const attendanceBadge = r.exam_attended === true
      ? `<span class="text-[11px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">📝 มาสอบแล้ว${r.exam_score != null ? ' · <b>'+r.exam_score+'</b> คะแนน' : ' (ยังไม่ได้ใส่คะแนน)'}</span>`
      : r.exam_attended === false
        ? `<span class="text-[11px] px-2 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-100">❌ ขาดสอบ/ผิดนัด</span>`
        : ''

    return `<div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4" id="req-card-${r.id}">
      <!-- Header -->
      <div class="flex items-start gap-3 mb-3">
        <div class="w-9 h-11 rounded-lg overflow-hidden flex-shrink-0 border border-white/40 shadow-sm bg-gradient-to-tr from-indigo-300 to-purple-300
                    flex items-center justify-center text-white text-sm font-bold">
          ${stu?.image_url ? `<img src="${stu.image_url}" class="w-full h-full object-cover"/>` : (stu?.full_name??'น').charAt(0)}
        </div>
        <div class="flex-1 min-w-0">
          <p class="font-semibold text-gray-800 text-sm truncate">${stu?.full_name ?? '—'}</p>
          <p class="text-xs text-gray-400">${stu?.student_code ?? ''} · ${stu?.main_room ?? ''}</p>
        </div>
        ${statusBadge}
      </div>
      <!-- Info -->
      <div class="bg-gray-50 rounded-xl p-3 space-y-1.5 text-xs text-gray-600 mb-3">
        <div class="flex gap-2"><span class="text-gray-400 w-16">วิชา</span><span class="font-medium text-gray-800">${cls?.master_subjects?.subject_name ?? '—'} (${cls?.class_name ?? ''})</span></div>
        <div class="flex gap-2"><span class="text-gray-400 w-16">ประเภท</span><span>${r.request_type}</span></div>
        ${col ? `<div class="flex gap-2"><span class="text-gray-400 w-16">หัวข้อ</span><span>${col.assignment_name} (เต็ม ${col.max_score})</span></div>` : ''}
        <div class="flex gap-2"><span class="text-gray-400 w-16">วันที่</span><span>${_fmtDate(r.requested_date)}${r.requested_period_no ? ' · คาบ '+r.requested_period_no : ''}</span></div>
        ${r.reason ? `<div class="flex gap-2"><span class="text-gray-400 w-16">เหตุผล</span><span>${r.reason}</span></div>` : ''}
        ${r.teacher_comment ? `<div class="flex gap-2"><span class="text-gray-400 w-16">หมายเหตุ</span><span class="${r.status==='rejected'?'text-red-600':'text-emerald-600'} font-medium">${r.teacher_comment}</span></div>` : ''}
        ${attendanceBadge ? `<div class="mt-1">${attendanceBadge}</div>` : ''}
      </div>
      <!-- Actions -->
      ${r.status === 'pending' ? `
      <div class="flex gap-2">
        <button onclick="window._approveRequest(${r.id})"
          class="flex-1 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition">
          ✅ อนุมัติ
        </button>
        <button onclick="window._rejectRequest(${r.id})"
          class="flex-1 py-2 rounded-xl bg-red-50 text-red-600 border border-red-200 text-xs font-semibold hover:bg-red-100 transition">
          ✕ ปฏิเสธ
        </button>
      </div>` : ''}
      ${canResult ? `
      <div class="border-t border-gray-100 pt-3">
        <p class="text-xs text-gray-500 mb-2 font-medium">📋 บันทึกผลการสอบ</p>
        <div class="flex gap-2">
          <button onclick="window._markAttended(${r.id})"
            class="flex-1 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition">
            📝 มาสอบแล้ว + ใส่คะแนน
          </button>
          <button onclick="window._markAbsent(${r.id}, ${stu?.id ?? 'null'})"
            class="flex-1 py-2 rounded-xl bg-red-50 text-red-600 border border-red-100 text-xs font-semibold hover:bg-red-100 transition">
            ❌ ขาดสอบ/ผิดนัด
          </button>
        </div>
      </div>` : ''}
      ${canEditScore ? `
      <div class="border-t border-gray-100 pt-3 flex items-center justify-between">
        <p class="text-xs text-blue-600 font-medium">📝 มาสอบแล้ว${r.exam_score != null ? ' · คะแนน '+r.exam_score : ''}</p>
        <button onclick="window._markAttended(${r.id})"
          class="text-xs px-3 py-1.5 rounded-lg bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100 transition font-medium">
          ✏️ แก้ไขคะแนน
        </button>
      </div>` : ''}
    </div>`
  }

  const _render = () => {
    const statusList = all.filter(r => _matchesFilter(r, _curFilter))
    const types = _typesIn(statusList)
    if (_curType && !types.some(t => t.type === _curType)) _curType = null
    const typeList = _curType ? statusList.filter(r => r.request_type === _curType) : statusList

    const cols = _columnsIn(typeList)
    if (_curCol && !cols.some(c => c.id === _curCol)) _curCol = null
    const list = _curCol ? typeList.filter(r => r.class_score_columns?.id === _curCol) : typeList

    // ปุ่มกรองประเภทการสอบ — ซ่อนถ้ามีประเภทเดียวหรือไม่มีเลย (ไม่มีอะไรให้กรอง)
    document.getElementById('req-type-filter').innerHTML = types.length > 1 ? `
      <button class="req-type-tab px-3 py-1.5 rounded-lg text-xs font-medium border transition
        ${!_curType ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-gray-500 border-gray-200 hover:text-gray-700'}"
        data-type="">ทุกประเภทการสอบ</button>
      ${types.map(t => `
      <button class="req-type-tab px-3 py-1.5 rounded-lg text-xs font-medium border transition
        ${_curType === t.type ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-gray-500 border-gray-200 hover:text-gray-700'}"
        data-type="${t.type}">${t.type} (${t.count})</button>`).join('')}` : ''
    document.querySelectorAll('.req-type-tab').forEach(btn => {
      btn.addEventListener('click', () => { _curType = btn.dataset.type || null; _render() })
    })

    // ปุ่มกรองช่องคะแนน — ซ่อนถ้ามีหัวข้อเดียวหรือไม่มีเลย (ไม่มีอะไรให้กรอง)
    document.getElementById('req-col-filter').innerHTML = cols.length > 1 ? `
      <button class="req-col-tab px-3 py-1.5 rounded-lg text-xs font-medium border transition
        ${!_curCol ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-500 border-gray-200 hover:text-gray-700'}"
        data-col="">ทุกช่องคะแนน</button>
      ${cols.map(c => `
      <button class="req-col-tab px-3 py-1.5 rounded-lg text-xs font-medium border transition
        ${_curCol === c.id ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-500 border-gray-200 hover:text-gray-700'}"
        data-col="${c.id}">${c.name} (${c.count})</button>`).join('')}` : ''
    document.querySelectorAll('.req-col-tab').forEach(btn => {
      btn.addEventListener('click', () => { _curCol = btn.dataset.col ? Number(btn.dataset.col) : null; _render() })
    })

    document.getElementById('req-content').innerHTML = list.length
      ? `<div class="space-y-3">${list.map(_requestCard).join('')}</div>`
      : `<div class="text-center py-16 text-gray-300">
          <p class="text-4xl mb-3">📭</p>
          <p class="text-sm">ไม่มีคำร้อง${_curFilter !== 'all' ? 'ในสถานะนี้' : ''}${_curType ? 'ในประเภทนี้' : ''}${_curCol ? 'ในช่องคะแนนนี้' : ''}</p>
        </div>`

    // update tab active styles
    document.querySelectorAll('.req-tab').forEach(btn => {
      const active = btn.dataset.filter === _curFilter
      btn.className = `req-tab flex-1 py-2 text-xs font-medium rounded-lg transition
        ${active ? 'bg-white shadow text-indigo-700' : 'text-gray-500 hover:text-gray-700'}`
    })
  }

  setContent(`<div class="animate-fade">
    <div class="flex items-center justify-between mb-4">
      <span class="text-xs text-gray-400">${all.length} รายการ</span>
    </div>
    <!-- Filter tabs -->
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1 bg-gray-100 rounded-xl p-1 mb-4">
      ${FILTER_TABS.map(t => `
      <button class="req-tab flex-1 py-2 text-xs font-medium rounded-lg transition text-gray-500 hover:text-gray-700"
        data-filter="${t.key}">
        ${t.label}${_filterCount(t.key) > 0 || t.key === 'all' ? ` (${_filterCount(t.key)})` : ''}
      </button>`).join('')}
    </div>
    <!-- Filter by ประเภทการสอบ -->
    <div id="req-type-filter" class="flex flex-wrap gap-1.5 mb-3"></div>
    <!-- Filter by ช่องคะแนน -->
    <div id="req-col-filter" class="flex flex-wrap gap-1.5 mb-4"></div>
    <div id="req-content"></div>
  </div>`)

  document.querySelectorAll('.req-tab').forEach(btn => {
    btn.addEventListener('click', () => { _curFilter = btn.dataset.filter; _render() })
  })
  _render()

  // ── Custom modal helper ───────────────────────────────────────────────────────
  const _showModal = ({ title, body, confirmLabel, confirmCls = 'bg-emerald-600 hover:bg-emerald-700', onConfirm }) => {
    document.getElementById('req-modal')?.remove()
    const m = document.createElement('div')
    m.id = 'req-modal'
    m.className = 'fixed inset-0 z-[80] flex items-center justify-center bg-black/40 p-4'
    m.innerHTML = `
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm animate-fade">
        <div class="px-5 py-4 border-b border-gray-100">
          <h3 class="font-bold text-gray-800">${title}</h3>
        </div>
        <div class="px-5 py-4">${body}</div>
        <div class="px-5 pb-5 flex gap-2">
          <button id="req-modal-cancel"
            class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
            ยกเลิก
          </button>
          <button id="req-modal-confirm"
            class="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold ${confirmCls}">
            ${confirmLabel}
          </button>
        </div>
      </div>`
    document.body.appendChild(m)
    m.querySelector('#req-modal-cancel').addEventListener('click', () => m.remove())
    m.addEventListener('click', e => { if (e.target === m) m.remove() })
    m.querySelector('#req-modal-confirm').addEventListener('click', () => {
      onConfirm(m)
    })
  }

  // ยิง push notification จริงไปหานักเรียนเมื่อครูอนุมัติ/ปฏิเสธคำร้องขอสอบ (Edge Function 'send-push')
  // เป็นของเสริม — ถ้ายิงไม่สำเร็จ (เช่นนักเรียนยังไม่สมัครรับ) ไม่บล็อกการอนุมัติหลัก
  const _sendExamRequestPush = async (request, statusLabel, comment) => {
    const profileId = request?.students?.profile_id
    if (!profileId) return
    try {
      const subjectName = request?.classes?.master_subjects?.subject_name ?? 'วิชา'
      await supabase.functions.invoke('send-push', {
        body: {
          title: `📋 คำร้องขอสอบ: ${statusLabel}`,
          body: `${subjectName}${comment ? ' — ' + comment : ''}`,
          url: 'student.html',
          profileIds: [profileId],
        },
      })
    } catch { /* เงียบไว้ ไม่กระทบผู้ใช้ */ }
  }

  // ── Action handlers ──────────────────────────────────────────────────────────
  window._approveRequest = (id) => {
    _showModal({
      title: '✅ อนุมัติคำร้อง',
      body: `<label class="block text-sm text-gray-600 mb-1.5">หมายเหตุถึงนักเรียน <span class="text-gray-400">(ไม่บังคับ)</span></label>
             <textarea id="req-modal-comment" rows="3" placeholder="เช่น นัดสอบวันอังคาร คาบ 3 ห้องครู..."
               class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300 resize-none"></textarea>`,
      confirmLabel: 'ยืนยันอนุมัติ',
      onConfirm: async (m) => {
        const comment = m.querySelector('#req-modal-comment').value.trim() || null
        m.remove()
        try {
          await reviewExamRequest(id, { status: 'approved', teacher_comment: comment })
          showToast('อนุมัติคำร้องแล้ว ✅', 'success')
          const req = all.find(r => r.id === id)
          if (req) _sendExamRequestPush(req, 'อนุมัติแล้ว ✅', comment)
          renderRequests(teacher)
        } catch (err) { showToast('ไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error') }
      }
    })
  }

  window._rejectRequest = (id) => {
    _showModal({
      title: '✕ ปฏิเสธคำร้อง',
      body: `<label class="block text-sm text-gray-600 mb-1.5">เหตุผลที่ปฏิเสธ <span class="text-red-500">*</span></label>
             <textarea id="req-modal-comment" rows="3" placeholder="กรุณาระบุเหตุผล..."
               class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-300 resize-none"></textarea>
             <p class="text-xs text-red-400 mt-1">บังคับกรอกทุกครั้งที่ปฏิเสธ</p>`,
      confirmLabel: 'ยืนยันปฏิเสธ',
      confirmCls: 'bg-red-500 hover:bg-red-600',
      onConfirm: async (m) => {
        const comment = m.querySelector('#req-modal-comment').value.trim()
        if (!comment) { showToast('กรุณาระบุเหตุผลก่อนปฏิเสธ', 'warning'); return }
        m.remove()
        try {
          await reviewExamRequest(id, { status: 'rejected', teacher_comment: comment })
          showToast('บันทึกการปฏิเสธแล้ว', 'success')
          const req = all.find(r => r.id === id)
          if (req) _sendExamRequestPush(req, 'ถูกปฏิเสธ ✕', comment)
          renderRequests(teacher)
        } catch (err) { showToast('ไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error') }
      }
    })
  }

  window._markAttended = async (id) => {
    const request = all.find(r => Number(r.id) === Number(id))
    const studentId = request?.students?.id
    const classId = request?.classes?.id
    const currentScore = request?.exam_score
    const isEdit = currentScore != null

    if (!studentId || !classId) {
      showToast('ไม่พบข้อมูลนักเรียนหรือห้องเรียนของคำร้องนี้', 'error')
      return
    }

    const canChooseColumn = String(request?.request_type ?? '').includes('ปรับคะแนน')
    let columns
    try {
      columns = (await getScoreColumns(classId))
        .filter(col => ['regular', 'override'].includes(col.column_type ?? 'regular'))
    } catch (err) {
      showToast('โหลดคอลัมน์คะแนนไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      return
    }
    if (!columns.length) {
      showToast('วิชานี้ยังไม่มีคอลัมน์คะแนนที่สามารถบันทึกได้', 'warning')
      return
    }

    const requestedColumnId = Number(request?.class_score_columns?.id)
    if (!canChooseColumn) {
      const requestedColumn = columns.find(col => Number(col.id) === requestedColumnId)
      if (requestedColumn) columns = [requestedColumn]
    }
    const defaultColumn = columns.find(col => Number(col.id) === requestedColumnId) ?? columns[0]
    const columnOptions = columns.map(col => `
      <option value="${col.id}" data-max="${Number(col.max_score ?? 100)}"
        ${Number(col.id) === Number(defaultColumn.id) ? 'selected' : ''}>
        ${(col.column_type === 'override' ? '🔄 ปรับคะแนน — ' : '')}${_htmlEsc(col.assignment_name)} (เต็ม ${Number(col.max_score ?? 100)})
      </option>`).join('')

    _showModal({
      title: isEdit ? '✏️ แก้ไขคะแนน' : '📝 บันทึกผลการสอบ — มาสอบ',
      body: `<label class="block text-sm text-gray-600 mb-1.5">บันทึกลงคอลัมน์ <span class="text-red-500">*</span></label>
             <select id="req-modal-column" ${canChooseColumn ? '' : 'disabled'}
               class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-300 mb-4">
               ${columnOptions}
             </select>
             ${canChooseColumn ? '<p class="text-xs text-blue-600 -mt-2 mb-4">เลือกคอลัมน์ที่จะรับคะแนนสอบปรับคะแนนครั้งนี้</p>' : ''}
             <label class="block text-sm text-gray-600 mb-1.5">คะแนนที่สอบได้ <span class="text-red-500">*</span> <span id="req-modal-max-label" class="text-gray-400">(เต็ม ${Number(defaultColumn.max_score ?? 100)})</span></label>
             <input id="req-modal-score" type="number" min="0" max="${Number(defaultColumn.max_score ?? 100)}" step="0.5"
               value="${isEdit ? currentScore : ''}"
               placeholder="0 – ${Number(defaultColumn.max_score ?? 100)}"
               class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-center text-xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-300" />`,
      confirmLabel: isEdit ? 'บันทึกการแก้ไข' : 'บันทึกคะแนน',
      confirmCls: 'bg-blue-600 hover:bg-blue-700',
      onConfirm: async (m) => {
        const select = m.querySelector('#req-modal-column')
        const assignmentId = Number(select.value)
        const selectedOption = select.options[select.selectedIndex]
        const maxScore = Number(selectedOption?.dataset.max ?? 100)
        const scoreStr = m.querySelector('#req-modal-score').value
        const score = parseFloat(scoreStr)
        if (isNaN(score) || score < 0 || score > maxScore) {
          showToast(`คะแนนต้องอยู่ระหว่าง 0 – ${maxScore}`, 'warning'); return
        }
        m.remove()
        try {
          const result = await updateExamResult(id, { exam_attended: true, exam_score: score, studentId, assignmentId })
          publishGradebookUpdate({ classId, columnId: assignmentId, studentId, score })
          showToast(result?.linkedColumnId
            ? 'บันทึกคะแนนปรับและอัปเดตคอลัมน์หลักแล้ว ✅'
            : (isEdit ? 'แก้ไขคะแนนแล้ว ✅' : 'บันทึกผลสอบและคะแนนแล้ว ✅'), 'success')
          renderRequests(teacher)
        } catch (err) { showToast('ไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error') }
      }
    })

    const modal = document.getElementById('req-modal')
    const select = modal?.querySelector('#req-modal-column')
    const scoreInput = modal?.querySelector('#req-modal-score')
    const maxLabel = modal?.querySelector('#req-modal-max-label')
    select?.addEventListener('change', () => {
      const option = select.options[select.selectedIndex]
      const maxScore = Number(option?.dataset.max ?? 100)
      scoreInput.max = String(maxScore)
      scoreInput.placeholder = `0 – ${maxScore}`
      maxLabel.textContent = `(เต็ม ${maxScore})`
      if (scoreInput.value !== '' && Number(scoreInput.value) > maxScore) scoreInput.value = ''
    })
  }

  window._markAbsent = (id, studentId) => {
    // ตรวจสอบจำนวนครั้งที่ผิดนัดก่อน
    const missedCount = all.filter(r =>
      r.students?.id === studentId && r.exam_attended === false
    ).length

    _showModal({
      title: '❌ ขาดสอบ / ผิดนัด',
      body: `<p class="text-sm text-gray-600 mb-2">ยืนยันว่านักเรียนไม่มาสอบตามนัด?</p>
             ${missedCount >= 1
               ? `<div class="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-700 font-medium">
                    ⚠️ นักเรียนผิดนัดมาแล้ว <b>${missedCount}</b> ครั้ง
                    ${missedCount + 1 >= 2 ? '<br/>หากยืนยัน จะครบ 2 ครั้ง — <b>นักเรียนจะไม่สามารถยื่นคำร้องได้อีก</b>' : ''}
                  </div>`
               : ''}`,
      confirmLabel: 'ยืนยัน — ขาดสอบ/ผิดนัด',
      confirmCls: 'bg-red-500 hover:bg-red-600',
      onConfirm: async (m) => {
        m.remove()
        try {
          await updateExamResult(id, { exam_attended: false, exam_score: null })
          showToast('บันทึกว่าขาดสอบ/ผิดนัดแล้ว', 'success')
          renderRequests(teacher)
        } catch (err) { showToast('ไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error') }
      }
    })
  }
}
