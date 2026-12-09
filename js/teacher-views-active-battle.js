import {
  getMyClasses, getClassStudents, getActiveBattleUsage, getActiveBattleSessionsForTeacher,
  renameActiveBattleSession, deleteActiveBattleSession,
  getClassRandomizerState, createActiveBattleSession, startActiveBattleSession,
  getActiveBattleState, submitActiveBattleTabletAnswer, controlActiveBattleSession,
  prepareActiveBattleTabletBracket,
  setActiveBattleRoundDifficulties, renameActiveBattleTeamAsTeacher,
  getActiveBattleBankQuestions, importActiveBattleQuestionsJson,
  subscribeActiveBattleSession, unsubscribeActiveBattleSession,
} from './api.js'
import { getQuizBanks } from './quiz-api.js'
import { setContent, setTitle, setActiveNav, _htmlEsc } from './teacher-views-utils.js'
import { showToast, getFriendlyErrorMessage } from './ui.js'
import { createAIPromptCopyGate } from './ai-prompt-gate.js'
import { loadKaTeX, renderMathIn } from './katex-loader.js'

const byId = id => document.getElementById(id)
const activeBattleAnswerLabel = question => {
  const answer = question?.answer
  if (question?.type === 'true_false') {
    if (answer === true || answer === 'true' || answer === 'จริง') return 'จริง'
    if (answer === false || answer === 'false' || answer === 'เท็จ') return 'เท็จ'
  }
  if (question?.type === 'single_choice' && Number.isInteger(Number(answer))) {
    return question.choices?.[Number(answer)] ?? answer
  }
  return typeof answer === 'object' ? JSON.stringify(answer) : String(answer ?? '')
}
let liveMonitorTimer = null
let liveMonitorChannel = null
let activeBattleProjectorCleanup = null

export function cleanupActiveBattleTeacherMonitor() {
  activeBattleProjectorCleanup?.()
  clearInterval(liveMonitorTimer)
  liveMonitorTimer = null
  if (liveMonitorChannel) unsubscribeActiveBattleSession(liveMonitorChannel).catch(() => {})
  liveMonitorChannel = null
}

