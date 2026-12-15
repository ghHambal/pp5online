const STARTER_GAMES = {
  match: {
    title: 'จับคู่คำศัพท์อังกฤษ',
    subtitle: 'จับคู่คำกับความหมายให้ครบ',
    icon: '🧠',
    color: 'violet',
    minutes: '3–5 นาที',
    pairs: [
      ['learn', 'เรียนรู้'], ['question', 'คำถาม'], ['answer', 'คำตอบ'], ['friend', 'เพื่อน'],
      ['water', 'น้ำ'], ['school', 'โรงเรียน'], ['book', 'หนังสือ'], ['plant', 'พืช'],
    ],
  },
  sort: {
    title: 'นักสืบจัดหมวด',
    subtitle: 'สังเกตสิ่งรอบตัว แล้วแยกให้อยู่กลุ่มที่ถูก',
    icon: '🔎',
    color: 'emerald',
    categories: ['สัตว์', 'พืช', 'สิ่งมีชีวิตอื่น', 'สิ่งไม่มีชีวิต'],
    items: [
      { label: 'ผีเสื้อ', category: 'สัตว์', explain: 'ผีเสื้อเป็นสัตว์และมีวงจรชีวิตของตัวเอง' },
      { label: 'ต้นมะม่วง', category: 'พืช', explain: 'ต้นมะม่วงเป็นพืช สร้างอาหารด้วยแสงได้' },
      { label: 'ก้อนหิน', category: 'สิ่งไม่มีชีวิต', explain: 'ก้อนหินไม่ใช่สิ่งมีชีวิตและไม่เจริญเติบโตเอง' },
      { label: 'เห็ด', category: 'สิ่งมีชีวิตอื่น', explain: 'เห็ดเป็นสิ่งมีชีวิต แต่จัดอยู่ในกลุ่มรา ไม่ใช่พืช' },
      { label: 'แมว', category: 'สัตว์', explain: 'แมวเป็นสัตว์' },
      { label: 'ดินสอ', category: 'สิ่งไม่มีชีวิต', explain: 'ดินสอไม่ได้มีชีวิต' },
      { label: 'ต้นกล้วย', category: 'พืช', explain: 'ต้นกล้วยเป็นพืช' },
      { label: 'ปลา', category: 'สัตว์', explain: 'ปลาเป็นสัตว์ที่อาศัยอยู่ในน้ำ' },
      { label: 'เมฆ', category: 'สิ่งไม่มีชีวิต', explain: 'เมฆไม่ใช่สิ่งมีชีวิต แม้จะเปลี่ยนรูปร่างได้' },
    ],
  },
  sequence: {
    title: 'เรียงลำดับวัฏจักรน้ำ',
    subtitle: 'เรียงเหตุการณ์ให้เป็นวงจรที่ถูกต้อง',
    icon: '💧',
    color: 'sky',
    steps: [
      'ดวงอาทิตย์ทำให้น้ำระเหยเป็นไอน้ำ',
      'ไอน้ำเย็นตัวและรวมกันเป็นเมฆ',
      'หยดน้ำตกลงมาเป็นฝน',
      'น้ำไหลรวมในแม่น้ำ ทะเลสาบ และทะเล',
    ],
    explanation: 'น้ำระเหย กลั่นตัวเป็นเมฆ ตกลงมาเป็นฝน แล้วไหลกลับไปสะสมในแหล่งน้ำ ก่อนเริ่มหมุนเวียนอีกครั้ง',
  },
  quiz: {
    title: 'ภารกิจสมองไว',
    subtitle: 'ตอบคำถามสั้น ๆ พร้อมอ่านเหตุผลหลังตอบ',
    icon: '⚡',
    color: 'amber',
    questions: [
      { q: 'ถ้าต้นไม้ได้รับแสง น้ำ และอากาศเพียงพอ สิ่งใดช่วยให้ต้นไม้สร้างอาหารได้?', choices: ['แสงอาทิตย์', 'เสียงดัง', 'ลมแรง'], answer: 0, explain: 'พืชใช้พลังงานจากแสงในการสังเคราะห์ด้วยแสง' },
      { q: 'รูปแบบตัวเลข 2, 4, 6, 8 ถัดไปคืออะไร?', choices: ['9', '10', '12'], answer: 1, explain: 'แต่ละจำนวนเพิ่มขึ้นครั้งละ 2' },
      { q: 'ข้อใดเป็นการใช้ข้อมูลอย่างรอบคอบ?', choices: ['เชื่อทันทีเมื่อเห็นยอดแชร์มาก', 'ตรวจสอบที่มาและเทียบหลายแหล่ง', 'ส่งต่อก่อนอ่าน'], answer: 1, explain: 'การตรวจสอบที่มาและเปรียบเทียบข้อมูลช่วยลดความเข้าใจผิด' },
      { q: 'น้ำแข็งวางไว้ในห้องอุ่นแล้วกลายเป็นน้ำ เรียกการเปลี่ยนสถานะนี้ว่าอะไร?', choices: ['การแข็งตัว', 'การหลอมเหลว', 'การควบแน่น'], answer: 1, explain: 'ของแข็งเปลี่ยนเป็นของเหลวเรียกว่าการหลอมเหลว' },
      { q: 'ถ้ามีส้ม 12 ผล แบ่งให้เพื่อน 3 คนเท่า ๆ กัน แต่ละคนได้กี่ผล?', choices: ['3', '4', '9'], answer: 1, explain: '12 ÷ 3 = 4 ผลต่อคน' },
    ],
  },
}

