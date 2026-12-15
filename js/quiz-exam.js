// js/quiz-exam.js — standalone exam-taking runtime, loaded from quiz-exam.html
import {
  getQuizAttempt, rpcGetAttemptQuestions, rpcSubmitAttempt,
  rpcRecordViolation, rpcClaimSession, rpcHeartbeat, rpcGetMyRank,
  rpcSubmitQuizAnswer, rpcUseQuizBonus, getMyQuizAttemptHistory,
  rpcAskQuizTeacher, rpcGetMyQuizTeacherQuestions,
  rpcStartAttempt, rpcConfirmQuizFinal, getQuizFinalization,
} from './quiz-api.js?v=10.22.1282'
import { loadKaTeX, renderMathIn } from './katex-loader.js'
import { loadConfetti, fireConfetti } from './confetti-loader.js'
import { showToast, showDangerConfirm, setButtonLoading, getFriendlyErrorMessage } from './ui.js'
import { _htmlEsc } from './teacher-views-utils.js'
import { blockPullToRefresh } from './anti-pull-refresh.js'

let _attempt = null
let _questions = []
let _answers = {}
let _currentIdx = 0
let _deadlineMs = null
let _sessionToken = null
let _timerInterval = null
let _autosaveInterval = null
let _autosaveDebounce = null
let _teacherQuestionPoll = null
let _seenTeacherAnswers = new Set()
let _submitting = false

// quiz.lock_on_answer (no going back once chosen) / quiz.instant_feedback_bonus
// (also shows correct/wrong immediately + drives the combo-streak bonus
// mini-game). instant_feedback_bonus always implies lock_on_answer server-side.
let _lockMode = false
let _bonusMode = false
let _bonusInventory = {}
let _eliminatedChoices = {}
let _revealedHints = {}
// Student-controlled strike-through marks are local to this exam session.
// Overrides let students undo even a 50/50 elimination if they change their mind.
let _eliminationOverrides = {}
let _unlockedForEdit = new Set()
let _answerCorrectness = {}
let _priorAttempts = [] // this student's other finished attempts on the same quiz (attempt_number > 1 only)
let _currentStreak = 0
let _streakGuardProtected = false
let _avgPerQuestionSec = null // time_limit_minutes*60 / num_questions — pacing guide only, never force-advances
let _perQBarStart = null
let _perQTimerInterval = null
let _wakeLock = null
let _violationGraceTimer = null

const BONUS_META = {
  fifty_fifty:   { icon: '✂️', label: '50/50' },
  fix_wrong:     { icon: '🛠️', label: 'แก้ข้อผิด' },
  extra_time:    { icon: '⏱️', label: '+30 วิ' },
  reveal_answer: { icon: '🔑', label: 'เปิดเฉลย' },
  teacher_hint:  { icon: '💡', label: 'คำใบ้ครู' },
  choose_any:    { icon: '🃏', label: 'เลือกได้' },
  replace_question: { icon: '🔀', label: 'เปลี่ยนข้อ' },
  ask_teacher:   { icon: '🙋', label: 'ถามครู' },
  streak_guard:  { icon: '🛡️', label: 'เซฟสตรีค' },
}

export async function initQuizExam(attemptId) {
  // quiz-exam.html is a standalone page (unlike student.html/teacher.html)
  // and was missing this — a swipe-down gesture near the top of the page
  // triggered the browser's native pull-to-refresh, reloading the whole
  // exam mid-attempt and firing a spurious focus_lost violation at the same
  // instant. Every other page in the app already calls this.
  blockPullToRefresh()
  // Kick off the KaTeX load now (in parallel with everything below) so it's
  // very likely already cached by the time the student reaches question 1 —
  // _renderQuestion() renders synchronously once window.renderMathInElement
  // exists, avoiding a layout shift right as a math question first appears
  // (a raw "$...$" flash reflowing into typeset math could shift a tap
  // target under a student's finger mid-click).
  loadKaTeX().catch(() => {})

  const root = document.getElementById('quiz-root')
  root.innerHTML = _loadingHtml()

  try {
    _attempt = await getQuizAttempt(attemptId)
  } catch (err) {
    root.innerHTML = _messageScreen('🚫', 'ไม่พบแบบทดสอบนี้', 'หรือคุณไม่มีสิทธิ์เข้าถึงแบบทดสอบนี้')
    return
  }

  if (_attempt.status === 'terminated_violation') {
    _renderLockedScreen(root)
    return
  }
  if (_attempt.status === 'submitted') {
    await _renderResultScreen(root)
    return
  }

  try {
    _sessionToken = await rpcClaimSession(attemptId)
  } catch (err) {
    root.innerHTML = _messageScreen('⚠️', 'แบบทดสอบนี้เปิดอยู่ในแท็บ/อุปกรณ์อื่น', 'ปิดแท็บหรืออุปกรณ์อื่นก่อน แล้วรีเฟรชหน้านี้ใหม่')
    return
  }

  try {
    _questions = await rpcGetAttemptQuestions(attemptId)
  } catch (err) {
    root.innerHTML = _messageScreen('🚫', 'โหลดข้อสอบไม่สำเร็จ', getFriendlyErrorMessage(err))
    return
  }

  _answers = { ..._attempt.answers }
  _currentIdx = 0
  _deadlineMs = Date.now() + Math.max(0, (_attempt.time_remaining_sec ?? 0)) * 1000

  const quiz = _attempt.quizzes
  _lockMode = !!(quiz?.lock_on_answer || quiz?.instant_feedback_bonus)
  _bonusMode = !!quiz?.instant_feedback_bonus
  _bonusInventory = _attempt.bonus_inventory ?? {}
  _eliminatedChoices = _attempt.eliminated_choices ?? {}
  _revealedHints = Object.fromEntries(_questions.filter(q => q.hint).map(q => [q.question_id, q.hint]))
  _eliminationOverrides = {}
  _unlockedForEdit = new Set(_attempt.unlocked_for_edit ?? [])
  _answerCorrectness = _attempt.answer_correctness ?? {}
  _currentStreak = _attempt.current_streak ?? 0
  _streakGuardProtected = false
  _avgPerQuestionSec = quiz?.time_limit_minutes ? Math.floor(quiz.time_limit_minutes * 60 / _questions.length) : null

  _priorAttempts = _attempt.attempt_number > 1
    ? await getMyQuizAttemptHistory(_attempt.quiz_id, _attempt.student_id).catch(() => [])
    : []

  _renderStartGate(root)
}

// Renders synchronously when KaTeX is already cached (the common case, since
// initQuizExam() kicks off loadKaTeX() well before the first question is
// shown) to avoid a visible flash from raw "$...$" to typeset math — that
// flash can shift a tap target under a student's finger mid-click.
function _renderMath(el) {
  if (window.renderMathInElement) renderMathIn(el)
  else loadKaTeX().then(() => renderMathIn(el)).catch(() => {})
}

function _loadingHtml() {
  return `<div class="flex justify-center py-20 text-gray-400">
    <svg class="animate-spin h-6 w-6 text-indigo-400 mr-3" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg> กำลังโหลด...
  </div>`
}

function _messageScreen(icon, title, detail) {
  return `<div class="max-w-md mx-auto text-center py-20 space-y-3">
    <div class="text-6xl">${icon}</div>
    <p class="font-bold text-gray-800 text-lg">${_htmlEsc(title)}</p>
    ${detail ? `<p class="text-sm text-gray-500">${_htmlEsc(detail)}</p>` : ''}
  </div>`
}

function _renderLockedScreen(root) {
  root.innerHTML = `<div class="max-w-md mx-auto text-center py-20 space-y-4">
    <div class="text-6xl">🔒</div>
    <p class="font-bold text-gray-800 text-lg">แบบทดสอบถูกล็อก</p>
    <p class="text-sm text-gray-500 leading-relaxed">ระบบตรวจพบว่าคุณออกนอกหน้าสอบครบ 2 ครั้ง จึงส่งคำตอบให้อัตโนมัติแล้ว<br>กรุณาติดต่อครูผู้สอนหากต้องการทำต่อ</p>
  </div>`
}