export async function renderActiveBattle(teacher) {
  cleanupActiveBattleTeacherMonitor()
  if (!teacher?.id) return
  setActiveNav('active-battle')
  setTitle('ACTIVE BATTLE')
  setContent('<div class="flex justify-center py-12 text-gray-400">กำลังเตรียม ACTIVE BATTLE...</div>')
  try {
    const [classes, banks, usage] = await Promise.all([
      getMyClasses(teacher.id), getQuizBanks(teacher.id), getActiveBattleUsage(),
    ])
    let recentSessions = []
    let sessionListError = null
    try { recentSessions = await getActiveBattleSessionsForTeacher() } catch (error) { sessionListError = getFriendlyErrorMessage(error) }
    const currentClasses = (classes ?? []).filter(c => c.course_id)
    const supporterLabel = Number(usage.tier) >= 2
      ? `ผู้สนับสนุนระดับ ${Number(usage.tier)}`
      : Number(usage.tier) === 1 ? 'ผู้สนับสนุนระดับ 1' : 'ครูทั่วไป'
    const monthlyAllowance = usage.unlimited ? 'เริ่มได้ไม่จำกัดครั้งต่อเดือน' : `เริ่มได้ ${usage.limit} ครั้งต่อเดือน`
    setContent(`
      <div class="max-w-5xl mx-auto space-y-5">
        <header class="rounded-3xl bg-gradient-to-r from-indigo-700 to-violet-600 p-6 text-white shadow-lg">
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div><p class="text-xs uppercase tracking-widest text-indigo-100">PROMAX · LIVE CLASSROOM GAME</p>
              <h2 class="mt-1 text-2xl font-extrabold">⚔️ ACTIVE BATTLE</h2>
              <p class="mt-2 max-w-xl text-sm text-indigo-100">สร้างการแข่งขันสำหรับห้องเรียนเดียว ใช้บัญชีและคลังคำถามเดิม แยกจากคะแนนรายวิชา</p></div>
            <div class="min-w-44 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm">
              <p class="text-indigo-100">สิทธิ์ ACTIVE BATTLE เดือนนี้</p>
              <p class="mt-1 text-lg font-bold">${usage.unlimited ? `${usage.used} ครั้ง · ไม่จำกัด` : `${usage.used}/${usage.limit} ครั้ง`}</p>
              <p class="text-[11px] text-indigo-100">${_htmlEsc(supporterLabel)} · ${_htmlEsc(monthlyAllowance)}</p>
            </div>
          </div>
        </header>

        <section class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 class="font-bold text-slate-800">กลับเข้าห้องแข่งขัน</h3>
          <p class="mt-1 text-xs text-slate-500">ห้องและผลที่ยังอยู่ในช่วงเก็บข้อมูลชั่วคราว 4 ชั่วโมง</p>
          ${sessionListError ? `<p class="mt-3 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">โหลดรายการห้องเดิมไม่ได้: ${_htmlEsc(sessionListError)} · ต้องติดตั้ง migration ACTIVE BATTLE รุ่นล่าสุด</p>` : recentSessions.length ? `<div class="mt-3 space-y-2">${recentSessions.map(session=>`<article data-ab-session="${_htmlEsc(session.session_id)}" class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3"><div class="min-w-0"><p data-ab-session-title class="truncate text-sm font-bold text-slate-800">${_htmlEsc(session.display_name || `${session.class_name} · ${session.subject_name ?? 'รายวิชา'}`)}</p><p class="mt-1 text-[11px] text-slate-500">${_htmlEsc(session.class_name)} · ${_htmlEsc(session.status)} · หมดอายุ ${_htmlEsc(new Date(session.expires_at).toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit'}))}</p></div><div class="flex flex-wrap gap-2"><button data-ab-resume="${_htmlEsc(session.session_id)}" class="rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white">กลับไปควบคุม</button><button data-ab-old-projector="${_htmlEsc(session.session_id)}" class="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-xs font-bold text-indigo-700">จอถ่ายทอด</button><button data-ab-rename="${_htmlEsc(session.session_id)}" class="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700">แก้ชื่อ</button><button data-ab-delete="${_htmlEsc(session.session_id)}" class="rounded-xl border border-rose-200 bg-white px-3 py-2 text-xs font-bold text-rose-700">ลบ</button></div></article>`).join('')}</div>` : '<p class="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-500">ยังไม่มีห้องแข่งขันในช่วงเวลานี้</p>'}
        </section>

        <section class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 class="font-bold text-slate-800">ตั้งค่าการแข่งขัน</h3>
          <p class="mt-1 text-xs text-slate-500">เลือกห้องและคลังคำถามที่ต้องการ ระบบจะนับสิทธิ์เมื่อกดเริ่มการแข่งขัน</p>
          <div class="mt-4 grid gap-4 sm:grid-cols-2">
            <label class="text-xs font-semibold text-slate-600">ห้องเรียน
              <select id="ab-class" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm">
                <option value="">เลือกห้องเรียน</option>
                ${currentClasses.map(c => `<option value="${c.id}" data-subject="${_htmlEsc(c.master_subjects?.subject_name ?? '')}">${_htmlEsc(c.class_name)} · ${_htmlEsc(c.master_subjects?.subject_name ?? 'รายวิชา')}</option>`).join('')}
              </select>
            </label>
            <label class="text-xs font-semibold text-slate-600">คลังคำถาม Quiz
              <select id="ab-bank" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm">
                <option value="">เลือกคลังคำถาม</option>
                ${banks.map(b => `<option value="${_htmlEsc(b.id)}">${_htmlEsc(b.name)}</option>`).join('')}
              </select>
            </label>
            <label class="text-xs font-semibold text-slate-600">คลังฝึกหลังตกรอบ (ไม่บังคับ)
              <select id="ab-practice-bank" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm">
                <option value="">ไม่เปิด Practice Zone</option>
                ${banks.map(b => `<option value="${_htmlEsc(b.id)}">${_htmlEsc(b.name)}</option>`).join('')}
              </select>
            </label>
            <label class="text-xs font-semibold text-slate-600">รูปแบบการแข่งขัน
              <select id="ab-mode" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm">
                <option value="individual">เดี่ยว</option><option value="team">ทีม</option>
              </select>
            </label>
            <label class="text-xs font-semibold text-slate-600">อุปกรณ์ตอบคำถาม
              <select id="ab-input" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm">
                <option value="student_devices">มือถือของนักเรียน</option><option id="ab-tablet-option" value="teacher_tablet">iPad ของครู</option>
              </select>
            </label>
            <label id="ab-team-size-wrap" class="hidden text-xs font-semibold text-slate-600">จำนวนนักเรียนต่อทีม
              <input id="ab-team-size" type="number" min="2" max="10" value="2" class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm" />
            </label>
            <label class="text-xs font-semibold text-slate-600">เวลาคัดเลือก (วินาที)
              <input id="ab-qual-seconds" type="number" min="60" max="1800" value="300" class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm" />
            </label>
            <label class="text-xs font-semibold text-slate-600">เวลาต่อข้อในรอบ Battle (วินาที)
              <input id="ab-question-seconds" type="number" min="5" max="120" value="15" class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm" />
            </label>
            <label class="text-xs font-semibold text-slate-600">คะแนนที่ต้องได้เพื่อชนะคู่
              <input id="ab-points-to-win" type="number" min="1" max="9" value="3" class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm" />
            </label>
            <label class="text-xs font-semibold text-slate-600">การจัดสายเมื่อมีผลคัดเลือก
              <select id="ab-seeding" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm">
                <option value="mixed">คละอันดับ · เก่งเจออ่อน</option>
                <option value="strong_vs_strong">เรียงอันดับ · เก่งเจอเก่ง</option>
              </select>
            </label>
            <fieldset class="sm:col-span-2 rounded-2xl border border-slate-200 p-4">
              <legend class="px-1 text-xs font-bold text-slate-700">ระดับความยากในแต่ละรอบ</legend>
              <p class="mb-3 text-[11px] text-slate-500">ตั้งค่าแยกรอบ · ถ้ามีมากกว่า 5 รอบจะใช้ค่ารอบ 5 ต่อไป · หากไม่มีข้อระดับตรง ระบบใช้ข้อระดับใกล้เคียงและแจ้งบนจอครู</p>
              <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">${['ง่าย','ปานกลาง','ยาก','ผู้เชี่ยวชาญ','ตำนาน'].map((label,index)=>`<label class="text-[11px] font-semibold text-slate-600">รอบ ${index+1}<select class="ab-round-difficulty mt-1 w-full rounded-xl border border-slate-200 bg-white px-2 py-2 text-sm"><option value="easy" ${index===0?'selected':''}>ง่าย</option><option value="normal" ${index===1?'selected':''}>ปานกลาง</option><option value="hard" ${index===2?'selected':''}>ยาก</option><option value="expert" ${index===3?'selected':''}>ผู้เชี่ยวชาญ</option><option value="legendary" ${index===4?'selected':''}>ตำนาน</option></select></label>`).join('')}</div>
            </fieldset>
          </div>
          <div class="mt-4 flex flex-col gap-3 rounded-2xl border border-violet-200 bg-violet-50 p-4 sm:flex-row sm:items-center sm:justify-between"><div><p class="text-sm font-bold text-violet-900">✨ สร้างชุดคำถามด้วย AI</p><p class="mt-1 text-xs text-violet-800">สร้าง Prompt แล้วนำไปใช้กับ ChatGPT, Gemini หรือ AI อื่น จากนั้นนำ JSON กลับมาตรวจและบันทึก</p></div><button id="ab-ai-prompt" class="shrink-0 rounded-xl bg-violet-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-violet-800">สร้าง Prompt สำหรับ AI</button></div>
          <div id="ab-question-list" class="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">เลือกคลังเพื่อโหลดคำถาม</div>
          <div class="mt-3 flex flex-wrap justify-end gap-2"><button id="ab-manual-builder" class="rounded-xl border border-indigo-200 bg-white px-4 py-2 text-xs font-bold text-indigo-700 disabled:opacity-40" disabled>✏️ สร้างคำถามเอง</button><button id="ab-json-import" class="rounded-xl border border-violet-200 bg-white px-4 py-2 text-xs font-bold text-violet-700 disabled:opacity-40" disabled>นำเข้า JSON จาก AI/ไฟล์</button></div>
          <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div><p id="ab-selected-count" class="text-xs text-slate-500">เลือกคำถามก่อนเริ่ม</p><p id="ab-pool-warning" class="mt-1 text-xs text-amber-700"></p></div>
            <button id="ab-create" class="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50">สร้างห้องรอแข่ง</button>
          </div>
          <div id="ab-session-result" class="mt-4"></div>
        </section>
      </div>`)

    let questions = []
    const selected = new Set()
    const resumeSession = session => {
      const resumeBox = byId('ab-session-result')
      if (!resumeBox) return
      resumeBox.innerHTML = `<div class="rounded-2xl border border-indigo-100 bg-indigo-50 p-4"><div class="flex flex-wrap gap-2"><button id="ab-resume-projector" class="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-xs font-bold text-indigo-700">เปิดจอถ่ายทอด</button>${session.status === 'lobby' ? '<button id="ab-start" class="rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white disabled:opacity-40" disabled>เริ่มการแข่งขัน · ใช้สิทธิ์ 1 ครั้ง</button>' : ''}</div><div id="ab-live-monitor" class="mt-3 rounded-2xl border border-slate-200 bg-white p-4"><p class="text-sm text-slate-500">กำลังโหลดสถานะ...</p></div></div>`
      byId('ab-resume-projector').addEventListener('click', () => openActiveBattleProjector(session.session_id))
      const startButton = byId('ab-start')
      startButton?.addEventListener('click', async () => {
        startButton.disabled = true
        startButton.textContent = 'กำลังเริ่ม...'
        try {
          const result = await startActiveBattleSession(session.session_id)
          startButton.textContent = result.status === 'qualifying' ? 'เริ่มรอบคัดเลือกแล้ว' : 'เริ่มการแข่งขันแล้ว'
          showToast('เริ่มการแข่งขันแล้ว', 'success')
          watchSession(session.session_id, session.input_mode, teacher.id)
          const fresh = await getActiveBattleUsage()
          const count = document.querySelector('header .min-w-44 p.text-lg')
          if (count) count.textContent = fresh.unlimited ? `${fresh.used} ครั้ง · ไม่จำกัด` : `${fresh.used}/${fresh.limit} ครั้ง`
        } catch (error) {
          startButton.disabled = false
          startButton.textContent = 'เริ่มการแข่งขัน · ใช้สิทธิ์ 1 ครั้ง'
          showToast(getFriendlyErrorMessage(error), 'error')
        }
      })
      watchSession(session.session_id, session.input_mode, teacher.id)
      resumeBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
    document.querySelectorAll('[data-ab-resume]').forEach(button => button.addEventListener('click', () => {
      const session = recentSessions.find(item => String(item.session_id) === button.dataset.abResume)
      if (session) resumeSession(session)
    }))
    document.querySelectorAll('[data-ab-old-projector]').forEach(button => button.addEventListener('click', () => {
      openActiveBattleProjector(button.dataset.abOldProjector)
    }))
    document.querySelectorAll('[data-ab-rename]').forEach(button => button.addEventListener('click', async () => {
      const session = recentSessions.find(item => String(item.session_id) === button.dataset.abRename)
      if (!session) return
      const currentName = session.display_name || `${session.class_name} · ${session.subject_name ?? 'รายวิชา'}`
      const displayName = window.prompt('ตั้งชื่อรายการแข่งขัน', currentName)
      if (displayName == null) return
      const trimmedName = displayName.trim()
      if (!trimmedName || trimmedName.length > 80) {
        showToast('ชื่อรายการต้องมี 1–80 ตัวอักษร', 'error')
        return
      }
      button.disabled = true
      try {
        await renameActiveBattleSession(session.session_id, trimmedName)
        session.display_name = trimmedName
        const title = button.closest('[data-ab-session]')?.querySelector('[data-ab-session-title]')
        if (title) title.textContent = trimmedName
        showToast('เปลี่ยนชื่อรายการแข่งขันแล้ว', 'success')
      } catch (error) {
        showToast(getFriendlyErrorMessage(error), 'error')
      } finally { button.disabled = false }
    }))
    document.querySelectorAll('[data-ab-delete]').forEach(button => button.addEventListener('click', async () => {
      const session = recentSessions.find(item => String(item.session_id) === button.dataset.abDelete)
      if (!session || !window.confirm('ลบรายการแข่งขันนี้หรือไม่? ผู้เล่นและจอถ่ายทอดที่เปิดอยู่จะไม่สามารถกลับเข้ารายการนี้ได้')) return
      button.disabled = true
      try {
        await deleteActiveBattleSession(session.session_id)
        if (activeBattleProjectorCleanup) activeBattleProjectorCleanup()
        cleanupActiveBattleTeacherMonitor()
        button.closest('[data-ab-session]')?.remove()
        showToast('ลบรายการแข่งขันแล้ว', 'success')
      } catch (error) {
        showToast(getFriendlyErrorMessage(error), 'error')
        button.disabled = false
      }
    }))
    const minimumBattleQuestions = () => Math.max(2, Number(byId('ab-points-to-win').value) || 3)
    const refreshSelected = () => {
      const n = selected.size
      const minimum = minimumBattleQuestions()
      byId('ab-selected-count').textContent = `เลือก ${n} ข้อ · ต้องมีอย่างน้อย ${minimum} ข้อตามคะแนนชนะ`
      byId('ab-create').disabled = n < minimum
      const warning = byId('ab-pool-warning')
      warning.textContent = n < minimum
        ? `ยังขาด ${minimum - n} ข้อ · คู่แข่งขันห้ามใช้ข้อซ้ำ และต้องมีข้อพอให้ทำคะแนนถึง ${Number(byId('ab-points-to-win').value) || 3} คะแนน`
        : n === minimum ? 'จำนวนข้อพอดีกับคะแนนชนะ · หากมีข้อเสมอหรือไม่มีคะแนน ระบบอาจพักเพื่อรอครูจัดการ' : `มีข้อสำรอง ${n - minimum} ข้อสำหรับกรณีเสมอหรือต้องเล่นต่อ`
    }
    byId('ab-mode').addEventListener('change', () => {
      const isTeam = byId('ab-mode').value === 'team'
      byId('ab-team-size-wrap').classList.toggle('hidden', !isTeam)
      byId('ab-tablet-option').disabled = !isTeam
      if (!isTeam && byId('ab-input').value === 'teacher_tablet') byId('ab-input').value = 'student_devices'
    })
    byId('ab-points-to-win').addEventListener('input', refreshSelected)
    byId('ab-bank').addEventListener('change', async () => {
      byId('ab-json-import').disabled = !byId('ab-bank').value
      byId('ab-manual-builder').disabled = !byId('ab-bank').value
      selected.clear()
      const box = byId('ab-question-list')
      box.textContent = 'กำลังโหลดคำถาม...'
      try {
        questions = await getActiveBattleBankQuestions(byId('ab-bank').value)
        box.innerHTML = questions.length ? `<div class="mb-2 flex justify-between text-xs font-bold text-slate-600"><span>คำถาม ${questions.length} ข้อ</span><button id="ab-select-all" class="text-indigo-600">เลือกทั้งหมด</button></div><div class="max-h-80 space-y-2 overflow-y-auto">${questions.map((q,i)=>`<label class="flex cursor-pointer items-start gap-2 rounded-xl bg-white p-3"><input class="ab-q mt-1" type="checkbox" value="${_htmlEsc(q.id)}"><span><span class="text-[10px] text-slate-400">ข้อ ${i+1} · ${_htmlEsc(q.type ?? 'single_choice')}${q.difficulty ? ` · ${_htmlEsc(q.difficulty)}` : ''}</span><br><span class="text-xs text-slate-700">${_htmlEsc(q.question_text)}</span></span></label>`).join('')}</div>` : 'คลังนี้ยังไม่มีคำถาม'
        box.querySelectorAll('.ab-q').forEach(input => input.addEventListener('change', () => {
          if (input.checked) selected.add(input.value); else selected.delete(input.value)
          refreshSelected()
        }))
        box.querySelector('#ab-select-all')?.addEventListener('click', () => {
          const allSelected = selected.size === questions.length
          selected.clear()
          box.querySelectorAll('.ab-q').forEach(input => { input.checked = !allSelected; if (!allSelected) selected.add(input.value) })
          refreshSelected()
        })
      } catch (error) { box.textContent = `โหลดคำถามไม่สำเร็จ: ${getFriendlyErrorMessage(error)}` }
      refreshSelected()
    })
    byId('ab-json-import').addEventListener('click', () => openBattleJsonImport(teacher, byId('ab-bank').value, async destinationBankId => {
      byId('ab-bank').value = destinationBankId
      byId('ab-bank').dispatchEvent(new Event('change'))
    }, banks))
    byId('ab-manual-builder').addEventListener('click', () => openBattleManualBuilder({
      bankId: byId('ab-bank').value,
      teacher,
      onImported: async () => byId('ab-bank').dispatchEvent(new Event('change')),
    }))
    byId('ab-ai-prompt').addEventListener('click', () => {
      const selectedClass = byId('ab-class').selectedOptions?.[0]
      openBattleAIPromptGenerator({
        subject: selectedClass?.dataset.subject ?? '',
        bankId: byId('ab-bank').value,
        teacher,
        onImported: async destinationBankId => {
          if (destinationBankId) byId('ab-bank').value = destinationBankId
          byId('ab-bank').dispatchEvent(new Event('change'))
        },
        banks,
      })
    })
    byId('ab-create').addEventListener('click', async event => {
      const button = event.currentTarget
      const classId = byId('ab-class').value
      if (!classId || !byId('ab-bank').value || selected.size < minimumBattleQuestions()) {
        showToast(`เลือกห้อง คลังคำถาม และคำถามอย่างน้อย ${minimumBattleQuestions()} ข้อตามคะแนนชนะก่อนครับ`, 'warning')
        return
      }
      button.disabled = true
      button.textContent = 'กำลังสร้าง...'
      try {
        let teamGroups = null
        const practiceBankId = byId('ab-practice-bank').value
        const practicePool = practiceBankId ? await getActiveBattleBankQuestions(practiceBankId) : []
        const battleQuestionSet = new Set(selected)
        const practiceQuestionIds = practicePool.map(q => String(q.id)).filter(id => !battleQuestionSet.has(id))
        const mode = byId('ab-mode').value
        if (mode === 'team') {
          const roster = await getClassStudents(classId)
          const teamSize = Math.max(2, Math.min(10, Number(byId('ab-team-size').value) || 2))
          const rosterIds = new Set(roster.map(student => Number(student.id)))
          const saved = await getClassRandomizerState(classId).catch(() => null)
          const savedGroups = Array.isArray(saved?.groups) ? saved.groups
            .map(group => ({ student_ids: (group.student_ids ?? []).map(Number).filter(id => rosterIds.has(id)) }))
            .filter(group => group.student_ids.length) : []
          const savedIds = savedGroups.flatMap(group => group.student_ids)
          const useSaved = savedGroups.length >= 2 && savedIds.length === rosterIds.size
            && new Set(savedIds).size === rosterIds.size
            && savedIds.every(id => rosterIds.has(id))
          if (useSaved) {
            teamGroups = savedGroups.map((group, index) => ({ team_name: `ทีม ${index + 1}`, student_ids: group.student_ids }))
          } else {
            const students = [...roster]
            for (let i = students.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1))
              ;[students[i], students[j]] = [students[j], students[i]]
            }
            teamGroups = []
            for (let i = 0; i < students.length; i += teamSize) {
              const group = students.slice(i, i + teamSize)
              if (group.length) teamGroups.push({ team_name: `ทีม ${teamGroups.length + 1}`, student_ids: group.map(s => s.id) })
            }
          }
        }
        const sessionId = await createActiveBattleSession({
          classId, questionIds: [...selected], mode,
          inputMode: byId('ab-input').value, teamGroups,
          settings: {
            qualification_seconds: Number(byId('ab-qual-seconds').value) || 300,
            question_seconds: Number(byId('ab-question-seconds').value) || 15,
            points_to_win: Number(byId('ab-points-to-win').value) || 3,
            seeding: byId('ab-seeding').value,
          },
          practiceQuestionIds,
        })
        const roundDifficulties = [...document.querySelectorAll('.ab-round-difficulty')].map(select => select.value)
        try {
          await setActiveBattleRoundDifficulties(sessionId, roundDifficulties)
        } catch (error) {
          showToast(`ใช้ระดับความยากเริ่มต้นของระบบ: ${getFriendlyErrorMessage(error)}`, 'warning')
        }
        byId('ab-session-result').innerHTML = `<div class="rounded-2xl border border-emerald-200 bg-emerald-50 p-4"><p class="font-bold text-emerald-800">สร้างห้องรอแข่งแล้ว</p><p class="mt-1 break-all font-mono text-xs text-emerald-700">${_htmlEsc(sessionId)}</p><div class="mt-3 flex flex-wrap gap-2"><button id="ab-start" class="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white disabled:opacity-40" disabled>เริ่มการแข่งขัน · ใช้สิทธิ์ 1 ครั้ง</button><button id="ab-projector" class="rounded-xl border border-indigo-200 bg-white px-4 py-2 text-xs font-bold text-indigo-700">เปิดจอถ่ายทอด</button></div><p id="ab-lobby-hint" class="mt-2 text-xs text-emerald-800">รอผู้เข้าแข่งขันยืนยันความพร้อม</p><div id="ab-live-monitor" class="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4"><p class="text-sm text-slate-500">กำลังโหลดรายชื่อและสถานะ...</p></div></div>`
        byId('ab-projector').addEventListener('click', () => openActiveBattleProjector(sessionId))
        watchSession(sessionId, byId('ab-input').value, teacher.id)
        byId('ab-start').addEventListener('click', async startEvent => {
          const startButton = startEvent.currentTarget
          startButton.disabled = true
          startButton.textContent = 'กำลังเริ่ม...'
          try {
            const result = await startActiveBattleSession(sessionId)
            startButton.textContent = result.status === 'qualifying' ? 'เริ่มรอบคัดเลือกแล้ว' : 'เริ่มการแข่งขันแล้ว'
            showToast('เริ่มการแข่งขันแล้ว', 'success')
            watchSession(sessionId, byId('ab-input').value, teacher.id)
            const fresh = await getActiveBattleUsage()
            const count = document.querySelector('header .min-w-44 p.text-lg')
            if (count) count.textContent = fresh.unlimited ? `${fresh.used} ครั้ง · ไม่จำกัด` : `${fresh.used}/${fresh.limit} ครั้ง`
          } catch (error) {
            startButton.disabled = false
            startButton.textContent = 'เริ่มการแข่งขัน · ใช้สิทธิ์ 1 ครั้ง'
            showToast(getFriendlyErrorMessage(error), 'error')
          }
        })
      } catch (error) {
        showToast(getFriendlyErrorMessage(error), 'error')
      } finally {
        button.disabled = selected.size < minimumBattleQuestions()
        button.textContent = 'สร้างห้องรอแข่ง'
      }
    })
  } catch (error) {
    setContent(`<div class="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">เปิด ACTIVE BATTLE ไม่สำเร็จ: ${_htmlEsc(getFriendlyErrorMessage(error))}<p class="mt-2 text-xs">ตรวจว่า migration ของ ACTIVE BATTLE ถูก apply แล้วหรือยัง</p></div>`)
  }
}