const GAME_CARDS = [
  { key: 'match', group: 'จำและเชื่อมโยง', tag: 'เล่นคนเดียว', tagClass: 'bg-violet-50 text-violet-700', tint: 'from-violet-500 to-fuchsia-500' },
  { key: 'sort', group: 'คิดและจัดระบบ', tag: 'เล่นคนเดียว', tagClass: 'bg-emerald-50 text-emerald-700', tint: 'from-emerald-500 to-teal-500' },
  { key: 'sequence', group: 'คิดเป็นลำดับ', tag: 'เล่นคนเดียว', tagClass: 'bg-sky-50 text-sky-700', tint: 'from-sky-500 to-cyan-500' },
  { key: 'quiz', group: 'ภารกิจสั้น', tag: 'เล่นคนเดียว', tagClass: 'bg-amber-50 text-amber-700', tint: 'from-amber-400 to-orange-500' },
]

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const shuffle = values => [...values].map(value => [Math.random(), value]).sort((a, b) => a[0] - b[0]).map(([, value]) => value)

export function renderStudentMiniGames(student) {
  const root = document.getElementById('stu-content')
  if (!root) return
  let activeGame = null
  let mismatchTimer = null
  window._cleanupStudentMiniGames = () => {
    if (mismatchTimer) clearTimeout(mismatchTimer)
    mismatchTimer = null
    activeGame = null
    root.onclick = null
  }
  root.onclick = event => {
    const button = event.target.closest('button[data-action]')
    if (!button || !root.contains(button)) return
    const { action, game, index, category } = button.dataset
    if (action === 'start') startGame(game)
    else if (action === 'home') renderHub()
    else if (action === 'restart') startGame(activeGame?.key)
    else if (activeGame?.key === 'match' && action === 'flip') flipCard(Number(index))
    else if (activeGame?.key === 'sort' && action === 'sort-answer') answerSort(category)
    else if (activeGame?.key === 'sequence' && action === 'sequence-pick') pickSequence(Number(index))
    else if (activeGame?.key === 'sequence' && action === 'sequence-undo') undoSequence()
    else if (activeGame?.key === 'sequence' && action === 'sequence-check') checkSequence()
    else if (activeGame?.key === 'quiz' && action === 'quiz-answer') answerQuiz(Number(index))
    else if (action === 'battle') window._stuNav?.('active-battle')
  }

  function renderHub() {
    activeGame = null
    root.innerHTML = `
      <div class="mx-auto max-w-3xl px-4 pb-8 pt-5 sm:px-6">
        <section class="overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-violet-900 to-fuchsia-800 p-5 text-white shadow-lg sm:p-7">
          <div class="flex items-start justify-between gap-4">
            <div><p class="text-xs font-bold uppercase tracking-[.2em] text-violet-200">พร้อมเล่นได้เลย</p>
              <h1 class="mt-1 text-2xl font-black sm:text-3xl">มินิเกมเรียนรู้</h1>
              <p class="mt-2 max-w-xl text-sm leading-6 text-violet-100">${student?.full_name ? `สวัสดี ${esc(student.full_name.split(/\s+/)[0])} ` : ''}เลือกเกมสั้น ๆ เพื่อฝึกจำ คิด และค้นหาคำตอบได้ตามจังหวะของตัวเอง</p>
            </div><span class="text-5xl" aria-hidden="true">🎮</span>
          </div>
          <div class="mt-5 flex flex-wrap gap-2 text-[11px] font-semibold text-violet-50"><span class="rounded-full bg-white/15 px-3 py-1.5">ไม่ต้องรอครูเปิด</span><span class="rounded-full bg-white/15 px-3 py-1.5">เล่นได้บนมือถือ</span><span class="rounded-full bg-white/15 px-3 py-1.5">ลองใหม่ได้</span></div>
        </section>

        <div class="mb-3 mt-7 flex items-end justify-between gap-3"><div><h2 class="text-lg font-extrabold text-slate-900">เลือกภารกิจ</h2><p class="mt-0.5 text-xs text-slate-500">ชุดเริ่มต้นพร้อมเล่น · ไม่บันทึกเป็นคะแนนรายวิชา</p></div><span class="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-500">${GAME_CARDS.length} เกม</span></div>
        <div class="grid gap-3 sm:grid-cols-2">${GAME_CARDS.map(card => {
          const item = STARTER_GAMES[card.key]
          return `<article class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div class="h-1.5 bg-gradient-to-r ${card.tint}"></div><div class="p-4 sm:p-5">
              <div class="flex items-start justify-between gap-3"><span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-3xl">${item.icon}</span><span class="rounded-full px-2.5 py-1 text-[10px] font-bold ${card.tagClass}">${card.tag}</span></div>
              <p class="mt-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">${card.group} · ${item.minutes ?? '2–4 นาที'}</p>
              <h3 class="mt-1 text-base font-extrabold text-slate-900">${esc(item.title)}</h3><p class="mt-1 min-h-10 text-xs leading-5 text-slate-500">${esc(item.subtitle)}</p>
              <button type="button" data-action="start" data-game="${card.key}" class="mt-3 min-h-11 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-violet-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-500 focus-visible:outline-offset-2">เริ่มเล่น <span aria-hidden="true">→</span></button>
            </div></article>`
        }).join('')}</div>

        <section class="mt-7 rounded-2xl border border-indigo-100 bg-indigo-50 p-4 sm:p-5">
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div class="flex items-start gap-3"><span class="text-3xl">⚔️</span><div><p class="text-[10px] font-bold uppercase tracking-wider text-indigo-500">เล่นพร้อมเพื่อนทั้งห้อง</p><h2 class="mt-0.5 font-extrabold text-indigo-950">ACTIVE BATTLE</h2><p class="mt-1 text-xs leading-5 text-indigo-800">เข้าร่วมสนามแข่งขันเมื่อครูเปิดเกมให้ห้อง</p></div></div><button type="button" data-action="battle" class="min-h-11 rounded-xl border border-indigo-200 bg-white px-4 py-2.5 text-sm font-bold text-indigo-800 transition hover:bg-indigo-100">ไปที่สนามแข่ง</button></div>
        </section>
        <p class="mt-5 text-center text-[11px] leading-5 text-slate-400">ชุดเริ่มต้นนี้เป็นพื้นที่ฝึกเล่น คะแนนในเกมไม่ส่งผลต่อคะแนนรายวิชา</p>
      </div>`
  }

  function startGame(key) {
    if (!STARTER_GAMES[key]) return renderHub()
    if (key === 'match') activeGame = { key, cards: shuffle(STARTER_GAMES.match.pairs.flatMap((pair, pairId) => pair.map(label => ({ pairId, label, matched: false, open: false })))), selected: [], turns: 0, locked: false }
    else if (key === 'sort') activeGame = { key, items: shuffle(STARTER_GAMES.sort.items), index: 0, correct: 0, feedback: null }
    else if (key === 'sequence') activeGame = { key, options: shuffle(STARTER_GAMES.sequence.steps.map((label, order) => ({ label, order }))), selected: [], checked: false }
    else activeGame = { key, index: 0, correct: 0, feedback: null }
    renderGame()
  }

  function frame(content) {
    const game = STARTER_GAMES[activeGame.key]
    root.innerHTML = `<div class="mx-auto max-w-2xl px-4 pb-8 pt-5 sm:px-6"><button type="button" data-action="home" class="mb-4 inline-flex min-h-10 items-center gap-2 rounded-xl px-2 text-sm font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-900"><span aria-hidden="true">←</span> กลับหน้ามินิเกม</button><section class="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"><div class="bg-gradient-to-r from-indigo-950 to-violet-800 px-5 py-4 text-white sm:px-6"><p class="text-xs font-bold text-violet-200">${game.icon} ${esc(game.title)}</p><h1 class="mt-1 text-lg font-extrabold">${esc(game.subtitle)}</h1></div><div class="p-4 sm:p-6">${content}</div></section></div>`
  }

  function renderGame() {
    if (!activeGame) return renderHub()
    if (activeGame.key === 'match') renderMatch()
    else if (activeGame.key === 'sort') renderSort()
    else if (activeGame.key === 'sequence') renderSequence()
    else renderQuiz()
  }

  function renderMatch() {
    const state = activeGame
    const matches = state.cards.filter(card => card.matched).length / 2
    const done = matches === STARTER_GAMES.match.pairs.length
    frame(`<div class="mb-4 flex items-center justify-between gap-3"><p class="text-xs font-semibold text-slate-500">จับคู่แล้ว <strong class="text-slate-800">${matches}/${STARTER_GAMES.match.pairs.length}</strong></p><p class="text-xs font-semibold text-slate-500">เปิดการ์ด ${state.turns} ครั้ง</p></div>
      ${done ? `<div role="status" class="rounded-2xl bg-emerald-50 p-5 text-center"><p class="text-4xl">🎉</p><h2 class="mt-2 text-lg font-extrabold text-emerald-900">จับคู่ครบแล้ว!</h2><p class="mt-1 text-sm text-emerald-800">ลองทบทวนคำที่ยังจำไม่แม่น แล้วเล่นอีกครั้งได้เลย</p><button data-action="restart" class="mt-4 min-h-11 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white">เล่นอีกครั้ง</button></div>` : `<div class="grid grid-cols-4 gap-2 sm:gap-3">${state.cards.map((card, index) => `<button type="button" data-action="flip" data-index="${index}" aria-label="${card.open || card.matched ? esc(card.label) : `การ์ดที่ ${index + 1}`}" aria-pressed="${card.open || card.matched}" ${card.open || card.matched || state.locked ? 'disabled' : ''} class="flex min-h-[76px] items-center justify-center rounded-xl border p-2 text-center text-sm font-bold transition sm:min-h-24 sm:text-base ${card.matched ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : card.open ? 'border-violet-300 bg-violet-50 text-violet-900' : 'border-slate-200 bg-slate-50 text-slate-400 hover:border-violet-300 hover:bg-violet-50 disabled:cursor-default'}">${card.open || card.matched ? esc(card.label) : '✦'}</button>`).join('')}</div>`}`)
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

  function renderSort() {
    const state = activeGame
    const total = state.items.length
    const done = state.index >= total
    if (done) return frame(`<div role="status" class="rounded-2xl bg-emerald-50 p-5 text-center"><p class="text-4xl">🕵️</p><h2 class="mt-2 text-lg font-extrabold text-emerald-900">ภารกิจสำเร็จ!</h2><p class="mt-1 text-sm text-emerald-800">ตอบถูก ${state.correct} จาก ${total} ข้อ · การจัดหมวดช่วยให้เห็นความสัมพันธ์ของสิ่งต่าง ๆ</p><button data-action="restart" class="mt-4 min-h-11 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white">เล่นอีกครั้ง</button></div>`)
    const item = state.items[state.index]
    const feedback = state.feedback ? `<div role="status" class="mt-4 rounded-xl p-3 text-sm ${state.feedback.correct ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-950'}"><strong>${state.feedback.correct ? 'ถูกต้อง!' : `คำตอบคือ ${esc(item.category)}`}</strong><p class="mt-1">${esc(item.explain)}</p><button data-action="sort-next" class="mt-2 rounded-lg bg-white px-3 py-2 text-xs font-bold shadow-sm">ข้อต่อไป →</button></div>` : ''
    frame(`<div class="mb-4 flex items-center justify-between text-xs font-semibold text-slate-500"><span>ข้อ ${state.index + 1} จาก ${total}</span><span>ตอบถูก ${state.correct}</span></div><div class="rounded-2xl bg-slate-50 px-4 py-7 text-center"><p class="text-xs font-bold text-slate-400">สิ่งนี้อยู่ในกลุ่มใด?</p><p class="mt-2 text-2xl font-black text-slate-900">${esc(item.label)}</p></div>${!state.feedback ? `<div class="mt-4 grid gap-2 sm:grid-cols-3">${STARTER_GAMES.sort.categories.map(category => `<button type="button" data-action="sort-answer" data-category="${esc(category)}" class="min-h-12 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-bold text-slate-700 hover:border-emerald-300 hover:bg-emerald-50">${esc(category)}</button>`).join('')}</div>` : feedback}`)
  }

  function answerSort(category) {
    if (activeGame.feedback) return
    const item = activeGame.items[activeGame.index]
    const correct = category === item.category
    activeGame.feedback = { correct }
    if (correct) activeGame.correct++
    renderGame()
    const next = root.querySelector('[data-action="sort-next"]')
    next?.addEventListener('click', () => { activeGame.index++; activeGame.feedback = null; renderGame() }, { once: true })
  }

  function renderSequence() {
    const state = activeGame
    const done = state.checked
    const isCorrect = state.selected.map(optionIndex => state.options[optionIndex].order).every((order, index) => order === index)
    const result = done ? `<div role="status" class="mt-4 rounded-xl p-3 text-sm ${isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-950'}"><strong>${isCorrect ? 'เรียงถูกแล้ว!' : 'ลองดูเฉลยลำดับอีกครั้ง'}</strong><p class="mt-1">${esc(STARTER_GAMES.sequence.explanation)}</p><ol class="mt-2 list-inside list-decimal space-y-1">${STARTER_GAMES.sequence.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol><button data-action="restart" class="mt-3 min-h-10 rounded-lg bg-white px-4 py-2 text-xs font-bold shadow-sm">ลองอีกครั้ง</button></div>` : ''
    frame(`<p class="text-xs leading-5 text-slate-500">แตะขั้นตอนตามลำดับที่คิดว่าถูก${state.selected.length ? ` · เลือกแล้ว ${state.selected.length}/${state.options.length}` : ''}</p><ol class="mt-3 space-y-2">${state.selected.map((optionIndex, order) => `<li class="flex items-center gap-3 rounded-xl border border-sky-100 bg-sky-50 p-3 text-sm font-semibold text-sky-950"><span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xs font-black text-white">${order + 1}</span>${esc(state.options[optionIndex].label)}</li>`).join('') || '<li class="rounded-xl border border-dashed border-slate-300 p-4 text-center text-xs text-slate-400">แตะรายการด้านล่างเพื่อเริ่มเรียง</li>'}</ol>${!done ? `<div class="mt-4 grid gap-2">${state.options.map((option, index) => { const picked = state.selected.includes(index); return `<button type="button" data-action="sequence-pick" data-index="${index}" ${picked ? 'disabled' : ''} class="min-h-12 rounded-xl border px-3 py-3 text-left text-sm font-semibold ${picked ? 'border-slate-100 bg-slate-50 text-slate-300' : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50'}">${esc(option.label)}</button>` }).join('')}</div><div class="mt-4 flex gap-2"><button type="button" data-action="sequence-undo" ${state.selected.length ? '' : 'disabled'} class="min-h-11 rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-slate-600 disabled:opacity-40">ย้อนหนึ่งขั้น</button><button type="button" data-action="sequence-check" ${state.selected.length === state.options.length ? '' : 'disabled'} class="min-h-11 flex-1 rounded-xl bg-sky-700 px-4 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">ตรวจลำดับ</button></div>` : result}`)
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
    const questions = STARTER_GAMES.quiz.questions
    if (state.index >= questions.length) return frame(`<div role="status" class="rounded-2xl bg-amber-50 p-5 text-center"><p class="text-4xl">🏆</p><h2 class="mt-2 text-lg font-extrabold text-amber-950">จบภารกิจแล้ว!</h2><p class="mt-1 text-sm text-amber-900">ตอบถูก ${state.correct} จาก ${questions.length} ข้อ</p><p class="mt-2 text-xs leading-5 text-amber-800">คะแนนนี้ใช้ดูความก้าวหน้าของรอบเล่นเท่านั้น ไม่ส่งเป็นคะแนนรายวิชา</p><button data-action="restart" class="mt-4 min-h-11 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-bold text-white">เล่นอีกครั้ง</button></div>`)
    const question = questions[state.index]
    const feedback = state.feedback ? `<div role="status" class="mt-4 rounded-xl p-3 text-sm ${state.feedback.correct ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-950'}"><strong>${state.feedback.correct ? 'ถูกต้อง!' : `คำตอบที่ถูก: ${esc(question.choices[question.answer])}`}</strong><p class="mt-1">${esc(question.explain)}</p><button data-action="quiz-next" class="mt-2 rounded-lg bg-white px-3 py-2 text-xs font-bold shadow-sm">ข้อต่อไป →</button></div>` : ''
    frame(`<div class="mb-4 flex items-center justify-between text-xs font-semibold text-slate-500"><span>ข้อ ${state.index + 1} จาก ${questions.length}</span><span>ตอบถูก ${state.correct}</span></div><h2 class="text-base font-extrabold leading-7 text-slate-900">${esc(question.q)}</h2>${!state.feedback ? `<div class="mt-4 grid gap-2">${question.choices.map((choice, index) => `<button type="button" data-action="quiz-answer" data-index="${index}" class="min-h-12 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-semibold text-slate-700 hover:border-amber-300 hover:bg-amber-50">${esc(choice)}</button>`).join('')}</div>` : feedback}`)
  }

  function answerQuiz(index) {
    if (activeGame.feedback) return
    const question = STARTER_GAMES.quiz.questions[activeGame.index]
    const correct = index === question.answer
    activeGame.feedback = { correct }
    if (correct) activeGame.correct++
    renderGame()
    root.querySelector('[data-action="quiz-next"]')?.addEventListener('click', () => { activeGame.index++; activeGame.feedback = null; renderGame() }, { once: true })
  }

  renderHub()
}