// A required "start" click gives the browser a fresh user-gesture context on
// THIS page (a full page navigation from the student portal does not reliably
// carry the previous page's gesture over), so requestFullscreen() here is not
// silently rejected the way it would be if fired automatically after several
// awaits with no direct click behind it.
// ข้อความจริงทุกคำ — อิงจากระบบตรวจจับการออกนอกหน้าสอบที่มีอยู่จริง (ไม่ได้
// อ้างว่ามีกล้อง/ตรวจจับสายตา) ท่อนนาซีฮัตเป็นแบบร่างเบื้องต้น ครูปรับถ้อยคำ
// ให้เหมาะสมตามบริบทศาสนา/โรงเรียนได้เองในหน้าตั้งค่า (ยังไม่มี UI แก้ข้อความ
// ตรงนี้ — ถ้าต้องการแก้ ให้บอกแล้วจะเพิ่มช่องให้แก้ไขได้)
const DETERRENT_NOTICE_HTML = `
  <div class="bg-red-50 border-2 border-red-200 rounded-2xl p-4 text-left space-y-2">
    <p class="text-sm font-bold text-red-700">🔴 ห้ามมองจอที่สองหรือเปิดหนังสือ/เอกสารช่วยระหว่างทำข้อสอบโดยเด็ดขาด</p>
    <p class="text-xs text-red-600">ระบบตรวจสอบการออกนอกหน้าสอบตลอดเวลา และครูสามารถติดตามพฤติกรรมการทำข้อสอบของนักเรียนได้</p>
    <p class="text-xs text-gray-600 pt-1 border-t border-red-100">☝️ นาซีฮัต: ความซื่อสัตย์ (อามานะฮ์) เป็นคุณลักษณะสำคัญยิ่งในอิสลาม อัลลอฮฺทรงเห็นทุกการกระทำของเราไม่ว่าจะอยู่ที่ใด จงทำข้อสอบนี้ด้วยความบริสุทธิ์ใจ เพื่อความจำเริญทั้งในดุนยาและอาคิเราะฮ์</p>
  </div>`

function _renderStartGate(root) {
  const quiz = _attempt.quizzes
  const historyHtml = _priorAttempts.length ? `
    <div class="bg-gray-50 border border-gray-200 rounded-2xl p-4 text-left">
      <p class="text-xs font-bold text-gray-500 mb-2">ประวัติคะแนนครั้งก่อนหน้า</p>
      <div class="space-y-1.5">
        ${_priorAttempts.map(a => `
          <div class="flex items-center justify-between text-sm">
            <span class="text-gray-500">ครั้งที่ ${a.attempt_number}${a.status === 'terminated_violation' ? ' (ถูกล็อก)' : ''}</span>
            <span class="font-bold text-gray-700">${a.score_pct != null ? a.score_pct.toFixed(1) + '%' : '—'}</span>
          </div>`).join('')}
      </div>
    </div>` : ''
  root.innerHTML = `
    <div class="max-w-md mx-auto text-center py-16 space-y-4">
      <div class="text-6xl">📝</div>
      <p class="font-bold text-gray-800 text-lg">${_htmlEsc(quiz?.title ?? '')}</p>
      <p class="text-sm text-gray-500">${_questions.length} ข้อ${quiz?.time_limit_minutes ? ` · เวลา ${quiz.time_limit_minutes} นาที` : ''}${quiz?.max_attempts > 1 ? ` · ครั้งที่ ${_attempt.attempt_number}/${quiz.max_attempts}` : ''}</p>
      ${quiz?.deterrent_notice_enabled ? DETERRENT_NOTICE_HTML : ''}
      ${historyHtml}
      <button id="btn-start-exam" class="px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg">เริ่มทำข้อสอบ (เต็มจอ)</button>
      <p class="text-xs text-gray-400">เวลาจะเริ่มนับถอยหลังทันทีที่กดเริ่ม</p>
    </div>
  `
  document.getElementById('btn-start-exam').addEventListener('click', () => {
    document.documentElement.requestFullscreen?.().catch(() => {})
    _renderExamUI(root)
    _startTimer()
    _attachAntiCheat()
    _autosaveInterval = setInterval(_doHeartbeat, 15000)
    _seenTeacherAnswers = new Set()
    _teacherQuestionPoll = setInterval(_pollTeacherAnswers, 5000)
  })
}

function _renderExamUI(root) {
  const quiz = _attempt.quizzes
  root.innerHTML = `
    ${quiz?.deterrent_notice_enabled ? `
    <div class="fixed inset-0 pointer-events-none z-[80]" style="box-shadow: inset 0 0 0 4px rgba(239,68,68,.55)"></div>
    <div class="fixed top-3 right-3 z-[81] px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-bold shadow-lg flex items-center gap-1">
      <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span> กำลังตรวจสอบ
    </div>` : ''}
    <div class="max-w-3xl mx-auto space-y-4">
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center justify-between gap-3">
        <div class="min-w-0">
          <h2 class="font-bold text-gray-800 truncate">${_htmlEsc(quiz?.title ?? '')}</h2>
          <p class="text-xs text-gray-400">${_questions.length} ข้อ</p>
        </div>
        ${_bonusMode ? `<div id="quiz-streak-badge" class="flex-shrink-0"></div>` : ''}
        <div id="quiz-timer" class="text-2xl font-mono font-bold text-indigo-600 flex-shrink-0"></div>
      </div>

      ${_bonusMode ? '<div id="quiz-streak-notice" aria-live="polite"></div>' : ''}

      ${_avgPerQuestionSec ? `
      <div class="bg-white rounded-xl border border-gray-100 shadow-sm px-3 py-2">
        <div class="h-1.5 rounded-full bg-gray-100 overflow-hidden"><div id="quiz-perq-bar" class="h-full bg-indigo-400" style="width:100%"></div></div>
        <p class="text-[10px] text-gray-400 mt-1">⏱ เฉลี่ยข้อละ ~${_avgPerQuestionSec} วิ (แค่แนวทางจับเวลา ไม่ตัดคะแนน)</p>
      </div>` : ''}

      ${_bonusMode ? `<div class="flex gap-2 overflow-x-auto pb-1" id="quiz-bonus-toolbar"></div>` : ''}

      <div class="flex flex-wrap gap-1.5" id="quiz-nav"></div>

      <div id="quiz-question-area" class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"></div>

      <div class="flex justify-between gap-2">
        <button id="btn-prev" class="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-bold text-sm">← ก่อนหน้า</button>
        <button id="btn-submit" class="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm">ส่งคำตอบ</button>
        <button id="btn-next" class="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-bold text-sm">ถัดไป →</button>
      </div>
    </div>
  `
  document.getElementById('btn-prev').addEventListener('click', () => _goTo(_currentIdx - 1))
  document.getElementById('btn-next').addEventListener('click', () => _goTo(_currentIdx + 1))
  document.getElementById('btn-submit').addEventListener('click', _confirmSubmit)
  _renderNav()
  _renderQuestion()
  _updateNavButtons()
  if (_bonusMode) { _renderBonusToolbar(); _renderStreakBadge(); _renderStreakNotice() }
  if (_avgPerQuestionSec) _startPerQuestionBar()
}

// ป้ายสตรีค — เห็นตลอดว่าตอบถูกต่อเนื่องกี่ข้อแล้ว (ไม่ใช่แค่ตอนเพิ่งตอบ) เด้ง
// สเกลสั้นๆ ทุกครั้งที่ตัวเลขเปลี่ยน ให้รู้สึกว่า "กำลังไปได้สวย"
function _renderStreakBadge() {
  const el = document.getElementById('quiz-streak-badge')
  if (!el) return
  if (_currentStreak >= 2) {
    el.innerHTML = `<span class="quiz-streak-pop inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-600 font-bold text-sm">🔥 ต่อเนื่อง ${_currentStreak} ข้อ</span>`
  } else {
    el.innerHTML = ''
  }
}

// นับถอยหลังต่อข้อ (เฉลี่ยจากเวลารวม) — เป็นแค่แนวทางจับจังหวะให้นักเรียนไม่มัว
// อยู่ข้อเดียวนานเกินไป ไม่บังคับเลื่อนข้อและไม่ตัดคะแนนเมื่อหมดเวลานี้ รีเซ็ตใหม่
// ทุกครั้งที่เปลี่ยนข้อ (เรียกจาก _goTo)
function _startPerQuestionBar() {
  if (!_avgPerQuestionSec) return
  _perQBarStart = Date.now()
  if (_perQTimerInterval) return // interval เดียวพอ วิ่งอ่าน _perQBarStart ใหม่ทุกครั้งเอง
  _perQTimerInterval = setInterval(() => {
    const bar = document.getElementById('quiz-perq-bar')
    if (!bar) { clearInterval(_perQTimerInterval); _perQTimerInterval = null; return }
    const elapsed = (Date.now() - _perQBarStart) / 1000
    const pct = Math.max(0, 100 - (elapsed / _avgPerQuestionSec) * 100)
    bar.style.width = `${pct}%`
    bar.className = `h-full ${pct <= 0 ? 'bg-red-400' : pct <= 30 ? 'bg-amber-400' : 'bg-indigo-400'}`
  }, 500)
}