function watchSession(sessionId, inputMode, teacherId) {
  cleanupActiveBattleTeacherMonitor()
  const tabletToken = getTeacherTabletToken(teacherId, sessionId)
  let renderedVersion = null
  let renderInFlight = false
  const render = async () => {
    if (renderInFlight) return
    renderInFlight = true
    const container = byId('ab-live-monitor')
    if (!container) { renderInFlight = false; cleanupActiveBattleTeacherMonitor(); return }
    try {
      const state = await getActiveBattleState(sessionId)
      if (!state) { container.innerHTML = '<p class="text-sm text-slate-500">ไม่พบสถานะการแข่งขัน</p>'; return }
      if (renderedVersion === state.state_version) return
      renderedVersion = state.state_version
      const participants = new Map((state.participants ?? []).map(p => [String(p.id), p]))
      const display = p => {
        const members = p?.kind === 'team' && p.members?.length ? p.members : [p]
        const roster = members.map(member => {
          const name = p?.kind === 'individual' ? p.display_name ?? member?.full_name : member?.display_name ?? member?.full_name
          return `<span class="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-1.5 py-1"><img class="h-7 w-7 rounded-full object-cover" src="${_htmlEsc(member?.image_url ?? p?.image_url ?? '')}" alt=""><span class="text-[11px]">${_htmlEsc(name ?? 'ผู้แข่งขัน')}<small class="ml-1 text-slate-500">เลขที่ ${_htmlEsc(member?.seat_no ?? p?.seat_no ?? '-')}</small></span></span>`
        }).join('')
        return `<span class="inline-flex flex-col gap-1">${p?.kind === 'team' ? `<strong class="text-xs">${_htmlEsc(p?.team_name ?? p?.display_name ?? 'ทีม')}</strong>` : ''}<span class="inline-flex flex-wrap gap-1">${roster}</span></span>`
      }
      const answerButtons = (participantId, question, disabled) => question?.choices?.length
        ? `<div class="mt-2 grid gap-1 sm:grid-cols-2">${question.choices.map((choice,index)=>`<button class="ab-tablet-answer rounded-lg border border-indigo-200 bg-white px-3 py-2 text-left text-xs disabled:opacity-40" data-participant="${_htmlEsc(participantId)}" data-question-id="${_htmlEsc(question.id)}" data-answer="${index}" ${disabled ? 'disabled' : ''}>${_htmlEsc(choice)}</button>`).join('')}</div>`
        : question?.type === 'numeric' ? `<div class="mt-2 flex gap-2"><input class="ab-tablet-number min-w-0 flex-1 rounded-lg border border-indigo-200 px-3 py-2 text-sm" type="number" inputmode="decimal" data-participant="${_htmlEsc(participantId)}" data-question-id="${_htmlEsc(question.id)}" placeholder="คำตอบตัวเลข" ${disabled ? 'disabled' : ''}><button class="ab-tablet-submit-number rounded-lg bg-indigo-600 px-3 py-2 text-xs font-bold text-white disabled:opacity-40" data-participant="${_htmlEsc(participantId)}" data-question-id="${_htmlEsc(question.id)}" ${disabled ? 'disabled' : ''}>ส่งคำตอบ</button></div>`
        : '<p class="mt-2 text-[11px] text-slate-500">ชนิดคำถามนี้ยังไม่รองรับการตอบจากจอครู</p>'
      const questionPrompt = (question, match = null) => `<p class="mt-1 text-sm font-bold">${_htmlEsc(question?.question_text ?? '')}</p>${match?.round_difficulty ? `<p class="text-[10px] ${match.question_fallback ? 'font-bold text-amber-700' : 'text-slate-500'}">ระดับรอบ ${_htmlEsc(match.round_difficulty)} · ข้อนี้ ${_htmlEsc(question?.difficulty ?? 'normal')}${match.question_fallback ? ' (ใช้ระดับใกล้เคียง)' : ''}</p>` : ''}${question?.question_latex ? `<p class="ab-battle-math mt-1 overflow-x-auto text-center" dir="ltr">\(${_htmlEsc(question.question_latex)}\)</p>` : ''}`
      let body = ''
      if (state.phase === 'qualifying') {
        const q = state.current_question
        const submitted = new Set(state.qualification?.submitted_participant_ids ?? [])
        const candidates = state.qualification?.candidate_ids ?? []
        body = `<div class="rounded-xl bg-white p-3"><p class="text-[10px] font-bold text-amber-700">รอบคัดเลือก · ผ่าน ${state.qualification?.qualified_ids?.length ?? 0}/${state.qualification?.target ?? 0}</p>${questionPrompt(q)}${candidates.map(id=>`<div class="mt-3 border-t border-slate-100 pt-2"><div class="flex items-center justify-between gap-2 text-xs">${display(participants.get(String(id)))}<span>${submitted.has(String(id)) ? 'ส่งแล้ว' : 'รอคำตอบ'}</span></div>${inputMode === 'teacher_tablet' ? answerButtons(id,q,submitted.has(String(id))) : ''}</div>`).join('')}</div>`
      } else if (state.phase === 'battle' && state.status !== 'completed') {
        body = (state.matches ?? []).map(match => {
          const ids = match.participant_ids ?? []
          const submitted = new Set(match.submitted_participant_ids ?? [])
          const pending = match.status === 'pending'
          return `<article class="mt-3 rounded-xl bg-white p-3"><div class="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">${display(participants.get(String(ids[0])))} <span>${match.scores?.[ids[0]] ?? 0} : ${match.scores?.[ids[1]] ?? 0}</span> ${display(participants.get(String(ids[1])))}</div>${match.status === 'complete' ? `<p class="mt-2 text-xs font-semibold text-emerald-700">คู่จบแล้ว · ผู้ชนะ ${_htmlEsc(participants.get(String(match.winner_id))?.display_name ?? participants.get(String(match.winner_id))?.team_name ?? '')}</p>` : pending ? '<p class="mt-2 rounded-lg bg-violet-50 p-2 text-xs font-semibold text-violet-800">รอคิวแข่งขันบน iPad ครู</p>' : `${questionPrompt(match.question,match)}<p class="mt-1 text-xs text-slate-500">ส่งแล้ว ${match.submission_count ?? 0}/2</p><div class="mt-2 flex flex-wrap gap-2"><button data-ab-action="extend" data-match-id="${_htmlEsc(match.id)}" data-seconds="15" class="rounded-lg border border-indigo-200 px-2 py-1 text-[10px] font-bold text-indigo-700">เพิ่มเวลาคู่นี้ 15 วินาที</button><button data-ab-action="cancel_question" data-match-id="${_htmlEsc(match.id)}" class="rounded-lg border border-red-200 px-2 py-1 text-[10px] font-bold text-red-700">ยกเลิกข้อคู่นี้</button></div>${inputMode === 'teacher_tablet' ? ids.map(id=>`<div class="mt-2 border-t border-slate-100 pt-2"><div class="text-xs">ตัวแทน ${display(participants.get(String(id)))}</div>${answerButtons(id,match.question,submitted.has(String(id)))}</div>`).join('') : ''}`}</article>`
        }).join('')
      } else if (state.status === 'lobby') {
        const entrants = state.participants ?? []
        const tabletTeamMode = state.mode === 'team' && state.input_mode === 'teacher_tablet'
        const tabletTeams = entrants.filter(p => p.kind === 'team')
        let bracketTarget = 1
        while (bracketTarget * 2 <= tabletTeams.length) bracketTarget *= 2
        const needsTabletBracket = tabletTeamMode && tabletTeams.length > bracketTarget
        const selectedBracket = new Set((state.tablet_bracket_ids ?? []).map(String))
        const canStart = entrants.filter(p => state.mode === 'individual'
          ? Boolean(p.ready)
          : state.input_mode === 'teacher_tablet' || Boolean(p.representative_student_id)).length
        const startButton = byId('ab-start')
        if (startButton) startButton.disabled = canStart < 2 || (needsTabletBracket && selectedBracket.size !== bracketTarget)
        const hint = byId('ab-lobby-hint')
        if (hint) hint.textContent = needsTabletBracket && selectedBracket.size !== bracketTarget
          ? `เลือกหรือสุ่มทีมเข้ารอบ ${bracketTarget} ทีมก่อนเริ่มการแข่งขัน`
          : `พร้อมแข่งขัน ${canStart} ราย · ต้องมีอย่างน้อย 2 ราย (ระบบจะไม่นับคนที่ยังไม่ยืนยัน)`
        const tabletBracketPanel = needsTabletBracket
          ? `<section class="mt-3 rounded-xl border border-violet-200 bg-violet-50 p-3"><p class="text-xs font-bold text-violet-900">จัดทีมเข้ารอบ ${bracketTarget} จาก ${tabletTeams.length} ทีม</p><p class="mt-1 text-[10px] text-violet-800">ใช้ iPad ครูเครื่องเดียวจึงให้แข่งทีละคู่ · ทีมที่ยังไม่เข้ารอบจะยังเข้า Practice Zone ได้</p><div class="mt-2 flex flex-wrap gap-2"><button data-ab-bracket-random class="rounded-lg bg-violet-700 px-3 py-2 text-[10px] font-bold text-white">สุ่ม ${bracketTarget} ทีม</button><button data-ab-bracket-save data-target="${bracketTarget}" ${selectedBracket.size === bracketTarget ? '' : 'disabled'} class="rounded-lg border border-violet-300 bg-white px-3 py-2 text-[10px] font-bold text-violet-800 disabled:opacity-40">ยืนยันทีมที่เลือก (${selectedBracket.size}/${bracketTarget})</button></div><div class="mt-2 max-h-48 space-y-1 overflow-y-auto">${tabletTeams.map(p => `<label class="flex items-center gap-2 rounded-lg bg-white px-2 py-1.5 text-xs"><input type="checkbox" data-ab-bracket-team="${_htmlEsc(p.id)}" ${selectedBracket.has(String(p.id)) ? 'checked' : ''}><span class="min-w-0 truncate">${_htmlEsc(p.team_name ?? p.display_name ?? 'ทีม')}</span></label>`).join('')}</div></section>`
          : tabletTeamMode ? `<p class="mt-2 rounded-lg bg-violet-50 p-2 text-[10px] text-violet-800">มี ${tabletTeams.length} ทีม · เข้าสายได้พอดี แข่งทีละคู่บน iPad ครู</p>` : ''
        body = `<div class="rounded-xl bg-white p-3"><p class="text-xs font-bold text-slate-700">รายชื่อผู้เข้าแข่งขัน ${entrants.length} ราย · พร้อม ${canStart} ราย</p><div class="mt-2 max-h-64 space-y-1 overflow-y-auto">${entrants.map(p => {
          const ready = state.mode === 'individual' ? Boolean(p.ready)
            : state.input_mode === 'teacher_tablet' || Boolean(p.representative_student_id)
          const participantName = p.kind === 'team' ? p.team_name : p.display_name
          const detail = p.kind === 'team' && state.input_mode === 'student_devices'
            ? (p.representative_student_id ? `ตัวแทน ${p.representative_student_id}` : 'ยังไม่เลือกตัวแทน')
            : p.kind === 'team' ? `สมาชิก ${p.members?.length ?? 0} คน · ใช้ iPad ครู` : `เลขที่ ${p.seat_no ?? '-'}`
          const renameTeam = state.mode === 'team' && state.input_mode === 'teacher_tablet'
            ? `<button data-ab-rename-team="${_htmlEsc(p.id)}" class="shrink-0 rounded-lg border border-indigo-200 bg-white px-2 py-1 text-[10px] font-bold text-indigo-700">ตั้งชื่อทีม</button>`
            : ''
          return `<div class="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2 py-1.5 text-xs"><span class="min-w-0 truncate">${display(p)}<small class="ml-2 text-slate-500">${_htmlEsc(detail)}</small></span><span class="flex shrink-0 items-center gap-2">${renameTeam}<strong class="${ready ? 'text-emerald-700' : 'text-amber-700'}">${ready ? 'พร้อม' : 'รอ'}</strong></span></div>`
        }).join('')}</div>${tabletBracketPanel}</div>`
      } else if (state.status === 'completed') {
        body = `<div class="rounded-xl bg-emerald-50 p-4 text-center"><p class="text-2xl">🏆</p><p class="font-bold text-emerald-800">การแข่งขันจบแล้ว</p><p class="text-sm text-emerald-700">${_htmlEsc(participants.get(String(state.winner_id))?.display_name ?? participants.get(String(state.winner_id))?.team_name ?? '')}</p></div>`
      } else if (state.status === 'paused') {
        body = `<div class="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">พักการแข่งขัน: ${_htmlEsc(state.pause_reason ?? 'รอครูดำเนินการ')}</div>`
      }
      const controlBar = state.status === 'paused' && state.pause_reason === 'teacher_paused'
        ? '<button data-ab-action="resume" class="rounded-lg bg-emerald-600 px-3 py-2 text-[11px] font-bold text-white">ดำเนินการแข่งขันต่อ</button>'
        : ['qualifying','battle'].includes(state.status)
          ? `<div class="mt-3 flex flex-wrap gap-2"><button data-ab-action="pause" class="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] font-bold text-amber-800">พักการแข่งขัน</button><button data-ab-action="extend" data-seconds="15" class="rounded-lg border border-indigo-200 bg-white px-3 py-2 text-[11px] font-bold text-indigo-700">เพิ่มเวลา 15 วินาที</button>${state.status === 'qualifying' ? '<button data-ab-action="cancel_question" class="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] font-bold text-red-700">ยกเลิกข้อนี้และเปลี่ยนข้อ</button>' : ''}</div>`
          : ''
      const terminal = ['completed','cancelled'].includes(state.status)
      const cancelControl = terminal ? '' : '<button data-ab-action="cancel" class="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] font-bold text-red-700">ยกเลิกการแข่งขันนี้</button>'
      const audit = (state.events ?? []).slice(-5).reverse().map(item => `<p>${_htmlEsc(({ pause:'ครูพักการแข่งขัน',resume:'ครูดำเนินการแข่งขันต่อ',extend:'ครูเพิ่มเวลา',cancel_question:'ครูยกเลิกข้อ',cancel:'ครูยกเลิกการแข่งขัน' })[item.action] ?? item.action)} · ${_htmlEsc(new Date(item.at).toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit'}))}${item.seconds ? ` · +${_htmlEsc(item.seconds)} วินาที` : ''}${item.reason ? ` · ${_htmlEsc(item.reason)}` : ''}</p>`).join('')
      container.innerHTML = `<div class="flex items-center justify-between"><h3 class="font-bold text-slate-800">สถานะถ่ายทอดสด · ${_htmlEsc(state.status)}</h3><span class="text-[10px] text-slate-500">รอบ ${state.round_no ?? 0}</span></div>${controlBar}${cancelControl}${body || '<p class="mt-3 text-xs text-slate-500">กำลังรอผู้เข้าแข่งขัน</p>'}${audit ? `<div class="mt-3 rounded-lg bg-white p-2 text-[10px] text-slate-500"><p class="mb-1 font-bold">บันทึกการควบคุมล่าสุด</p>${audit}</div>` : ''}`
      if (container.querySelector('.ab-battle-math')) loadKaTeX().then(() => renderMathIn(container)).catch(() => {})
      container.querySelectorAll('[data-ab-action]').forEach(button => button.addEventListener('click', async () => {
        const action = button.dataset.abAction
        const reason = ['cancel_question','cancel'].includes(action) ? prompt(action === 'cancel' ? 'ยืนยันยกเลิกการแข่งขัน ใส่เหตุผล (ไม่บังคับ)' : 'เหตุผลที่ยกเลิกข้อนี้ (ไม่บังคับ)') : null
        if (['cancel_question','cancel'].includes(action) && reason === null) return
        if (action === 'cancel' && !confirm('ยกเลิกการแข่งขันนี้หรือไม่? ผู้เข้าแข่งขันจะตอบต่อไม่ได้')) return
        button.disabled = true
        try {
          await controlActiveBattleSession(sessionId, action, {
            matchId: button.dataset.matchId || null,
            seconds: button.dataset.seconds ? Number(button.dataset.seconds) : null,
            reason,
          })
          showToast(action === 'pause' ? 'พักการแข่งขันแล้ว' : action === 'resume' ? 'ดำเนินการแข่งขันต่อแล้ว' : action === 'extend' ? 'เพิ่มเวลาแล้ว' : action === 'cancel' ? 'ยกเลิกการแข่งขันแล้ว' : 'เปลี่ยนข้อแล้ว', 'success')
          await render()
        } catch(error) {
          button.disabled = false
          showToast(getFriendlyErrorMessage(error), 'error')
        }
      }))
      container.querySelectorAll('[data-ab-rename-team]').forEach(button => button.addEventListener('click', async () => {
        const participant = state.participants?.find(item => String(item.id) === button.dataset.abRenameTeam)
        if (!participant) return
        const name = prompt('ตั้งชื่อทีม (2–32 ตัวอักษร)', participant.team_name ?? '')
        if (name === null) return
        button.disabled = true
        try {
          await renameActiveBattleTeamAsTeacher(sessionId, participant.id, name.trim())
          showToast('ตั้งชื่อทีมแล้ว', 'success')
          await render()
        } catch(error) {
          button.disabled = false
          showToast(getFriendlyErrorMessage(error), 'error')
        }
      }))
      container.querySelector('[data-ab-bracket-random]')?.addEventListener('click', async event => {
        const button = event.currentTarget
        button.disabled = true
        try {
          await prepareActiveBattleTabletBracket(sessionId, null)
          showToast('สุ่มทีมเข้ารอบแล้ว', 'success')
          await render()
        } catch (error) {
          button.disabled = false
          showToast(getFriendlyErrorMessage(error), 'error')
        }
      })
      container.querySelector('[data-ab-bracket-save]')?.addEventListener('click', async event => {
        const button = event.currentTarget
        const ids = [...container.querySelectorAll('[data-ab-bracket-team]:checked')].map(input => input.dataset.abBracketTeam)
        button.disabled = true
        try {
          await prepareActiveBattleTabletBracket(sessionId, ids)
          showToast('บันทึกทีมที่เลือกเข้ารอบแล้ว', 'success')
          await render()
        } catch (error) {
          button.disabled = false
          showToast(getFriendlyErrorMessage(error), 'error')
        }
      })
      container.querySelectorAll('[data-ab-bracket-team]').forEach(input => input.addEventListener('change', () => {
        const save = container.querySelector('[data-ab-bracket-save]')
        const count = container.querySelectorAll('[data-ab-bracket-team]:checked').length
        const target = Number(save?.dataset.target ?? 0)
        if (save) {
          save.textContent = `ยืนยันทีมที่เลือก (${count}/${target})`
          save.disabled = count !== target
        }
      }))
      const submitTablet = async (participantId, questionId, answer, button) => {
        button.disabled = true
        try {
          await submitActiveBattleTabletAnswer(sessionId, participantId, questionId, answer, tabletToken)
          showToast('รับคำตอบจาก iPad แล้ว', 'success')
          await render()
        } catch(error) { showToast(getFriendlyErrorMessage(error), 'error'); button.disabled = false }
      }
      container.querySelectorAll('.ab-tablet-answer').forEach(button => button.addEventListener('click', () => submitTablet(button.dataset.participant, button.dataset.questionId, Number(button.dataset.answer), button)))
      container.querySelectorAll('.ab-tablet-submit-number').forEach(button => button.addEventListener('click', () => {
        const input = container.querySelector(`.ab-tablet-number[data-participant="${button.dataset.participant}"][data-question-id="${button.dataset.questionId}"]`)
        if (!input?.value.trim()) { showToast('กรุณาพิมพ์คำตอบก่อนส่ง', 'warning'); return }
        submitTablet(button.dataset.participant, button.dataset.questionId, Number(input.value), button)
      }))
    } catch(error) {
      if (container.isConnected) container.innerHTML = `<p class="text-xs text-red-700">${_htmlEsc(getFriendlyErrorMessage(error))}</p>`
    } finally {
      renderInFlight = false
    }
  }
  render()
  liveMonitorChannel = subscribeActiveBattleSession(sessionId, render)
  liveMonitorTimer = setInterval(render, 10000)
  window._cleanupActiveBattleTeacherMonitor = cleanupActiveBattleTeacherMonitor
}

