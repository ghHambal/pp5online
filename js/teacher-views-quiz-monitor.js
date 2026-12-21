// js/teacher-views-quiz-monitor.js
import { getClassStudents } from './api.js'
import { getQuizAttemptsForMonitor, rpcUnlockAttempt, getQuizQuestionSources, getQuizQuestionPool, getQuizQuestions,
  rpcGetTeacherQuizQuestions, rpcResolveQuizTeacherQuestion } from './quiz-api.js'
import { supabase } from './supabase.js'
import { showToast, showDangerConfirm, getFriendlyErrorMessage } from './ui.js'
import { _htmlEsc } from './teacher-views-utils.js'

let _channel = null
let _pollInterval = null
let _lastRefreshAt = 0
const REFRESH_MIN_INTERVAL_MS = 1000
let _seenHelpRequests = new Set()

const STATUS_LABEL = {
  in_progress: { label: 'กำลังทำ', cls: 'bg-emerald-100 text-emerald-700' },
  submitted: { label: 'ส่งแล้ว', cls: 'bg-blue-100 text-blue-700' },
  terminated_violation: { label: '🔒 ถูกล็อก', cls: 'bg-red-100 text-red-700' },
}

// Vertical rounded portrait frame with a drop shadow + inset light/vignette
// for depth, mirroring the w-9/h-12/rounded-xl avatar convention already
// used in teacher-views-dashboard.js, plus an added glossy highlight.
function _avatarHtml(s) {
  const initial = _htmlEsc((s?.full_name ?? '?').charAt(0))
  const frame = 'relative w-9 h-12 rounded-xl overflow-hidden flex-shrink-0 shadow-md ring-1 ring-black/5'
  const sheen = `<div class="absolute inset-0 rounded-xl pointer-events-none" style="box-shadow: inset 0 1px 2px rgba(255,255,255,0.55), inset 0 -10px 14px rgba(0,0,0,0.18)"></div>`
  return s?.image_url
    ? `<div class="${frame}"><img src="${_htmlEsc(s.image_url)}" class="w-full h-full object-cover" />${sheen}</div>`
    : `<div class="${frame} bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-400">${initial}${sheen}</div>`
}

