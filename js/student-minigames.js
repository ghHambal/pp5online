import '../css/student-minigames.css'
import { getLearningGames, getLearningGameQuestions } from './student-learning-games-api.js'

const STARTER_GAMES = {
  match: {
    game_key: 'match', kind: 'match', title: 'จับคู่คำศัพท์อังกฤษ', subtitle: 'จับคู่คำกับความหมายให้ครบ', icon_key: 'match',
    settings: { minutes: '3–5 นาที' }, questions: [
      { left: 'learn', right: 'เรียนรู้' }, { left: 'question', right: 'คำถาม' }, { left: 'answer', right: 'คำตอบ' }, { left: 'friend', right: 'เพื่อน' },
      { left: 'water', right: 'น้ำ' }, { left: 'school', right: 'โรงเรียน' }, { left: 'book', right: 'หนังสือ' }, { left: 'plant', right: 'พืช' },
    ],
  },
  sort: {
    game_key: 'sort', kind: 'sort', title: 'นักสืบจัดหมวด', subtitle: 'สังเกตสิ่งรอบตัว แล้วแยกให้อยู่กลุ่มที่ถูก', icon_key: 'sort',
    settings: { minutes: '2–4 นาที', categories: ['สัตว์', 'พืช', 'สิ่งมีชีวิตอื่น', 'สิ่งไม่มีชีวิต'] }, questions: [
      { label: 'ผีเสื้อ', category: 'สัตว์', explain: 'ผีเสื้อเป็นสัตว์และมีวงจรชีวิตของตัวเอง' }, { label: 'ต้นมะม่วง', category: 'พืช', explain: 'ต้นมะม่วงเป็นพืช สร้างอาหารด้วยแสงได้' },
      { label: 'ก้อนหิน', category: 'สิ่งไม่มีชีวิต', explain: 'ก้อนหินไม่ใช่สิ่งมีชีวิตและไม่เจริญเติบโตเอง' }, { label: 'เห็ด', category: 'สิ่งมีชีวิตอื่น', explain: 'เห็ดเป็นสิ่งมีชีวิต แต่จัดอยู่ในกลุ่มรา ไม่ใช่พืช' },
      { label: 'แมว', category: 'สัตว์', explain: 'แมวเป็นสัตว์' }, { label: 'ดินสอ', category: 'สิ่งไม่มีชีวิต', explain: 'ดินสอไม่ได้มีชีวิต' }, { label: 'ต้นกล้วย', category: 'พืช', explain: 'ต้นกล้วยเป็นพืช' },
      { label: 'ปลา', category: 'สัตว์', explain: 'ปลาเป็นสัตว์ที่อาศัยอยู่ในน้ำ' }, { label: 'เมฆ', category: 'สิ่งไม่มีชีวิต', explain: 'เมฆไม่ใช่สิ่งมีชีวิต แม้จะเปลี่ยนรูปร่างได้' },
    ],
  },
  sequence: {
    game_key: 'sequence', kind: 'sequence', title: 'เรียงลำดับวัฏจักรน้ำ', subtitle: 'เรียงเหตุการณ์ให้เป็นวงจรที่ถูกต้อง', icon_key: 'sequence',
    settings: { minutes: '2–4 นาที', summary: 'น้ำระเหย กลั่นตัวเป็นเมฆ ตกลงมาเป็นฝน แล้วไหลกลับไปสะสมในแหล่งน้ำ ก่อนเริ่มหมุนเวียนอีกครั้ง' }, questions: [
      { label: 'ดวงอาทิตย์ทำให้น้ำระเหยเป็นไอน้ำ', order: 0 }, { label: 'ไอน้ำเย็นตัวและรวมกันเป็นเมฆ', order: 1 }, { label: 'หยดน้ำตกลงมาเป็นฝน', order: 2 }, { label: 'น้ำไหลรวมในแม่น้ำ ทะเลสาบ และทะเล', order: 3 },
    ],
  },
  quiz: {
    game_key: 'quiz', kind: 'quiz', title: 'ภารกิจสมองไว', subtitle: 'ตอบคำถามสั้น ๆ พร้อมอ่านเหตุผลหลังตอบ', icon_key: 'quiz',
    settings: { minutes: '3–5 นาที', bonus_enabled: true }, questions: [
      { q: 'ถ้าต้นไม้ได้รับแสง น้ำ และอากาศเพียงพอ สิ่งใดช่วยให้ต้นไม้สร้างอาหารได้?', choices: ['แสงอาทิตย์', 'เสียงดัง', 'ลมแรง'], answer: 0, explain: 'พืชใช้พลังงานจากแสงในการสังเคราะห์ด้วยแสง', hint: 'พืชใช้พลังงานจากสิ่งที่ส่องสว่าง' },
      { q: 'รูปแบบตัวเลข 2, 4, 6, 8 ถัดไปคืออะไร?', choices: ['9', '10', '12'], answer: 1, explain: 'แต่ละจำนวนเพิ่มขึ้นครั้งละ 2', hint: 'ลองดูว่าตัวเลขเพิ่มขึ้นเท่าไรทุกครั้ง' },
      { q: 'ข้อใดเป็นการใช้ข้อมูลอย่างรอบคอบ?', choices: ['เชื่อทันทีเมื่อเห็นยอดแชร์มาก', 'ตรวจสอบที่มาและเทียบหลายแหล่ง', 'ส่งต่อก่อนอ่าน'], answer: 1, explain: 'การตรวจสอบที่มาและเปรียบเทียบข้อมูลช่วยลดความเข้าใจผิด', hint: 'ก่อนเชื่อ ให้ตรวจที่มาและมองหาอีกแหล่งหนึ่ง' },
      { q: 'น้ำแข็งวางไว้ในห้องอุ่นแล้วกลายเป็นน้ำ เรียกการเปลี่ยนสถานะนี้ว่าอะไร?', choices: ['การแข็งตัว', 'การหลอมเหลว', 'การควบแน่น'], answer: 1, explain: 'ของแข็งเปลี่ยนเป็นของเหลวเรียกว่าการหลอมเหลว', hint: 'ของแข็งกำลังเปลี่ยนเป็นของเหลว' },
      { q: 'ถ้ามีส้ม 12 ผล แบ่งให้เพื่อน 3 คนเท่า ๆ กัน แต่ละคนได้กี่ผล?', choices: ['3', '4', '9'], answer: 1, explain: '12 ÷ 3 = 4 ผลต่อคน', hint: 'แบ่งจำนวนทั้งหมดออกเป็น 3 กลุ่มเท่ากัน' },
    ],
  },
}