function getTeacherTabletToken(teacherId, sessionId) {
  const key = `pp5_active_battle_teacher_device_${teacherId}_${sessionId}`
  try {
    let token = localStorage.getItem(key)
    if (!token) { token = crypto.randomUUID(); localStorage.setItem(key, token) }
    return token
  } catch { return crypto.randomUUID() }
}

function openActiveBattleProjector(sessionId) {
  activeBattleProjectorCleanup?.()
  document.getElementById('ab-projector-modal')?.remove()
  const modal = document.createElement('main')
  modal.id = 'ab-projector-modal'
  modal.className = 'fixed inset-0 z-[120] overflow-auto bg-slate-950 text-white'
  const projectorStyle = document.createElement('style')
  projectorStyle.textContent = `
    @keyframes ab-live-rim { 50% { box-shadow: 0 0 0 1px rgba(74,222,128,.72), 0 0 26px rgba(34,197,94,.28); } }
    @keyframes ab-score-pop { 0% { transform: scale(1); } 45% { transform: scale(1.28); color: #bbf7d0; } 100% { transform: scale(1); } }
    @keyframes ab-champion-enter { from { opacity: 0; transform: translateY(18px) scale(.94); filter: blur(8px); } to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); } }
    @keyframes ab-confetti-fall { 0% { transform: translate3d(0,-12vh,0) rotate(0); opacity: 0; } 12% { opacity: 1; } 100% { transform: translate3d(var(--ab-drift),110vh,0) rotate(var(--ab-spin)); opacity: .85; } }
    #ab-projector-modal .ab-live-match { border-color: rgba(74,222,128,.72); animation: ab-live-rim 2.2s ease-in-out infinite; }
    #ab-projector-modal .ab-match-surface { transition: transform .24s cubic-bezier(.16,1,.3,1), border-color .2s ease, box-shadow .2s ease; }
    #ab-projector-modal .ab-score-pop { animation: ab-score-pop .55s cubic-bezier(.16,1,.3,1); }
    #ab-projector-modal .ab-champion-enter { animation: ab-champion-enter .65s cubic-bezier(.16,1,.3,1) both; }
    #ab-projector-modal .ab-confetti-piece { position: absolute; top: -12vh; left: var(--ab-x); width: 9px; height: 15px; border-radius: 2px; background: var(--ab-color); animation: ab-confetti-fall var(--ab-duration) var(--ab-delay) linear both; }
    @media (hover:hover) { #ab-projector-modal .ab-match-card:hover .ab-match-surface { transform: scale(1.018); border-color: rgba(167,243,208,.8); box-shadow: 0 18px 44px rgba(0,0,0,.3); } }
    @media (prefers-reduced-motion: reduce) { #ab-projector-modal .ab-live-match { animation: none; box-shadow: 0 0 0 2px rgba(74,222,128,.55), 0 12px 30px rgba(34,197,94,.14); } #ab-projector-modal .ab-score-pop, #ab-projector-modal .ab-champion-enter, #ab-projector-modal .ab-confetti-piece { animation-duration: .01ms; animation-iteration-count: 1; } }
  `
  modal.innerHTML = `<div class="min-h-full p-4 sm:p-7"><header class="mb-5 flex flex-wrap items-center justify-between gap-3"><div><p class="text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">PROMAX · LIVE CLASSROOM GAME</p><h1 class="mt-1 text-2xl font-black sm:text-4xl">⚔️ ACTIVE BATTLE</h1></div><div class="flex gap-2"><button data-fullscreen class="rounded-xl border border-white/20 px-4 py-2 text-xs font-bold">เต็มจอ</button><button data-close class="rounded-xl bg-white/10 px-4 py-2 text-xs font-bold">กลับหน้าครู</button></div></header><section data-screen class="mx-auto max-w-[1600px]"><p class="text-center text-slate-400">กำลังเชื่อมสถานะการแข่งขัน...</p></section></div>`
  modal.appendChild(projectorStyle)
  document.body.appendChild(modal)
  const screen = modal.querySelector('[data-screen]')
  const channels = []
  let timer = null
  let countdown = null
  let inFlight = false
  let renderedSignature = null
  const previousMatchScores = new Map()
  const cleanup = () => {
    clearInterval(timer)
    clearInterval(countdown)
    channels.forEach(channel => unsubscribeActiveBattleSession(channel).catch(() => {}))
    if (document.fullscreenElement === modal) document.exitFullscreen?.().catch?.(() => {})
    modal.remove()
    if (activeBattleProjectorCleanup === cleanup) activeBattleProjectorCleanup = null
  }
  activeBattleProjectorCleanup = cleanup
  modal.querySelector('[data-close]').addEventListener('click', cleanup)
  modal.querySelector('[data-fullscreen]').addEventListener('click', () => {
    if (!document.fullscreenElement) modal.requestFullscreen?.().catch(() => {})
    else document.exitFullscreen?.().catch(() => {})
  })
  modal.addEventListener('click', event => { if (event.target === modal) cleanup() })
  const participantLabel = participant => {
    if (!participant) return '<span class="text-slate-400">รอผู้แข่งขัน</span>'
    const roster = participant.kind === 'team' && participant.members?.length ? participant.members : [participant]
    return `<div class="flex flex-wrap items-center justify-center gap-2">${roster.map(member => { const name = participant.kind === 'individual' ? participant.display_name ?? member.full_name : member.display_name ?? member.full_name; return `<span class="inline-flex items-center gap-2 rounded-xl bg-white/10 px-2 py-1.5"><img src="${_htmlEsc(member.image_url ?? participant.image_url ?? '')}" alt="" class="h-9 w-9 rounded-full bg-white/20 object-cover"><span class="text-sm font-bold">${_htmlEsc(name ?? 'ผู้แข่งขัน')}<small class="ml-1 text-slate-300">#${_htmlEsc(member.seat_no ?? participant.seat_no ?? '-')}</small></span></span>` }).join('')}</div>${participant.kind === 'team' ? `<p class="mt-2 text-base font-black text-violet-200">${_htmlEsc(participant.team_name ?? participant.display_name ?? 'ทีม')}</p>` : ''}`
  }
  const questionPanel = (question, deadline, compact = false, match = null) => {
    if (!question) return '<p class="py-4 text-center text-slate-400">กำลังรอคำถามถัดไป</p>'
    return `<div class="rounded-2xl bg-white p-4 text-slate-900 sm:p-6"><div class="flex items-center justify-between gap-3"><span class="text-xs font-bold uppercase text-indigo-700">${_htmlEsc(question.type ?? 'คำถาม')}</span>${deadline ? `<span class="ab-projector-countdown rounded-full bg-indigo-100 px-3 py-1 text-sm font-black text-indigo-800" data-deadline="${_htmlEsc(deadline)}"></span>` : ''}</div>${match?.round_difficulty ? `<p class="mt-2 text-xs ${match.question_fallback ? 'font-bold text-amber-700' : 'text-slate-500'}">ระดับรอบ ${_htmlEsc(match.round_difficulty)} · ข้อที่เลือก ${_htmlEsc(question.difficulty ?? 'normal')}${match.question_fallback ? ' (ระดับใกล้เคียง)' : ''}</p>` : ''}<p class="mt-3 text-lg font-bold sm:text-2xl">${_htmlEsc(question.question_text ?? '')}</p>${question.question_latex ? `<p class="ab-projector-math mt-3 overflow-x-auto text-center text-xl" dir="ltr">\(${_htmlEsc(question.question_latex)}\)</p>` : ''}${question.choices?.length ? `<div class="mt-4 grid gap-2 sm:grid-cols-2">${question.choices.map((choice,index)=>`<div class="rounded-xl border border-slate-200 p-3 text-sm sm:text-base"><b class="mr-2 text-indigo-700">${String.fromCharCode(65+index)}.</b>${_htmlEsc(choice)}</div>`).join('')}</div>` : ''}</div>`
  }
  const roundHistory = (state, participants) => {
    const rounds = state.round_history ?? []
    if (!rounds.length) return ''
    return `<details class="mt-5 rounded-2xl bg-white/10 p-4"><summary class="cursor-pointer text-sm font-bold">ดูผลสายรอบก่อนหน้า (${rounds.length} รอบ)</summary><div class="mt-3 space-y-4">${rounds.map(round=>`<section><h3 class="mb-2 text-xs font-bold text-indigo-200">รอบ ${_htmlEsc(round.round_no)}</h3><div class="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">${(round.matches??[]).map(match=>{const [a,b]=(match.participant_ids??[]).map(id=>participants.get(String(id)));const winner=participants.get(String(match.winner_id));return `<div class="rounded-xl bg-black/20 p-3 text-center text-xs"><p>${_htmlEsc(a?.team_name??a?.display_name??'ผู้แข่งขัน')} <b class="mx-1">${_htmlEsc(match.scores?.[String(match.participant_ids?.[0])]??0)} : ${_htmlEsc(match.scores?.[String(match.participant_ids?.[1])]??0)}</b> ${_htmlEsc(b?.team_name??b?.display_name??'ผู้แข่งขัน')}</p><p class="mt-1 text-emerald-200">ผู้ชนะ ${_htmlEsc(winner?.team_name??winner?.display_name??'')}</p></div>`}).join('')}</div></section>`).join('')}</div></details>`
  }
  const bracketBoard = (state, participants) => {
    const rounds = [...(state.round_history ?? [])]
    if (state.matches?.length) rounds.push({ round_no: state.round_no, matches: state.matches })
    if (!rounds.length) return ''
    let nextMatchCount = rounds.at(-1)?.matches?.length ?? 0
    let nextRoundNo = Number(rounds.at(-1)?.round_no ?? 1)
    while (nextMatchCount > 1) {
      const previousMatchCount = nextMatchCount
      nextMatchCount = Math.ceil(previousMatchCount / 2)
      nextRoundNo += 1
      rounds.push({
        round_no: nextRoundNo,
        matches: Array.from({ length: nextMatchCount }, (_, index) => ({
          id: `future-${nextRoundNo}-${index}`,
          status: 'pending',
          participant_ids: [],
          future_labels: [`ผู้ชนะคู่ ${index * 2 + 1}`, `ผู้ชนะคู่ ${Math.min(index * 2 + 2, previousMatchCount)}`],
          scores: {},
        })),
      })
    }
    const roundTitle = round => {
      const entrants = (round.matches?.length ?? 0) * 2
      return entrants === 2 ? 'รอบชิงชนะเลิศ' : entrants === 4 ? 'รอบรองชนะเลิศ' : entrants === 8 ? 'รอบก่อนรองชนะเลิศ' : `รอบ ${entrants} คน`
    }
    const participantName = (person, fallback = 'รอผู้ชนะ') => person?.kind === 'team'
      ? person.team_name ?? person.display_name ?? fallback
      : person?.display_name ?? person?.members?.[0]?.full_name ?? fallback
    const portrait = (person, fallback, large = false) => {
      const members = person?.kind === 'team' && person.members?.length ? person.members : person ? [person] : []
      const imageMembers = members.filter(member => member?.image_url).slice(0, person?.kind === 'team' ? 3 : 1)
      const size = large ? 'h-14 w-14 sm:h-16 sm:w-16' : 'h-8 w-8'
      if (!imageMembers.length) return `<span aria-hidden="true" class="${size} flex shrink-0 items-center justify-center rounded-full border border-white/20 bg-slate-700 text-sm font-black text-indigo-100">${_htmlEsc((participantName(person, fallback).trim()[0] ?? '?').toUpperCase())}</span>`
      return `<span class="flex shrink-0 items-center ${imageMembers.length > 1 ? '-space-x-3' : ''}">${imageMembers.map(member => `<img src="${_htmlEsc(member.image_url)}" alt="" class="${size} rounded-full border-2 border-slate-800 bg-slate-700 object-cover">`).join('')}</span>`
    }
    const entrant = (person, id, score, pop, fallback, align = 'items-start', large = false) => `<div class="flex min-w-0 flex-col ${align} gap-2">${portrait(person, fallback, large)}<span class="max-w-full truncate text-xs font-bold ${large ? 'text-sm sm:text-base' : ''}">${_htmlEsc(participantName(person, fallback))}</span>${!large ? `<strong class="${pop} tabular-nums text-lg">${score}</strong>` : ''}</div>`
    const entrantRow = (person, id, score, pop, fallback, winnerId) => `<div class="flex min-w-0 items-center justify-between gap-2 rounded-xl ${winnerId === id ? 'bg-emerald-300/15 text-emerald-100' : 'bg-slate-950/70 text-slate-100'} px-3 py-2">${portrait(person, fallback)}<span class="min-w-0 flex-1 truncate text-xs font-bold">${_htmlEsc(participantName(person, fallback))}</span><strong class="${pop} shrink-0 tabular-nums text-lg">${score}</strong></div>`
    const columnWidth = rounds.length === 1 ? 'w-full' : 'w-[min(84vw,480px)] shrink-0'
    return `<section class="mt-5" aria-label="ผังการแข่งขัน"><div class="mb-3 flex items-end justify-between gap-3"><div><h2 class="text-xl font-black sm:text-2xl">ผังการแข่งขัน</h2><p class="mt-1 text-xs text-indigo-200">ผู้ชนะจากแต่ละคู่จะเลื่อนไปรอบถัดไปอัตโนมัติ</p></div><span class="rounded-full border border-indigo-200/20 bg-white/5 px-3 py-1 text-xs text-indigo-100">รอบ ${_htmlEsc(state.round_no ?? rounds.at(-1)?.round_no ?? 1)} / ${rounds.length}</span></div><div class="flex snap-x gap-4 overflow-x-auto pb-4">${rounds.map(round => `<section class="${columnWidth} snap-start"><h3 class="mb-2 text-sm font-black text-indigo-100">${_htmlEsc(roundTitle(round))}</h3><div class="space-y-3">${(round.matches ?? []).map(match => {
      const ids = (match.participant_ids ?? []).map(String)
      const [a, b] = ids.map(id => participants.get(id))
      const scoreA = Number(match.scores?.[ids[0]] ?? 0)
      const scoreB = Number(match.scores?.[ids[1]] ?? 0)
      const previous = previousMatchScores.get(String(match.id))
      const popA = previous && scoreA > Number(previous[ids[0]] ?? 0) ? 'ab-score-pop' : ''
      const popB = previous && scoreB > Number(previous[ids[1]] ?? 0) ? 'ab-score-pop' : ''
      previousMatchScores.set(String(match.id), { [ids[0]]: scoreA, [ids[1]]: scoreB })
      const winnerId = String(match.winner_id ?? '')
      const isLive = match.status === 'open'
      const isComplete = match.status === 'complete'
      const labelA = match.future_labels?.[0] ?? 'รอผู้ชนะ'
      const labelB = match.future_labels?.[1] ?? 'รอผู้ชนะ'
      const matchup = isLive
        ? `<div class="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 rounded-2xl border border-emerald-200/20 bg-slate-950/55 p-3 sm:gap-4 sm:p-5">${entrant(a, ids[0], scoreA, popA, labelA, 'items-start text-left', true)}<div class="flex min-w-[76px] flex-col items-center gap-2 sm:min-w-[130px]"><strong class="${popA || popB ? 'ab-score-pop' : ''} flex items-center gap-1 rounded-2xl border border-amber-200/45 bg-slate-950 px-3 py-2 text-3xl font-black tabular-nums text-amber-200 shadow-[0_10px_28px_rgba(0,0,0,.28)] sm:gap-3 sm:px-6 sm:py-3 sm:text-5xl"><span>${scoreA}</span><span class="text-amber-100/60">:</span><span>${scoreB}</span></strong><span class="rounded-full bg-white/10 px-3 py-1 text-[10px] font-black tracking-widest text-slate-200">VS</span></div>${entrant(b, ids[1], scoreB, popB, labelB, 'items-end text-right', true)}</div>`
        : `<div class="space-y-2">${entrantRow(a, ids[0], scoreA, popA, labelA, winnerId)}${entrantRow(b, ids[1], scoreB, popB, labelB, winnerId)}</div>`
      return `<article class="ab-match-card ${isLive ? 'ab-live-match' : ''} rounded-2xl border border-white/15 bg-slate-900/90 p-3 shadow-lg sm:p-4"><div class="ab-match-surface rounded-xl border border-white/10 bg-slate-800/70 p-2.5 sm:p-4"><div class="mb-3 flex items-center justify-between gap-2"><span class="text-xs font-extrabold uppercase tracking-wider text-indigo-100">${isLive ? 'กำลังแข่งขัน' : isComplete ? 'จบคู่แล้ว' : match.future_labels ? 'รอผู้ชนะรอบก่อน' : 'รอแข่ง'}</span>${!isLive ? '<span class="text-xs font-black text-amber-200">VS</span>' : ''}</div>${matchup}${isComplete ? `<p class="mt-2 rounded-lg bg-emerald-300/10 px-2 py-1.5 text-center text-[11px] font-bold text-emerald-100">เข้ารอบ: ${_htmlEsc(participantName(participants.get(winnerId)))}</p>` : ''}${isLive ? `${questionPanel(match.question, match.deadline_at, true, match)}<div class="mt-3 flex justify-end"><button data-projector-extend data-match-id="${_htmlEsc(match.id)}" data-seconds="15" class="rounded-xl border border-amber-200/50 bg-amber-200/10 px-4 py-2.5 text-xs font-extrabold text-amber-100 transition hover:bg-amber-200/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">เพิ่มเวลา +15 วินาที</button></div>` : match.future_labels ? '<p class="mt-2 text-center text-[10px] text-violet-200">ผู้ชนะจากรอบก่อนจะมาอยู่ในช่องนี้</p>' : ''}</div></article>`
    }).join('')}</div></section>`).join('')}</div></section>`
  }
  const render = async () => {
    if (inFlight || !modal.isConnected) return
    inFlight = true
    try {
      const state = await getActiveBattleState(sessionId)
      if (!state) { screen.innerHTML = '<p class="py-16 text-center text-amber-200">ไม่พบห้องแข่งขันหรือหมดเวลาเก็บข้อมูลชั่วคราวแล้ว</p>'; return }
      const signature = JSON.stringify([state.state_version ?? null, state.status ?? null, state.phase ?? null, state.winner_id ?? null])
      if (renderedSignature === signature) return
      renderedSignature = signature
      const participants = new Map((state.participants ?? []).map(p => [String(p.id), p]))
      let content = ''
      if (state.phase === 'lobby' && state.status !== 'completed') {
        const entrants = state.participants ?? []
        const tabletTeamMode = state.mode === 'team' && state.input_mode === 'teacher_tablet'
        const tabletTeams = entrants.filter(p => p.kind === 'team')
        let bracketTarget = 1
        while (bracketTarget * 2 <= tabletTeams.length) bracketTarget *= 2
        const needsTabletBracket = tabletTeamMode && tabletTeams.length > bracketTarget
        const selectedBracket = new Set((state.tablet_bracket_ids ?? []).map(String))
        const ready = entrants.filter(p => state.mode === 'individual'
          ? Boolean(p.ready)
          : state.input_mode === 'teacher_tablet' || Boolean(p.representative_student_id)).length
        const canStart = ready >= 2 && (!needsTabletBracket || selectedBracket.size === bracketTarget)
        const startHint = ready < 2
          ? 'ต้องมีผู้แข่งขันพร้อมอย่างน้อย 2 ราย'
          : needsTabletBracket && selectedBracket.size !== bracketTarget
            ? `กลับหน้าควบคุมเพื่อเลือกหรือสุ่ม ${bracketTarget} ทีมเข้ารอบก่อนเริ่ม`
            : `ผู้ที่ยังไม่พร้อมจะไม่ถูกนับ · พร้อม ${ready} ราย`
        content = `<section class="rounded-3xl bg-indigo-900/70 p-5 text-center sm:p-8"><p class="text-sm text-indigo-200">ห้องรอผู้เข้าแข่งขันยืนยันความพร้อม</p><p class="mt-2 text-3xl font-black sm:text-5xl">พร้อมแล้ว ${ready} / ${entrants.length}</p><div class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">${entrants.map(p=>`<article class="rounded-2xl bg-white/10 p-4">${participantLabel(p)}<p class="mt-3 text-sm ${p.kind === 'team' ? (p.representative_student_id ? 'text-emerald-300' : 'text-amber-200') : (p.ready ? 'text-emerald-300' : 'text-amber-200')}">${p.kind === 'team' ? (p.representative_student_id ? 'เลือกตัวแทนแล้ว' : 'รอเลือกตัวแทน') : (p.ready ? 'พร้อมแข่ง' : 'รอยืนยัน')}</p></article>`).join('')}</div><div class="mt-6 flex flex-col items-center gap-3"><p class="text-xs text-indigo-100">${_htmlEsc(startHint)}</p><button data-projector-start ${canStart ? '' : 'disabled'} class="min-h-14 rounded-2xl bg-emerald-400 px-8 py-3 text-base font-black text-slate-950 shadow-[0_12px_30px_rgba(16,185,129,.2)] transition hover:scale-[1.02] hover:bg-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-45">เริ่มการแข่งขัน · ใช้สิทธิ์ 1 ครั้ง</button></div></section>`
      } else if (state.phase === 'qualifying' && state.status !== 'completed') {
        const qual = state.qualification ?? {}
        const candidates = new Set((qual.candidate_ids ?? []).map(String))
        const done = new Set((qual.submitted_participant_ids ?? []).map(String))
        const qualified = new Set((qual.qualified_ids ?? []).map(String))
        content = `<section class="mb-4 rounded-2xl bg-amber-400 p-4 text-center text-slate-950"><p class="text-sm font-bold">รอบคัดเลือก · ผ่าน ${qual.qualified_ids?.length ?? 0} / ${qual.target ?? 0}</p><p class="text-3xl font-black sm:text-5xl">ตอบถูกให้เร็ว เพื่อคว้าสิทธิ์เข้าสายแข่งขัน</p>${questionPanel(state.current_question, qual.deadline_at)}<div class="mt-3 flex justify-center"><button data-projector-extend data-seconds="15" class="rounded-xl border border-amber-950/20 bg-slate-950/10 px-4 py-2.5 text-xs font-extrabold text-slate-950 transition hover:bg-slate-950/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-950">เพิ่มเวลา +15 วินาที</button></div></section><div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">${[...candidates].map(id=>{const p=participants.get(id);return `<article class="rounded-2xl bg-white/10 p-4 text-center">${participantLabel(p)}<p class="mt-3 text-sm font-bold ${qualified.has(id)?'text-emerald-300':done.has(id)?'text-sky-200':'text-amber-200'}">${qualified.has(id)?'ผ่านเข้ารอบแล้ว':done.has(id)?'ส่งคำตอบแล้ว':'กำลังตอบ'}</p></article>`}).join('')}</div>`
      } else if (state.phase === 'battle' && state.status !== 'completed') {
        const matches = state.matches ?? []
        const entrants = matches.length * 2
        const entrantLabel = state.mode === 'team' ? 'ทีม' : 'คน'
        const roundTitle = entrants === 2 ? 'รอบชิงชนะเลิศ' : entrants === 4 ? 'รอบรองชนะเลิศ' : entrants === 8 ? 'รอบก่อนรองชนะเลิศ' : `รอบ ${entrants} ${entrantLabel}`
        const activeCount = matches.filter(match => match.status === 'open').length
        content = `<div class="mb-4 flex flex-wrap items-end justify-between gap-3"><div><p class="text-indigo-300">${_htmlEsc(roundTitle)}</p><h2 class="text-3xl font-black sm:text-5xl">${activeCount} คู่กำลังแข่งขัน</h2></div><p class="text-sm text-slate-300">ผู้ชนะของแต่ละคู่จะเลื่อนไปรอบถัดไปอัตโนมัติ</p></div>${bracketBoard(state,participants)}${roundHistory(state,participants)}`
      } else if (state.status === 'completed' || state.phase === 'completed') {
        const championId = state.winner_id ?? [...(state.matches ?? [])].reverse().find(match => match.status === 'complete' && match.winner_id)?.winner_id
        const winner = participants.get(String(championId))
        const confettiColors = ['#34d399','#fbbf24','#a78bfa','#fb7185','#38bdf8']
        const confetti = Array.from({ length: 42 }, (_, index) => `<i aria-hidden="true" class="ab-confetti-piece" style="--ab-x:${(index * 37) % 100}%;--ab-drift:${((index * 19) % 180) - 90}px;--ab-spin:${360 + ((index * 67) % 540)}deg;--ab-delay:${(index % 9) * 75}ms;--ab-duration:${2.7 + (index % 6) * .32}s;--ab-color:${confettiColors[index % confettiColors.length]}"></i>`).join('')
        const finalMatches = (state.matches ?? []).map(match=>{const lastQuestion=match.history?.at?.(-1)?.question;const reveal=lastQuestion?`<details class="mt-2 rounded-xl bg-black/10 p-2 text-left text-xs"><summary class="cursor-pointer">ดูเฉลยข้อสุดท้าย</summary><p class="mt-2">${_htmlEsc(activeBattleAnswerLabel(lastQuestion))}</p>${lastQuestion.explanation?`<p class="mt-1">${_htmlEsc(lastQuestion.explanation)}</p>`:''}</details>`:'';return `<article class="rounded-2xl bg-black/10 p-3 text-sm">ผู้ชนะคู่สุดท้าย: ${_htmlEsc(participants.get(String(match.winner_id))?.team_name??participants.get(String(match.winner_id))?.display_name??'')} · ${_htmlEsc(match.scores?.[String(match.participant_ids?.[0])]??0)}:${_htmlEsc(match.scores?.[String(match.participant_ids?.[1])]??0)}${reveal}</article>`}).join('')
        content = `<div class="relative flex min-h-[68vh] items-center justify-center overflow-hidden py-8"><div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden">${confetti}</div><section role="status" aria-live="polite" class="ab-champion-enter relative z-10 mx-auto w-full max-w-3xl rounded-[2rem] border border-amber-100/70 bg-gradient-to-br from-amber-200 via-amber-300 to-yellow-500 p-8 text-center text-slate-950 shadow-[0_24px_80px_rgba(251,191,36,.28)] sm:p-14"><p class="text-xs font-black uppercase tracking-[.2em]">การแข่งขันสิ้นสุดแล้ว</p><p class="mt-3 text-6xl" aria-hidden="true">🏆</p><p class="mt-3 text-xl font-black">แชมป์ ACTIVE BATTLE</p><div class="mt-5">${participantLabel(winner)}</div><p class="mt-4 text-4xl font-black sm:text-6xl">${_htmlEsc(winner?.team_name ?? winner?.display_name ?? 'ผู้ชนะการแข่งขัน')}</p><p class="mt-3 text-sm font-bold text-amber-950/80">ยินดีกับชัยชนะอันยอดเยี่ยม!</p></section></div>${bracketBoard(state,participants)}${finalMatches?`<div class="mx-auto mt-4 max-w-3xl space-y-2">${finalMatches}</div>`:''}`
      } else if (state.phase === 'paused') {
        content = `<section class="mx-auto max-w-3xl rounded-3xl bg-amber-300 p-8 text-center text-slate-950"><p class="text-4xl">⏸️</p><h2 class="mt-3 text-3xl font-black">พักการแข่งขัน</h2><p class="mt-2 text-lg">${_htmlEsc(state.pause_reason ?? 'ครูกำลังตรวจสอบและดำเนินการแข่งขันต่อ')}</p></section>`
      } else {
        content = `<p class="py-16 text-center text-2xl font-bold">สถานะ: ${_htmlEsc(state.status ?? state.phase ?? 'กำลังเตรียมการแข่งขัน')}</p>`
      }
      screen.innerHTML = content
      screen.querySelector('[data-projector-start]')?.addEventListener('click', async event => {
        const button = event.currentTarget
        button.disabled = true
        button.textContent = 'กำลังเริ่มการแข่งขัน...'
        try {
          await startActiveBattleSession(sessionId)
          const fresh = await getActiveBattleUsage()
          const count = document.querySelector('header .min-w-44 p.text-lg')
          if (count) count.textContent = fresh.unlimited ? `${fresh.used} ครั้ง · ไม่จำกัด` : `${fresh.used}/${fresh.limit} ครั้ง`
          showToast('เริ่มการแข่งขันแล้ว', 'success')
          await render()
        } catch (error) {
          showToast(getFriendlyErrorMessage(error), 'error')
          button.disabled = false
          button.textContent = 'เริ่มการแข่งขัน · ใช้สิทธิ์ 1 ครั้ง'
        }
      })
      screen.querySelectorAll('[data-projector-extend]').forEach(button => button.addEventListener('click', async event => {
        const control = event.currentTarget
        control.disabled = true
        try {
          await controlActiveBattleSession(sessionId, 'extend', {
            matchId: control.dataset.matchId || null,
            seconds: Number(control.dataset.seconds) || 15,
          })
          showToast('เพิ่มเวลาอีก 15 วินาทีแล้ว', 'success')
          await render()
        } catch (error) {
          showToast(getFriendlyErrorMessage(error), 'error')
          control.disabled = false
        }
      }))
      if (content.includes('ab-projector-math')) loadKaTeX().then(() => renderMathIn(screen)).catch(() => {})
    } catch (error) {
      if (modal.isConnected) screen.innerHTML = `<p class="py-12 text-center text-amber-200">เชื่อมต่อจอถ่ายทอดไม่สำเร็จ: ${_htmlEsc(getFriendlyErrorMessage(error))}</p>`
    } finally { inFlight = false }
  }
  render()
  channels.push(subscribeActiveBattleSession(sessionId, render))
  timer = setInterval(render, 10000)
  countdown = setInterval(() => modal.querySelectorAll('.ab-projector-countdown').forEach(el => {
    el.textContent = `${Math.max(0, Math.ceil((Date.parse(el.dataset.deadline) - Date.now()) / 1000))} วินาที`
  }), 250)
}

