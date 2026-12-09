import {
  listActiveBattlesForStudent, getActiveBattleState,
  setActiveBattleReady, setActiveBattleDisplayName,
  renameActiveBattleTeam, getActiveBattlePracticeQuestion,
  submitActiveBattlePracticeAnswer, submitActiveBattleAnswer,
  subscribeActiveBattleSession, unsubscribeActiveBattleSession,
} from './api.js'
import { showToast, getFriendlyErrorMessage } from './ui.js'
import { loadKaTeX, renderMathIn } from './katex-loader.js'

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
let refreshTimer = null
let countdownTimer = null
let refreshChannels = []
export function cleanupStudentActiveBattle() {
  clearInterval(refreshTimer)
  clearInterval(countdownTimer)
  refreshTimer = null
  countdownTimer = null
  refreshChannels.forEach(channel => unsubscribeActiveBattleSession(channel).catch(() => {}))
  refreshChannels = []
}

export async function renderStudentActiveBattle(student) {
  cleanupStudentActiveBattle()
  const root = document.getElementById('stu-content')
  if (!root || !student?.id) return
  root.innerHTML = '<div class="p-8 text-center text-sm text-gray-400">กำลังค้นหาการแข่งขัน...</div>'
  const deviceToken = getDeviceToken(student.id)
  const renderedVersions = new Map()
  try {
    const sessions = await listActiveBattlesForStudent()
    if (!sessions.length) {
      root.innerHTML = `<section class="m-4 rounded-3xl border border-slate-700 bg-slate-950 p-8 text-center text-white shadow-[0_18px_40px_rgba(2,6,23,0.24)]"><div class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-300/40 bg-amber-300/10 text-amber-200"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="h-8 w-8" stroke="currentColor" stroke-width="1.7"><path d="M7 4h10v4a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4M12 13v4m-4 3h8m-7-3h6" stroke-linecap="round" stroke-linejoin="round"/></svg></div><h2 class="mt-4 text-xl font-black">ACTIVE BATTLE</h2><p class="mt-2 text-sm text-indigo-100">ยังไม่มีการแข่งขันที่เปิดสำหรับห้องของคุณ</p></section>`
      return
    }
    root.innerHTML = `<div class="mx-auto max-w-5xl space-y-4 p-3 sm:p-5"><header class="relative overflow-hidden rounded-3xl border border-indigo-300/20 bg-slate-950 px-5 py-6 text-white shadow-[0_18px_40px_rgba(2,6,23,0.28)] sm:px-8 sm:py-8">
        <div class="flex items-center gap-4"><div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-300/40 bg-amber-300/10 text-amber-200">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="h-7 w-7" stroke="currentColor" stroke-width="1.7"><path d="M7 4h10v4a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4M12 13v4m-4 3h8m-7-3h6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div><div><h2 class="text-2xl font-black tracking-tight sm:text-3xl">ACTIVE BATTLE</h2><p class="mt-1 text-sm font-medium text-indigo-100">สนามแข่งขันประจำห้อง</p></div></div>
      </header><p class="-mt-1 px-1 text-xs font-semibold text-indigo-100">เลือกสนามที่ต้องการเปิด · เปิดดูได้ทีละรายการ</p>${sessions.map((s,i)=>`
      <details data-session-card="${i}" class="group overflow-hidden rounded-3xl border border-slate-700 bg-slate-950 text-white shadow-[0_16px_36px_rgba(2,6,23,0.2)] open:border-indigo-300/50 open:shadow-[0_18px_42px_rgba(79,70,229,.18)]">
        <summary class="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 marker:hidden sm:px-6"><div class="min-w-0"><h3 class="truncate text-base font-extrabold text-white sm:text-lg">${esc(s.display_name || s.subject_name || 'การแข่งขันในห้อง')}</h3><p class="mt-1 truncate text-xs text-indigo-200">${esc(s.class_name)} · ${s.mode === 'team' ? 'แข่งเป็นทีม' : 'แข่งเดี่ยว'}</p></div><div class="flex shrink-0 items-center gap-2"><span data-session-status="${i}" class="rounded-full border border-indigo-200/20 bg-indigo-300/10 px-3 py-1.5 text-[10px] font-bold text-indigo-100">${esc(statusLabel(s.status))}</span><span aria-hidden="true" class="text-indigo-200 transition-transform group-open:rotate-180">⌄</span></div></summary>
        <div id="ab-detail-${i}" class="space-y-3 px-4 py-4 text-sm text-slate-200 sm:px-6 sm:py-5">กำลังโหลดสถานะการแข่งขัน...</div>
        <div data-session-actions="${i}" class="flex flex-wrap gap-2 border-t border-white/10 px-4 py-4 sm:px-6">
          ${s.participant_kind === 'team' ? `<button class="ab-rename rounded-xl border border-slate-600 bg-slate-900 px-3 py-2.5 text-xs font-bold text-slate-100 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300" data-index="${i}">ตั้งชื่อทีม</button><button class="ab-represent rounded-xl bg-amber-300 px-3 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" data-index="${i}">ใช้เครื่องนี้เป็นตัวแทนทีม</button>` : `<button class="ab-display-name rounded-xl border border-slate-600 bg-slate-900 px-3 py-2.5 text-xs font-bold text-slate-100 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300" data-index="${i}">ตั้งชื่อที่แสดง</button><button class="ab-ready rounded-xl bg-emerald-400 px-3 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" data-index="${i}">ยืนยันพร้อมแข่งจากเครื่องนี้</button>`}
        </div>
      </details>`).join('')}</div>`
    let refreshInFlight = false
    const practiceBusy = new Set()
    const refresh = async () => {
      if (refreshInFlight) return
      refreshInFlight = true
      try {
      for (let i=0;i<sessions.length;i++) {
        const s = sessions[i]
        try {
          if (!root.querySelector(`[data-session-card="${i}"]`)?.open) continue
          const state = await getActiveBattleState(s.session_id)
          const me = state?.participants?.find(p => p.id === s.participant_id)
          const holder = document.getElementById(`ab-detail-${i}`)
          if (!holder) return
          if (!state || !me) { holder.textContent = 'การแข่งขันนี้สิ้นสุดหรือถูกปิดแล้ว'; continue }
          const statusBadge = root.querySelector(`[data-session-status="${i}"]`)
          if (statusBadge) statusBadge.textContent = statusLabel(state.status)
          root.querySelector(`[data-session-actions="${i}"]`)?.classList.toggle('hidden', state.status !== 'lobby')
          if (practiceBusy.has(s.session_id)) continue
          if (renderedVersions.get(s.session_id) === state.state_version) continue
          renderedVersions.set(s.session_id, state.state_version)
          const memberList = (me.members ?? []).map(m => {
            const name = me.kind === 'individual' ? me.display_name || m.full_name : m.display_name || m.full_name
            return `<span class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-100">${studentPortrait(m, name, 'h-7 w-7')}<span>${esc(name)} · เลขที่ ${esc(m.seat_no ?? '-')}</span></span>`
          }).join(' ')
          const rep = me.representative_student_id ? `ตัวแทน: ${me.representative_student_id === student.id ? 'คุณ' : (me.members?.find(m=>m.id===me.representative_student_id)?.display_name ?? 'สมาชิกในทีม')}` : 'ยังไม่ได้เลือกตัวแทน'
          const question = state.phase === 'qualifying' ? state.current_question : state.my_match?.question
          const isRepresentative = s.participant_kind !== 'team' || Number(me.representative_student_id) === Number(student.id)
          const canAnswer = Boolean(state.my_can_answer && isRepresentative && s.input_mode === 'student_devices')
          const participantId = String(state.my_participant_id ?? s.participant_id)
          const opponentId = state.my_match?.participant_ids?.map(String).find(id => id !== participantId)
          const opponent = state.participants?.find(p => String(p.id) === opponentId)
          const ownName = me.kind === 'team' ? (me.team_name || me.display_name || 'ทีมของคุณ') : (me.display_name || me.members?.[0]?.full_name || 'ผู้แข่งขัน')
          const opponentName = opponent ? (opponent.team_name || opponent.display_name || opponent.members?.[0]?.full_name || 'คู่แข่งขัน') : 'คู่แข่งขัน'
          const answerStatus = state.my_answer_submitted ? '<div role="status" aria-live="polite" class="mt-4 flex items-start gap-3 rounded-2xl border border-emerald-300/40 bg-emerald-300/10 p-4 text-emerald-100"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="mt-0.5 h-6 w-6 shrink-0" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6" stroke-linecap="round" stroke-linejoin="round"/></svg><div><p class="font-extrabold">ส่งคำตอบแล้ว</p><p class="mt-1 text-xs text-emerald-100/80">คำตอบถูกล็อกเรียบร้อย · รอผลจากคู่แข่งขัน</p></div></div>'
            : !isRepresentative && s.participant_kind === 'team' ? '<p class="mt-4 rounded-xl border border-slate-600 bg-slate-900 px-3 py-2.5 text-xs font-semibold text-slate-200">กำลังชมการแข่งขัน · ตัวแทนทีมเป็นผู้ส่งคำตอบ</p>'
            : s.input_mode === 'teacher_tablet' ? '<p class="mt-4 rounded-xl border border-slate-600 bg-slate-900 px-3 py-2.5 text-xs font-semibold text-slate-200">ตัวแทนทีมตอบจาก iPad ของครู</p>'
            : canAnswer ? '<p class="mt-4 text-xs font-semibold text-indigo-100">เลือกคำตอบเพื่อส่งเข้าการแข่งขัน</p>'
            : ''
          const pendingMatch = state.phase === 'battle' && state.my_match?.status === 'pending'
            ? '<p class="mt-3 rounded-xl border border-violet-200/30 bg-violet-300/10 p-3 text-xs font-semibold text-violet-100">คู่ของคุณรอคิวบน iPad ครู · ยังไม่เริ่มนับเวลา</p>' : ''
          const deadline = state.phase === 'qualifying' ? state.qualification?.deadline_at : state.my_match?.deadline_at
          const opponentPanel = state.phase === 'battle' && state.my_match ? `<section aria-label="คู่แข่งขันของคุณ" class="rounded-2xl border border-indigo-200/25 bg-slate-900 px-3 py-4 sm:px-5">
            <div class="mb-3 flex items-center justify-between gap-3"><p class="text-xs font-bold uppercase tracking-[0.12em] text-indigo-100">คู่แข่งขัน · รอบ ${esc(state.round_no ?? 1)}</p><span class="rounded-full border border-indigo-200/20 bg-slate-950/80 px-2.5 py-1 text-[10px] font-bold text-indigo-100">${state.my_match.status === 'open' ? 'กำลังแข่ง' : state.my_match.status === 'complete' ? 'จบคู่แล้ว' : 'รอแข่ง'}</span></div>
            <div class="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1.5 sm:gap-4"><div class="flex min-w-0 flex-col items-start text-left">${studentPortrait(me, ownName, 'h-14 w-14 sm:h-20 sm:w-20')}<p class="mt-2 max-w-full truncate text-xs font-extrabold text-white sm:text-base">${esc(ownName)}</p><p class="mt-1 text-[10px] font-semibold text-indigo-200">${me.kind === 'team' ? 'ทีมของคุณ' : 'คุณ'}</p></div><div class="flex min-w-[72px] flex-col items-center gap-2 sm:min-w-[128px]"><p class="text-[9px] font-extrabold uppercase tracking-[0.14em] text-indigo-200">คะแนน</p><strong class="flex items-center gap-1 rounded-2xl border border-amber-200/50 bg-slate-950 px-2.5 py-2 text-2xl font-black tabular-nums text-amber-200 shadow-[0_10px_26px_rgba(0,0,0,.26)] sm:gap-3 sm:px-5 sm:py-3 sm:text-4xl"><span>${esc(state.my_match.scores?.[participantId] ?? 0)}</span><span class="text-amber-100/50">:</span><span>${esc(state.my_match.scores?.[opponentId] ?? 0)}</span></strong><span aria-label="พบกับ" class="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-black tracking-widest text-slate-200">VS</span></div><div class="flex min-w-0 flex-col items-end text-right">${opponent ? studentPortrait(opponent, opponentName, 'h-14 w-14 sm:h-20 sm:w-20') : studentPortrait(null, opponentName, 'h-14 w-14 sm:h-20 sm:w-20')}<p class="mt-2 max-w-full truncate text-xs font-extrabold text-white sm:text-base">${esc(opponentName)}</p><p class="mt-1 text-[10px] font-semibold text-indigo-200">${opponent?.kind === 'team' ? 'คู่แข่ง' : opponent ? 'คู่แข่งขัน' : 'กำลังจัดคู่'}</p></div></div>
          </section>` : state.phase === 'qualifying' ? '<section class="rounded-2xl border border-amber-200/30 bg-amber-200/10 p-4 text-sm font-semibold text-amber-100">รอบคัดเลือก · ตอบให้ถูกและเร็วเพื่อผ่านเข้าสู่สายแข่งขัน</section>' : ''
          let outcomeHTML = ''
          if (me.eliminated) outcomeHTML = '<section role="status" aria-live="polite" class="rounded-2xl border border-rose-300/40 bg-rose-300/10 p-4"><p class="text-lg font-black text-rose-100">ตกรอบการแข่งขันแล้ว</p><p class="mt-1 text-xs text-rose-100/80">การแข่งขันของคุณจบลงแล้ว แต่ยังฝึกต่อใน Practice Zone ได้</p></section>'
          else if (state.status === 'completed') outcomeHTML = `<section role="status" aria-live="polite" class="rounded-2xl border border-amber-200/40 bg-amber-200/10 p-4"><p class="text-lg font-black text-amber-100">${String(state.winner_id) === participantId ? 'คุณคือแชมป์ ACTIVE BATTLE!' : 'การแข่งขันจบแล้ว'}</p><p class="mt-1 text-xs text-amber-100/80">${String(state.winner_id) === participantId ? 'ยินดีด้วย คุณชนะการแข่งขันในห้องนี้' : `ผู้ชนะ: ${esc(participantsName(state, state.winner_id))}`}</p></section>`
          else if (state.phase === 'qualifying' && me.qualified) outcomeHTML = '<section role="status" aria-live="polite" class="rounded-2xl border border-emerald-300/40 bg-emerald-300/10 p-4"><p class="text-lg font-black text-emerald-100">ผ่านเข้ารอบ Battle แล้ว</p><p class="mt-1 text-xs text-emerald-100/80">รอระบบจัดคู่แข่งขันของคุณ</p></section>'
          else if (state.phase === 'battle' && me.qualified && Number(state.round_no) === 1 && state.my_match?.status !== 'complete') outcomeHTML = '<section role="status" aria-live="polite" class="rounded-2xl border border-emerald-300/40 bg-emerald-300/10 p-4"><p class="text-lg font-black text-emerald-100">ผ่านเข้ารอบ Battle แล้ว</p><p class="mt-1 text-xs text-emerald-100/80">กำลังแข่งขันในรอบที่ 1</p></section>'
          else if (state.phase === 'battle' && Number(state.round_no) > 1 && state.my_match?.status !== 'complete') outcomeHTML = `<section role="status" aria-live="polite" class="rounded-2xl border border-emerald-300/40 bg-emerald-300/10 p-4"><p class="text-lg font-black text-emerald-100">ผ่านเข้ารอบแล้ว · รอบ ${esc(state.round_no)}</p><p class="mt-1 text-xs text-emerald-100/80">${state.my_match?.status === 'pending' ? 'รอคู่ของคุณเริ่มแข่งขัน' : 'การแข่งขันรอบถัดไปเริ่มแล้ว'}</p></section>`
          else if (state.phase === 'battle' && state.my_match?.status === 'complete' && String(state.my_match.winner_id) === participantId) outcomeHTML = '<section role="status" aria-live="polite" class="rounded-2xl border border-emerald-300/40 bg-emerald-300/10 p-4"><p class="text-lg font-black text-emerald-100">ชนะคู่แข่งขันนี้แล้ว</p><p class="mt-1 text-xs text-emerald-100/80">รอผลการแข่งขันคู่อื่นเพื่อจัดรอบถัดไป</p></section>'
          const trueFalseQuestion = question?.type === 'true_false' && question.choices?.length === 2
          const questionHTML = question && ['qualifying','battle'].includes(state.status) && !me.eliminated
            ? `<section class="rounded-2xl border border-indigo-200/25 bg-[#111b31] p-4 sm:p-6"><div class="flex flex-wrap items-center justify-between gap-3"><p class="text-xs font-extrabold text-indigo-100">${state.phase === 'qualifying' ? 'รอบคัดเลือก' : `คำถามรอบ ${esc(state.round_no ?? 1)}`}</p><span role="timer" aria-live="off" class="ab-countdown rounded-xl border border-amber-200/40 bg-amber-200/10 px-3 py-2 text-lg font-black tabular-nums text-amber-100" data-deadline="${esc(deadline ?? '')}"></span></div><h4 class="mt-4 text-lg font-extrabold leading-relaxed text-white sm:text-2xl">${esc(question.question_text)}</h4>${question.question_latex ? `<p class="ab-question-math mt-3 overflow-x-auto text-center text-xl text-white" dir="ltr">\(${esc(question.question_latex)}\)</p>` : ''}${state.my_answer_submitted ? '' : trueFalseQuestion ? `<div class="mt-5 grid grid-cols-2 gap-3"><button class="ab-live-answer min-h-24 rounded-2xl border border-emerald-300/45 bg-emerald-400 px-3 py-5 text-lg font-black text-emerald-950 shadow-[0_12px_28px_rgba(16,185,129,.2)] transition hover:scale-[1.025] hover:bg-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-55" data-index="${i}" data-answer="0" ${canAnswer ? '' : 'disabled'}>จริง</button><button class="ab-live-answer min-h-24 rounded-2xl border border-rose-300/45 bg-rose-500 px-3 py-5 text-lg font-black text-white shadow-[0_12px_28px_rgba(244,63,94,.18)] transition hover:scale-[1.025] hover:bg-rose-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-55" data-index="${i}" data-answer="1" ${canAnswer ? '' : 'disabled'}>เท็จ</button></div>` : question.choices?.length ? `<div class="mt-5 grid gap-3 sm:grid-cols-2">${question.choices.map((choice,choiceIndex)=>`<button class="ab-live-answer flex min-h-16 items-center gap-3 rounded-2xl border border-slate-600 bg-slate-950 px-4 py-4 text-left text-sm font-bold text-white transition hover:border-amber-200/70 hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300 disabled:cursor-not-allowed disabled:border-slate-700 disabled:bg-slate-900 disabled:text-slate-400 disabled:opacity-70" data-index="${i}" data-answer="${choiceIndex}" ${canAnswer ? '' : 'disabled'}><span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-200/30 bg-indigo-200/10 text-xs font-black text-indigo-100">${String.fromCharCode(65 + choiceIndex)}</span><span>${esc(choice)}</span></button>`).join('')}</div>` : question.type === 'numeric' ? `<div class="mt-5 flex flex-col gap-3 sm:flex-row"><input class="ab-live-numeric min-h-14 min-w-0 flex-1 rounded-2xl border border-slate-600 bg-slate-950 px-4 py-3 text-lg font-bold text-white placeholder:text-slate-400 focus:border-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-200/30 disabled:cursor-not-allowed disabled:text-slate-400" type="number" inputmode="decimal" data-index="${i}" placeholder="พิมพ์คำตอบตัวเลข" ${canAnswer ? '' : 'disabled'}><button class="ab-live-submit-numeric min-h-14 rounded-2xl bg-amber-300 px-6 py-3 text-sm font-black text-slate-950 transition hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-300" data-index="${i}" ${canAnswer ? '' : 'disabled'}>ส่งคำตอบ</button></div>` : ''}${answerStatus}</section>`
            : ''
          const lastHistory = state.my_match?.history?.at?.(-1)
          const resultHTML = lastHistory ? `<details class="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-xs text-slate-200"><summary class="cursor-pointer font-semibold">ดูผลคำถามก่อนหน้า</summary><p class="mt-2">${lastHistory.result?.winner_id ? `ผู้ได้คะแนน ${esc(participantsName(state, lastHistory.result.winner_id))}` : 'ข้อนี้ไม่มีผู้ได้คะแนน'}${lastHistory.question ? `<br>เฉลย: ${esc(answerLabel(lastHistory.question))}` : ''}${lastHistory.question?.explanation ? `<br>${esc(lastHistory.question.explanation)}` : ''}</p></details>` : ''
          const practiceHTML = me.eliminated ? `<section class="rounded-2xl border border-amber-200/35 bg-amber-200/10 p-4"><div class="flex flex-wrap items-center justify-between gap-3"><div><h4 class="font-extrabold text-amber-100">Practice Zone</h4><p class="mt-1 text-xs text-amber-100/80">ฝึกตอบข้ออื่นต่อได้ โดยไม่กระทบผลการแข่งขัน</p></div><button class="ab-practice-load rounded-xl bg-amber-300 px-4 py-2.5 text-xs font-black text-slate-950 hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" data-index="${i}">ลองข้อถัดไป</button></div><div class="ab-practice-content mt-3" data-index="${i}"></div></section>` : ''
          const lobbyHTML = state.status === 'lobby' ? `<p class="rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-sm font-semibold text-indigo-100">${s.participant_kind === 'team' ? esc(me.team_name || me.display_name) + ' · ' + esc(rep) : (me.ready ? 'ยืนยันพร้อมแข่งขันแล้ว' : 'กดยืนยันพร้อมเมื่อพร้อมลงสนาม')}</p>` : ''
          holder.innerHTML = `${memberList ? `<div class="flex flex-wrap gap-2">${memberList}</div>` : ''}${lobbyHTML}${outcomeHTML}${opponentPanel}${pendingMatch}${questionHTML}${!questionHTML && state.phase === 'battle' && !me.eliminated && state.status !== 'completed' ? '<p class="rounded-xl border border-slate-700 bg-slate-900 p-3 text-xs font-semibold text-slate-200">กำลังเตรียมคำถามการแข่งขัน...</p>' : ''}${resultHTML}${practiceHTML}`
          if (question?.question_latex && holder.querySelector('.ab-question-math')) loadKaTeX().then(() => renderMathIn(holder)).catch(() => {})
          const sendLiveAnswer = async (answer, button) => {
            button.disabled = true
            try {
              await submitActiveBattleAnswer(s.session_id, s.participant_id, question?.id, answer, deviceToken)
              showToast('รับคำตอบแล้ว · ล็อกคำตอบไว้เรียบร้อย', 'success')
              await refresh()
            } catch(error) {
              button.disabled = false
              showToast(getFriendlyErrorMessage(error), 'error')
            }
          }
          holder.querySelectorAll('.ab-live-answer').forEach(button => button.addEventListener('click', () => sendLiveAnswer(Number(button.dataset.answer), button)))
          holder.querySelector('.ab-live-submit-numeric')?.addEventListener('click', event => {
            const input = holder.querySelector('.ab-live-numeric')
            if (!input?.value.trim()) { showToast('กรุณาพิมพ์คำตอบก่อนส่ง', 'warning'); return }
            sendLiveAnswer(Number(input.value), event.currentTarget)
          })
          holder.querySelector('.ab-practice-load')?.addEventListener('click', async event => {
            const target = holder.querySelector('.ab-practice-content')
            const button = event.currentTarget
            button.disabled = true; button.textContent = 'กำลังโหลด...'
            practiceBusy.add(s.session_id)
            try {
              const practice = await getActiveBattlePracticeQuestion(s.session_id)
              if (practice?.state_version != null) renderedVersions.set(s.session_id, practice.state_version)
              practiceBusy.delete(s.session_id)
              if (!practice?.available) {
                target.innerHTML = `<p class="text-sm font-semibold text-amber-100">${esc(practice?.message ?? (practice?.finished ? `ฝึกครบแล้ว ${practice.correct ?? 0}/${practice.answered ?? 0} ข้อ` : 'ไม่มีโจทย์ฝึก'))}</p>`
                button.remove()
                return
              }
              const q = practice.question
              const practiceControls = q.choices?.length
                ? `<div class="mt-3 grid gap-2 sm:grid-cols-2">${q.choices.map((choice, choiceIndex) => `<button class="ab-practice-answer flex min-h-12 items-center gap-2 rounded-xl border border-amber-200/30 bg-slate-950 px-3 py-2 text-left text-sm font-semibold text-amber-50 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-200" data-answer="${choiceIndex}"><span class="font-black text-amber-200">${String.fromCharCode(65 + choiceIndex)}.</span>${esc(choice)}</button>`).join('')}</div>`
                : q.type === 'numeric' ? `<div class="mt-3 flex flex-col gap-2 sm:flex-row"><input class="ab-practice-number min-h-12 min-w-0 flex-1 rounded-xl border border-amber-200/30 bg-slate-950 px-3 py-2 text-base text-white placeholder:text-slate-400" type="number" inputmode="decimal" placeholder="พิมพ์คำตอบ"><button class="ab-practice-submit-number rounded-xl bg-amber-300 px-4 py-2 text-xs font-extrabold text-slate-950">ส่งคำตอบ</button></div>`
                  : '<p class="mt-2 text-xs text-amber-100">ชนิดคำถามนี้ยังไม่รองรับใน Practice Zone</p>'
              target.innerHTML = `<p class="text-sm font-bold text-white">${esc(q.question_text)}</p>${q.question_latex ? `<p class="ab-question-math mt-2 overflow-x-auto text-center text-lg text-white" dir="ltr">\(${esc(q.question_latex)}\)</p>` : ''}${practiceControls}<p class="mt-3 text-xs font-semibold text-amber-100">ฝึกถูก ${practice.score ?? 0} · ตอบแล้ว ${practice.answered ?? 0}</p>`
              if (q.question_latex && target.querySelector('.ab-question-math')) loadKaTeX().then(() => renderMathIn(target)).catch(() => {})
              const sendPracticeAnswer = async (answer, control) => {
                target.querySelectorAll('button,input').forEach(element => { element.disabled = true })
                practiceBusy.add(s.session_id)
                try {
                  const result = await submitActiveBattlePracticeAnswer(s.session_id, answer)
                  if (result?.state_version != null) renderedVersions.set(s.session_id, result.state_version)
                  practiceBusy.delete(s.session_id)
                  const correctChoice = q.choices?.length && Number.isInteger(Number(result.answer))
                    ? q.choices?.[Number(result.answer)]
                    : result.answer?.value ?? result.answer
                  target.insertAdjacentHTML('beforeend', `<p role="status" aria-live="polite" class="mt-3 rounded-xl ${result.correct ? 'border border-emerald-300/40 bg-emerald-300/10 text-emerald-100' : 'border border-rose-300/40 bg-rose-300/10 text-rose-100'} p-3 text-sm font-semibold">${result.correct ? 'ตอบถูก!' : 'ยังไม่ถูก'} · คะแนนฝึก ${result.score ?? 0}${correctChoice != null ? `<br>เฉลย: ${esc(correctChoice)}` : ''}${result.explanation ? `<br>${esc(result.explanation)}` : ''}</p>`)
                  button.disabled = false; button.textContent = 'ลองข้อถัดไป'
                } catch(error) {
                  practiceBusy.delete(s.session_id)
                  showToast(getFriendlyErrorMessage(error),'error')
                  target.querySelectorAll('button,input').forEach(element => { element.disabled = false })
                  control?.focus?.()
                }
              }
              target.querySelectorAll('.ab-practice-answer').forEach(answerButton => answerButton.addEventListener('click', () => sendPracticeAnswer(Number(answerButton.dataset.answer), answerButton)))
              target.querySelector('.ab-practice-submit-number')?.addEventListener('click', event => {
                const input = target.querySelector('.ab-practice-number')
                if (!input?.value.trim()) { showToast('กรุณาพิมพ์คำตอบก่อนส่ง', 'warning'); return }
                sendPracticeAnswer(Number(input.value), event.currentTarget)
              })
            } catch(error) {
              practiceBusy.delete(s.session_id)
              target.textContent = getFriendlyErrorMessage(error)
              button.disabled = false; button.textContent = 'ลองใหม่'
            }
          })
        } catch { /* transient reconnect; poll will retry */ }
      }
      } finally {
        refreshInFlight = false
      }
    }
    await refresh()
    root.querySelectorAll('[data-session-card]').forEach(card => card.addEventListener('toggle', () => {
      if (card.open) {
        root.querySelectorAll('[data-session-card]').forEach(other => { if (other !== card) other.open = false })
        const selected = sessions[Number(card.dataset.sessionCard)]
        refreshChannels.forEach(channel => unsubscribeActiveBattleSession(channel).catch(() => {}))
        refreshChannels = selected ? [subscribeActiveBattleSession(selected.session_id, refresh)] : []
        refresh()
      } else if (![...root.querySelectorAll('[data-session-card]')].some(item => item.open)) {
        refreshChannels.forEach(channel => unsubscribeActiveBattleSession(channel).catch(() => {}))
        refreshChannels = []
      }
    }))
    refreshTimer = setInterval(refresh, 10000)
    countdownTimer = setInterval(() => {
      root.querySelectorAll('.ab-countdown').forEach(el => {
        const remaining = Math.max(0, Math.ceil((Date.parse(el.dataset.deadline) - Date.now()) / 1000))
        el.textContent = `${remaining} วินาที`
        el.classList.toggle('animate-pulse', remaining <= 5)
        el.classList.toggle('border-rose-300/60', remaining <= 5)
        el.classList.toggle('text-rose-100', remaining <= 5)
      })
    }, 500)
    window._cleanupStudentActiveBattle = cleanupStudentActiveBattle
    root.querySelectorAll('.ab-display-name').forEach(btn => btn.addEventListener('click', async () => {
      const s=sessions[Number(btn.dataset.index)], name=prompt('ชื่อที่ต้องการให้แสดงระหว่างแข่งขัน')
      if (name == null) return
      try { await setActiveBattleDisplayName(s.session_id,s.participant_id,name.trim()); showToast('บันทึกชื่อที่แสดงแล้ว','success'); await refresh() }
      catch(error) { showToast(getFriendlyErrorMessage(error),'error') }
    }))
    root.querySelectorAll('.ab-rename').forEach(btn => btn.addEventListener('click', async () => {
      const s=sessions[Number(btn.dataset.index)], name=prompt('ชื่อทีม (1 ถึง 32 ตัวอักษร)')
      if (name == null) return
      try { await renameActiveBattleTeam(s.session_id,s.participant_id,name.trim()); showToast('เปลี่ยนชื่อทีมแล้ว','success'); await refresh() }
      catch(error) { showToast(getFriendlyErrorMessage(error),'error') }
    }))
    root.querySelectorAll('.ab-represent').forEach(btn => btn.addEventListener('click', async () => {
      const s=sessions[Number(btn.dataset.index)]
      try { await claimTeamRepresentative(s.session_id,s.participant_id,deviceToken); showToast('อุปกรณ์นี้เป็นตัวแทนทีมแล้ว','success'); await refresh() }
      catch(error) { showToast(getFriendlyErrorMessage(error),'error') }
    }))
    root.querySelectorAll('.ab-ready').forEach(btn => btn.addEventListener('click', async () => {
      const s=sessions[Number(btn.dataset.index)]
      try { await setActiveBattleReady(s.session_id,s.participant_id,true,deviceToken); showToast('ยืนยันพร้อมแข่งขันแล้ว','success'); await refresh() }
      catch(error) { showToast(getFriendlyErrorMessage(error),'error') }
    }))
  } catch (error) {
    root.innerHTML = `<section class="m-4 rounded-3xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">โหลด ACTIVE BATTLE ไม่สำเร็จ: ${esc(getFriendlyErrorMessage(error))}</section>`
  }
}