const GAME_GROUPS = { match: 'จำและเชื่อมโยง', sort: 'คิดและจัดระบบ', sequence: 'คิดเป็นลำดับ', quiz: 'ภารกิจสั้น', code: 'เกมสร้างสรรค์' }
const GAME_ICONS = {
  match: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 13h13v10H9zM26 25h13v10H26z"/><path d="M22 18h5a6 6 0 0 1 0 12h-1"/></svg>',
  sort: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 11h14v11H8zM26 11h14v11H26zM17 26h14v11H17z"/><path d="M15 22v4m18-4v4"/></svg>',
  sequence: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M11 13h10v9H11zM27 26h10v9H27z"/><path d="M21 17h8l-3-3m3 3-3 3M27 31h-8l3-3m-3 3 3 3"/></svg>',
  quiz: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 8 39 16v16l-15 8-15-8V16z"/><path d="M19 20a5 5 0 1 1 8 4c-2 1-3 2-3 4m0 5h.1"/></svg>',
  code: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="m17 14-10 10 10 10m14-20 10 10-10 10m-5-24-5 28"/></svg>',
  battle: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 13h12v10H8zM28 25h12v10H28zM20 18h8M20 30h8"/><path d="m17 10 6 6m8 16 6 6"/></svg>',
}
const BONUS_LABELS = {
  fifty_fifty: '50/50', fix_wrong: 'แก้ข้อผิด', extra_time: '+30 วินาที', reveal_answer: 'เปิดเฉลย',
  teacher_hint: 'คำใบ้ครู', replace_question: 'เปลี่ยนข้อ', streak_guard: 'เซฟสตรีค', choose_any: 'เลือกโบนัส',
}
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const shuffle = values => [...values].map(value => [Math.random(), value]).sort((a, b) => a[0] - b[0]).map(([, value]) => value)
const normalizeGame = (game, questions) => ({ ...game, questions: questions.map(row => row.payload), questionRows: questions })