function openBattleAIPromptGenerator({ subject = '', bankId = '', teacher, onImported, banks = [] } = {}) {
  document.getElementById('ab-ai-prompt-modal')?.remove()
  const modal = document.createElement('div')
  modal.id = 'ab-ai-prompt-modal'
  modal.className = 'fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 sm:p-6'
  modal.innerHTML = `<section role="dialog" aria-modal="true" aria-labelledby="ab-ai-title" class="flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
    <header class="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 id="ab-ai-title" class="font-extrabold text-slate-800">✨ ให้ AI ช่วยสร้างคำถาม</h2><p class="mt-1 text-xs text-slate-500">สร้าง Prompt ไปใช้กับ ChatGPT, Gemini หรือ AI ภายนอก แล้วนำ JSON กลับมาตรวจในระบบ</p></div><button type="button" data-close class="rounded-lg px-3 py-2 text-slate-400 hover:bg-slate-100">✕</button></header>
    <div class="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
      <p class="rounded-xl border border-sky-100 bg-sky-50 p-3 text-xs text-sky-900">ระบบจะไม่ส่งข้อมูลไปหา AI และไม่เรียก AI API · ห้ามใส่ชื่อหรือข้อมูลส่วนตัวของนักเรียนในเงื่อนไข</p>
      <div class="grid gap-3 sm:grid-cols-2">
        <label class="text-xs font-semibold text-slate-600">รายวิชา<input data-subject class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal" value="${_htmlEsc(subject)}" placeholder="เช่น วิทยาศาสตร์"></label>
        <label class="text-xs font-semibold text-slate-600">หัวข้อ / เนื้อหา<input data-topic class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal" placeholder="เช่น ระบบสุริยะ การสังเคราะห์ด้วยแสง"></label>
        <label class="text-xs font-semibold text-slate-600">ระดับชั้น<input data-grade class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal" placeholder="เช่น ม.2"></label>
        <label class="text-xs font-semibold text-slate-600">ภาษา
          <select data-language class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-normal"><option>ภาษาไทย</option><option>English</option><option>العربية</option><option>Bahasa Melayu</option><option>อื่น ๆ (ระบุในเงื่อนไขเพิ่มเติม)</option></select>
        </label>
        <label class="text-xs font-semibold text-slate-600">จำนวนข้อ (1–500)<input data-count type="number" min="1" max="500" value="20" class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal"></label>
        <label class="text-xs font-semibold text-slate-600">เวลาต่อข้อ (วินาที)<input data-time type="number" min="3" max="180" value="15" class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal"></label>
      </div>
      <fieldset class="rounded-xl border border-slate-200 p-3"><legend class="px-1 text-xs font-bold text-slate-700">ประเภทคำถาม</legend><div class="flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-700"><label class="flex items-center gap-2"><input data-qtype type="checkbox" value="single_choice" checked>ปรนัย</label><label class="flex items-center gap-2"><input data-qtype type="checkbox" value="true_false">จริง/เท็จ</label><label class="flex items-center gap-2"><input data-qtype type="checkbox" value="numeric">คำตอบตัวเลข</label></div></fieldset>
      <label class="block text-xs font-semibold text-slate-600">จำนวนข้อแต่ละระดับความยาก<input data-difficulty class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal" value="easy 20%, normal 40%, hard 25%, expert 10%, legendary 5%" placeholder="เช่น easy 20%, normal 40%, hard 40%"></label>
      <label class="block text-xs font-semibold text-slate-600">เงื่อนไขเพิ่มเติม<textarea data-custom rows="3" maxlength="2000" class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal" placeholder="เช่น เน้นสถานการณ์ใกล้ตัว, ระบุสูตรที่อนุญาตให้ใช้"></textarea></label>
      <div class="flex flex-wrap gap-2"><button type="button" data-generate class="rounded-xl bg-violet-700 px-4 py-2.5 text-xs font-bold text-white">⚡ สร้าง Prompt</button><button type="button" data-copy hidden disabled class="rounded-xl border border-violet-200 bg-violet-50 px-4 py-2.5 text-xs font-bold text-violet-700 disabled:opacity-40">📋 คัดลอก Prompt</button><button type="button" data-import class="rounded-xl border border-emerald-200 px-4 py-2.5 text-xs font-bold text-emerald-700 hover:bg-emerald-50">วาง/ตรวจ JSON</button></div>
      <p data-import-help class="rounded-xl bg-emerald-50 p-3 text-xs text-emerald-800">หลัง AI ตอบกลับ ให้กด “วาง/ตรวจ JSON” แล้ววางคำตอบในช่อง JSON (ไม่ใช่ช่อง Prompt ด้านล่าง) หากยังไม่ได้เลือกคลัง ระบบจะให้เลือกคลังในหน้าถัดไป</p>
      <p data-status class="text-[11px] text-slate-500">กรอกเงื่อนไขแล้วกดสร้าง Prompt จากนั้นคัดลอกไปให้ AI ภายนอก</p>
      <label class="block text-xs font-semibold text-slate-600">Prompt สำหรับส่งให้ AI (อ่านอย่างเดียว)
        <textarea data-output readonly rows="14" class="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] leading-relaxed" placeholder="Prompt ที่สร้างจะแสดงตรงนี้"></textarea>
      </label>
    </div>
  </section>`
  document.body.appendChild(modal)
  const close = () => modal.remove()
  modal.querySelector('[data-close]').addEventListener('click', close)
  modal.addEventListener('click', event => { if (event.target === modal) close() })
  const output = modal.querySelector('[data-output]')
  const copyButton = modal.querySelector('[data-copy]')
  const status = modal.querySelector('[data-status]')
  const promptGate = createAIPromptCopyGate({
    copyButton,
    watchRoot: modal,
    watchSelector: 'input, textarea, select',
    statusElement: status,
  })
  modal.querySelector('[data-generate]').addEventListener('click', () => {
    const values = Object.fromEntries(['subject','topic','grade','language','difficulty','custom'].map(name => [name, modal.querySelector(`[data-${name}]`).value.trim()]))
    const rawCount = Number(modal.querySelector('[data-count]').value)
    const rawTime = Number(modal.querySelector('[data-time]').value)
    const types = [...modal.querySelectorAll('[data-qtype]:checked')].map(input => input.value)
    if (!values.subject || !values.topic || !values.grade) { showToast('กรุณากรอกรายวิชา หัวข้อ และระดับชั้น', 'warning'); return }
    if (!Number.isInteger(rawCount) || rawCount < 1 || rawCount > 500) { showToast('จำนวนข้อต้องอยู่ระหว่าง 1 ถึง 500 ข้อ', 'warning'); return }
    if (!Number.isInteger(rawTime) || rawTime < 3 || rawTime > 180) { showToast('เวลาต่อข้อต้องอยู่ระหว่าง 3 ถึง 180 วินาที', 'warning'); return }
    if (!types.length) { showToast('เลือกประเภทคำถามอย่างน้อยหนึ่งประเภท', 'warning'); return }
    const examples = []
    if (types.includes('true_false')) examples.push({ type: 'true_false', question: 'ข้อความสำหรับตัดสินว่าจริงหรือเท็จ', options: [{ id: 'true', text: 'จริง' }, { id: 'false', text: 'เท็จ' }], correct_answer: true, explanation: 'อธิบายเหตุผลของคำตอบ', difficulty: 'easy', category: values.topic, time_limit: rawTime })
    if (types.includes('single_choice')) examples.push({ type: 'single_choice', question: 'คำถามพร้อมบริบทที่ชัดเจน', options: [{ id: '0', text: 'ตัวเลือก ก' }, { id: '1', text: 'ตัวเลือก ข' }, { id: '2', text: 'ตัวเลือก ค' }, { id: '3', text: 'ตัวเลือก ง' }], correct_answer: 1, explanation: 'อธิบายเหตุผลและแนวคิด', difficulty: 'normal', category: values.topic, time_limit: rawTime })
    if (types.includes('numeric')) examples.push({ type: 'numeric', question: 'โจทย์ที่มีคำตอบเป็นตัวเลข', correct_answer: { value: 42, tolerance: 0 }, explanation: 'แสดงวิธีคิดและหน่วย', difficulty: 'hard', category: values.topic, time_limit: rawTime })
    const prompt = `คุณคือผู้เชี่ยวชาญด้านการออกแบบข้อสอบและการจัดการเรียนรู้ สร้างชุดคำถามสำหรับ ACTIVE BATTLE ในระบบ ปพ.5 ออนไลน์ PROMAX\n\nรายวิชา: ${values.subject}\nหัวข้อ: ${values.topic}\nระดับชั้น: ${values.grade}\nภาษา: ${values.language}\nจำนวนข้อ: ${rawCount}\nประเภทคำถามที่อนุญาต: ${types.join(', ')}\nการกระจายความยาก: ${values.difficulty || 'ผสมระดับความยาก'}\nเวลาต่อข้อ: ${rawTime} วินาที\nเงื่อนไขเพิ่มเติม: ${values.custom || 'ไม่มี'}\n\nข้อกำหนด:\n1. ส่งผลลัพธ์เป็น code block Markdown เพียงชุดเดียว โดยระบุภาษา json และห้ามมีข้อความอื่นก่อนหรือหลัง code block\n2. รูปแบบผลลัพธ์ต้องเป็น object ที่มี questions เป็น array จำนวน ${rawCount} ข้อ\n3. ใช้ type ได้เฉพาะ: ${types.join(', ')} และทุกข้อมี question, explanation, difficulty, category และ time_limit\n4. difficulty ต้องเป็น easy, normal, hard, expert หรือ legendary เท่านั้น\n5. single_choice ต้องมี options เป็น array ของ {id,text} จำนวน 2–5 ตัวเลือก และ correct_answer เป็นเลข index เริ่มจาก 0\n6. true_false ให้ใช้ options จริง/เท็จตามตัวอย่าง และ correct_answer เป็น boolean true หรือ false\n7. numeric ให้ correct_answer เป็น {"value": number, "tolerance": number} โดย tolerance ต้องไม่ติดลบ\n8. time_limit ต้องเป็นจำนวนเต็ม 3–180 วินาที ห้ามซ้ำโจทย์ และต้องตรวจเฉลย/คำอธิบายให้ถูกต้อง\n9. หากใช้ LaTeX ให้ใส่ question_latex และ escape backslash ให้ถูกต้องตาม JSON\n10. ห้ามใส่ข้อมูลส่วนบุคคลของนักเรียน\n\nตัวอย่างโครงสร้าง JSON ที่ระบบ ACTIVE BATTLE รองรับ:\n${JSON.stringify({ questions: examples }, null, 2)}`
    output.value = prompt
    promptGate.markGenerated('สร้าง Prompt แล้ว · ตรวจทานและคัดลอกไปใช้กับ AI ภายนอกได้')
  })
  copyButton.addEventListener('click', async () => {
    if (!promptGate.isReady()) return
    try {
      await navigator.clipboard.writeText(output.value)
      showToast('คัดลอก Prompt แล้ว · นำไปวางใน AI ที่ต้องการได้เลย', 'success')
    } catch {
      output.select()
      showToast('คัดลอกอัตโนมัติไม่ได้ · เลือกข้อความแล้ว กด Ctrl/Cmd+C', 'warning')
    }
  })
  modal.querySelector('[data-import]').addEventListener('click', () => {
    close()
    openBattleJsonImport(teacher, bankId, onImported, banks)
  })
}