// ในโหมดล็อกคำตอบ (ตอบทีละข้อแบบเดินหน้าอย่างเดียว) ปุ่ม "ส่งคำตอบ" จะโผล่
// เฉพาะข้อสุดท้ายเท่านั้น — โหมดปกติ (นักเรียนย้อนไปมาแก้คำตอบได้อิสระ) ยังคง
// เห็นปุ่มส่งได้ทุกข้อเหมือนเดิม เผื่อต้องการส่งก่อนครบทุกข้อ
function _updateNavButtons() {
  const submitBtn = document.getElementById('btn-submit')
  if (!submitBtn || !_lockMode) return
  submitBtn.classList.toggle('hidden', _currentIdx !== _questions.length - 1)
}

function _renderNav() {
  const nav = document.getElementById('quiz-nav')
  if (!nav) return
  nav.innerHTML = _questions.map((q, i) => {
    const answered = _answers[q.question_id] !== undefined
    const isCurrent = i === _currentIdx
    const isWrong = _bonusMode && _answerCorrectness[q.question_id] === false
    const isCorrect = _bonusMode && _answerCorrectness[q.question_id] === true
    const cls = isWrong ? 'bg-red-100 text-red-700 ring-2 ring-red-300'
      : isCurrent ? 'bg-indigo-600 text-white'
      : isCorrect || answered ? 'bg-emerald-100 text-emerald-700'
      : 'bg-gray-100 text-gray-500'
    return `<button class="quiz-nav-btn w-9 h-9 rounded-lg text-xs font-bold ${cls}" data-idx="${i}">${i + 1}</button>`
  }).join('')
  nav.querySelectorAll('.quiz-nav-btn').forEach(btn =>
    btn.addEventListener('click', () => _goTo(parseInt(btn.dataset.idx, 10))))
}

function _goTo(idx) {
  if (idx < 0 || idx >= _questions.length) return
  _currentIdx = idx
  _renderQuestion()
  _renderNav()
  _updateNavButtons()
  if (_avgPerQuestionSec) _startPerQuestionBar()
}

function _renderQuestion() {
  const area = document.getElementById('quiz-question-area')
  if (!area) return
  const q = _questions[_currentIdx]
  const selectedOriginal = _answers[q.question_id]
  const locked = _lockMode && selectedOriginal !== undefined && !_unlockedForEdit.has(q.question_id)
  const serverElimSet = new Set(_eliminatedChoices[q.question_id] ?? [])
  const elimOverrides = _eliminationOverrides[q.question_id] ?? {}
  const correctness = _bonusMode ? _answerCorrectness[q.question_id] : undefined // true/false/undefined
  const labelSets = {
    numeric: '12345', upper: 'ABCDE', lower: 'abcde', thai: 'กขคงจ', arabic: 'أبجد هـ'.replace(/\s/g, ''),
  }
  const choiceLabels = _attempt?.quizzes?.choice_label_style === 'custom'
    ? (_attempt.quizzes.choice_labels_custom ?? '').split(',').map(label => label.trim()).filter(Boolean)
    : Array.from(labelSets[_attempt?.quizzes?.choice_label_style] ?? labelSets.numeric)
  const quizLanguage = _attempt?.quizzes?.quiz_language
  const customLanguage = _attempt?.quizzes?.quiz_language_custom
  const rtl = quizLanguage === 'ar' || quizLanguage === 'jawi' || /العربية|جawi|جاوي|اردو|urdu/i.test(customLanguage ?? '')

  area.innerHTML = `
    <p class="text-xs text-gray-400 mb-2">ข้อ ${_currentIdx + 1} จาก ${_questions.length}</p>
    <p class="font-semibold text-gray-800 mb-4" dir="auto">${_htmlEsc(q.question_text)}</p>
    ${correctness === true ? `<p class="text-xs font-bold text-emerald-600 mb-3">✓ ตอบถูก</p>`
      : correctness === false ? `<p class="text-xs font-bold text-red-600 mb-3">✗ ตอบผิด</p>` : ''}
    ${_revealedHints[q.question_id] ? `<div class="rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 mb-3 text-sm text-sky-800"><p class="text-[10px] font-bold text-sky-600 mb-1">💡 คำใบ้จากครู</p><p>${_htmlEsc(_revealedHints[q.question_id])}</p></div>` : ''}
    <div class="space-y-2">
      ${q.choices.map((c, pos) => {
        const originalIdx = q.choice_perm ? q.choice_perm[pos] : pos
        const isSelected = selectedOriginal === originalIdx
        const isEliminated = Object.hasOwn(elimOverrides, originalIdx)
          ? elimOverrides[originalIdx]
          : serverElimSet.has(originalIdx)
        const disabled = locked || isEliminated
        const cls = isEliminated
          ? 'border-gray-200 bg-gray-50 opacity-60'
          : isSelected && correctness === true ? 'border-emerald-400 bg-emerald-50'
          : isSelected && correctness === false ? 'border-red-400 bg-red-50'
          : isSelected ? 'border-indigo-400 bg-indigo-50'
          : locked ? 'border-gray-100 opacity-50 cursor-not-allowed'
          : 'border-gray-200 hover:bg-gray-50 cursor-pointer'
        return `
        <div class="quiz-choice-card flex items-center gap-3 p-3 rounded-xl border ${cls} ${disabled ? '' : 'cursor-pointer'}">
          <input type="radio" name="quiz-choice" class="quiz-choice-input flex-shrink-0" data-pos="${pos}" ${isSelected ? 'checked' : ''} ${disabled ? 'disabled' : ''} />
          <span class="flex-shrink-0 w-7 h-7 rounded-full bg-gray-100 text-gray-600 text-xs font-bold flex items-center justify-center" aria-hidden="true">${_htmlEsc(choiceLabels[pos] ?? String(pos + 1))}</span>
          <span class="text-sm flex-1 ${isEliminated ? 'text-gray-400' : ''}" dir="${rtl ? 'rtl' : 'auto'}">${_htmlEsc(c)}</span>
          <button type="button" class="quiz-eliminate-btn w-10 h-10 text-xl leading-none font-bold rounded-lg border flex-shrink-0 ${isEliminated ? 'border-amber-300 bg-amber-50 text-amber-700' : 'border-gray-200 text-gray-500 hover:bg-gray-100'}" data-choice="${originalIdx}" aria-label="${isEliminated ? 'ยกเลิกการตัดตัวเลือก' : 'ตัดตัวเลือก'} ${_htmlEsc(choiceLabels[pos] ?? String(pos + 1))}" aria-pressed="${isEliminated}"><span aria-hidden="true">✕</span></button>
        </div>`
      }).join('')}
    </div>
  `
  _renderMath(area)

  area.querySelectorAll('.quiz-choice-input').forEach(inp => inp.addEventListener('change', () => {
    const pos = parseInt(inp.dataset.pos, 10)
    if (_lockMode) {
      _submitAnswerToServer(q, pos)
    } else {
      _answers[q.question_id] = q.choice_perm ? q.choice_perm[pos] : pos
      _renderQuestion()
      _renderNav()
      _scheduleAutosave()
    }
  }))
  area.querySelectorAll('.quiz-choice-card').forEach(card => card.addEventListener('click', event => {
    if (event.target.closest('button')) return
    const input = card.querySelector('.quiz-choice-input')
    if (!input || input.disabled || input.checked) return
    input.checked = true
    input.dispatchEvent(new Event('change', { bubbles: true }))
  }))
  area.querySelectorAll('.quiz-eliminate-btn').forEach(btn => btn.addEventListener('click', () => {
    const choiceIdx = Number(btn.dataset.choice)
    const wasEliminated = Object.hasOwn(elimOverrides, choiceIdx)
      ? elimOverrides[choiceIdx]
      : serverElimSet.has(choiceIdx)
    _eliminationOverrides[q.question_id] = {
      ...elimOverrides,
      [choiceIdx]: !wasEliminated,
    }
    _renderQuestion()
  }))
}