export async function renderStudentMiniGames(student) {
  const root = document.getElementById('stu-content')
  if (!root) return
  let games = Object.values(STARTER_GAMES)
  let activeGame = null
  let mismatchTimer = null
  let gameTimer = null
  let iframeResizeObserver = null
  window._cleanupStudentMiniGames = () => {
    if (mismatchTimer) clearTimeout(mismatchTimer)
    if (gameTimer) clearInterval(gameTimer)
    iframeResizeObserver?.disconnect()
    mismatchTimer = null
    activeGame = null
    root.onclick = null
    window.removeEventListener('message', onSandboxMessage)
  }
  root.onclick = event => {
    const button = event.target.closest('[data-action]')
    if (!button || !root.contains(button)) return
    const { action, game, index, category, bonus } = button.dataset
    if (action === 'start') startGame(game)
    else if (action === 'home') renderHub()
    else if (action === 'restart') startGame(activeGame?.game_key)
    else if (action === 'battle') window._stuNav?.('active-battle')
    else if (action === 'flip' && activeGame?.kind === 'match') flipCard(Number(index))
    else if (action === 'sort-answer' && activeGame?.kind === 'sort') answerQuestion(category)
    else if (action === 'sequence-pick' && activeGame?.kind === 'sequence') pickSequence(Number(index))
    else if (action === 'sequence-undo' && activeGame?.kind === 'sequence') undoSequence()
    else if (action === 'sequence-check' && activeGame?.kind === 'sequence') checkSequence()
    else if (action === 'quiz-answer' && ['quiz', 'sort'].includes(activeGame?.kind)) answerQuestion(Number(index))
    else if (action === 'quiz-next') nextQuestion()
    else if (action === 'bonus-use') useBonus(bonus)
    else if (action === 'bonus-choice') useBonus(button.dataset.bonus, true)
    else if (action === 'bonus-close') {
      activeGame.bonusPicker = false
      if (activeGame.kind === 'code') refreshCodeControls()
      else renderGame()
    }
  }

  const fallback = async () => Object.values(STARTER_GAMES).map(game => normalizeGame({ ...game, id: null, is_published: true, is_active: true }, game.questions.map((payload, sort_order) => ({ payload, sort_order, is_active: true }))))
  try {
    const rows = await getLearningGames({ student: true })
    if (rows.length) {
      games = await Promise.all(rows.map(async game => normalizeGame(game, await getLearningGameQuestions(game.id))))
    } else games = await fallback()
  } catch {
    games = await fallback()
  }
  renderHub()

  function renderHub() {
    if (gameTimer) clearInterval(gameTimer)
    gameTimer = null
    activeGame = null
    const playables = games.filter(game => game.is_active !== false && game.is_published !== false)
    root.innerHTML = `<main class="pp5-mg-shell" aria-label="มินิเกมเรียนรู้">
      <header class="pp5-mg-heading"><div><p class="pp5-mg-kicker">ลานเกมการเรียนรู้</p><h1>เลือกเกมที่อยากเล่น</h1><p>${student?.full_name ? `สวัสดี ${esc(student.full_name.split(/\s+/)[0])} — ` : ''}แตะการ์ดเพื่อเริ่มได้เลย</p></div><span class="pp5-mg-count">${playables.length + 1} เกม</span></header>
      <section class="pp5-mg-grid" aria-label="เกมที่เล่นได้">${playables.map(game => `<button type="button" class="pp5-mg-card pp5-mg-card--${esc(game.icon_key || game.kind)}" data-action="start" data-game="${esc(game.game_key)}" aria-label="เล่น ${esc(game.title)}">
        <span class="pp5-mg-card-mark">${GAME_ICONS[game.icon_key] || GAME_ICONS[game.kind] || GAME_ICONS.code}</span><span class="pp5-mg-card-copy"><span class="pp5-mg-card-meta">${esc(GAME_GROUPS[game.kind] || GAME_GROUPS.code)}<span>${esc(game.settings?.minutes || 'เล่นคนเดียว')}</span></span><strong>${esc(game.title)}</strong><span class="pp5-mg-card-subtitle">${esc(game.subtitle)}</span></span><span class="pp5-mg-card-enter" aria-hidden="true">↗</span>
      </button>`).join('')}
      <button type="button" class="pp5-mg-card pp5-mg-card--battle" data-action="battle" aria-label="เปิด ACTIVE BATTLE"><span class="pp5-mg-card-mark">${GAME_ICONS.battle}</span><span class="pp5-mg-card-copy"><span class="pp5-mg-card-meta">เล่นกับเพื่อน</span><strong>ACTIVE BATTLE</strong><span class="pp5-mg-card-subtitle">เข้าร่วมสนามแข่งเมื่อครูเปิดให้ห้อง</span></span><span class="pp5-mg-card-enter" aria-hidden="true">↗</span></button></section>
      <p class="pp5-mg-note">เล่นเพื่อฝึกคิดและทบทวน เนื้อหาในเกมไม่บันทึกเป็นคะแนนรายวิชา</p>
    </main>`
  }

  function startGame(gameKey) {
    const game = games.find(item => item.game_key === gameKey)
    if (!game) return renderHub()
    if (mismatchTimer) clearTimeout(mismatchTimer)
    if (gameTimer) clearInterval(gameTimer)
    const questions = [...(game.questions || [])]
    activeGame = { ...game, questions, index: 0, correct: 0, streak: 0, bonusInventory: {}, feedback: null, wrongIndexes: [], hiddenChoices: [], selected: [], checked: false, bonusNotice: '', turns: 0, usedBonusForQuestion: {}, askedQuestion: false }
    const limitSeconds = Number(game.settings?.time_limit_seconds)
    if (['quiz', 'sort', 'code'].includes(game.kind) && limitSeconds > 0) activeGame.deadlineAt = Date.now() + limitSeconds * 1000
    if (game.kind === 'match') {
      activeGame.cards = shuffle(questions.flatMap((pair, pairId) => [
        { pairId, label: pair.left, matched: false, open: false }, { pairId, label: pair.right, matched: false, open: false },
      ]))
    } else if (game.kind === 'sort') activeGame.items = shuffle(questions)
    else if (game.kind === 'sequence') activeGame.options = shuffle(questions.map((item, order) => ({ label: item.label, order: Number(item.order ?? order) })))
    else if (game.kind === 'code') activeGame.answeredIndexes = new Set()
    renderGame()
    if (activeGame.deadlineAt) {
      const timedGame = activeGame
      gameTimer = setInterval(() => {
        if (activeGame !== timedGame || !timedGame.deadlineAt) return
        const remaining = Math.max(0, Math.ceil((timedGame.deadlineAt - Date.now()) / 1000))
        const clock = root.querySelector('.pp5-mg-timer strong')
        if (clock) clock.textContent = formatTime(remaining)
        if (remaining === 0) {
          clearInterval(gameTimer)
          gameTimer = null
          timedGame.timeExpired = true
          timedGame.feedback = null
          renderGame()
        }
      }, 250)
    }
  }

  function formatTime(seconds) {
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
  }

  function stopTimer() {
    if (gameTimer) clearInterval(gameTimer)
    gameTimer = null
  }

  function frame(content, { progress = true } = {}) {
    const game = activeGame
    const total = game.kind === 'match' ? game.questions.length : game.kind === 'sort' ? game.items.length : game.questions.length
    const current = game.kind === 'match' ? game.cards.filter(card => card.matched).length / 2 : game.kind === 'sort' ? game.index : game.index
    root.innerHTML = `<main class="pp5-mg-play"><nav class="pp5-mg-play-nav"><button type="button" data-action="home" aria-label="กลับหน้ารวมเกม"><span aria-hidden="true">←</span> เกมทั้งหมด</button><span>${esc(game.title)}</span></nav><section class="pp5-mg-board"><header class="pp5-mg-board-head"><span class="pp5-mg-game-icon">${GAME_ICONS[game.icon_key] || GAME_ICONS[game.kind] || GAME_ICONS.code}</span><div><p>${esc(GAME_GROUPS[game.kind] || GAME_GROUPS.code)}</p><h1>${esc(game.title)}</h1></div></header>${progress && total ? `<div class="pp5-mg-progress"><div><span>ภารกิจ</span><strong>${Math.min(current + 1, total)} / ${total}</strong></div><span class="pp5-mg-progress-track"><i style="transform:scaleX(${Math.min(100, Math.round(current / total * 100)) / 100})"></i></span></div>` : ''}${game.deadlineAt ? `<div class="pp5-mg-timer"><span>เวลาที่เหลือ</span><strong>${formatTime(Math.max(0, Math.ceil((game.deadlineAt - Date.now()) / 1000)))}</strong></div>` : ''}${game.bonusNotice ? `<p class="pp5-mg-bonus-notice" role="status">${esc(game.bonusNotice)}</p>` : ''}${content}${renderBonusToolbar()}</section></main>`
    if (game.kind === 'code') mountGameCode(root.querySelector('iframe'))
  }

  function renderGame() {
    if (!activeGame) return renderHub()
    const game = activeGame
    if (game.kind === 'code') return renderCodeGame()
    if (game.kind === 'match') return renderMatch()
    if (game.kind === 'sort') return renderSort()
    if (game.kind === 'sequence') return renderSequence()
    return renderQuiz()
  }

  function finishScreen(message, summary) {
    return `<div class="pp5-mg-finish" role="status"><span class="pp5-mg-finish-mark">✓</span><h2>${esc(message)}</h2><p>${esc(summary)}</p><button type="button" data-action="restart">เล่นอีกครั้ง</button></div>`
  }

  function renderMatch() {
    const state = activeGame
    const matches = state.cards.filter(card => card.matched).length / 2
    const done = matches === state.questions.length
    const content = done ? finishScreen('จับคู่ครบแล้ว', `ใช้การเปิดการ์ด ${state.turns} ครั้ง · ลองทบทวนคำที่ยังจำไม่แม่น`) : `<div class="pp5-mg-match-stats"><span>จับคู่แล้ว <strong>${matches}/${state.questions.length}</strong></span><span>เปิดการ์ด ${state.turns} ครั้ง</span></div><div class="pp5-mg-match-grid">${state.cards.map((card, index) => `<button type="button" data-action="flip" data-index="${index}" aria-label="${card.open || card.matched ? esc(card.label) : `การ์ดที่ ${index + 1}`}" aria-pressed="${card.open || card.matched}" ${card.open || card.matched || state.locked ? 'disabled' : ''}>${card.open || card.matched ? esc(card.label) : '✦'}</button>`).join('')}</div>`
    frame(content, { progress: false })
  }

  function flipCard(index) {
    const state = activeGame
    const card = state?.cards[index]
    if (!card || card.matched || card.open || state.locked) return
    card.open = true
    state.selected.push(index)
    if (state.selected.length === 2) {
      state.turns++
      const [firstIndex, secondIndex] = state.selected
      const first = state.cards[firstIndex]
      const second = state.cards[secondIndex]
      if (first.pairId === second.pairId) {
        first.matched = second.matched = true
        state.selected = []
        renderGame()
      } else {
        state.locked = true
        renderGame()
        mismatchTimer = setTimeout(() => {
          if (activeGame !== state) return
          first.open = second.open = false
          state.selected = []
          state.locked = false
          mismatchTimer = null
          renderGame()
        }, 800)
      }
    } else renderGame()
  }

  function currentItem() {
    if (activeGame.kind === 'sort') return activeGame.items[activeGame.index]
    return activeGame.questions[activeGame.index]
  }

  function renderSort() {
    const state = activeGame
    if (state.timeExpired) return frame(finishScreen('หมดเวลาแล้ว', `ตอบถูก ${state.correct} จาก ${state.items.length} ข้อ · เล่นอีกครั้งเพื่อฝึกต่อได้`))
    if (state.index >= state.items.length) {
      stopTimer()
      return frame(finishScreen('ภารกิจสำเร็จ', `ตอบถูก ${state.correct} จาก ${state.items.length} ข้อ · การจัดหมวดช่วยให้เห็นความสัมพันธ์ของสิ่งต่าง ๆ`))
    }
    const item = currentItem()
    const categories = state.settings?.categories || [...new Set(state.items.map(row => row.category).filter(Boolean))]
    const options = state.feedback ? '' : `<div class="pp5-mg-answer-grid">${categories.map((label, index) => `<button type="button" data-action="sort-answer" data-category="${esc(label)}" class="${state.hiddenChoices.includes(index) ? 'is-hidden' : ''}">${esc(label)}</button>`).join('')}</div>`
    const feedback = state.feedback ? `<div class="pp5-mg-feedback ${state.feedback.correct ? 'is-right' : 'is-wrong'}" role="status"><strong>${state.feedback.correct ? 'ถูกต้อง' : `คำตอบคือ ${esc(item.category)}`}</strong><p>${esc(item.explain)}</p>${!state.feedback.correct && state.bonusInventory.fix_wrong ? `<button data-action="bonus-use" data-bonus="fix_wrong">ใช้โบนัสแก้ข้อผิด</button>` : ''}<button data-action="quiz-next">ข้อต่อไป →</button></div>` : ''
    frame(`<p class="pp5-mg-question-prompt">สิ่งนี้อยู่ในกลุ่มใด?</p><h2 class="pp5-mg-question">${esc(item.label)}</h2>${options}${feedback}`)
  }

  function renderSequence() {
    const state = activeGame
    const isCorrect = state.selected.map(i => state.options[i].order).every((order, index) => order === index)
    const result = state.checked ? `<div class="pp5-mg-feedback ${isCorrect ? 'is-right' : 'is-wrong'}" role="status"><strong>${isCorrect ? 'เรียงถูกแล้ว' : 'ลองดูเฉลยลำดับอีกครั้ง'}</strong><p>${esc(state.settings?.summary || '')}</p><ol>${state.questions.map(item => `<li>${esc(item.label)}</li>`).join('')}</ol><button data-action="restart">ลองอีกครั้ง</button></div>` : ''
    frame(`<p class="pp5-mg-question-prompt">แตะขั้นตอนตามลำดับที่คิดว่าถูก ${state.selected.length ? `· เลือกแล้ว ${state.selected.length}/${state.options.length}` : ''}</p><ol class="pp5-mg-selected-sequence">${state.selected.map((optionIndex, order) => `<li><span>${order + 1}</span>${esc(state.options[optionIndex].label)}</li>`).join('') || '<li class="is-empty">แตะรายการด้านล่างเพื่อเริ่มเรียง</li>'}</ol>${!state.checked ? `<div class="pp5-mg-sequence-options">${state.options.map((option, index) => `<button type="button" data-action="sequence-pick" data-index="${index}" ${state.selected.includes(index) ? 'disabled' : ''}>${esc(option.label)}</button>`).join('')}</div><div class="pp5-mg-sequence-actions"><button type="button" data-action="sequence-undo" ${state.selected.length ? '' : 'disabled'}>ย้อนหนึ่งขั้น</button><button type="button" data-action="sequence-check" ${state.selected.length === state.options.length ? '' : 'disabled'}>ตรวจลำดับ</button></div>` : result}`)
  }

  function pickSequence(index) {
    if (!activeGame || activeGame.checked || activeGame.selected.includes(index)) return
    activeGame.selected.push(index)
    renderGame()
  }

  function undoSequence() {
    if (!activeGame?.selected.length) return
    activeGame.selected.pop()
    renderGame()
  }

  function checkSequence() {
    if (!activeGame || activeGame.selected.length !== activeGame.options.length) return
    activeGame.checked = true
    renderGame()
  }

  function renderQuiz() {
    const state = activeGame
    const questions = state.questions
    if (state.timeExpired) return frame(finishScreen('หมดเวลาแล้ว', `ตอบถูก ${state.correct} จาก ${questions.length} ข้อ · เล่นอีกครั้งเพื่อฝึกต่อได้`))
    if (state.index >= questions.length) {
      stopTimer()
      return frame(finishScreen('จบภารกิจแล้ว', `ตอบถูก ${state.correct} จาก ${questions.length} ข้อ · คะแนนนี้อยู่ในรอบเกมเท่านั้น ไม่ส่งเป็นคะแนนรายวิชา`))
    }
    const question = currentItem()
    const options = state.feedback ? '' : `<div class="pp5-mg-answer-grid">${question.choices.map((choice, index) => `<button type="button" data-action="quiz-answer" data-index="${index}" class="${state.hiddenChoices.includes(index) ? 'is-hidden' : ''}">${esc(choice)}</button>`).join('')}</div>`
    const feedback = state.feedback ? `<div class="pp5-mg-feedback ${state.feedback.correct ? 'is-right' : 'is-wrong'}" role="status"><strong>${state.feedback.correct ? 'ถูกต้อง' : `คำตอบที่ถูก: ${esc(question.choices[question.answer])}`}</strong><p>${esc(question.explain)}</p>${!state.feedback.correct && state.bonusInventory.fix_wrong ? `<button data-action="bonus-use" data-bonus="fix_wrong">ใช้โบนัสแก้ข้อผิด</button>` : ''}<button data-action="quiz-next">ข้อต่อไป →</button></div>` : ''
    frame(`<h2 class="pp5-mg-question">${esc(question.q || question.prompt || question.question || 'คำถาม')}</h2>${options}${feedback}`)
  }

  function answerQuestion(value) {
    const state = activeGame
    if (!state || state.feedback || state.timeExpired) return
    const question = currentItem()
    const choices = state.kind === 'sort' ? (state.settings?.categories || [...new Set(state.items.map(row => row.category).filter(Boolean))]) : question.choices
    const correct = state.kind === 'sort' ? value === question.category : Number(value) === Number(question.answer)
    state.feedback = { correct, chosen: value }
    if (correct) {
      state.correct++
      state.streak++
      awardBonuses(state, question, choices)
    } else {
      state.wrongIndexes.push(state.index)
      if (state.bonusInventory.streak_guard > 0) {
        state.bonusInventory.streak_guard--
        state.bonusNotice = 'โบนัสเซฟสตรีคช่วยรักษาความต่อเนื่องไว้'
      } else state.streak = 0
    }
    renderGame()
  }

  function awardBonuses(state, question, choices) {
    if (state.streak > 0 && state.streak % 3 === 0) {
      const pool = ['streak_guard']
      if (choices?.length >= 3) pool.push('fifty_fifty')
      if (question.hint) pool.push('teacher_hint')
      if (state.wrongIndexes.length) pool.push('fix_wrong')
      if (state.index < state.questions.length - 1) pool.push('replace_question')
      if (state.deadlineAt) pool.push('extra_time')
      if (state.index > 0 && state.correct > 1) pool.push('choose_any')
      const reward = pool[Math.floor(Math.random() * pool.length)]
      state.bonusInventory[reward] = (state.bonusInventory[reward] || 0) + 1
      state.bonusNotice = `ตอบถูกต่อเนื่อง ${state.streak} ข้อ ได้โบนัส ${BONUS_LABELS[reward]}`
    }
    if (state.streak > 0 && state.streak % 6 === 0 && state.index < state.questions.length - 1) {
      state.bonusInventory.reveal_answer = (state.bonusInventory.reveal_answer || 0) + 1
      state.bonusNotice = `ตอบถูกต่อเนื่อง ${state.streak} ข้อ ได้โบนัสเปิดเฉลยเพิ่ม`
    }
  }

  function nextQuestion() {
    if (!activeGame?.feedback) return
    activeGame.index++
    activeGame.feedback = null
    activeGame.hiddenChoices = []
    activeGame.bonusNotice = ''
    activeGame.askedQuestion = false
    renderGame()
  }

  function useBonus(type, chosen = false) {
    const state = activeGame
    if (!state) return
    if (type === 'choose_any' && !chosen) {
      state.bonusPicker = true
      if (state.kind === 'code') refreshCodeControls()
      else renderGame()
      return
    }
    const wildcard = chosen && state.bonusPicker && state.bonusInventory.choose_any > 0
    if (!state.bonusInventory[type] && !wildcard) return
    if (type === 'streak_guard' && wildcard) {
      state.bonusInventory.choose_any--
      state.bonusInventory.streak_guard = (state.bonusInventory.streak_guard || 0) + 1
      state.bonusNotice = 'เพิ่มโบนัสเซฟสตรีคแล้ว'
      state.bonusPicker = false
      renderGame()
      return
    }
    if (state.kind === 'code') {
      state.bonusInventory[wildcard ? 'choose_any' : type]--
      root.querySelector('iframe')?.contentWindow?.postMessage({ channel: 'pp5-learning-game', type: 'bonus', bonus: type, inventory: state.bonusInventory, index: state.index }, '*')
      state.bonusPicker = false
      refreshCodeControls()
      return
    }
    const question = currentItem()
    const choices = state.kind === 'sort' ? (state.settings?.categories || [...new Set(state.items.map(row => row.category).filter(Boolean))]) : question?.choices
    if (type === 'fifty_fifty' && !state.feedback && choices?.length >= 3) {
      const answerIndex = state.kind === 'sort'
        ? choices.findIndex(choice => choice === question.category)
        : Number(question.answer)
      const wrongIndexes = choices.map((_, i) => i).filter(i => i !== answerIndex)
      state.hiddenChoices = shuffle(wrongIndexes).slice(0, wrongIndexes.length - 1)
    } else if (type === 'teacher_hint' && !state.feedback && question?.hint) {
      state.bonusNotice = `คำใบ้: ${question.hint}`
    } else if (type === 'reveal_answer' && !state.feedback) {
      state.bonusNotice = `เฉลย: ${state.kind === 'sort' ? question.category : (choices?.[question.answer] ?? question.answer)}`
    } else if (type === 'fix_wrong' && state.feedback && !state.feedback.correct) {
      state.feedback = { ...state.feedback, correct: true, repaired: true }
      state.correct++
      state.bonusNotice = 'แก้คำตอบที่ผิดแล้ว'
    } else if (type === 'streak_guard') {
      state.bonusNotice = 'โบนัสเซฟสตรีคจะทำงานอัตโนมัติเมื่อพลาด'
      state.bonusInventory[wildcard ? 'choose_any' : type]--
      if (wildcard) state.bonusInventory.streak_guard = (state.bonusInventory.streak_guard || 0) + 1
      state.bonusPicker = false
      renderGame()
      return
    } else if (type === 'extra_time' && state.deadlineAt) {
      state.deadlineAt += 30000
      state.bonusNotice = 'เพิ่มเวลาให้อีก 30 วินาที'
    } else if (type === 'replace_question' && !state.feedback) {
      const next = state.questions.findIndex((_, index) => index > state.index)
      if (next >= 0) [state.questions[state.index], state.questions[next]] = [state.questions[next], state.questions[state.index]]
      state.bonusNotice = next >= 0 ? 'เปลี่ยนเป็นคำถามถัดไปในคลังแล้ว' : 'ไม่มีคำถามอื่นให้เปลี่ยน'
    } else return
    state.bonusInventory[wildcard ? 'choose_any' : type]--
    state.usedBonusForQuestion[state.index] = [...(state.usedBonusForQuestion[state.index] || []), type]
    state.bonusPicker = false
    if (state.kind === 'code') {
      if (type === 'extra_time' && state.deadlineAt) state.deadlineAt += 30000
      root.querySelector('iframe')?.contentWindow?.postMessage({ channel: 'pp5-learning-game', type: 'bonus', bonus: type, inventory: state.bonusInventory, index: state.index, remaining_seconds: state.deadlineAt ? Math.max(0, Math.ceil((state.deadlineAt - Date.now()) / 1000)) : null }, '*')
      refreshCodeControls()
    } else renderGame()
  }

  function renderBonusToolbar() {
    const state = activeGame
    if (!state || !['quiz', 'sort', 'code'].includes(state.kind) || state.settings?.bonus_enabled === false) return ''
    const inventory = Object.entries(state.bonusInventory).filter(([, count]) => count > 0)
    const buttons = inventory.map(([type, count]) => `<button type="button" data-action="bonus-use" data-bonus="${type}" ${type === 'streak_guard' ? 'disabled' : ''}><span>${esc(BONUS_LABELS[type] || type)}</span><b>${count}</b></button>`).join('')
    const pickerTypes = ['fifty_fifty', 'fix_wrong', ...(state.deadlineAt ? ['extra_time'] : []), 'teacher_hint', 'replace_question', 'streak_guard']
    const picker = state.bonusPicker ? `<div class="pp5-mg-bonus-picker" role="dialog" aria-label="เลือกโบนัส"><p>เลือกโบนัสที่จะใช้</p>${pickerTypes.map(type => `<button data-action="bonus-choice" data-bonus="${type}">${esc(BONUS_LABELS[type])}</button>`).join('')}<button data-action="bonus-close">ปิด</button></div>` : ''
    return `<footer class="pp5-mg-bonuses"><div><strong>โบนัส</strong><span>ได้จากการตอบถูกต่อเนื่อง</span></div><div class="pp5-mg-bonus-actions">${buttons}</div>${picker}</footer>`
  }

  function renderCodeGame() {
    if (activeGame.timeExpired) return frame(finishScreen('หมดเวลาแล้ว', `ตอบถูก ${activeGame.correct} จาก ${activeGame.questions.length} ข้อ · เล่นอีกครั้งเพื่อฝึกต่อได้`))
    frame(`<div class="pp5-mg-code-stage"><iframe title="เกม ${esc(activeGame.title)}" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>`, { progress: false })
  }

  function mountGameCode(iframe) {
    if (!iframe || !activeGame?.source_code) return
    const trustedQuestions = JSON.stringify(activeGame.questions).replace(/</g, '\\u003c')
    const bootstrap = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; media-src 'none'; object-src 'none'; frame-src 'none'; form-action 'none'; base-uri 'none'"><script>window.PP5_GAME_DATA={questions:${trustedQuestions}};window.PP5_GAME_API={answer:(correct,index)=>parent.postMessage({channel:'pp5-learning-game',type:'answer',correct:!!correct,index:Number(index)},'*'),listenBonus:fn=>window.addEventListener('message',e=>{if(e.data?.channel==='pp5-learning-game'&&e.data.type==='bonus')fn(e.data)})};</script>`
    let source = String(activeGame.source_code).replace(/<\/?(?:html|head|body)[^>]*>/gi, '')
    source = source.replace(/<script\b[^>]*\bsrc\s*=\s*["'][^"']+["'][^>]*>[\s\S]*?<\/script\s*>/gi, '')
    source = source.replace(/<link\b[^>]*>/gi, '').replace(/\s(?:src|href)\s*=\s*["'](?:https?:|\/\/|javascript:)[^"']*["']/gi, '')
    iframe.srcdoc = `<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${bootstrap}<style>body{font:16px system-ui,sans-serif;margin:0;padding:16px;color:#19231d}button{font:inherit;cursor:pointer}</style></head><body>${source}</body></html>`
    iframe.onload = () => {
      if (activeGame?.bonusNotice) iframe.contentWindow?.postMessage({ channel: 'pp5-learning-game', type: 'bonus-state', inventory: activeGame.bonusInventory }, '*')
    }
  }

  function onSandboxMessage(event) {
    if (event.source !== root.querySelector('iframe')?.contentWindow || event.data?.channel !== 'pp5-learning-game') return
    if (event.data.type === 'answer') {
      const state = activeGame
      if (!state || state.kind !== 'code' || state.timeExpired) return
      const questionIndex = Number(event.data.index)
      if (!Number.isInteger(questionIndex) || questionIndex < 0 || questionIndex >= state.questions.length || state.answeredIndexes.has(questionIndex)) return
      state.answeredIndexes.add(questionIndex)
      state.index = questionIndex
      if (event.data.correct) {
        state.correct++
        state.streak++
        const item = state.questions[questionIndex] || {}
        awardBonuses(state, item, item.choices || [])
      } else if (state.bonusInventory.streak_guard > 0) {
        state.bonusInventory.streak_guard--
        state.bonusNotice = 'โบนัสเซฟสตรีคช่วยรักษาความต่อเนื่องไว้'
      } else state.streak = 0
      if (state.kind === 'code') {
        const iframe = root.querySelector('iframe')
        iframe?.contentWindow?.postMessage({ channel: 'pp5-learning-game', type: 'bonus-state', inventory: state.bonusInventory, notice: state.bonusNotice }, '*')
        const notice = root.querySelector('.pp5-mg-bonus-notice')
        if (state.bonusNotice) {
          if (notice) notice.textContent = state.bonusNotice
          else {
            const next = document.createElement('p')
            next.className = 'pp5-mg-bonus-notice'
            next.setAttribute('role', 'status')
            next.textContent = state.bonusNotice
            root.querySelector('.pp5-mg-board')?.insertBefore(next, root.querySelector('.pp5-mg-code-stage'))
          }
        }
        refreshCodeControls()
      } else renderGame()
    }
  }

  function refreshCodeControls() {
    if (!activeGame || activeGame.kind !== 'code') return
    const board = root.querySelector('.pp5-mg-board')
    if (!board) return
    board.querySelector('.pp5-mg-bonuses')?.remove()
    board.insertAdjacentHTML('beforeend', renderBonusToolbar())
  }
  window.addEventListener('message', onSandboxMessage)
}