function openBattleJsonImport(teacher, bankId, onImported, banks = []) {
  document.getElementById('ab-json-modal')?.remove()
  const modal = document.createElement('div')
  modal.id = 'ab-json-modal'
  modal.className = 'fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 sm:p-6'
  const destinationOptions = banks.map(bank => `<option value="${_htmlEsc(bank.id)}" ${String(bank.id) === String(bankId) ? 'selected' : ''}>${_htmlEsc(bank.name)}</option>`).join('')
  modal.innerHTML = `<section class="flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"><header class="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 class="font-extrabold text-slate-800">วางและนำเข้าคำถาม ACTIVE BATTLE</h2><p class="mt-1 text-xs text-slate-500">ขั้นที่ 1 เลือกคลัง · ขั้นที่ 2 วางคำตอบ JSON จาก AI · ขั้นที่ 3 ตรวจ Preview และบันทึก</p></div><button data-close class="rounded-lg px-3 py-2 text-slate-400 hover:bg-slate-100">✕</button></header><div class="flex-1 space-y-3 overflow-y-auto p-4 sm:p-5"><label class="block text-xs font-semibold text-slate-700">บันทึกคำถามลงคลัง<select data-bank class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"><option value="">เลือกคลังคำถาม Quiz</option>${destinationOptions}</select></label><label class="block text-xs font-semibold text-slate-700">วางคำตอบ JSON ที่ AI ส่งกลับมา<textarea data-json rows="10" class="mt-1 w-full rounded-2xl border border-slate-200 p-3 font-mono text-xs leading-relaxed" placeholder='วาง code block JSON ทั้งชุดที่ AI ส่งกลับมา เช่น { "questions": [...] }'></textarea></label><label class="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-bold text-violet-800">📂 เลือกไฟล์ JSON<input data-file type="file" accept=".json,application/json" class="sr-only"></label><p data-file-name class="inline text-[11px] text-slate-500">วาง JSON ในช่องด้านบน หรือเลือกไฟล์ .json · รองรับไม่เกิน 1 MB</p><p class="rounded-xl bg-sky-50 p-3 text-[11px] text-sky-800">คัดลอกเฉพาะคำตอบจาก AI (รวม code block json ได้) ไม่ใช่ Prompt ที่สร้างไว้ในหน้าก่อน</p><div class="flex flex-wrap gap-2"><button data-preview class="rounded-xl bg-violet-700 px-4 py-2.5 text-xs font-bold text-white">ตรวจ JSON และ Preview</button><button data-save disabled class="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white disabled:opacity-40">บันทึกคำถาม</button></div><div data-message class="hidden rounded-xl p-3 text-xs"></div><div data-preview-list class="space-y-2"></div></div></section>`
  document.body.appendChild(modal)
  const close = () => modal.remove()
  modal.querySelector('[data-close]').addEventListener('click', close)
  modal.addEventListener('click', event => { if (event.target === modal) close() })
  let normalized = null
  const bankSelect = modal.querySelector('[data-bank]')
  const selectedBankId = () => bankSelect.value
  const message = (text, type = 'error') => {
    const node = modal.querySelector('[data-message]')
    node.className = `rounded-xl p-3 text-xs ${type === 'success' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'}`
    node.textContent = text
  }
  const jsonInput = modal.querySelector('[data-json]')
  const resetPreview = () => {
    normalized = null
    modal.querySelector('[data-save]').disabled = true
    modal.querySelector('[data-preview-list]').innerHTML = ''
  }
  bankSelect.addEventListener('change', resetPreview)
  jsonInput.addEventListener('input', resetPreview)
  modal.querySelector('[data-file]').addEventListener('change', async event => {
    const file = event.currentTarget.files?.[0]
    if (!file) return
    resetPreview()
    if (file.size > 1024 * 1024) {
      message('ไฟล์ใหญ่เกิน 1 MB กรุณาเลือกไฟล์ JSON ที่เล็กกว่านี้')
      event.currentTarget.value = ''
      return
    }
    try {
      jsonInput.value = await file.text()
      modal.querySelector('[data-file-name]').textContent = `เลือกแล้ว: ${file.name}`
      message('อ่านไฟล์แล้ว กด “ตรวจ JSON และ Preview” เพื่อตรวจสอบก่อนบันทึก', 'success')
    } catch {
      message('อ่านไฟล์ไม่สำเร็จ กรุณาลองเลือกไฟล์อีกครั้ง')
    }
  })
  modal.querySelector('[data-preview]').addEventListener('click', () => {
    try {
      if (!selectedBankId()) { message('กรุณาเลือกคลังคำถามที่จะบันทึกก่อนตรวจข้อมูล'); bankSelect.focus(); return }
      const source = jsonInput.value
      if (new TextEncoder().encode(source).byteLength > 1024 * 1024) throw new Error('ข้อมูล JSON เกิน 1 MB กรุณาแบ่งนำเข้าเป็นชุดเล็กลง')
      normalized = normalizeBattleQuestionJson(source)
      const preview = modal.querySelector('[data-preview-list]')
      preview.innerHTML = `<p class="text-xs font-bold text-slate-700">ตรวจผ่าน ${normalized.length} ข้อ</p>${normalized.map((q,index)=>`<article class="rounded-xl border border-slate-100 p-3"><p class="text-[10px] font-semibold uppercase text-violet-600">ข้อ ${index+1} · ${_htmlEsc(q.type)}${q.difficulty ? ` · ${_htmlEsc(q.difficulty)}` : ''}</p><p class="mt-1 text-sm font-semibold text-slate-800">${_htmlEsc(q.question_text)}</p>${q.options ? `<p class="mt-1 text-xs text-slate-500">${q.options.map(o=>_htmlEsc(o.text)).join(' · ')}</p><p class="mt-1 text-[10px] text-emerald-700">เฉลย: ${_htmlEsc(q.options[q.correct_answer]?.text ?? q.correct_answer)}</p>` : `<p class="mt-1 text-xs text-slate-500">คำตอบ: ${_htmlEsc(typeof q.correct_answer === 'object' ? JSON.stringify(q.correct_answer) : q.correct_answer)}</p>`}</article>`).join('')}`
      modal.querySelector('[data-save]').disabled = false
      message('ข้อมูลผ่านการตรวจรูปแบบแล้ว กรุณาทบทวนโจทย์และเฉลยก่อนบันทึก', 'success')
    } catch(error) {
      normalized = null
      modal.querySelector('[data-save]').disabled = true
      modal.querySelector('[data-preview-list]').innerHTML = ''
      message(error.message || 'ตรวจ JSON ไม่ผ่าน')
    }
  })
  modal.querySelector('[data-save]').addEventListener('click', async event => {
    const button = event.currentTarget
    if (!normalized) return
    if (!selectedBankId()) { message('กรุณาเลือกคลังคำถามที่จะบันทึกก่อน'); bankSelect.focus(); return }
    button.disabled = true; button.textContent = 'กำลังบันทึก...'
    try {
      const destinationBankId = selectedBankId()
      const result = await importActiveBattleQuestionsJson(destinationBankId, normalized)
      showToast(`บันทึกแล้ว ${result.imported} ข้อ`, 'success')
      close()
      await onImported?.(destinationBankId)
    } catch(error) {
      button.disabled = false; button.textContent = 'บันทึกคำถาม'
      message(getFriendlyErrorMessage(error))
    }
  })
}

