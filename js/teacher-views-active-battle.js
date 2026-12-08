import {
  getMyClasses, getClassStudents, getActiveBattleUsage,
  getClassRandomizerState, createActiveBattleSession, startActiveBattleSession,
  getActiveBattleState, submitActiveBattleTabletAnswer, controlActiveBattleSession,
  getActiveBattleBankQuestions, importActiveBattleQuestionsJson,
  subscribeActiveBattleSession, unsubscribeActiveBattleSession,
} from './api.js'
import { getQuizBanks } from './quiz-api.js'
import { setContent, setTitle, setActiveNav, _htmlEsc } from './teacher-views-utils.js'
import { showToast, getFriendlyErrorMessage } from './ui.js'
import { createAIPromptCopyGate } from './ai-prompt-gate.js'

const byId = id => document.getElementById(id)
let liveMonitorTimer = null
let liveMonitorChannel = null

export function cleanupActiveBattleTeacherMonitor() {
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
          </div>
          <div class="mt-4 flex flex-col gap-3 rounded-2xl border border-violet-200 bg-violet-50 p-4 sm:flex-row sm:items-center sm:justify-between"><div><p class="text-sm font-bold text-violet-900">✨ สร้างชุดคำถามด้วย AI</p><p class="mt-1 text-xs text-violet-800">สร้าง Prompt แล้วนำไปใช้กับ ChatGPT, Gemini หรือ AI อื่น จากนั้นนำ JSON กลับมาตรวจและบันทึก</p></div><button id="ab-ai-prompt" class="shrink-0 rounded-xl bg-violet-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-violet-800">สร้าง Prompt สำหรับ AI</button></div>
          <div id="ab-question-list" class="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">เลือกคลังเพื่อโหลดคำถาม</div>
          <div class="mt-3 flex flex-wrap justify-end gap-2"><button id="ab-manual-builder" class="rounded-xl border border-indigo-200 bg-white px-4 py-2 text-xs font-bold text-indigo-700 disabled:opacity-40" disabled>✏️ สร้างคำถามเอง</button><button id="ab-json-import" class="rounded-xl border border-violet-200 bg-white px-4 py-2 text-xs font-bold text-violet-700 disabled:opacity-40" disabled>นำเข้า JSON จาก AI/ไฟล์</button></div>
          <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p id="ab-selected-count" class="text-xs text-slate-500">เลือกอย่างน้อย 2 ข้อ</p>
            <button id="ab-create" class="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50">สร้างห้องรอแข่ง</button>
          </div>
          <div id="ab-session-result" class="mt-4"></div>
        </section>
      </div>`)

    let questions = []
    const selected = new Set()
    const refreshSelected = () => {
      const n = selected.size
      byId('ab-selected-count').textContent = `เลือก ${n} ข้อ · อย่างน้อย 2 ข้อ`
      byId('ab-create').disabled = n < 2
    }
    byId('ab-mode').addEventListener('change', () => {
      const isTeam = byId('ab-mode').value === 'team'
      byId('ab-team-size-wrap').classList.toggle('hidden', !isTeam)
      byId('ab-tablet-option').disabled = !isTeam
      if (!isTeam && byId('ab-input').value === 'teacher_tablet') byId('ab-input').value = 'student_devices'
    })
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
    byId('ab-json-import').addEventListener('click', () => openBattleJsonImport(teacher, byId('ab-bank').value, async () => {
      byId('ab-bank').dispatchEvent(new Event('change'))
    }))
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
        onImported: async () => byId('ab-bank').dispatchEvent(new Event('change')),
      })
    })
    byId('ab-create').addEventListener('click', async event => {
      const button = event.currentTarget
      const classId = byId('ab-class').value
      if (!classId || !byId('ab-bank').value || selected.size < 2) {
        showToast('เลือกห้อง คลังคำถาม และคำถามอย่างน้อย 2 ข้อก่อนครับ', 'warning')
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
        byId('ab-session-result').innerHTML = `<div class="rounded-2xl border border-emerald-200 bg-emerald-50 p-4"><p class="font-bold text-emerald-800">สร้างห้องรอแข่งแล้ว</p><p class="mt-1 break-all font-mono text-xs text-emerald-700">${_htmlEsc(sessionId)}</p><button id="ab-start" class="mt-3 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white disabled:opacity-40" disabled>เริ่มการแข่งขัน · ใช้สิทธิ์ 1 ครั้ง</button><p id="ab-lobby-hint" class="mt-2 text-xs text-emerald-800">รอผู้เข้าแข่งขันยืนยันความพร้อม</p><div id="ab-live-monitor" class="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4"><p class="text-sm text-slate-500">กำลังโหลดรายชื่อและสถานะ...</p></div></div>`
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
        button.disabled = selected.size < 2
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
        const roster = members.map(member => `<span class="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-1.5 py-1"><img class="h-7 w-7 rounded-full object-cover" src="${_htmlEsc(member?.image_url ?? p?.image_url ?? '')}" alt=""><span class="text-[11px]">${_htmlEsc(member?.display_name ?? member?.full_name ?? p?.display_name ?? 'ผู้แข่งขัน')}<small class="ml-1 text-slate-500">เลขที่ ${_htmlEsc(member?.seat_no ?? p?.seat_no ?? '-')}</small></span></span>`).join('')
        return `<span class="inline-flex flex-col gap-1">${p?.kind === 'team' ? `<strong class="text-xs">${_htmlEsc(p?.team_name ?? p?.display_name ?? 'ทีม')}</strong>` : ''}<span class="inline-flex flex-wrap gap-1">${roster}</span></span>`
      }
      const answerButtons = (participantId, question, disabled) => question?.choices?.length
        ? `<div class="mt-2 grid gap-1 sm:grid-cols-2">${question.choices.map((choice,index)=>`<button class="ab-tablet-answer rounded-lg border border-indigo-200 bg-white px-3 py-2 text-left text-xs disabled:opacity-40" data-participant="${_htmlEsc(participantId)}" data-answer="${index}" ${disabled ? 'disabled' : ''}>${_htmlEsc(choice)}</button>`).join('')}</div>`
        : question?.type === 'numeric' ? `<div class="mt-2 flex gap-2"><input class="ab-tablet-number min-w-0 flex-1 rounded-lg border border-indigo-200 px-3 py-2 text-sm" type="number" inputmode="decimal" data-participant="${_htmlEsc(participantId)}" placeholder="คำตอบตัวเลข" ${disabled ? 'disabled' : ''}><button class="ab-tablet-submit-number rounded-lg bg-indigo-600 px-3 py-2 text-xs font-bold text-white disabled:opacity-40" data-participant="${_htmlEsc(participantId)}" ${disabled ? 'disabled' : ''}>ส่งคำตอบ</button></div>`
        : '<p class="mt-2 text-[11px] text-slate-500">ชนิดคำถามนี้ยังไม่รองรับการตอบจากจอครู</p>'
      let body = ''
      if (state.phase === 'qualifying') {
        const q = state.current_question
        const submitted = new Set(state.qualification?.submitted_participant_ids ?? [])
        const candidates = state.qualification?.candidate_ids ?? []
        body = `<div class="rounded-xl bg-white p-3"><p class="text-[10px] font-bold text-amber-700">รอบคัดเลือก · ผ่าน ${state.qualification?.qualified_ids?.length ?? 0}/${state.qualification?.target ?? 0}</p><p class="mt-1 text-sm font-bold">${_htmlEsc(q?.question_text)}</p>${candidates.map(id=>`<div class="mt-3 border-t border-slate-100 pt-2"><div class="flex items-center justify-between gap-2 text-xs">${display(participants.get(String(id)))}<span>${submitted.has(String(id)) ? 'ส่งแล้ว' : 'รอคำตอบ'}</span></div>${inputMode === 'teacher_tablet' ? answerButtons(id,q,submitted.has(String(id))) : ''}</div>`).join('')}</div>`
      } else if (state.phase === 'battle') {
        body = (state.matches ?? []).map(match => {
          const ids = match.participant_ids ?? []
          const submitted = new Set(match.submitted_participant_ids ?? [])
          return `<article class="mt-3 rounded-xl bg-white p-3"><div class="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">${display(participants.get(String(ids[0])))} <span>${match.scores?.[ids[0]] ?? 0} : ${match.scores?.[ids[1]] ?? 0}</span> ${display(participants.get(String(ids[1])))}</div>${match.status === 'complete' ? `<p class="mt-2 text-xs font-semibold text-emerald-700">คู่จบแล้ว · ผู้ชนะ ${_htmlEsc(participants.get(String(match.winner_id))?.display_name ?? participants.get(String(match.winner_id))?.team_name ?? '')}</p>` : `<p class="mt-2 text-xs text-slate-500">${_htmlEsc(match.question?.question_text ?? '')} · ส่งแล้ว ${match.submission_count ?? 0}/2</p><div class="mt-2 flex flex-wrap gap-2"><button data-ab-action="extend" data-match-id="${_htmlEsc(match.id)}" data-seconds="15" class="rounded-lg border border-indigo-200 px-2 py-1 text-[10px] font-bold text-indigo-700">เพิ่มเวลาคู่นี้ 15 วินาที</button><button data-ab-action="cancel_question" data-match-id="${_htmlEsc(match.id)}" class="rounded-lg border border-red-200 px-2 py-1 text-[10px] font-bold text-red-700">ยกเลิกข้อคู่นี้</button></div>${inputMode === 'teacher_tablet' ? ids.map(id=>`<div class="mt-2 border-t border-slate-100 pt-2"><div class="text-xs">ตัวแทน ${display(participants.get(String(id)))}</div>${answerButtons(id,match.question,submitted.has(String(id)))}</div>`).join('') : ''}`}</article>`
        }).join('')
      } else if (state.status === 'lobby') {
        const entrants = state.participants ?? []
        const canStart = entrants.filter(p => state.mode === 'individual'
          ? Boolean(p.ready)
          : state.input_mode === 'teacher_tablet' || Boolean(p.representative_student_id)).length
        const startButton = byId('ab-start')
        if (startButton) startButton.disabled = canStart < 2
        const hint = byId('ab-lobby-hint')
        if (hint) hint.textContent = `พร้อมแข่งขัน ${canStart} ราย · ต้องมีอย่างน้อย 2 ราย (ระบบจะไม่นับคนที่ยังไม่ยืนยัน)`
        body = `<div class="rounded-xl bg-white p-3"><p class="text-xs font-bold text-slate-700">รายชื่อผู้เข้าแข่งขัน ${entrants.length} ราย · พร้อม ${canStart} ราย</p><div class="mt-2 max-h-64 space-y-1 overflow-y-auto">${entrants.map(p => {
          const ready = state.mode === 'individual' ? Boolean(p.ready)
            : state.input_mode === 'teacher_tablet' || Boolean(p.representative_student_id)
          const participantName = p.kind === 'team' ? p.team_name : p.display_name
          const detail = p.kind === 'team' && state.input_mode === 'student_devices'
            ? (p.representative_student_id ? `ตัวแทน ${p.representative_student_id}` : 'ยังไม่เลือกตัวแทน')
            : p.kind === 'team' ? `สมาชิก ${p.members?.length ?? 0} คน · ใช้ iPad ครู` : `เลขที่ ${p.seat_no ?? '-'}`
          return `<div class="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2 py-1.5 text-xs"><span class="truncate">${display(p)}<small class="ml-2 text-slate-500">${_htmlEsc(detail)}</small></span><strong class="shrink-0 ${ready ? 'text-emerald-700' : 'text-amber-700'}">${ready ? 'พร้อม' : 'รอ'}</strong></div>`
        }).join('')}</div></div>`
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
      const audit = (state.events ?? []).slice(-5).reverse().map(item => `<p>${_htmlEsc(({ pause:'ครูพักการแข่งขัน',resume:'ครูดำเนินการแข่งขันต่อ',extend:'ครูเพิ่มเวลา',cancel_question:'ครูยกเลิกข้อ' })[item.action] ?? item.action)} · ${_htmlEsc(new Date(item.at).toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit'}))}${item.seconds ? ` · +${_htmlEsc(item.seconds)} วินาที` : ''}${item.reason ? ` · ${_htmlEsc(item.reason)}` : ''}</p>`).join('')
      container.innerHTML = `<div class="flex items-center justify-between"><h3 class="font-bold text-slate-800">สถานะถ่ายทอดสด · ${_htmlEsc(state.status)}</h3><span class="text-[10px] text-slate-500">รอบ ${state.round_no ?? 0}</span></div>${controlBar}${body || '<p class="mt-3 text-xs text-slate-500">กำลังรอผู้เข้าแข่งขัน</p>'}${audit ? `<div class="mt-3 rounded-lg bg-white p-2 text-[10px] text-slate-500"><p class="mb-1 font-bold">บันทึกการควบคุมล่าสุด</p>${audit}</div>` : ''}`
      container.querySelectorAll('[data-ab-action]').forEach(button => button.addEventListener('click', async () => {
        const action = button.dataset.abAction
        const reason = action === 'cancel_question' ? prompt('เหตุผลที่ยกเลิกข้อนี้ (ไม่บังคับ)') : null
        if (action === 'cancel_question' && reason === null) return
        button.disabled = true
        try {
          await controlActiveBattleSession(sessionId, action, {
            matchId: button.dataset.matchId || null,
            seconds: button.dataset.seconds ? Number(button.dataset.seconds) : null,
            reason,
          })
          showToast(action === 'pause' ? 'พักการแข่งขันแล้ว' : action === 'resume' ? 'ดำเนินการแข่งขันต่อแล้ว' : action === 'extend' ? 'เพิ่มเวลาแล้ว' : 'เปลี่ยนข้อแล้ว', 'success')
          await render()
        } catch(error) {
          button.disabled = false
          showToast(getFriendlyErrorMessage(error), 'error')
        }
      }))
      const submitTablet = async (participantId, answer, button) => {
        button.disabled = true
        try {
          await submitActiveBattleTabletAnswer(sessionId, participantId, answer, tabletToken)
          showToast('รับคำตอบจาก iPad แล้ว', 'success')
          await render()
        } catch(error) { showToast(getFriendlyErrorMessage(error), 'error'); button.disabled = false }
      }
      container.querySelectorAll('.ab-tablet-answer').forEach(button => button.addEventListener('click', () => submitTablet(button.dataset.participant, Number(button.dataset.answer), button)))
      container.querySelectorAll('.ab-tablet-submit-number').forEach(button => button.addEventListener('click', () => {
        const input = container.querySelector(`.ab-tablet-number[data-participant="${button.dataset.participant}"]`)
        if (!input?.value.trim()) { showToast('กรุณาพิมพ์คำตอบก่อนส่ง', 'warning'); return }
        submitTablet(button.dataset.participant, Number(input.value), button)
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

function openBattleAIPromptGenerator({ subject = '', bankId = '', teacher, onImported } = {}) {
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
      <div class="flex flex-wrap gap-2"><button type="button" data-generate class="rounded-xl bg-violet-700 px-4 py-2.5 text-xs font-bold text-white">⚡ สร้าง Prompt</button><button type="button" data-copy hidden disabled class="rounded-xl border border-violet-200 bg-violet-50 px-4 py-2.5 text-xs font-bold text-violet-700 disabled:opacity-40">📋 คัดลอก Prompt</button><button type="button" data-import ${bankId ? '' : 'disabled'} class="rounded-xl border border-emerald-200 px-4 py-2.5 text-xs font-bold text-emerald-700 disabled:opacity-40">ตรวจ/นำ JSON เข้า ACTIVE BATTLE</button></div>
      <p data-status class="text-[11px] text-slate-500">กรอกเงื่อนไขแล้วกดสร้าง Prompt ก่อนคัดลอก</p>
      <textarea data-output readonly rows="14" class="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] leading-relaxed" placeholder="Prompt ที่สร้างจะแสดงตรงนี้"></textarea>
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
    const prompt = `คุณคือผู้เชี่ยวชาญด้านการออกแบบข้อสอบและการจัดการเรียนรู้ สร้างชุดคำถามสำหรับ ACTIVE BATTLE ในระบบ ปพ.5 ออนไลน์ PROMAX\n\nรายวิชา: ${values.subject}\nหัวข้อ: ${values.topic}\nระดับชั้น: ${values.grade}\nภาษา: ${values.language}\nจำนวนข้อ: ${rawCount}\nประเภทคำถามที่อนุญาต: ${types.join(', ')}\nการกระจายความยาก: ${values.difficulty || 'ผสมระดับความยาก'}\nเวลาต่อข้อ: ${rawTime} วินาที\nเงื่อนไขเพิ่มเติม: ${values.custom || 'ไม่มี'}\n\nข้อกำหนด:\n1. ส่ง JSON ที่ parse ได้เท่านั้น ห้ามใส่ Markdown fence หรือข้อความอื่น\n2. รูปแบบผลลัพธ์ต้องเป็น object ที่มี questions เป็น array จำนวน ${rawCount} ข้อ\n3. ใช้ type ได้เฉพาะ: ${types.join(', ')} และทุกข้อมี question, explanation, difficulty, category และ time_limit\n4. difficulty ต้องเป็น easy, normal, hard, expert หรือ legendary เท่านั้น\n5. single_choice ต้องมี options เป็น array ของ {id,text} จำนวน 2–6 ตัวเลือก และ correct_answer เป็นเลข index เริ่มจาก 0\n6. true_false ให้ใช้ options จริง/เท็จตามตัวอย่าง และ correct_answer เป็น boolean true หรือ false\n7. numeric ให้ correct_answer เป็น {"value": number, "tolerance": number} โดย tolerance ต้องไม่ติดลบ\n8. time_limit ต้องเป็นจำนวนเต็ม 3–180 วินาที ห้ามซ้ำโจทย์ และต้องตรวจเฉลย/คำอธิบายให้ถูกต้อง\n9. หากใช้ LaTeX ให้ใส่ question_latex และ escape backslash ให้ถูกต้องตาม JSON\n10. ห้ามใส่ข้อมูลส่วนบุคคลของนักเรียน\n\nตัวอย่างโครงสร้าง JSON ที่ระบบ ACTIVE BATTLE รองรับ:\n${JSON.stringify({ questions: examples }, null, 2)}`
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
    if (!bankId) { showToast('เลือกคลังคำถามก่อนนำ JSON กลับเข้าระบบ', 'warning'); return }
    close()
    openBattleJsonImport(teacher, bankId, onImported)
  })
}

function openBattleJsonImport(teacher, bankId, onImported) {
  if (!bankId) { showToast('เลือกคลังคำถามก่อนนำเข้า JSON', 'warning'); return }
  document.getElementById('ab-json-modal')?.remove()
  const modal = document.createElement('div')
  modal.id = 'ab-json-modal'
  modal.className = 'fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 sm:p-6'
  modal.innerHTML = `<section class="flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"><header class="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 class="font-extrabold text-slate-800">นำเข้าคำถาม ACTIVE BATTLE</h2><p class="mt-1 text-xs text-slate-500">รองรับ true_false, single_choice และ numeric · ตรวจและ Preview ก่อนบันทึก</p></div><button data-close class="rounded-lg px-3 py-2 text-slate-400 hover:bg-slate-100">✕</button></header><div class="flex-1 space-y-3 overflow-y-auto p-4 sm:p-5"><textarea data-json rows="10" class="w-full rounded-2xl border border-slate-200 p-3 font-mono text-xs leading-relaxed" placeholder='วาง JSON array หรือ object ที่มี "questions": [...]'></textarea><div class="flex flex-wrap gap-2"><button data-preview class="rounded-xl bg-violet-700 px-4 py-2.5 text-xs font-bold text-white">ตรวจ JSON และ Preview</button><button data-save disabled class="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white disabled:opacity-40">บันทึกคำถาม</button></div><div data-message class="hidden rounded-xl p-3 text-xs"></div><div data-preview-list class="space-y-2"></div></div></section>`
  document.body.appendChild(modal)
  const close = () => modal.remove()
  modal.querySelector('[data-close]').addEventListener('click', close)
  modal.addEventListener('click', event => { if (event.target === modal) close() })
  let normalized = null
  const message = (text, type = 'error') => {
    const node = modal.querySelector('[data-message]')
    node.className = `rounded-xl p-3 text-xs ${type === 'success' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'}`
    node.textContent = text
  }
  modal.querySelector('[data-preview]').addEventListener('click', () => {
    try {
      normalized = normalizeBattleQuestionJson(modal.querySelector('[data-json]').value)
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
    button.disabled = true; button.textContent = 'กำลังบันทึก...'
    try {
      const result = await importActiveBattleQuestionsJson(bankId, normalized)
      showToast(`บันทึกแล้ว ${result.imported} ข้อ`, 'success')
      close()
      await onImported?.()
    } catch(error) {
      button.disabled = false; button.textContent = 'บันทึกคำถาม'
      message(getFriendlyErrorMessage(error))
    }
  })
}

function normalizeBattleQuestionJson(raw) {
  let source = String(raw ?? '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')
  let parsed
  try { parsed = JSON.parse(source) } catch {
    const match = source.match(/\{[\s\S]*\}|\[[\s\S]*\]/)
    if (!match) throw new Error('ไม่พบ JSON ที่ถูกต้อง')
    try { parsed = JSON.parse(match[0]) } catch { throw new Error('JSON ไม่สมบูรณ์หรือถูกตัดกลางคัน') }
  }
  const rows = Array.isArray(parsed) ? parsed : parsed?.questions
  if (!Array.isArray(rows) || rows.length < 1 || rows.length > 500) throw new Error('ต้องมีคำถามตั้งแต่ 1 ถึง 500 ข้อ')
  return rows.map((item,index) => {
    const number = index + 1
    if (!item || typeof item !== 'object' || Array.isArray(item)) throw new Error(`ข้อ ${number}: ต้องเป็น object`)
    const question_text = String(item.question ?? item.question_text ?? '').trim()
    if (!question_text || question_text.length > 10000) throw new Error(`ข้อ ${number}: ไม่มีข้อความโจทย์หรือยาวเกินกำหนด`)
    const type = String(item.type ?? 'single_choice').toLowerCase()
    if (!['true_false','single_choice','numeric'].includes(type)) throw new Error(`ข้อ ${number}: รองรับ true_false, single_choice และ numeric ในรุ่นนี้`)
    const difficulty = String(item.difficulty ?? 'ปานกลาง')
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
    if (!Array.isArray(rawOptions) || rawOptions.length < 2 || rawOptions.length > 6) throw new Error(`ข้อ ${number}: ต้องมีตัวเลือก 2 ถึง 6 ข้อ`)
    const options = rawOptions.map((option, optionIndex) => {
      const text = typeof option === 'string' ? option.trim() : String(option?.text ?? option?.label ?? '').trim()
      if (!text) throw new Error(`ข้อ ${number}: ตัวเลือก ${optionIndex+1} ว่าง`)
      return { id: typeof option === 'object' && option?.id != null ? String(option.id) : String(optionIndex), text }
    })
    const rawAnswer = item.correct_answer ?? item.answer ?? item.correct_choice_index
    let correct_answer
    if (type === 'true_false' && typeof rawAnswer === 'boolean') correct_answer = rawAnswer ? 0 : 1
    else if (Number.isInteger(Number(rawAnswer)) && String(rawAnswer).trim() !== '') correct_answer = Number(rawAnswer)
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
        if (texts.length < 2 || texts.length > 6) throw new Error('ต้องมีตัวเลือก 2 ถึง 6 ข้อ')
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
