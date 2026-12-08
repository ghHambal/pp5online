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
      root.innerHTML = `<section class="m-4 rounded-3xl bg-white p-7 text-center shadow-sm"><div class="text-5xl">⚔️</div><h2 class="mt-3 text-lg font-extrabold text-slate-800">ACTIVE BATTLE</h2><p class="mt-2 text-sm text-slate-500">ยังไม่มีการแข่งขันที่เปิดสำหรับห้องของคุณ</p></section>`
      return
    }
    root.innerHTML = `<div class="space-y-4 p-4"><header class="rounded-3xl bg-gradient-to-r from-indigo-700 to-violet-600 p-5 text-white"><p class="text-xs text-indigo-100">แข่งขันในชั้นเรียน</p><h2 class="mt-1 text-xl font-extrabold">⚔️ ACTIVE BATTLE</h2></header>${sessions.map((s,i)=>`
      <article class="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm">
        <div class="flex items-start justify-between gap-3"><div><h3 class="font-bold text-slate-800">${esc(s.subject_name || 'การแข่งขันในห้อง')}</h3><p class="text-xs text-slate-500">${esc(s.class_name)} · ${s.mode === 'team' ? 'แข่งเป็นทีม' : 'แข่งเดี่ยว'}</p></div><span class="rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-bold text-indigo-700">${esc(statusLabel(s.status))}</span></div>
        <div id="ab-detail-${i}" class="mt-3 text-xs text-slate-500">กำลังโหลดสถานะทีม...</div>
        <div class="mt-3 flex flex-wrap gap-2">
          ${s.participant_kind === 'team' ? `<button class="ab-rename rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold" data-index="${i}">ตั้งชื่อทีม</button><button class="ab-represent rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white" data-index="${i}">ใช้เครื่องนี้เป็นตัวแทนทีม</button>` : `<button class="ab-display-name rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold" data-index="${i}">ตั้งชื่อที่แสดง</button><button class="ab-ready rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white" data-index="${i}">ยืนยันพร้อมแข่งจากเครื่องนี้</button>`}
        </div>
      </article>`).join('')}</div>`
    let refreshInFlight = false
    const practiceBusy = new Set()
    const refresh = async () => {
      if (refreshInFlight) return
      refreshInFlight = true
      try {
      for (let i=0;i<sessions.length;i++) {
        const s = sessions[i]
        try {
          const state = await getActiveBattleState(s.session_id)
          const me = state?.participants?.find(p => p.id === s.participant_id)
          const holder = document.getElementById(`ab-detail-${i}`)
          if (!holder) return
          if (!state || !me) { holder.textContent = 'การแข่งขันนี้สิ้นสุดหรือถูกปิดแล้ว'; continue }
          if (practiceBusy.has(s.session_id)) continue
          if (renderedVersions.get(s.session_id) === state.state_version) continue
          renderedVersions.set(s.session_id, state.state_version)
          const members = (me.members ?? []).map(m => {
            const name = me.kind === 'individual' ? me.display_name || m.full_name : m.display_name || m.full_name
            return `<span class="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1"><img class="h-5 w-5 rounded-full object-cover" src="${esc(m.image_url || '')}" alt="">${esc(name)} · ${esc(m.seat_no)}</span>`
          }).join(' ')
          const rep = me.representative_student_id ? `ตัวแทน: ${me.representative_student_id === student.id ? 'คุณ' : (me.members?.find(m=>m.id===me.representative_student_id)?.display_name ?? 'สมาชิกในทีม')}` : 'ยังไม่ได้เลือกตัวแทน'
          const question = state.phase === 'qualifying' ? state.current_question : state.my_match?.question
          const isRepresentative = s.participant_kind !== 'team' || Number(me.representative_student_id) === Number(student.id)
          const canAnswer = Boolean(state.my_can_answer && isRepresentative && s.input_mode === 'student_devices')
          const answerStatus = state.my_answer_submitted ? '<p class="mt-2 text-xs font-bold text-emerald-700">ส่งคำตอบแล้ว · รอปิดข้อ</p>'
            : !isRepresentative && s.participant_kind === 'team' ? '<p class="mt-2 text-xs text-slate-500">ดูโจทย์ได้ · เครื่องนี้ไม่ได้รับเลือกเป็นตัวแทนตอบ</p>'
            : s.input_mode === 'teacher_tablet' ? '<p class="mt-2 text-xs text-slate-500">ตัวแทนทีมตอบจาก iPad ของครู</p>'
            : ''
          const pendingMatch = state.phase === 'battle' && state.my_match?.status === 'pending'
            ? '<p class="mt-3 rounded-xl bg-violet-50 p-3 text-xs font-semibold text-violet-800">คู่นี้รอคิวแข่งขันบน iPad ครู · ยังไม่เริ่มนับเวลา</p>' : ''
          const deadline = state.phase === 'qualifying' ? state.qualification?.deadline_at : state.my_match?.deadline_at
          const questionHTML = question && ['qualifying','battle'].includes(state.status)
            ? `<section class="mt-3 rounded-2xl border border-indigo-100 bg-indigo-50 p-3"><div class="flex items-center justify-between gap-2"><p class="text-[10px] font-bold text-indigo-600">${state.phase === 'qualifying' ? 'รอบคัดเลือก' : `รอบ ${state.round_no ?? 1}`}${state.my_match?.scores ? ` · คะแนน ${esc(state.my_match.scores[state.my_participant_id] ?? 0)}` : ''}</p><span class="ab-countdown text-xs font-bold text-indigo-700" data-deadline="${esc(deadline ?? '')}"></span></div><p class="mt-1 text-sm font-bold text-slate-800">${esc(question.question_text)}</p>${question.question_latex ? `<p class="ab-question-math mt-2 overflow-x-auto text-center text-lg" dir="ltr">\(${esc(question.question_latex)}\)</p>` : ''}${question.choices?.length ? `<div class="mt-2 grid gap-2">${question.choices.map((choice,choiceIndex)=>`<button class="ab-live-answer rounded-xl border border-indigo-200 bg-white px-3 py-2 text-left text-xs disabled:opacity-50" data-index="${i}" data-answer="${choiceIndex}" ${canAnswer ? '' : 'disabled'}>${esc(choice)}</button>`).join('')}</div>` : question.type === 'numeric' ? `<div class="mt-2 flex gap-2"><input class="ab-live-numeric min-w-0 flex-1 rounded-xl border border-indigo-200 px-3 py-2 text-sm" type="number" inputmode="decimal" data-index="${i}" placeholder="พิมพ์คำตอบ" ${canAnswer ? '' : 'disabled'}><button class="ab-live-submit-numeric rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white disabled:opacity-50" data-index="${i}" ${canAnswer ? '' : 'disabled'}>ส่งคำตอบ</button></div>` : ''}${answerStatus}</section>`
            : ''
          const lastHistory = state.my_match?.history?.at?.(-1)
          const resultHTML = lastHistory ? `<div class="mt-2 rounded-xl bg-white p-2 text-[11px] text-slate-600">ข้อก่อนหน้า: ${lastHistory.result?.winner_id ? `ผู้ได้คะแนน ${esc(participantsName(state, lastHistory.result.winner_id))}` : 'ข้อนี้ไม่มีผู้ได้คะแนน'}${lastHistory.question ? `<br>เฉลย: ${esc(answerLabel(lastHistory.question))}` : ''}${lastHistory.question?.explanation ? `<br>${esc(lastHistory.question.explanation)}` : ''}</div>` : ''
          const matchResultHTML = state.my_match?.status === 'complete' ? `<div class="mt-3 rounded-xl ${state.my_match.winner_id === state.my_participant_id ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-700'} p-3 text-xs font-bold">${state.my_match.winner_id === state.my_participant_id ? 'ชนะคู่นี้ 🎉' : 'จบการแข่งขันคู่นี้'} · คะแนน ${esc(state.my_match.scores?.[state.my_participant_id] ?? 0)}</div>` : ''
          holder.innerHTML = `<div class="flex flex-wrap gap-1.5">${members}</div><p class="mt-2">${s.participant_kind === 'team' ? esc(me.team_name || me.display_name) + ' · ' + esc(rep) : (me.ready ? 'พร้อมแข่งขันแล้ว' : 'กดยืนยันเมื่อพร้อม')}</p>${resultHTML}${pendingMatch}${questionHTML}${matchResultHTML}${me.eliminated ? `<section class="mt-3 rounded-2xl border border-amber-200 bg-amber-50 p-3"><div class="flex items-center justify-between gap-2"><p class="text-xs font-bold text-amber-900">📘 Practice Zone · ฝึกต่อได้โดยไม่กระทบผลแข่ง</p><button class="ab-practice-load rounded-lg bg-amber-600 px-3 py-2 text-[11px] font-bold text-white" data-index="${i}">ลองข้อถัดไป</button></div><div class="ab-practice-content mt-3" data-index="${i}"></div></section>` : ''}`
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
                target.innerHTML = `<p class="text-xs text-amber-800">${esc(practice?.message ?? (practice?.finished ? `ฝึกครบแล้ว ${practice.correct ?? 0}/${practice.answered ?? 0} ข้อ` : 'ไม่มีโจทย์ฝึก'))}</p>`
                button.remove()
                return
              }
              const q = practice.question
              const practiceControls = q.choices?.length
                ? `<div class="mt-2 space-y-1">${q.choices.map((choice, choiceIndex) => `<button class="ab-practice-answer block w-full rounded-lg border border-amber-200 bg-white px-3 py-2 text-left text-xs" data-answer="${choiceIndex}">${esc(choice)}</button>`).join('')}</div>`
                : q.type === 'numeric' ? `<div class="mt-2 flex gap-2"><input class="ab-practice-number min-w-0 flex-1 rounded-lg border border-amber-200 px-3 py-2 text-sm" type="number" inputmode="decimal" placeholder="พิมพ์คำตอบ"><button class="ab-practice-submit-number rounded-lg bg-amber-600 px-3 py-2 text-xs font-bold text-white">ส่งคำตอบ</button></div>`
                  : '<p class="mt-2 text-xs text-amber-800">ชนิดคำถามนี้ยังไม่รองรับใน Practice Zone</p>'
              target.innerHTML = `<p class="text-xs font-semibold text-slate-800">${esc(q.question_text)}</p>${q.question_latex ? `<p class="ab-question-math mt-2 overflow-x-auto text-center text-lg" dir="ltr">\(${esc(q.question_latex)}\)</p>` : ''}${practiceControls}<p class="mt-2 text-[10px] text-slate-500">ฝึกถูก ${practice.score ?? 0} · ตอบแล้ว ${practice.answered ?? 0}</p>`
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
                  target.insertAdjacentHTML('beforeend', `<p class="mt-2 rounded-lg ${result.correct ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'} p-2 text-xs">${result.correct ? 'ตอบถูก!' : 'ยังไม่ถูก'} · คะแนนฝึก ${result.score ?? 0}${correctChoice != null ? `<br>เฉลย: ${esc(correctChoice)}` : ''}${result.explanation ? `<br>${esc(result.explanation)}` : ''}</p>`)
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
    refreshChannels = sessions.map(session => subscribeActiveBattleSession(session.session_id, refresh))
    await refresh()
    refreshTimer = setInterval(refresh, 10000)
    countdownTimer = setInterval(() => {
      root.querySelectorAll('.ab-countdown').forEach(el => {
        const remaining = Math.max(0, Math.ceil((Date.parse(el.dataset.deadline) - Date.now()) / 1000))
        el.textContent = `${remaining} วินาที`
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