// Persists one answer immediately via a dedicated RPC (instead of the batch
// heartbeat) so the server can enforce "no going back" and, in bonus mode,
// compute correctness + advance the combo streak — all without this client
// ever learning the answer key for any OTHER question.
async function _submitAnswerToServer(q, pos) {
  const chosenOriginal = q.choice_perm ? q.choice_perm[pos] : pos
  const prevAnswer = _answers[q.question_id]
  _answers[q.question_id] = chosenOriginal
  _renderQuestion() // optimistic lock while the request is in flight
  _renderNav()
  try {
    const result = await rpcSubmitQuizAnswer(_attempt.id, _sessionToken, q.question_id, chosenOriginal)
    if (!result?.accepted) {
      _answers[q.question_id] = prevAnswer
      showToast('บันทึกคำตอบไม่สำเร็จ ลองอีกครั้ง', 'warning')
      _renderQuestion(); _renderNav()
      return
    }
    if (_bonusMode) {
      const guardBefore = _bonusInventory.streak_guard ?? 0
      _answerCorrectness[q.question_id] = result.is_correct
      if (result.bonus_inventory) _bonusInventory = result.bonus_inventory
      _currentStreak = result.current_streak ?? _currentStreak
      _streakGuardProtected = result.is_correct === false && guardBefore > (_bonusInventory.streak_guard ?? 0)
      if (result.is_correct === true) _streakGuardProtected = false
      if (_streakGuardProtected) {
        showToast('ใช้เกราะรักษาสตรีคอัตโนมัติแล้ว สตรีคยังต่อเนื่องอยู่', 'success')
      }
      _flashAnswerEffect(result.is_correct, _currentStreak)
      _renderStreakBadge()
      _renderStreakNotice()
      _renderBonusToolbar()
      if (result.bonus_awarded?.length) _showBonusPopup(result.bonus_awarded)
    }
    _renderQuestion(); _renderNav(); _updateNavButtons()

    // ตอบผิด (รู้ผลทันทีเฉพาะโหมดคอมโบ/โบนัส) → เลื่อนไปข้อถัดไปให้อัตโนมัติ
    // หลังจากปล่อยให้เห็นเอฟเฟกต์สีแดงก่อนสักครู่ ไม่ต้องกดเองข้อไหนที่ตอบผิด
    if (_bonusMode && result.is_correct === false && _currentIdx < _questions.length - 1) {
      setTimeout(() => { if (_answers[q.question_id] === chosenOriginal) _goTo(_currentIdx + 1) }, 1400)
    }
  } catch (err) {
    _answers[q.question_id] = prevAnswer
    showToast('บันทึกคำตอบไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
    _renderQuestion(); _renderNav()
  }
}

function _renderStreakNotice() {
  const el = document.getElementById('quiz-streak-notice')
  if (!el) return
  el.innerHTML = _currentStreak > 0 ? `
    <div class="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
      <p class="font-bold">${_streakGuardProtected ? `เกราะช่วยรักษาสตรีค ${_currentStreak} ข้อไว้แล้ว 🛡️` : `ตอบถูกต่อเนื่อง ${_currentStreak} ข้อแล้ว 🌱`}</p>
      <p class="mt-1 text-xs text-emerald-700">ค่อยๆ อ่านโจทย์และทำอย่างตั้งใจ เพื่อรักษาความต่อเนื่องนี้นะ</p>
    </div>` : ''
}

let _quizEffectStylesInjected = false
function _ensureQuizEffectStyles() {
  if (_quizEffectStylesInjected) return
  _quizEffectStylesInjected = true
  const style = document.createElement('style')
  style.textContent = `
    @keyframes qzShake { 10%,90%{transform:translateX(-2px)} 20%,80%{transform:translateX(4px)} 30%,50%,70%{transform:translateX(-8px)} 40%,60%{transform:translateX(8px)} }
    @keyframes qzPop { 0%{transform:scale(1)} 40%{transform:scale(1.25)} 100%{transform:scale(1)} }
    .quiz-streak-pop { animation: qzPop .4s ease-out; }
  `
  document.head.appendChild(style)
}

// ข้อความให้กำลังใจตอนตอบผิด — สุ่มหมุนเวียนกันไม่ให้จำเจ
const _CALM_DOWN_MESSAGES = [
  'ไม่เป็นไรนะ ตั้งสติแล้วค่อยๆ ทำข้อต่อไป 💪',
  'พลาดนิดหน่อยไม่เป็นไร หายใจลึกๆ แล้วลุยข้อถัดไป 🌤️',
  'ใจเย็นๆ อ่านโจทย์ข้อต่อไปให้ครบก่อนเลือกนะ 🙂',
]

function _flashAnswerEffect(isCorrect, streak = 0) {
  _ensureQuizEffectStyles()
  const el = document.createElement('div')
  el.className = 'fixed inset-0 z-[97] flex items-center justify-center pointer-events-none'
  el.innerHTML = isCorrect
    ? `<div class="flex flex-col items-center gap-2">
        <div class="text-8xl animate-bounce" style="filter:drop-shadow(0 4px 12px rgba(16,185,129,.5))">✅</div>
        ${streak >= 2 ? `<div class="px-4 py-1.5 rounded-full bg-orange-500 text-white font-bold text-sm shadow-lg">🔥 ต่อเนื่อง ${streak} ข้อ!</div>` : ''}
      </div>`
    : `<div class="flex flex-col items-center gap-2">
        <div class="text-8xl" style="animation:qzShake .5s;filter:drop-shadow(0 4px 12px rgba(239,68,68,.5))">❌</div>
        <div class="px-4 py-1.5 rounded-full bg-white border border-red-200 text-red-500 font-semibold text-xs shadow-lg max-w-xs text-center">
          ${_CALM_DOWN_MESSAGES[Math.floor(Math.random() * _CALM_DOWN_MESSAGES.length)]}
        </div>
      </div>`
  document.body.appendChild(el)
  setTimeout(() => el.remove(), isCorrect ? 800 : 1300)
}

function _renderBonusToolbar() {
  const el = document.getElementById('quiz-bonus-toolbar')
  if (!el) return
  el.innerHTML = Object.entries(BONUS_META).map(([key, meta]) => {
    const count = key === 'choose_any'
      ? (_bonusInventory.choose_any ?? 0) + (_bonusInventory.retry_answer ?? 0)
      : (_bonusInventory[key] ?? 0)
    const passive = key === 'streak_guard'
    const hasHintTarget = key !== 'teacher_hint' || _questions.some(q => q.hint_available && _answers[q.question_id] === undefined)
    const ready = count > 0 && !passive && hasHintTarget
    const hasCharge = count > 0
    return `
    <button class="bonus-btn relative flex flex-col items-center justify-center w-14 h-14 rounded-2xl border text-xs font-bold flex-shrink-0 ${hasCharge ? 'bg-amber-50 border-amber-300 text-amber-700 shadow-[0_0_0_2px_rgba(245,158,11,0.25)]' : 'bg-gray-50 border-gray-200 text-gray-300'} ${ready ? 'animate-pulse' : ''}"
      data-bonus="${key}" ${ready ? '' : 'disabled'} title="${passive && count ? 'ทำงานอัตโนมัติเมื่อผู้สอบตอบผิด' : ''}">
      <span class="text-lg leading-none">${meta.icon}</span>
      <span class="text-[9px] leading-tight">${meta.label}</span>
      ${count > 1 || (passive && count > 0) ? `<span class="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-amber-500 text-white text-[9px] flex items-center justify-center">${count}</span>` : ''}
    </button>`
  }).join('')
  el.querySelectorAll('.bonus-btn').forEach(btn => btn.addEventListener('click', () => _onBonusClick(btn.dataset.bonus)))
}

function _showBonusPopup(awarded) {
  const modal = document.createElement('div')
  modal.className = 'fixed inset-0 z-[99] bg-black/50 flex items-center justify-center p-4'
  modal.innerHTML = `
    <div class="bg-white rounded-3xl overflow-hidden max-w-sm shadow-2xl text-center">
      <div class="h-2 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500"></div>
      <div class="p-6">
        <div class="mx-auto mb-4 w-16 h-16 rounded-full bg-amber-50 border-2 border-amber-100 flex items-center justify-center text-3xl animate-bounce">🎉</div>
        <p class="font-bold text-amber-600 text-lg mb-2">ตอบถูกติดต่อกัน! ได้รับโบนัส</p>
        <div class="flex justify-center gap-4 mb-4">
          ${awarded.map(k => `<div class="flex flex-col items-center gap-1"><span class="text-3xl">${BONUS_META[k].icon}</span><span class="text-xs font-bold text-gray-600">${BONUS_META[k].label}</span></div>`).join('')}
        </div>
        <button id="bonus-popup-ack" class="w-full py-3 rounded-2xl text-white font-bold text-sm shadow-lg" style="background:linear-gradient(135deg,#f59e0b,#d97706)">เยี่ยมมาก!</button>
      </div>
    </div>
  `
  document.body.appendChild(modal)
  modal.querySelector('#bonus-popup-ack').addEventListener('click', () => modal.remove())
  loadConfetti().then(() => fireConfetti('mid')).catch(() => {})
}

function _onBonusClick(bonusType, useWildcard = false) {
  if (bonusType === 'choose_any') { _openChooseAnyPicker(); return }
  if (bonusType === 'streak_guard' && useWildcard) { _useBonus('choose_any', null, 'streak_guard'); return }
  if (bonusType === 'extra_time') { _useBonus(useWildcard ? 'choose_any' : 'extra_time', null, useWildcard ? 'extra_time' : null); return }
  if (bonusType === 'fifty_fifty' || bonusType === 'reveal_answer') {
    const q = _questions[_currentIdx]
    if (_answers[q.question_id] !== undefined) {
      showToast('ใช้ได้เฉพาะข้อที่ยังไม่ได้ตอบ — ไปที่ข้อนั้นก่อนแล้วค่อยใช้โบนัส', 'warning')
      return
    }
    _useBonus(useWildcard ? 'choose_any' : bonusType, q.question_id, useWildcard ? bonusType : null)
    return
  }
  if (bonusType === 'fix_wrong') _openFixWrongPicker(useWildcard)
  if (bonusType === 'replace_question') _openReplaceQuestionPicker(useWildcard)
  if (bonusType === 'ask_teacher') _openAskTeacherModal(useWildcard)
  if (bonusType === 'teacher_hint') {
    const q = _questions[_currentIdx]
    if (_answers[q.question_id] === undefined && q.hint_available) _useBonus(useWildcard ? 'choose_any' : bonusType, q.question_id, useWildcard ? bonusType : null)
    else _openHintPicker(useWildcard)
  }
}

function _openChooseAnyPicker() {
  const options = ['fifty_fifty', 'fix_wrong', 'extra_time', 'teacher_hint', 'replace_question', 'ask_teacher', 'streak_guard']
  const modal = document.createElement('div')
  modal.className = 'fixed inset-0 z-[98] bg-black/40 flex items-center justify-center p-4'
  modal.innerHTML = `
    <div class="bg-white rounded-3xl p-5 w-full max-w-sm shadow-2xl">
      <p class="font-bold text-gray-800 text-sm mb-1">เลือกโบนัสที่ต้องการใช้</p>
      <p class="text-[11px] text-gray-500 mb-3">เลือกได้ทุกปุ่มโบนัส ยกเว้นเปิดเฉลย</p>
      <div class="grid grid-cols-2 gap-2 mb-4">
        ${options.map(key => `<button class="choose-bonus flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-3 text-left text-xs font-bold text-amber-800 hover:bg-amber-100" data-bonus="${key}"><span class="text-lg">${BONUS_META[key].icon}</span>${BONUS_META[key].label}</button>`).join('')}
      </div>
      <button id="choose-bonus-cancel" class="w-full py-2 rounded-xl border border-gray-200 text-gray-500 text-xs font-semibold">ยกเลิก</button>
    </div>
  `
  document.body.appendChild(modal)
  modal.querySelector('#choose-bonus-cancel').addEventListener('click', () => modal.remove())
  modal.querySelectorAll('.choose-bonus').forEach(btn => btn.addEventListener('click', () => {
    const selected = btn.dataset.bonus
    modal.remove()
    _onBonusClick(selected, true)
  }))
}

function _openReplaceQuestionPicker(useWildcard = false) {
  const unansweredIdxs = _questions.map((q, i) => i).filter(i => _answers[_questions[i].question_id] === undefined)
  if (!unansweredIdxs.length) { showToast('ไม่มีข้อที่ยังไม่ได้ตอบให้เปลี่ยน', 'warning'); return }
  const modal = document.createElement('div')
  modal.className = 'fixed inset-0 z-[98] bg-black/40 flex items-center justify-center p-4'
  modal.innerHTML = `
    <div class="bg-white rounded-3xl p-5 w-full max-w-xs shadow-2xl">
      <p class="font-bold text-gray-800 text-sm mb-1">เลือกข้อที่ต้องการเปลี่ยน</p>
      <p class="text-[11px] text-gray-500 mb-3">เลือกได้เฉพาะข้อที่ยังไม่ได้ตอบ ระบบจะสุ่มข้อใหม่ให้</p>
      <div class="flex flex-wrap gap-2 mb-4">
        ${unansweredIdxs.map(i => `<button class="replace-question-pick w-10 h-10 rounded-xl bg-violet-50 border border-violet-200 text-violet-700 font-bold text-xs" data-idx="${i}">${i + 1}</button>`).join('')}
      </div>
      <button id="replace-question-cancel" class="w-full py-2 rounded-xl border border-gray-200 text-gray-500 text-xs font-semibold">ยกเลิก</button>
    </div>
  `
  document.body.appendChild(modal)
  modal.querySelector('#replace-question-cancel').addEventListener('click', () => modal.remove())
  modal.querySelectorAll('.replace-question-pick').forEach(btn => btn.addEventListener('click', async () => {
    const idx = parseInt(btn.dataset.idx, 10)
    modal.remove()
    const oldQuestionId = _questions[idx].question_id
    const used = await _useBonus(useWildcard ? 'choose_any' : 'replace_question', oldQuestionId, useWildcard ? 'replace_question' : null)
    if (used) _goTo(idx)
  }))
}

function _openAskTeacherModal(useWildcard = false) {
  const q = _questions[_currentIdx]
  const modal = document.createElement('div')
  modal.className = 'fixed inset-0 z-[98] bg-black/40 flex items-center justify-center p-4'
  modal.innerHTML = `
    <form class="bg-white rounded-3xl p-5 w-full max-w-sm shadow-2xl">
      <p class="font-bold text-gray-800 text-sm mb-1">🙋 ถามครู</p>
      <p class="text-[11px] text-gray-500 mb-3">ส่งคำถามเกี่ยวกับข้อนี้ให้ครูผู้สอน ครูจะตอบกลับในหน้าสอบนี้</p>
      <p class="text-xs text-gray-600 rounded-xl bg-gray-50 p-3 mb-3 line-clamp-3">ข้อ ${_currentIdx + 1}: ${_htmlEsc(q.question_text)}</p>
      <textarea name="message" maxlength="500" required rows="3" class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-violet-400" placeholder="พิมพ์คำถามของคุณ (ไม่เกิน 500 ตัวอักษร)"></textarea>
      <div class="flex gap-2 mt-3">
        <button type="button" class="ask-teacher-cancel flex-1 py-2 rounded-xl border border-gray-200 text-gray-500 text-xs font-semibold">ยกเลิก</button>
        <button type="submit" class="flex-1 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold">ส่งคำถาม</button>
      </div>
    </form>`
  document.body.appendChild(modal)
  modal.querySelector('.ask-teacher-cancel').addEventListener('click', () => modal.remove())
  modal.querySelector('form').addEventListener('submit', async event => {
    event.preventDefault()
    const button = modal.querySelector('[type="submit"]')
    button.disabled = true
    button.textContent = 'กำลังส่ง...'
    try {
      const inventory = await rpcAskQuizTeacher(_attempt.id, _sessionToken, q.question_id, modal.querySelector('textarea').value.trim(), useWildcard)
      modal.remove()
      _bonusInventory = inventory ?? _bonusInventory
      _renderBonusToolbar()
      showToast('ส่งคำถามถึงครูแล้ว รอคำตอบได้ในหน้าสอบนี้', 'success')
      _pollTeacherAnswers()
    } catch (err) {
      button.disabled = false
      button.textContent = 'ส่งคำถาม'
      showToast('ส่งคำถามไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
    }
  })
}

async function _pollTeacherAnswers() {
  if (!_attempt?.id || _attempt.status !== 'in_progress') return
  try {
    const rows = await rpcGetMyQuizTeacherQuestions(_attempt.id)
    for (const row of rows) {
      if (row.response && !_seenTeacherAnswers.has(row.id)) {
        _seenTeacherAnswers.add(row.id)
        _showTeacherAnswer(row.response)
      }
    }
  } catch { /* retry transient network errors on the next poll */ }
}

function _showTeacherAnswer(response) {
  const modal = document.createElement('div')
  modal.className = 'fixed inset-0 z-[99] bg-black/50 flex items-center justify-center p-4'
  modal.innerHTML = `<div class="bg-white rounded-3xl p-5 w-full max-w-sm shadow-2xl"><p class="font-bold text-violet-700 mb-2">💬 ครูตอบคำถามแล้ว</p><p class="text-sm text-gray-700 whitespace-pre-wrap">${_htmlEsc(response)}</p><button class="mt-4 w-full rounded-xl bg-violet-600 py-2 text-sm font-bold text-white">รับทราบ</button></div>`
  document.body.appendChild(modal)
  modal.querySelector('button').addEventListener('click', () => modal.remove())
}

function _openHintPicker(useWildcard = false) {
  const hintIdxs = _questions.map((_, i) => i).filter(i =>
    !!_questions[i].hint_available && _answers[_questions[i].question_id] === undefined)
  if (!hintIdxs.length) { showToast('ไม่มีข้อที่ยังไม่ตอบและมีคำใบ้จากครู', 'warning'); return }
  const modal = document.createElement('div')
  modal.className = 'fixed inset-0 z-[98] bg-black/40 flex items-center justify-center p-4'
  modal.innerHTML = `
    <div class="bg-white rounded-3xl p-5 w-full max-w-xs shadow-2xl">
      <p class="font-bold text-gray-800 text-sm mb-1">เลือกข้อเพื่อเปิดคำใบ้</p>
      <p class="text-[11px] text-gray-500 mb-3">เลือกได้เฉพาะข้อที่ยังไม่ได้ตอบ</p>
      <div class="flex flex-wrap gap-2 mb-4">
        ${hintIdxs.map(i => `<button class="hint-pick w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 font-bold text-xs" data-idx="${i}">${i + 1}</button>`).join('')}
      </div>
      <button id="hint-cancel" class="w-full py-2 rounded-xl border border-gray-200 text-gray-500 text-xs font-semibold">ยกเลิก</button>
    </div>
  `
  document.body.appendChild(modal)
  modal.querySelector('#hint-cancel').addEventListener('click', () => modal.remove())
  modal.querySelectorAll('.hint-pick').forEach(btn => btn.addEventListener('click', async () => {
    const idx = parseInt(btn.dataset.idx, 10)
    modal.remove()
    _goTo(idx)
    await _useBonus(useWildcard ? 'choose_any' : 'teacher_hint', _questions[idx].question_id, useWildcard ? 'teacher_hint' : null)
  }))
}

function _openFixWrongPicker(useWildcard = false) {
  const wrongIdxs = _questions.map((_, i) => i).filter(i =>
    _answerCorrectness[_questions[i].question_id] === false && !_unlockedForEdit.has(_questions[i].question_id))
  if (!wrongIdxs.length) { showToast('ยังไม่มีข้อที่ตอบผิดให้แก้ไข', 'warning'); return }
  const modal = document.createElement('div')
  modal.className = 'fixed inset-0 z-[98] bg-black/40 flex items-center justify-center p-4'
  modal.innerHTML = `
    <div class="bg-white rounded-3xl p-5 w-full max-w-xs shadow-2xl">
      <p class="font-bold text-gray-800 text-sm mb-3">เลือกข้อที่จะแก้ไข</p>
      <div class="flex flex-wrap gap-2 mb-4">
        ${wrongIdxs.map(i => `<button class="fix-pick w-10 h-10 rounded-xl bg-red-50 border border-red-200 text-red-600 font-bold text-xs" data-idx="${i}">${i + 1}</button>`).join('')}
      </div>
      <button id="fix-cancel" class="w-full py-2 rounded-xl border border-gray-200 text-gray-500 text-xs font-semibold">ยกเลิก</button>
    </div>
  `
  document.body.appendChild(modal)
  modal.querySelector('#fix-cancel').addEventListener('click', () => modal.remove())
  modal.querySelectorAll('.fix-pick').forEach(btn => btn.addEventListener('click', async () => {
    const idx = parseInt(btn.dataset.idx, 10)
    modal.remove()
    await _useBonus(useWildcard ? 'choose_any' : 'fix_wrong', _questions[idx].question_id, useWildcard ? 'fix_wrong' : null)
    _goTo(idx)
  }))
}

async function _useBonus(bonusType, questionId, selectedBonusType = null) {
  try {
    const effectType = selectedBonusType ?? bonusType
    const result = await rpcUseQuizBonus(_attempt.id, _sessionToken, bonusType, questionId, selectedBonusType)
    if (!result?.ok) { showToast(result?.message ?? 'ใช้โบนัสไม่สำเร็จ', 'warning'); return false }
    _bonusInventory = result.bonus_inventory ?? _bonusInventory
    if (effectType === 'replace_question') {
      const index = _questions.findIndex(q => q.question_id === questionId)
      if (index < 0 || !result.replacement_question) throw new Error('ไม่พบข้อใหม่ที่ระบบสุ่มให้')
      _questions[index] = result.replacement_question
    }
    if (effectType === 'fifty_fifty' && result.eliminated_indices) {
      _eliminatedChoices[questionId] = result.eliminated_indices
    }
    if (effectType === 'fix_wrong' || effectType === 'retry_answer') {
      _unlockedForEdit.add(questionId)
    }
    if (effectType === 'extra_time' && result.new_time_remaining_sec != null) {
      _deadlineMs += 30000
      _updateTimerDisplay()
    }
    if (effectType === 'reveal_answer' && result.revealed_index != null) {
      _answers[questionId] = result.revealed_index
      _answerCorrectness[questionId] = true
    }
    if (effectType === 'teacher_hint') {
      _revealedHints[questionId] = result.message || _questions.find(q => q.question_id === questionId)?.hint || ''
      const question = _questions.find(q => q.question_id === questionId)
      if (question) question.hint = _revealedHints[questionId]
    }
    _renderBonusToolbar()
    _renderQuestion()
    _renderNav()
    showToast('ใช้โบนัสสำเร็จ', 'success')
    return true
  } catch (err) {
    showToast('ใช้โบนัสไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
    return false
  }
}

function _scheduleAutosave() {
  clearTimeout(_autosaveDebounce)
  _autosaveDebounce = setTimeout(_doHeartbeat, 800)
}

async function _doHeartbeat() {
  if (!_attempt || _attempt.status !== 'in_progress' || !_sessionToken) return

  // Backstop for the blur event: if a 'blur' somehow doesn't fire (edge
  // cases vary across browsers/OSes), this periodic check still catches a
  // window that lost OS-level focus, e.g. iPad Split View / Slide Over.
  if (!document.hasFocus()) await _reportViolation('focus_lost')
  if (!_attempt || _attempt.status !== 'in_progress') return // just got terminated by the check above

  const remaining = Math.max(0, Math.round((_deadlineMs - Date.now()) / 1000))
  try {
    // In lock/bonus mode, answers are already persisted authoritatively by
    // submit_quiz_answer() per question — passing null here means "leave
    // answers unchanged", so this call only syncs the countdown.
    const expired = await rpcHeartbeat(_attempt.id, _sessionToken, _lockMode ? null : _answers, remaining)
    if (expired) {
      _teardown()
      _attempt.status = 'submitted'
      await _renderResultScreen(document.getElementById('quiz-root'))
    }
  } catch (err) {
    console.warn('quiz heartbeat failed', err)
  }
}

function _startTimer() {
  _updateTimerDisplay()
  _timerInterval = setInterval(() => {
    const remaining = Math.max(0, Math.round((_deadlineMs - Date.now()) / 1000))
    _updateTimerDisplay(remaining)
    if (remaining <= 0) {
      clearInterval(_timerInterval)
      _submitAttempt()
    }
  }, 1000)
}

function _updateTimerDisplay(remainingOverride) {
  const remaining = remainingOverride ?? Math.max(0, Math.round((_deadlineMs - Date.now()) / 1000))
  const mm = Math.floor(remaining / 60).toString().padStart(2, '0')
  const ss = (remaining % 60).toString().padStart(2, '0')
  const el = document.getElementById('quiz-timer')
  if (el) el.textContent = `${mm}:${ss}`
}

function _attachAntiCheat() {
  document.addEventListener('visibilitychange', _onVisibilityChange)
  document.addEventListener('fullscreenchange', _onFullscreenChange)
  // 'blur' catches what visibility/fullscreen miss on iPad Split View / Slide
  // Over: the page stays visually visible (not hidden) while the OS moves
  // keyboard/touch focus to the other split-screen app.
  window.addEventListener('blur', _onWindowBlur)
  window.addEventListener('focus', _onWindowFocus)
  _requestWakeLock()
}

function _detachAntiCheat() {
  document.removeEventListener('visibilitychange', _onVisibilityChange)
  document.removeEventListener('fullscreenchange', _onFullscreenChange)
  window.removeEventListener('blur', _onWindowBlur)
  window.removeEventListener('focus', _onWindowFocus)
  _cancelPendingViolation()
  _releaseWakeLock()
  if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {})
}

// กันจอมือถือดับเองระหว่างทำข้อสอบ (บาง OS ตั้งล็อกจออัตโนมัติไว้สั้นๆ) ซึ่งถ้า
// จอดับจริงจะโดนนับเป็นออกนอกหน้าสอบทั้งที่ไม่ได้ตั้งใจ — รองรับ Android Chrome
// ดี, iOS Safari รองรับตั้งแต่ 16.4 ขึ้นไปเท่านั้น (รุ่นเก่ากว่าไม่มี API นี้เลย
// จึงต้องพึ่งเกณฑ์ผ่อนผันใน _scheduleViolation ด้านล่างเป็นตาข่ายสำรอง)
async function _requestWakeLock() {
  try {
    if ('wakeLock' in navigator && _attempt?.status === 'in_progress') {
      _wakeLock = await navigator.wakeLock.request('screen')
      _wakeLock.addEventListener('release', () => { _wakeLock = null })
    }
  } catch { /* ไม่รองรับ/ถูกปฏิเสธ — ไม่ถือเป็น error ร้ายแรง มี fallback ชั้นอื่นอยู่แล้ว */ }
}
function _releaseWakeLock() {
  _wakeLock?.release().catch(() => {})
  _wakeLock = null
}

function _onVisibilityChange() {
  if (document.hidden) {
    _scheduleViolation('visibility_change')
  } else {
    _cancelPendingViolation()
    if (_attempt?.status === 'in_progress') _requestWakeLock() // wake lock หลุดอัตโนมัติตอนสลับแท็บ ต้องขอใหม่ทุกครั้งที่กลับมา
  }
}

function _onFullscreenChange() {
  if (document.fullscreenElement) _cancelPendingViolation()
  else if (_attempt?.status === 'in_progress') _scheduleViolation('fullscreen_exit')
}

function _onWindowBlur() {
  _scheduleViolation('focus_lost')
}

function _onWindowFocus() {
  _cancelPendingViolation()
}

// เกณฑ์ผ่อนผัน: ถ้าจอดับ/สลับหน้าแวบเดียวแล้วกลับมาโฟกัสภายในเวลาสั้นๆ (เช่น
// จอดับเองจากตั้งค่าล็อกอัตโนมัติของเครื่อง แล้วนักเรียนปลดล็อกกลับมาทันที) จะ
// ไม่นับเป็นการออกนอกหน้าสอบ — ต่างจากการสลับไปแอปอื่นค้างไว้นานซึ่งจะครบ
// เวลาผ่อนผันแล้วนับจริง
const VIOLATION_GRACE_MS = 2500
function _scheduleViolation(type) {
  if (_violationGraceTimer) return // มีรอบผ่อนผันค้างอยู่แล้ว ไม่ตั้งซ้ำ
  _violationGraceTimer = setTimeout(() => {
    _violationGraceTimer = null
    _reportViolation(type)
  }, VIOLATION_GRACE_MS)
}
function _cancelPendingViolation() {
  if (_violationGraceTimer) { clearTimeout(_violationGraceTimer); _violationGraceTimer = null }
}

let _lastViolationReportAt = 0
async function _reportViolation(type) {
  if (!_attempt || _attempt.status !== 'in_progress') return
  // Debounce: the blur event and the hasFocus() heartbeat backstop can both
  // fire for the same real incident within moments of each other — without
  // this, one genuine focus-loss could get double-counted as two strikes.
  const now = Date.now()
  if (now - _lastViolationReportAt < 3000) return
  _lastViolationReportAt = now
  try {
    const result = await rpcRecordViolation(_attempt.id, type)
    if (result.terminated) {
      _teardown()
      _attempt.status = 'terminated_violation'
      _renderLockedScreen(document.getElementById('quiz-root'))
    } else {
      _showViolationWarning(result.violation_count)
    }
  } catch (err) {
    console.warn('report violation failed', err)
  }
}

function _showViolationWarning(count) {
  document.getElementById('quiz-violation-modal')?.remove()
  const modal = document.createElement('div')
  modal.id = 'quiz-violation-modal'
  modal.className = 'fixed inset-0 z-[99] bg-black/60 flex items-center justify-center p-4'
  modal.innerHTML = `
    <div class="bg-white rounded-3xl overflow-hidden max-w-sm shadow-2xl text-center">
      <div class="h-2 bg-gradient-to-r from-red-500 via-rose-500 to-red-600"></div>
      <div class="p-6">
        <div class="mx-auto mb-4 w-16 h-16 rounded-full bg-red-50 border-2 border-red-100 flex items-center justify-center animate-pulse">
          <span class="text-3xl">⚠️</span>
        </div>
        <p class="font-bold text-red-600 text-lg mb-2">ตรวจพบว่าออกนอกหน้าสอบ! (ครั้งที่ ${count}/2)</p>
        <p class="text-sm text-gray-600 mb-5">หากออกนอกหน้าสอบอีกครั้ง ระบบจะ<strong class="text-red-600">ส่งคำตอบอัตโนมัติและล็อกไม่ให้ทำต่อ</strong></p>
        <button id="quiz-violation-ack" class="w-full py-3 rounded-2xl text-white font-bold text-sm shadow-lg"
          style="background:linear-gradient(135deg,#ef4444,#dc2626);box-shadow:0 4px 14px rgba(239,68,68,0.4)">รับทราบ</button>
      </div>
    </div>
  `
  document.body.appendChild(modal)
  modal.querySelector('#quiz-violation-ack').addEventListener('click', () => modal.remove())
}

async function _confirmSubmit() {
  const unanswered = _questions.length - Object.keys(_answers).length
  const ok = await showDangerConfirm({
    title: unanswered > 0 ? `ยังเหลือ ${unanswered} ข้อที่ยังไม่ได้ตอบ` : 'ยืนยันส่งคำตอบ?',
    message: unanswered > 0 ? 'ต้องการส่งคำตอบเลยหรือไม่?' : 'เมื่อส่งแล้วจะแก้ไขคำตอบไม่ได้อีก',
    confirmText: 'ส่งคำตอบ',
  })
  if (!ok) return
  await _submitAttempt()
}

async function _submitAttempt() {
  if (_submitting) return
  _submitting = true
  clearInterval(_timerInterval)
  clearInterval(_autosaveInterval)
  clearInterval(_teacherQuestionPoll)
  clearTimeout(_autosaveDebounce)

  const submitBtn = document.getElementById('btn-submit')
  if (submitBtn) setButtonLoading(submitBtn, true)

  await _doHeartbeat().catch(() => {})
  try {
    await rpcSubmitAttempt(_attempt.id)
    _detachAntiCheat()
    _attempt.status = 'submitted'
    await _renderResultScreen(document.getElementById('quiz-root'))
  } catch (err) {
    showToast('ส่งคำตอบไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
    _submitting = false
    if (submitBtn) setButtonLoading(submitBtn, false, 'ส่งคำตอบ')
    // attempt is still in_progress server-side — resume the countdown/autosave/anti-cheat
    _startTimer()
    _autosaveInterval = setInterval(_doHeartbeat, 15000)
    _teacherQuestionPoll = setInterval(_pollTeacherAnswers, 5000)
  }
}

function _teardown() {
  clearInterval(_timerInterval)
  clearInterval(_autosaveInterval)
  clearInterval(_teacherQuestionPoll)
  clearInterval(_perQTimerInterval)
  _perQTimerInterval = null
  clearTimeout(_autosaveDebounce)
  _detachAntiCheat()
}

async function _renderResultScreen(root) {
  let fresh
  try {
    fresh = await getQuizAttempt(_attempt.id)
  } catch (err) {
    root.innerHTML = _messageScreen('🚫', 'ไม่พบผลสอบ', 'แบบทดสอบนี้อาจถูกลบไปแล้ว กรุณาติดต่อครูผู้สอน')
    return
  }
  _attempt = fresh
  const quiz = fresh.quizzes
  const reviewPolicy = quiz?.review_policy ?? 'total_only'
  const scorePct = fresh.score_pct ?? 0

  const rank = await rpcGetMyRank(_attempt.id).catch(() => null)
  const rankHtml = (rank && rank.total_participants > 1)
    ? `<p class="text-sm text-indigo-100 mt-2">🏆 อันดับที่ ${rank.my_rank} จาก ${rank.total_participants} คน</p>`
    : ''

  // สรุปคะแนนทุกครั้ง + สิทธิ์ที่เหลือ + ปุ่มทำอีกครั้ง/ยืนยันจบ — แสดงทุกครั้งที่
  // จบรอบ (ไม่ใช่แค่ตอนใช้สิทธิ์ครบแล้วเหมือนเดิม) เพื่อให้นักเรียนเห็นสถานะ
  // ตัวเองชัดเจนตั้งแต่รอบแรก ไม่ต้องเดาว่าเหลือกี่ครั้ง
  let allAttemptsHtml = ''
  let actionsHtml = ''
  if (quiz?.max_attempts > 1) {
    const [allAttempts, finalization] = await Promise.all([
      getMyQuizAttemptHistory(fresh.quiz_id, fresh.student_id).catch(() => []),
      getQuizFinalization(fresh.quiz_id, fresh.student_id).catch(() => null),
    ])
    const mode = quiz.attempt_scoring_mode ?? 'last'
    const finalAttemptNo = mode === 'highest'
      ? allAttempts.reduce((best, a) => (a.score_pct ?? 0) > (best?.score_pct ?? -1) ? a : best, null)?.attempt_number
      : mode === 'first' ? allAttempts[0]?.attempt_number
      : allAttempts[allAttempts.length - 1]?.attempt_number
    const modeLabel = { first: 'ครั้งแรก', last: 'ครั้งล่าสุด', highest: 'คะแนนสูงสุด' }[mode] ?? mode
    const remaining = Math.max(0, quiz.max_attempts - allAttempts.length)

    allAttemptsHtml = `
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <div class="flex items-center justify-between mb-3">
          <p class="text-xs font-bold text-gray-500">สรุปคะแนนทุกครั้ง</p>
          <p class="text-xs font-bold ${remaining > 0 && !finalization ? 'text-indigo-600' : 'text-gray-400'}">เหลือสิทธิ์ ${remaining}/${quiz.max_attempts} ครั้ง</p>
        </div>
        <div class="space-y-1.5">
          ${allAttempts.map(a => `
            <div class="flex items-center justify-between text-sm ${a.attempt_number === finalAttemptNo ? 'font-bold text-indigo-700' : 'text-gray-500'}">
              <span>ครั้งที่ ${a.attempt_number}${a.status === 'terminated_violation' ? ' (ถูกล็อก)' : ''}${a.attempt_number === finalAttemptNo ? ' ⭐' : ''}</span>
              <span>${a.score_pct != null ? a.score_pct.toFixed(1) + '%' : '—'}</span>
            </div>`).join('')}
        </div>
        <p class="text-[11px] text-gray-400 mt-3">⭐ = คะแนนที่ใช้บันทึกจริง (ตามที่ครูตั้งไว้: ${modeLabel})</p>
      </div>`

    if (finalization) {
      actionsHtml = `
      <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center">
        <p class="text-sm font-bold text-emerald-700">✅ ยืนยันบันทึกคะแนนสอบขั้นสุดท้ายแล้ว</p>
        <p class="text-xs text-emerald-600 mt-1">คะแนนถูกบันทึกเข้าสมุดคะแนนแล้ว — ทำแบบทดสอบนี้ซ้ำอีกไม่ได้แล้ว</p>
      </div>`
    } else if (remaining > 0) {
      actionsHtml = `
      <p class="text-[11px] text-gray-400 text-center">⚠️ คะแนนยังไม่เข้าสมุดคะแนนจนกว่าจะกด "ยืนยันบันทึกคะแนนสอบขั้นสุดท้าย"</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button id="btn-quiz-retake" class="py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow">ทำอีกครั้ง (เหลือ ${remaining} สิทธิ์)</button>
        <button id="btn-quiz-finalize" class="py-3 rounded-2xl border-2 border-gray-200 text-gray-600 font-bold text-sm hover:bg-gray-50">ยืนยันบันทึกคะแนนสอบขั้นสุดท้าย</button>
      </div>`
    } else {
      actionsHtml = `
      <p class="text-[11px] text-gray-400 text-center">⚠️ คะแนนยังไม่เข้าสมุดคะแนนจนกว่าจะกดยืนยัน</p>
      <button id="btn-quiz-finalize" class="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow">ยืนยันบันทึกคะแนนสอบขั้นสุดท้าย</button>`
    }
  }

  let detailHtml = ''
  if (reviewPolicy !== 'total_only') {
    const questions = await rpcGetAttemptQuestions(_attempt.id).catch(() => [])
    detailHtml = `<div class="space-y-3 mt-5">` + questions.map((q, i) => {
      const isCorrect = q.is_correct
      const border = isCorrect === true ? 'border-emerald-200' : isCorrect === false ? 'border-red-200' : 'border-gray-100'
      const badge = isCorrect === true
        ? '<span class="text-xs font-bold text-emerald-700">✓ ถูก</span>'
        : isCorrect === false ? '<span class="text-xs font-bold text-red-600">✗ ผิด</span>' : ''
      const choicesHtml = reviewPolicy === 'full_review'
        ? `<ul class="mt-2 space-y-1">${q.choices.map((c, pos) => {
            const originalIdx = q.choice_perm ? q.choice_perm[pos] : pos
            const wasChosen = fresh.answers[q.question_id] === originalIdx
            const isRight = q.correct_choice_index === originalIdx
            const cls = isRight ? 'text-emerald-700 font-bold' : wasChosen ? 'text-red-600 font-bold' : 'text-gray-500'
            return `<li class="text-xs ${cls}">${isRight ? '✓' : wasChosen ? '✗' : '○'} ${_htmlEsc(c)}</li>`
          }).join('')}</ul>
          ${q.explanation ? `<p class="text-xs text-gray-500 mt-2 italic">💡 ${_htmlEsc(q.explanation)}</p>` : ''}`
        : ''
      return `
        <div class="bg-white rounded-2xl border ${border} p-4">
          <div class="flex items-start justify-between gap-2 mb-1">
            <p class="text-xs text-gray-400">ข้อ ${i + 1}</p>
            ${badge}
          </div>
          <p class="text-sm font-semibold text-gray-800">${_htmlEsc(q.question_text)}</p>
          ${choicesHtml}
        </div>`
    }).join('') + `</div>`
  }

  root.innerHTML = `
    <div class="max-w-2xl mx-auto space-y-4">
      <div class="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-3xl p-8 text-center text-white shadow-lg">
        <p class="text-sm text-indigo-100 mb-1">ส่งคำตอบเรียบร้อยแล้ว</p>
        <p class="text-5xl font-extrabold">${scorePct.toFixed(1)}%</p>
        ${rankHtml}
      </div>
      ${allAttemptsHtml}
      ${actionsHtml}
      ${detailHtml}
      <button id="btn-back-overview" class="w-full py-3 rounded-2xl border border-gray-200 text-gray-600 font-bold text-sm hover:bg-gray-50">← กลับหน้าภาพรวม</button>
    </div>
  `
  document.getElementById('btn-back-overview').addEventListener('click', () => { window.location.href = 'student.html' })

  // หมายเหตุ: ต้องจับ reference ปุ่มไว้ในตัวแปรก่อน await ใดๆ เสมอ — e.currentTarget
  // จะกลายเป็น null ทันทีที่ handler ข้ามจุด await แรกไป (พฤติกรรมมาตรฐานของ
  // DOM event object ไม่ใช่บั๊ก browser) ถ้าใช้ e.currentTarget หลัง await จะ
  // throw เงียบๆ แบบจับไม่ได้ (อยู่นอก try) ทำให้ทั้ง handler หยุดทำงานทันทีโดย
  // ไม่มี error ให้เห็นเลย — เจอบั๊กนี้จริงกับปุ่มยืนยันคะแนนขั้นสุดท้าย (2026-08-27)
  document.getElementById('btn-quiz-retake')?.addEventListener('click', async e => {
    const btn = e.currentTarget
    const originalLabel = btn.textContent
    setButtonLoading(btn, true)
    try {
      const next = await rpcStartAttempt(fresh.quiz_id)
      window.location.href = `quiz-exam.html?attempt=${next.id}`
    } catch (err) {
      showToast('เริ่มรอบใหม่ไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      setButtonLoading(btn, false, originalLabel)
    }
  })

  document.getElementById('btn-quiz-finalize')?.addEventListener('click', async e => {
    const btn = e.currentTarget
    const ok = await showDangerConfirm({
      title: 'ยืนยันบันทึกคะแนนสอบขั้นสุดท้าย?',
      message: 'คะแนนจะถูกบันทึกเข้าสมุดคะแนนจริงตอนนี้ และหลังยืนยันแล้วจะไม่สามารถกลับเข้ามาทำแบบทดสอบนี้ได้อีก',
      confirmText: 'ยืนยันจบการสอบ',
    })
    if (!ok) return
    setButtonLoading(btn, true)
    try {
      await rpcConfirmQuizFinal(fresh.quiz_id)
      await _renderResultScreen(root)
    } catch (err) {
      showToast('ยืนยันไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      setButtonLoading(btn, false, 'ยืนยันบันทึกคะแนนสอบขั้นสุดท้าย')
    }
  })

  if (reviewPolicy !== 'total_only') _renderMath(root)

  const confettiTier = scorePct >= 80 ? 'high' : scorePct >= 50 ? 'mid' : null
  if (confettiTier) loadConfetti().then(() => fireConfetti(confettiTier)).catch(() => {})
}