function activeBattleJsonErrorLocation(source) {
  const stack = []
  let inString = false
  let escaped = false
  for (let index = 0; index < source.length; index++) {
    const char = source[index]
    if (inString) {
      if (escaped) {
        if (char === 'u' && !/^[0-9a-f]{4}$/i.test(source.slice(index + 1, index + 5))) return index - 1
        if (!'"\\/bfnrtu'.includes(char)) return index
        if (char === 'u') index += 4
        escaped = false
      } else if (char === '\\') escaped = true
      else if (char === '"') inString = false
      else if (char.charCodeAt(0) < 0x20) return index
      continue
    }
    if (char === '"') { inString = true; continue }
    if (char === '{' || char === '[') stack.push({ char, index })
    else if (char === '}' || char === ']') {
      const opening = stack.pop()
      if (!opening || (opening.char === '{' && char !== '}') || (opening.char === '[' && char !== ']')) return index
    } else if (char === ',') {
      let next = index + 1
      while (/\s/.test(source[next] ?? '')) next++
      if (source[next] === '}' || source[next] === ']') return next
    }
  }
  if (inString || stack.length || escaped) return source.length
  return source.length
}

function activeBattleJsonParseError(error, source) {
  const message = error?.message || 'ตรวจสอบโครงสร้าง JSON'
  if (/\bposition\s+\d+|\bline\s+\d+.*\bcolumn\s+\d+/i.test(message)) return message
  const index = activeBattleJsonErrorLocation(source)
  const before = source.slice(0, index)
  const line = before.split('\n').length
  const column = index - before.lastIndexOf('\n')
  return `บรรทัด ${line} คอลัมน์ ${column} (ตำแหน่ง ${index + 1} โดยประมาณ): ${message}`
}