function studentPortrait(participant, name, sizeClass) {
  const member = participant?.members?.find(item => item.image_url) ?? participant?.members?.[0] ?? participant
  const image = member?.image_url
  if (image) return `<img src="${esc(image)}" alt="" class="${sizeClass} rounded-full border-2 border-amber-200/60 bg-slate-800 object-cover shadow-md" loading="lazy">`
  const initial = String(name ?? '?').trim().slice(0, 1).toUpperCase() || '?'
  return `<span aria-hidden="true" class="${sizeClass} inline-flex items-center justify-center rounded-full border-2 border-amber-200/60 bg-indigo-950 text-lg font-black text-amber-100 shadow-md">${esc(initial)}</span>`
}

function participantsName(state, participantId) {
  const participant = state.participants?.find(p => String(p.id) === String(participantId))
  return participant?.team_name ?? participant?.display_name ?? 'ผู้แข่งขัน'
}

function answerLabel(question) {
  const answer = question?.answer
  if (question?.type === 'single_choice' && Number.isInteger(Number(answer))) {
    return question.choices?.[Number(answer)] ?? answer
  }
  return typeof answer === 'object' ? JSON.stringify(answer) : String(answer ?? '')
}

function getDeviceToken(studentId) {
  const key = `pp5_active_battle_device_${studentId}`
  try {
    let token = localStorage.getItem(key)
    if (!token) { token = crypto.randomUUID(); localStorage.setItem(key, token) }
    return token
  } catch { return crypto.randomUUID() }
}

function statusLabel(status) {
  return ({ lobby: 'รอเริ่ม', qualifying: 'รอบคัดเลือก', battle: 'กำลังแข่ง', paused: 'พักการแข่งขัน', completed: 'จบการแข่งขัน' })[status] ?? status
}

async function claimTeamRepresentative(sessionId, participantId, deviceToken) {
  const { supabase } = await import('./supabase.js')
  const { error } = await supabase.rpc('active_battle_claim_representative', {
    p_session_id: sessionId, p_participant_id: participantId, p_device_token: deviceToken,
  })
  if (error) throw error
}