export async function openQuizMonitor(quiz) {
  _teardown() // release any previous quiz's channel/poll before opening a new one
  _seenHelpRequests = new Set()
  document.getElementById('quiz-monitor-modal')?.remove()
  const m = document.createElement('div')
  m.id = 'quiz-monitor-modal'
  m.className = 'fixed inset-0 z-[95] flex flex-col bg-gray-50'
  m.innerHTML = `
    <div class="flex items-center gap-3 px-5 py-4 bg-white border-b border-gray-100 shadow-sm flex-shrink-0">
      <button id="qm-close" class="text-gray-400 hover:text-gray-700 text-2xl leading-none">←</button>
      <div class="flex-1 min-w-0">
        <h2 class="font-bold text-gray-800 truncate">🔴 กำลังสอบสด: ${_htmlEsc(quiz.title)}</h2>
      </div>
      <span id="qm-conn" class="text-xs px-2 py-1 rounded-full border bg-gray-50 border-gray-200 text-gray-500 flex-shrink-0">กำลังเชื่อมต่อ...</span>
    </div>
    <div class="flex-1 overflow-y-auto p-4" id="qm-body"></div>
  `
  document.body.appendChild(m)
  m.querySelector('#qm-close').addEventListener('click', () => { _teardown(); m.remove() })

  const students = await getClassStudents(quiz.class_id).catch(() => [])
  // Per-question live tally only makes sense once answers are locked in
  // one-at-a-time (answer_correctness is only ever populated by
  // submit_quiz_answer(), which quizzes only call in lock_on_answer /
  // instant_feedback_bonus mode) — skip the extra fetch otherwise.
  let monitorQuestions = []
  if (quiz.lock_on_answer || quiz.instant_feedback_bonus) {
    const sources = await getQuizQuestionSources(quiz.id).catch(() => ({ bankIds: [] }))
    const bankIds = sources.bankIds.length ? sources.bankIds : [quiz.bank_id]
    monitorQuestions = await getQuizQuestionPool(bankIds, 1000).catch(() => getQuizQuestions(quiz.bank_id).catch(() => []))
  }
  const questionsById = Object.fromEntries(monitorQuestions.map(q => [q.id, q]))
  await _refresh(quiz, students, questionsById)

  const debouncedRefresh = () => {
    const now = Date.now()
    if (now - _lastRefreshAt < REFRESH_MIN_INTERVAL_MS) return
    _lastRefreshAt = now
    _refresh(quiz, students, questionsById).catch(() => {})
  }

  _channel = supabase.channel(`quiz-monitor-${quiz.id}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'quiz_attempts', filter: `quiz_id=eq.${quiz.id}` },
      debouncedRefresh)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'quiz_attempt_violations' },
      debouncedRefresh)

  _channel.subscribe(status => {
    const el = document.getElementById('qm-conn')
    if (!el) return
    if (status === 'SUBSCRIBED') {
      el.textContent = '🟢 เชื่อมต่อสด'
      el.className = 'text-xs px-2 py-1 rounded-full border bg-emerald-50 border-emerald-200 text-emerald-700 flex-shrink-0'
    } else if (status === 'CLOSED' || status === 'CHANNEL_ERROR') {
      el.textContent = '🟡 ใช้ระบบสำรอง'
      el.className = 'text-xs px-2 py-1 rounded-full border bg-amber-50 border-amber-200 text-amber-700 flex-shrink-0'
    }
  })

  _pollInterval = setInterval(() => _refresh(quiz, students, questionsById).catch(() => {}), 3000)
}

function _teardown() {
  if (_channel) { supabase.removeChannel(_channel); _channel = null }
  if (_pollInterval) { clearInterval(_pollInterval); _pollInterval = null }
}

async function _refresh(quiz, students, questionsById = {}) {
  const body = document.getElementById('qm-body')
  if (!body) { _teardown(); return }

  const [attempts, questionResult] = await Promise.all([
    getQuizAttemptsForMonitor(quiz.id).catch(() => []),
    rpcGetTeacherQuizQuestions(quiz.id).then(rows => ({ rows, error: null })).catch(error => ({ rows: [], error })),
  ])
  const teacherQuestions = questionResult.rows
  const attemptByStudent = {}
  attempts.forEach(a => { attemptByStudent[a.student_id] = a }) // ascending order → latest wins

  const latestAttempts = Object.values(attemptByStudent)
  const entered = latestAttempts.length
  const warned = latestAttempts.filter(a => a.status === 'in_progress' && (a.violation_count ?? 0) > 0).length
  const locked = latestAttempts.filter(a => a.status === 'terminated_violation').length
  const finishedScores = latestAttempts.filter(a => a.score_pct != null).map(a => a.score_pct)
  const avgScore = finishedScores.length ? (finishedScores.reduce((s, v) => s + v, 0) / finishedScores.length) : null

  const questionTallyHtml = _renderQuestionTally(attempts, questionsById)

  body.innerHTML = `
    <div class="max-w-3xl mx-auto space-y-4">
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-gray-800">${entered}/${students.length}</p>
          <p class="text-xs text-gray-400 mt-0.5">เข้าสอบแล้ว</p>
        </div>
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-gray-800">${latestAttempts.filter(a => a.status === 'in_progress').length}</p>
          <p class="text-xs text-gray-400 mt-0.5">กำลังทำอยู่</p>
        </div>
        <div class="bg-amber-50 rounded-2xl border border-amber-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-amber-700">${warned}</p>
          <p class="text-xs text-amber-700 mt-0.5">เตือนแล้ว (1/2)</p>
        </div>
        <div class="bg-red-50 rounded-2xl border border-red-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-red-700">${locked}</p>
          <p class="text-xs text-red-700 mt-0.5">ถูกล็อก (2/2)</p>
        </div>
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-gray-800">${avgScore != null ? avgScore.toFixed(1) + '%' : '—'}</p>
          <p class="text-xs text-gray-400 mt-0.5">คะแนนเฉลี่ยรอบล่าสุด</p>
        </div>
      </div>

      <p class="text-[11px] leading-relaxed text-gray-400">ระบบบันทึกการเปลี่ยนแท็บ การเสียโฟกัส และการออกจากเต็มหน้าจอเมื่อเบราว์เซอร์แจ้งเหตุการณ์ให้หน้าเว็บทราบ โดยเตือนครั้งแรกและล็อกเมื่อเกิดครั้งที่สอง การแบ่งหน้าจอหรือใช้อุปกรณ์อื่นไม่สามารถป้องกันหรือตรวจจับได้ครบถ้วนด้วยเว็บเบราว์เซอร์</p>

      ${questionTallyHtml}

      ${_renderTeacherQuestions(teacherQuestions, questionResult.error)}

      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-50">
        ${students.map(s => {
          const a = attemptByStudent[s.id]
          const total = a?.question_order?.length ?? quiz.num_questions
          const answered = a ? Object.keys(a.answers ?? {}).length : 0
          const pct = total > 0 ? Math.round(answered / total * 100) : 0
          const st = a?.status === 'in_progress' && (a.violation_count ?? 0) > 0
            ? { label: `⚠️ เตือนแล้ว ${a.violation_count}/2`, cls: 'bg-amber-100 text-amber-800' }
            : a ? (STATUS_LABEL[a.status] ?? STATUS_LABEL.in_progress) : { label: 'ยังไม่เข้าสอบ', cls: 'bg-gray-100 text-gray-400' }
          return `
          <div class="flex items-center gap-3 p-3">
            ${_avatarHtml(s)}
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-gray-800 truncate">${_htmlEsc(s.full_name)}</p>
              <p class="text-xs text-gray-400">${_htmlEsc(s.student_code)}${a ? ` · ตอบแล้ว ${answered}/${total} ข้อ (${pct}%)` : ''}${a?.score_pct != null ? ` · คะแนน ${a.score_pct.toFixed(1)}%` : ''}</p>
            </div>
            <span class="px-2 py-0.5 rounded-lg text-xs font-bold flex-shrink-0 ${st.cls}">${st.label}</span>
            ${a?.status === 'terminated_violation' ? `<button class="btn-unlock px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex-shrink-0" data-attempt="${a.id}">🔓 ปลดล็อก</button>` : ''}
          </div>`
        }).join('')}
      </div>
    </div>
  `

  body.querySelectorAll('.btn-unlock').forEach(btn =>
    btn.addEventListener('click', () => _openUnlockChoice(btn.dataset.attempt, quiz, students, questionsById)))
  body.querySelectorAll('.btn-resolve-teacher-question').forEach(btn =>
    btn.addEventListener('click', async () => {
      const id = btn.dataset.id
      btn.disabled = true
      try {
        const updated = await rpcResolveQuizTeacherQuestion(id)
        if (!updated) { showToast('รายการนี้ถูกทำเครื่องหมายแล้ว', 'warning'); return }
        showToast('ทำเครื่องหมายว่าช่วยแล้ว', 'success')
        await _refresh(quiz, students, questionsById)
      } catch (err) {
        showToast('บันทึกสถานะไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
        btn.disabled = false
      }
    }))
  const freshRequests = teacherQuestions.filter(row => !row.resolved_at && !_seenHelpRequests.has(row.id))
  teacherQuestions.forEach(row => _seenHelpRequests.add(row.id))
  if (freshRequests.length) _openHelpRequestPopup(freshRequests, quiz, students, questionsById)
}

function _renderTeacherQuestions(rows, error = null) {
  if (error) return `<section class="bg-red-50 rounded-2xl border border-red-200 p-4"><p class="text-sm font-bold text-red-800">โหลดคำขอช่วยเหลือไม่สำเร็จ</p><p class="mt-1 text-xs text-red-700">${_htmlEsc(getFriendlyErrorMessage(error))}</p><p class="mt-1 text-[11px] text-red-600">ตรวจสอบว่าติดตั้ง migration ระบบถามครูแล้ว</p></section>`
  const pending = rows.filter(row => !row.resolved_at)
  const completed = rows.filter(row => row.resolved_at)
  return `
  <section class="bg-white rounded-2xl border border-violet-100 shadow-sm p-4">
    <div class="flex items-center justify-between gap-2 mb-3">
      <p class="text-sm font-bold text-violet-800">🙋 ขอความช่วยเหลือสด</p>
      <span class="text-[11px] rounded-full bg-violet-50 px-2 py-1 text-violet-700">รอช่วย ${pending.length} · ช่วยแล้ว ${completed.length}</span>
    </div>
    ${rows.length ? `<div class="space-y-3">${rows.map(row => `
      <article class="rounded-xl border border-gray-100 p-3">
        <div class="flex items-center justify-between gap-2 text-xs">
          <span class="font-bold text-gray-800">${_htmlEsc(row.student_name)} · ข้อ ${row.question_number}</span>
          <span class="${row.resolved_at ? 'text-emerald-700' : 'text-amber-700'}">${row.resolved_at ? '✓ ช่วยแล้ว' : '● รอช่วย'}</span>
        </div>
        <p class="mt-2 text-xs text-gray-600">โจทย์: ${_htmlEsc(row.question_text)}</p>
        ${row.resolved_at ? '' : `<button class="btn-resolve-teacher-question mt-3 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white" data-id="${row.id}">✓ ช่วยแล้ว</button>`}
      </article>`).join('')}</div>` : '<p class="text-xs text-gray-400">ยังไม่มีนักเรียนขอความช่วยเหลือ</p>'}
  </section>`
}

function _openHelpRequestPopup(rows, quiz, students, questionsById) {
  document.getElementById('quiz-help-request-popup')?.remove()
  const modal = document.createElement('div')
  modal.id = 'quiz-help-request-popup'
  modal.className = 'fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4'
  modal.innerHTML = `<section class="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl">
    <div class="mb-3 flex items-center justify-between gap-3"><div><p class="text-lg font-extrabold text-violet-800">🙋 มีนักเรียนขอให้ช่วย</p><p class="text-xs text-gray-500">รายการใหม่ ${rows.length} คน</p></div><button class="help-popup-close rounded-xl border px-3 py-2 text-sm text-gray-500">ปิด</button></div>
    <div class="space-y-2">${rows.map(row => `<article class="rounded-2xl border border-violet-100 bg-violet-50/50 p-3"><p class="font-bold text-gray-800">${_htmlEsc(row.student_name)} · ข้อ ${row.question_number}</p><p class="mt-1 line-clamp-3 text-xs text-gray-600">${_htmlEsc(row.question_text)}</p><button class="help-popup-resolve mt-3 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white" data-id="${row.id}">✓ ช่วยแล้ว</button></article>`).join('')}</div>
  </section>`
  document.body.appendChild(modal)
  modal.querySelector('.help-popup-close').addEventListener('click', () => modal.remove())
  modal.querySelectorAll('.help-popup-resolve').forEach(button => button.addEventListener('click', async () => {
    button.disabled = true
    try {
      await rpcResolveQuizTeacherQuestion(button.dataset.id)
      showToast('ทำเครื่องหมายว่าช่วยแล้ว', 'success')
      button.closest('article')?.remove()
      if (!modal.querySelector('.help-popup-resolve')) modal.remove()
      _refresh(quiz, students, questionsById).catch(() => {})
    } catch (err) {
      button.disabled = false
      showToast('บันทึกสถานะไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
    }
  }))
}

// Compact live tally per question — only meaningful once answers lock in
// one at a time (see the questionsById fetch guard in openQuizMonitor).
// Aggregated across all attempts (in_progress + finished) so the teacher
// sees which questions are tripping the class up WHILE the exam is still
// running, not just after everyone submits.
function _renderQuestionTally(attempts, questionsById) {
  if (!Object.keys(questionsById).length) return ''
  const tally = {} // question_id -> { correct, wrong }
  attempts.forEach(a => {
    Object.entries(a.answer_correctness ?? {}).forEach(([qid, isCorrect]) => {
      if (!tally[qid]) tally[qid] = { correct: 0, wrong: 0 }
      tally[qid][isCorrect ? 'correct' : 'wrong']++
    })
  })
  const qids = Object.keys(tally).sort((a, b) =>
    (questionsById[a]?.sort_order ?? 0) - (questionsById[b]?.sort_order ?? 0))
  if (!qids.length) return ''

  return `
  <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
    <p class="text-xs font-bold text-gray-500 mb-3">📊 สถิติสดรายข้อ</p>
    <div class="space-y-2">
      ${qids.map(qid => {
        const { correct, wrong } = tally[qid]
        const total = correct + wrong
        const pct = total > 0 ? Math.round(correct / total * 100) : 0
        const q = questionsById[qid]
        const barCls = pct >= 70 ? 'bg-emerald-500' : pct >= 40 ? 'bg-amber-500' : 'bg-red-500'
        return `
        <div>
          <div class="flex items-center justify-between text-xs mb-1">
            <span class="text-gray-600 truncate flex-1 mr-2">${_htmlEsc(q?.question_text ?? qid)}</span>
            <span class="text-gray-400 flex-shrink-0">✓${correct} ✗${wrong} (${pct}%)</span>
          </div>
          <div class="h-1.5 rounded-full bg-gray-100 overflow-hidden">
            <div class="h-full ${barCls}" style="width:${pct}%"></div>
          </div>
        </div>`
      }).join('')}
    </div>
  </div>`
}

function _openUnlockChoice(attemptId, quiz, students, questionsById) {
  const m = document.createElement('div')
  m.className = 'fixed inset-0 z-[99] bg-black/40 flex items-center justify-center p-4'
  m.innerHTML = `
    <div class="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl text-center">
      <div class="text-4xl mb-3">🔓</div>
      <h3 class="font-bold text-gray-800 text-lg mb-2">ปลดล็อกนักเรียนคนนี้</h3>
      <p class="text-sm text-gray-500 mb-5">เลือกวิธีที่ต้องการให้นักเรียนทำต่อ</p>
      <div class="space-y-2">
        <button id="unlock-resume" class="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm">▶️ ทำต่อจากจุดเดิม</button>
        <button id="unlock-restart" class="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm">🔄 เริ่มใหม่ทั้งชุด</button>
        <button id="unlock-cancel" class="w-full py-2.5 rounded-2xl border border-gray-200 text-gray-600 font-semibold text-sm">ยกเลิก</button>
      </div>
    </div>
  `
  document.body.appendChild(m)
  m.querySelector('#unlock-cancel').addEventListener('click', () => m.remove())

  const doUnlock = async (mode) => {
    m.remove()
    try {
      await rpcUnlockAttempt(attemptId, mode)
      showToast(mode === 'resume' ? 'ปลดล็อก — ทำต่อจากจุดเดิมแล้ว' : 'ปลดล็อก — เริ่มชุดใหม่แล้ว', 'success')
      await _refresh(quiz, students, questionsById)
    } catch (err) {
      showToast('ปลดล็อกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
    }
  }
  m.querySelector('#unlock-resume').addEventListener('click', () => doUnlock('resume'))
  m.querySelector('#unlock-restart').addEventListener('click', () => doUnlock('restart'))
}