function normalizeBattleQuestionJson(raw) {
  let source = String(raw ?? '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')
  let parsed
  try { parsed = JSON.parse(source) } catch (parseError) {
    const match = source.match(/\{[\s\S]*\}|\[[\s\S]*\]/)
    if (!match) throw new Error(`JSON ไม่ถูกต้อง: ${activeBattleJsonParseError(parseError, source)}`)
    try { parsed = JSON.parse(match[0]) } catch (nestedError) { throw new Error(`JSON ไม่สมบูรณ์: ${activeBattleJsonParseError(nestedError, match[0])}`) }
  }
  const rows = Array.isArray(parsed) ? parsed : parsed?.questions
  if (!Array.isArray(rows) || rows.length < 1 || rows.length > 500) throw new Error('ต้องมีคำถามตั้งแต่ 1 ถึง 500 ข้อ')
  const seenIds = new Set()
  const seenQuestions = new Set()
  return rows.map((item,index) => {
    const number = index + 1
    if (!item || typeof item !== 'object' || Array.isArray(item)) throw new Error(`ข้อ ${number}: ต้องเป็น object`)
    const id = String(item.id ?? item.question_id ?? '').trim()
    if (id && seenIds.has(id)) throw new Error(`ข้อ ${number}: ID คำถาม "${id}" ซ้ำกับข้อก่อนหน้า`)
    if (id) seenIds.add(id)
    const question_text = String(item.question ?? item.question_text ?? '').trim()
    if (!question_text || question_text.length > 10000) throw new Error(`ข้อ ${number}: ไม่มีข้อความโจทย์หรือยาวเกินกำหนด`)
    const normalizedQuestion = question_text.normalize('NFKC').replace(/\s+/gu, ' ').trim().toLowerCase()
    if (seenQuestions.has(normalizedQuestion)) throw new Error(`ข้อ ${number}: ข้อความโจทย์ซ้ำกับข้อก่อนหน้า`)
    seenQuestions.add(normalizedQuestion)
    const type = String(item.type ?? 'single_choice').toLowerCase()
    if (!['true_false','single_choice','numeric'].includes(type)) throw new Error(`ข้อ ${number}: รองรับ true_false, single_choice และ numeric ในรุ่นนี้`)
    const difficulty = String(item.difficulty ?? 'ปานกลาง').trim()
    if (!['easy','normal','hard','expert','legendary','ง่าย','ปานกลาง','ยาก'].includes(difficulty)) throw new Error(`ข้อ ${number}: ระดับความยากไม่ถูกต้อง`)
    const category = String(item.category ?? item.topic ?? '')
    const explanation = String(item.explanation ?? '')
    const time_limit = item.time_limit ?? item.time_limit_seconds
    if (time_limit != null && (!Number.isInteger(Number(time_limit)) || Number(time_limit) < 3 || Number(time_limit) > 180)) throw new Error(`ข้อ ${number}: เวลาอยู่ในช่วง 3 ถึง 180 วินาที`)
    if (type === 'numeric') {
      const value = item.correct_answer ?? item.answer
      const correct_answer = typeof value === 'object' && value !== null
        ? { value: Number(value.value), tolerance: Number(value.tolerance ?? 0) }
        : { value: Number(value), tolerance: 0 }
      if (!Number.isFinite(correct_answer.value) || !Number.isFinite(correct_answer.tolerance) || correct_answer.tolerance < 0) throw new Error(`ข้อ ${number}: เฉลย numeric ต้องเป็นตัวเลขหรือ {value,tolerance}`)
      return { question_text, question_latex: String(item.question_latex ?? ''), type, correct_answer, explanation, difficulty, category, time_limit }
    }
    const rawOptions = item.options ?? item.choices ?? (type === 'true_false' ? [{id:'true',text:'จริง'},{id:'false',text:'เท็จ'}] : null)
    if (!Array.isArray(rawOptions) || rawOptions.length < 2 || rawOptions.length > 5) throw new Error(`ข้อ ${number}: ต้องมีตัวเลือก 2 ถึง 5 ข้อ`)
    const options = rawOptions.map((option, optionIndex) => {
      const text = typeof option === 'string' ? option.trim() : String(option?.text ?? option?.label ?? '').trim()
      if (!text) throw new Error(`ข้อ ${number}: ตัวเลือก ${optionIndex+1} ว่าง`)
      return { id: typeof option === 'object' && option?.id != null ? String(option.id) : String(optionIndex), text }
    })
    if (new Set(options.map(option => option.id)).size !== options.length) throw new Error(`ข้อ ${number}: ID ตัวเลือกซ้ำกัน`)
    const rawAnswer = item.correct_answer ?? item.answer ?? item.correct_choice_index
    let correct_answer
    if (type === 'true_false' && typeof rawAnswer === 'boolean') correct_answer = rawAnswer ? 0 : 1
    else if ((typeof rawAnswer === 'number' || typeof rawAnswer === 'string') && /^\d+$/.test(String(rawAnswer).trim())) correct_answer = Number(rawAnswer)
    else correct_answer = options.findIndex(option => option.id === String(rawAnswer) || option.text === String(rawAnswer))
    if (!Number.isInteger(correct_answer) || correct_answer < 0 || correct_answer >= options.length) throw new Error(`ข้อ ${number}: เฉลยไม่ตรงกับตัวเลือกใด`)
    return { question_text, type, options, correct_answer, explanation, difficulty, category, time_limit }
  })
}

function openBattleManualBuilder({ bankId, onImported } = {}) {
  if (!bankId) { showToast('เลือกคลังคำถามก่อนสร้างคำถาม', 'warning'); return }
  document.getElementById('ab-manual-modal')?.remove()
  const modal = document.createElement('div')
  modal.id = 'ab-manual-modal'
  modal.className = 'fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 sm:p-6'
  modal.innerHTML = `<section role="dialog" aria-modal="true" class="flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
    <header class="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 class="font-extrabold text-slate-800">✏️ สร้างคำถามเอง</h2><p class="mt-1 text-xs text-slate-500">เพิ่มคำถามลงคลังที่เลือก ระบบตรวจรูปแบบก่อนบันทึก</p></div><button type="button" data-close class="rounded-lg px-3 py-2 text-slate-400 hover:bg-slate-100">✕</button></header>
    <div class="flex-1 space-y-3 overflow-y-auto p-4 sm:p-5">
      <label class="block text-xs font-semibold text-slate-600">ประเภทคำถาม<select data-type class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"><option value="single_choice">ปรนัย เลือกคำตอบเดียว</option><option value="true_false">จริง/เท็จ</option><option value="numeric">คำตอบตัวเลข</option></select></label>
      <label class="block text-xs font-semibold text-slate-600">โจทย์<textarea data-question rows="3" maxlength="10000" class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm" placeholder="พิมพ์โจทย์"></textarea></label>
      <div data-choice-fields class="space-y-3"><label class="block text-xs font-semibold text-slate-600">ตัวเลือก (หนึ่งตัวเลือกต่อหนึ่งบรรทัด)<textarea data-options rows="4" class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm" placeholder="ตัวเลือก ก&#10;ตัวเลือก ข&#10;ตัวเลือก ค&#10;ตัวเลือก ง"></textarea></label><label class="block text-xs font-semibold text-slate-600">ลำดับเฉลย (เริ่มนับจาก 1)<input data-correct-choice type="number" min="1" value="1" class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"></label></div>
      <label data-numeric-field class="hidden text-xs font-semibold text-slate-600">เฉลยตัวเลข<input data-correct-number type="number" step="any" class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"></label>
      <label class="block text-xs font-semibold text-slate-600">ระดับความยาก<select data-difficulty class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"><option value="easy">ง่าย</option><option value="normal" selected>ปานกลาง</option><option value="hard">ยาก</option><option value="expert">เชี่ยวชาญ</option><option value="legendary">ท้าทายสูงสุด</option></select></label>
      <label class="block text-xs font-semibold text-slate-600">คำอธิบายเฉลย (ไม่บังคับ)<textarea data-explanation rows="2" maxlength="4000" class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"></textarea></label>
      <div class="flex flex-wrap gap-2"><button type="button" data-add class="rounded-xl bg-indigo-700 px-4 py-2.5 text-xs font-bold text-white">เพิ่มข้อนี้ในรายการ</button><button type="button" data-save disabled class="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white disabled:opacity-40">บันทึกคำถาม</button></div>
      <p data-message class="text-xs text-slate-500">ยังไม่มีคำถามในรายการ</p><ol data-list class="space-y-2"></ol>
    </div>
  </section>`
  document.body.appendChild(modal)
  const close = () => modal.remove()
  modal.querySelector('[data-close]').addEventListener('click', close)
  modal.addEventListener('click', event => { if (event.target === modal) close() })
  const type = modal.querySelector('[data-type]')
  const syncType = () => {
    const numeric = type.value === 'numeric'
    modal.querySelector('[data-choice-fields]').classList.toggle('hidden', numeric)
    modal.querySelector('[data-numeric-field]').classList.toggle('hidden', !numeric)
  }
  type.addEventListener('change', syncType)
  syncType()
  const rows = []
  const list = modal.querySelector('[data-list]')
  const renderRows = () => {
    list.innerHTML = rows.map((row, index) => `<li class="flex items-start justify-between gap-3 rounded-xl border border-slate-100 p-3"><span class="text-xs text-slate-700"><strong>ข้อ ${index + 1} · ${_htmlEsc(row.type)}</strong><br>${_htmlEsc(row.question)}</span><button type="button" data-remove="${index}" class="shrink-0 text-xs font-bold text-red-600">ลบ</button></li>`).join('')
    modal.querySelector('[data-message]').textContent = rows.length ? `เพิ่มแล้ว ${rows.length} ข้อ · ตรวจทานก่อนบันทึก` : 'ยังไม่มีคำถามในรายการ'
    modal.querySelector('[data-save]').disabled = !rows.length
    list.querySelectorAll('[data-remove]').forEach(button => button.addEventListener('click', () => { rows.splice(Number(button.dataset.remove), 1); renderRows() }))
  }
  modal.querySelector('[data-add]').addEventListener('click', () => {
    try {
      const question = modal.querySelector('[data-question]').value.trim()
      if (!question) throw new Error('กรุณาพิมพ์โจทย์')
      const item = { type: type.value, question, difficulty: modal.querySelector('[data-difficulty]').value, explanation: modal.querySelector('[data-explanation]').value.trim() }
      if (type.value === 'numeric') {
        const value = Number(modal.querySelector('[data-correct-number]').value)
        if (!Number.isFinite(value) || modal.querySelector('[data-correct-number]').value.trim() === '') throw new Error('กรุณาระบุเฉลยตัวเลข')
        item.correct_answer = value
      } else {
        const texts = type.value === 'true_false' ? ['จริง', 'เท็จ'] : modal.querySelector('[data-options]').value.split('\n').map(text => text.trim()).filter(Boolean)
        const correct = Number(modal.querySelector('[data-correct-choice]').value) - 1
        if (texts.length < 2 || texts.length > 5) throw new Error('ต้องมีตัวเลือก 2 ถึง 5 ข้อ')
        if (!Number.isInteger(correct) || correct < 0 || correct >= texts.length) throw new Error('ลำดับเฉลยไม่ตรงกับตัวเลือก')
        item.options = texts.map((text, index) => ({ id: String(index), text }))
        item.correct_answer = correct
      }
      rows.push(item)
      modal.querySelector('[data-question]').value = ''
      modal.querySelector('[data-explanation]').value = ''
      renderRows()
    } catch (error) { showToast(error.message || 'ข้อมูลคำถามไม่ถูกต้อง', 'warning') }
  })
  modal.querySelector('[data-save]').addEventListener('click', async event => {
    const button = event.currentTarget
    button.disabled = true
    button.textContent = 'กำลังตรวจและบันทึก...'
    try {
      const normalized = normalizeBattleQuestionJson(JSON.stringify({ questions: rows }))
      const result = await importActiveBattleQuestionsJson(bankId, normalized)
      showToast(`บันทึกแล้ว ${result.imported} ข้อ`, 'success')
      close()
      await onImported?.()
    } catch (error) {
      button.disabled = false
      button.textContent = 'บันทึกคำถาม'
      modal.querySelector('[data-message]').textContent = getFriendlyErrorMessage(error)
    }
  })
}
