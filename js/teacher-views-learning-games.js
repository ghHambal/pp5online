import '../css/student-minigames.css'
import {
  getLearningGames, getLearningGameQuestions, createLearningGame, updateLearningGame,
  createLearningGameQuestion, createLearningGameQuestions, updateLearningGameQuestion, removeLearningGameQuestion, restoreLearningGameQuestion, uploadLearningGameIcon,
} from './student-learning-games-api.js'
import { showToast, showDangerConfirm, getFriendlyErrorMessage } from './ui.js'
import { setContent, setTitle, setActiveNav, _htmlEsc } from './teacher-views-utils.js'

const esc = _htmlEsc
const KIND_LABELS = { match: 'จับคู่', sort: 'จัดหมวด', sequence: 'เรียงลำดับ', quiz: 'ทายคำตอบ', code: 'เกมจากโค้ด AI' }
const KIND_ICONS = { match: 'match', sort: 'sort', sequence: 'sequence', quiz: 'quiz', code: 'code' }
let currentTeacher = null
let selectedGame = null
let gameRows = []
let questionRows = []
const root = () => document.getElementById('main-content')

export async function renderLearningGamesHub(teacher) {
  if (!teacher) return
  currentTeacher = teacher
  selectedGame = null
  setActiveNav('learning-games')
  setTitle('คลังเกมการเรียนรู้')
  setContent('<div class="pp5-mg-teacher-loading">กำลังโหลดคลังเกม…</div>')
  try {
    gameRows = await getLearningGames()
    renderGameList()
  } catch (error) {
    setContent(`<section class="pp5-mg-teacher-error"><h2>เปิดคลังเกมไม่ได้</h2><p>${esc(getFriendlyErrorMessage(error))}</p><p>ตรวจสอบว่าติดตั้ง migration student_learning_games_hub ใน Supabase แล้ว</p></section>`)
  }
}

function renderGameList() {
  selectedGame = null
  setTitle('คลังเกมการเรียนรู้')
  const activeCount = gameRows.filter(game => game.is_active && game.is_published).length
  setContent(`<main class="pp5-mg-teacher">
    <header class="pp5-mg-teacher-head"><div><h1>คลังเกม</h1><p>คำถามและไอคอนของเกม</p></div><button type="button" data-mg-action="new-game">สร้างเกมด้วย AI</button></header>
    <section class="pp5-mg-teacher-summary"><strong>${gameRows.length} เกม</strong><span>เผยแพร่ ${activeCount}</span></section>
    <section class="pp5-mg-teacher-grid">${gameRows.map(game => `<article class="pp5-mg-teacher-game ${game.is_active ? '' : 'is-archived'}"><div class="pp5-mg-teacher-game-icon">${gameIcon(game)}</div><div class="pp5-mg-teacher-game-copy"><span>${game.is_active ? (game.is_published ? 'เผยแพร่' : 'ฉบับร่าง') : 'นำออกจากนักเรียน'}</span><h2>${esc(game.title)}</h2></div><div class="pp5-mg-teacher-game-actions"><button data-mg-action="manage" data-id="${esc(game.id)}">คำถาม</button><button data-mg-action="edit-icon" data-id="${esc(game.id)}">ไอคอน</button><button data-mg-action="edit-game" data-id="${esc(game.id)}" aria-label="ตั้งค่าเกม ${esc(game.title)}">ตั้งค่า</button>${game.is_active ? '' : `<button data-mg-action="toggle-active" data-id="${esc(game.id)}">กู้คืน</button>`}</div></article>`).join('')}</section>
  </main>`)
  if (root()) root().onclick = onListClick
}

function onListClick(event) {
  const button = event.target.closest('[data-mg-action]')
  if (!button) return
  if (button.dataset.mgAction === 'manage') openGame(button.dataset.id)
  if (button.dataset.mgAction === 'new-game') openAIGameBuilder()
  if (button.dataset.mgAction === 'edit-game') editGame(button.dataset.id)
  if (button.dataset.mgAction === 'edit-icon') openGameIconEditor(button.dataset.id)
  if (button.dataset.mgAction === 'toggle-active') restoreGame(button.dataset.id)
}

async function openGame(id) {
  selectedGame = gameRows.find(game => game.id === id)
  if (!selectedGame) return
  setTitle(`คำถาม · ${selectedGame.title}`)
  setContent('<div class="pp5-mg-teacher-loading">กำลังโหลดรายการ…</div>')
  try {
    questionRows = await getLearningGameQuestions(id, { activeOnly: false })
    renderQuestionHub()
  } catch (error) {
    showToast(`โหลดคำถามไม่สำเร็จ: ${getFriendlyErrorMessage(error)}`, 'error')
    renderGameList()
  }
}

function renderQuestionHub() {
  const game = selectedGame
  if (!game) return renderGameList()
  const activeRows = questionRows.filter(row => row.is_active)
  setTitle(`คำถาม · ${game.title}`)
  setContent(`<main class="pp5-mg-teacher pp5-mg-question-hub">
    <nav class="pp5-mg-teacher-breadcrumb"><button data-mg-action="back">← เกมทั้งหมด</button><span>${esc(KIND_LABELS[game.kind] || 'เกม')}</span></nav>
    <header class="pp5-mg-teacher-head"><div><p class="pp5-mg-kicker">คลังคำถามร่วม</p><h1>${esc(game.title)}</h1><p>${esc(game.subtitle)}</p></div><div class="pp5-mg-teacher-actions"><button data-mg-action="ai-questions">ช่วยสร้างคำถามด้วย AI</button><button data-mg-action="add-question">เพิ่มคำถาม</button></div></header>
    ${game.kind === 'sort' ? `<section class="pp5-mg-settings-inline"><label>หมวดหมู่ (คั่นด้วยเครื่องหมายจุลภาค)<input id="mg-categories" value="${esc((game.settings?.categories || []).join(', '))}"></label><button data-mg-action="save-settings">บันทึกหมวดหมู่</button></section>` : ''}
    <section class="pp5-mg-question-list"><div class="pp5-mg-question-list-head"><h2>คำถามในคลัง</h2><span>${activeRows.length} รายการใช้งาน · ${questionRows.length - activeRows.length} รายการนำออก</span></div>
      ${questionRows.length ? questionRows.map((row, index) => questionRow(row, index)).join('') : '<p class="pp5-mg-empty">ยังไม่มีคำถามในเกมนี้ เพิ่มเองหรือใช้ AI ช่วยร่างได้</p>'}
    </section>
    ${game.kind === 'code' ? `<section class="pp5-mg-code-controls"><h2>เกมจากโค้ด</h2><p>โค้ดจะทำงานใน sandbox ที่ปิดการเชื่อมต่อภายนอก</p><button data-mg-action="edit-game" data-id="${esc(game.id)}">แก้ไขชื่อและโค้ด</button><button data-mg-action="preview-saved">ดูตัวอย่าง</button><button data-mg-action="toggle-publish" data-id="${esc(game.id)}">${game.is_published ? 'ยกเลิกเผยแพร่' : 'เผยแพร่เกม'}</button><button class="pp5-mg-danger" data-mg-action="archive-game" data-id="${esc(game.id)}">นำเกมออกจากรายการ</button></section>` : ''}
  </main>`)
  if (root()) root().onclick = onQuestionHubClick
}

function questionRow(row, index) {
  const payload = row.payload || {}
  const main = payload.q || payload.question || payload.prompt || payload.label || payload.left || 'คำถาม'
  const detail = payload.choices?.length ? payload.choices.join(' · ') : payload.right || payload.category || payload.explain || ''
  return `<article class="pp5-mg-question-row ${row.is_active ? '' : 'is-removed'}"><span class="pp5-mg-question-number">${index + 1}</span><div class="pp5-mg-question-copy"><strong>${esc(main)}</strong><span>${esc(detail)}</span></div><div class="pp5-mg-question-actions">${row.is_active ? `<button data-mg-action="edit-question" data-id="${esc(row.id)}">แก้ไข</button><button class="pp5-mg-danger" data-mg-action="remove-question" data-id="${esc(row.id)}">ลบ</button>` : `<span>นำออกแล้ว</span><button data-mg-action="restore-question" data-id="${esc(row.id)}">กู้คืน</button>`}</div></article>`
}

function onQuestionHubClick(event) {
  const button = event.target.closest('[data-mg-action]')
  if (!button) return
  const action = button.dataset.mgAction
  if (action === 'back') return renderGameList()
  if (action === 'add-question') return openQuestionEditor()
  if (action === 'edit-question') return openQuestionEditor(button.dataset.id)
  if (action === 'ai-questions') return openAIQuestionHelper()
  if (action === 'remove-question') return removeQuestion(button.dataset.id)
  if (action === 'restore-question') return restoreQuestion(button.dataset.id)
  if (action === 'save-settings') return saveGameSettings()
  if (action === 'edit-game') return editGame(button.dataset.id)
  if (action === 'toggle-publish') return togglePublish(button.dataset.id)
  if (action === 'archive-game') return archiveGame(button.dataset.id)
  if (action === 'preview-saved') return previewCode(selectedGame?.source_code, selectedGame?.settings, selectedGame?.title)
}

function questionForm(game, row) {
  const data = row?.payload || {}
  const isMatch = game.kind === 'match'
  const isSort = game.kind === 'sort'
  const isSequence = game.kind === 'sequence'
  const isQuiz = game.kind === 'quiz' || game.kind === 'code'
  return `<form id="mg-question-form" class="pp5-mg-dialog-form">
    <label>${isMatch ? 'คำศัพท์' : isSort ? 'สิ่งที่ให้จัดหมวด' : isSequence ? 'ขั้นตอน' : 'คำถาม'}<input name="prompt" required maxlength="1000" value="${esc(data.left || data.label || data.q || data.prompt || '')}"></label>
    ${isMatch ? `<label>ความหมาย<input name="answerText" required maxlength="1000" value="${esc(data.right || '')}"></label>` : ''}
    ${isSort ? `<label>คำตอบ / หมวดหมู่<input name="answerText" required maxlength="200" value="${esc(data.category || '')}"></label>` : ''}
    ${isSequence ? `<label>ลำดับ<input name="order" type="number" min="1" value="${Number(data.order ?? row?.sort_order ?? 0) + 1}"></label>` : ''}
    ${isQuiz ? `<label>ตัวเลือก (บรรทัดละหนึ่งตัวเลือก)<textarea name="choices" rows="4" placeholder="ตัวเลือก 1&#10;ตัวเลือก 2&#10;ตัวเลือก 3">${esc((data.choices || []).join('\n'))}</textarea></label><label>หมายเลขคำตอบที่ถูก (เริ่มนับจาก 1)<input name="answerIndex" type="number" min="1" value="${Number(data.answer ?? 0) + 1}"></label>` : ''}
    ${!isMatch && !isSequence ? `<label>คำอธิบายหลังตอบ<textarea name="explain" rows="3">${esc(data.explain || '')}</textarea></label>` : ''}
    ${isQuiz ? `<label>คำใบ้โบนัส<textarea name="hint" rows="2">${esc(data.hint || '')}</textarea></label>` : ''}
    <div class="pp5-mg-dialog-actions"><button type="button" data-mg-close>ยกเลิก</button><button type="submit">บันทึกคำถาม</button></div>
  </form>`
}

function openQuestionEditor(questionId = null) {
  const row = questionRows.find(item => item.id === questionId)
  const overlay = document.createElement('div')
  overlay.className = 'pp5-mg-modal-backdrop'
  overlay.innerHTML = `<section class="pp5-mg-modal" role="dialog" aria-modal="true" aria-labelledby="mg-question-title"><header><div><p class="pp5-mg-kicker">${row ? 'แก้ไขรายการ' : 'เพิ่มรายการใหม่'}</p><h2 id="mg-question-title">คำถาม · ${esc(selectedGame.title)}</h2></div><button type="button" data-mg-close aria-label="ปิด">×</button></header>${questionForm(selectedGame, row)}</section>`
  document.body.append(overlay)
  overlay.querySelectorAll('[data-mg-close]').forEach(button => button.addEventListener('click', () => overlay.remove()))
  overlay.addEventListener('click', event => { if (event.target === overlay) overlay.remove() })
  overlay.querySelector('form').addEventListener('submit', async event => {
    event.preventDefault()
    const form = event.currentTarget
    const get = name => form.elements[name]?.value?.trim() || ''
    let payload
    if (selectedGame.kind === 'match') payload = { left: get('prompt'), right: get('answerText') }
    else if (selectedGame.kind === 'sort') payload = { label: get('prompt'), category: get('answerText'), explain: get('explain'), hint: get('hint') }
    else if (selectedGame.kind === 'sequence') payload = { label: get('prompt'), order: Math.max(0, Number(get('order')) - 1) }
    else {
      const choices = get('choices').split(/\n+/).map(value => value.trim()).filter(Boolean)
      const answer = Math.max(0, Number(get('answerIndex')) - 1)
      if (choices.length < 2 || answer >= choices.length) return showToast('กรอกตัวเลือกอย่างน้อย 2 ข้อ และเลือกหมายเลขคำตอบให้ถูกต้อง', 'warning')
      payload = { q: get('prompt'), choices, answer, explain: get('explain'), hint: get('hint') }
    }
    try {
      if (row) await updateLearningGameQuestion(row.id, payload, row.sort_order)
      else await createLearningGameQuestion(selectedGame.id, payload, questionRows.length)
      overlay.remove()
      questionRows = await getLearningGameQuestions(selectedGame.id, { activeOnly: false })
      renderQuestionHub()
      showToast(row ? 'แก้ไขคำถามแล้ว' : 'เพิ่มคำถามแล้ว', 'success')
    } catch (error) { showToast(`บันทึกไม่สำเร็จ: ${getFriendlyErrorMessage(error)}`, 'error') }
  })
}

async function removeQuestion(id) {
  const ok = await showDangerConfirm({ title: 'นำคำถามออกจากเกมนี้?', message: 'คำถามจะไม่แสดงให้นักเรียน แต่ครูกู้คืนได้จากรายการที่นำออก' })
  if (!ok) return
  try {
    await removeLearningGameQuestion(id)
    questionRows = await getLearningGameQuestions(selectedGame.id, { activeOnly: false })
    renderQuestionHub()
    showToast('นำคำถามออกแล้ว', 'success')
  } catch (error) { showToast(`ลบไม่สำเร็จ: ${getFriendlyErrorMessage(error)}`, 'error') }
}

async function restoreQuestion(id) {
  try {
    await restoreLearningGameQuestion(id)
    questionRows = await getLearningGameQuestions(selectedGame.id, { activeOnly: false })
    renderQuestionHub()
    showToast('กู้คืนคำถามแล้ว', 'success')
  } catch (error) { showToast(`กู้คืนไม่สำเร็จ: ${getFriendlyErrorMessage(error)}`, 'error') }
}

function questionShape(game) {
  if (game.kind === 'match') return '{"left":"คำศัพท์","right":"ความหมาย"}'
  if (game.kind === 'sort') return '{"label":"สิ่งที่ให้จัดหมวด","category":"หมวดหมู่","explain":"คำอธิบาย","hint":"คำใบ้ (ถ้ามี)"}'
  if (game.kind === 'sequence') return '{"label":"ขั้นตอน","order":0}'
  return '{"q":"คำถาม","choices":["ตัวเลือก ก","ตัวเลือก ข","ตัวเลือก ค"],"answer":0,"explain":"เหตุผล","hint":"คำใบ้ (ถ้ามี)"}'
}

function openAIQuestionHelper() {
  const game = selectedGame
  const overlay = document.createElement('div')
  overlay.className = 'pp5-mg-modal-backdrop'
  overlay.innerHTML = `<section class="pp5-mg-modal pp5-mg-modal-wide" role="dialog" aria-modal="true" aria-labelledby="mg-ai-question-title"><header><div><p class="pp5-mg-kicker">ผู้ช่วย AI ภายนอก</p><h2 id="mg-ai-question-title">ร่างคำถาม · ${esc(game.title)}</h2></div><button data-mg-close aria-label="ปิด">×</button></header>
    <p class="pp5-mg-ai-note">ระบบจะสร้าง prompt ให้ครูคัดลอกไปใช้กับ ChatGPT, Gemini หรือ AI ภายนอก จากนั้นนำ JSON กลับมาตรวจและเลือกบันทึกเอง</p>
    <div class="pp5-mg-dialog-form"><div class="pp5-mg-form-row"><label>หัวข้อ<input id="mg-ai-topic" placeholder="เช่น วัฏจักรน้ำ หรือคำศัพท์เรื่องอาหาร"></label><label>จำนวนรายการ<input id="mg-ai-count" type="number" min="1" max="60" value="10"></label></div><label>ระดับชั้น/ความยาก<input id="mg-ai-level" placeholder="เช่น ม.1 · ง่ายถึงปานกลาง"></label><div class="pp5-mg-dialog-actions"><button type="button" id="mg-ai-build">สร้าง Prompt</button><button type="button" id="mg-ai-copy" disabled>คัดลอก Prompt</button></div><textarea id="mg-ai-prompt" rows="7" readonly placeholder="Prompt จะแสดงที่นี่"></textarea><label>วาง JSON ที่ AI ตอบกลับ<textarea id="mg-ai-json" rows="8" placeholder='[${esc(questionShape(game))}]'></textarea></label><div class="pp5-mg-dialog-actions"><button type="button" id="mg-ai-import">ตรวจและนำเข้าฉบับร่าง</button></div></div>
  </section>`
  document.body.append(overlay)
  overlay.querySelectorAll('[data-mg-close]').forEach(button => button.addEventListener('click', () => overlay.remove()))
  overlay.addEventListener('click', event => { if (event.target === overlay) overlay.remove() })
  const topic = overlay.querySelector('#mg-ai-topic')
  const count = overlay.querySelector('#mg-ai-count')
  const level = overlay.querySelector('#mg-ai-level')
  const promptInput = overlay.querySelector('#mg-ai-prompt')
  const copyButton = overlay.querySelector('#mg-ai-copy')
  const build = () => {
    if (!topic.value.trim()) return showToast('ระบุหัวข้อก่อนสร้าง Prompt', 'warning')
    const item = questionShape(game)
    const additional = game.kind === 'quiz' || game.kind === 'code'
      ? 'คำตอบ answer ต้องเป็นเลข index เริ่มจาก 0, choices อย่างน้อย 3 ข้อ, hint เป็นข้อความสั้นที่ไม่เฉลยตรง ๆ'
      : game.kind === 'sequence' ? 'order เริ่มจาก 0 และเรียงต่อกัน ห้ามซ้ำลำดับ' : game.kind === 'sort' ? 'category ต้องใช้ชื่อหมวดจากเกมนี้: ' + (game.settings?.categories || []).join(', ') : 'สร้างคู่คำถามและคำตอบให้ตรงกัน'
    promptInput.value = `สร้างรายการสำหรับเกมการเรียนรู้ของนักเรียนไทย\nเกม: ${game.title} (${KIND_LABELS[game.kind]})\nหัวข้อ: ${topic.value.trim()}\nระดับ/ความยาก: ${level.value.trim() || 'เหมาะกับนักเรียนมัธยม'}\nจำนวน: ${Math.min(60, Math.max(1, Number(count.value) || 10))}\n\nกติกา: เขียนภาษาไทยถูกต้อง ตรวจความถูกต้องทางวิชาการและหลีกเลี่ยงข้อมูลกำกวม ${additional}\nตอบกลับเป็น JSON array เท่านั้น ไม่ใส่ Markdown code fence หรือข้อความอื่น\nแต่ละรายการใช้โครงสร้างนี้: ${item}`
    copyButton.disabled = false
    showToast('สร้าง Prompt จากรายละเอียดล่าสุดแล้ว', 'success')
  }
  overlay.querySelector('#mg-ai-build').addEventListener('click', build)
  copyButton.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(promptInput.value); showToast('คัดลอก Prompt แล้ว', 'success') }
    catch { promptInput.focus(); promptInput.select(); showToast('เลือกข้อความแล้ว กดคัดลอกด้วยตนเอง', 'info') }
  })
  overlay.querySelector('#mg-ai-import').addEventListener('click', async () => {
    try {
      const rows = parseAIJson(overlay.querySelector('#mg-ai-json').value)
      const normalized = validateQuestionRows(game, rows)
      if (!normalized.length) throw new Error('ไม่พบรายการคำถาม')
      const ok = window.confirm(`ตรวจรูปแบบผ่าน ${normalized.length} รายการ · ต้องการบันทึกเข้าคลังร่วมของโรงเรียนหรือไม่?`)
      if (!ok) return
      await createLearningGameQuestions(game.id, normalized, questionRows.length)
      overlay.remove()
      questionRows = await getLearningGameQuestions(game.id, { activeOnly: false })
      renderQuestionHub()
      showToast(`เพิ่มคำถาม ${normalized.length} รายการแล้ว`, 'success')
    } catch (error) { showToast(`นำเข้าไม่ได้: ${getFriendlyErrorMessage(error)}`, 'error') }
  })
}

function parseAIJson(raw) {
  const cleaned = String(raw || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')
  const data = JSON.parse(cleaned)
  if (!Array.isArray(data)) throw new Error('คำตอบต้องเป็น JSON array')
  return data
}

function validateQuestionRows(game, rows) {
  return rows.map((row, index) => {
    if (!row || typeof row !== 'object' || Array.isArray(row)) throw new Error(`รายการที่ ${index + 1} ไม่ใช่ object`)
    if (game.kind === 'match') {
      if (!String(row.left || '').trim() || !String(row.right || '').trim()) throw new Error(`รายการที่ ${index + 1} ต้องมี left และ right`)
      return { left: String(row.left).trim(), right: String(row.right).trim() }
    }
    if (game.kind === 'sort') {
      if (!String(row.label || '').trim() || !String(row.category || '').trim()) throw new Error(`รายการที่ ${index + 1} ต้องมี label และ category`)
      return { label: String(row.label).trim(), category: String(row.category).trim(), explain: String(row.explain || ''), hint: String(row.hint || '') }
    }
    if (game.kind === 'sequence') {
      if (!String(row.label || '').trim() || !Number.isInteger(Number(row.order))) throw new Error(`รายการที่ ${index + 1} ต้องมี label และ order`)
      return { label: String(row.label).trim(), order: Number(row.order) }
    }
    const q = String(row.q || row.question || '').trim()
    const choices = Array.isArray(row.choices) ? row.choices.map(value => String(value).trim()).filter(Boolean) : []
    const answer = Number(row.answer)
    if (!q || choices.length < 2 || !Number.isInteger(answer) || answer < 0 || answer >= choices.length) throw new Error(`รายการที่ ${index + 1} ต้องมีคำถาม ตัวเลือกอย่างน้อย 2 ข้อ และ answer เป็น index เริ่มจาก 0`)
    return { q, choices, answer, explain: String(row.explain || ''), hint: String(row.hint || '') }
  })
}

function openAIGameBuilder(game = null) {
  const overlay = document.createElement('div')
  overlay.className = 'pp5-mg-modal-backdrop'
  overlay.innerHTML = `<section class="pp5-mg-modal pp5-mg-modal-wide" role="dialog" aria-modal="true" aria-labelledby="mg-code-builder-title"><header><div><p class="pp5-mg-kicker">สร้างเกมด้วย AI</p><h2 id="mg-code-builder-title">${game ? 'แก้ไขเกมจากโค้ด' : 'เกมใหม่จากโค้ด AI'}</h2></div><button data-mg-close aria-label="ปิด">×</button></header>
    <p class="pp5-mg-ai-note">ใช้ AI ภายนอกช่วยเขียนโค้ด แล้ววางโค้ดที่นี่เพื่อดูตัวอย่างใน sandbox ก่อนบันทึก เกมใหม่จะเป็นฉบับร่างจนกว่าครูจะเผยแพร่</p>
    <div class="pp5-mg-dialog-form"><div class="pp5-mg-form-row"><label>ชื่อเกม<input id="mg-new-title" maxlength="100" value="${esc(game?.title || '')}" placeholder="เช่น ภารกิจนักสำรวจทะเล"></label><label>แนวคิด / สิ่งที่อยากฝึก<input id="mg-new-topic" value="" placeholder="เช่น ตอบคำถามวิทยาศาสตร์เพื่อสะสมพลังงาน"></label></div><label>คำอธิบายสั้น<input id="mg-new-subtitle" maxlength="180" value="${esc(game?.subtitle || '')}" placeholder="บอกสั้น ๆ ว่าเกมนี้ให้ฝึกอะไร"></label><label>เวลาจำกัด (วินาที, 0 = ไม่จำกัด)<input id="mg-code-time-limit" type="number" min="0" max="1800" step="30" value="${Number(game?.settings?.time_limit_seconds || 0)}"></label>
      <div class="pp5-mg-dialog-actions"><button type="button" id="mg-code-prompt-build">สร้าง Prompt สำหรับ AI</button><button type="button" id="mg-code-prompt-copy" disabled>คัดลอก Prompt</button></div><textarea id="mg-code-prompt" rows="9" readonly placeholder="Prompt สำหรับส่งให้ AI จะแสดงที่นี่"></textarea>
      <label>โค้ดเกม (HTML/CSS/JavaScript)<textarea id="mg-code-source" rows="12" spellcheck="false" placeholder="วางโค้ด HTML fragment ที่ AI สร้าง โค้ดต้องเรียก PP5_GAME_API.answer(boolean,index) เมื่อผู้เล่นตอบ และใช้ PP5_GAME_API.listenBonus(fn) เพื่อรับโบนัส">${esc(game?.source_code || '')}</textarea></label>
      <label>ชุดคำถามที่เกมใช้ (JSON array)<textarea id="mg-code-questions" rows="7" spellcheck="false" placeholder='[{"q":"คำถาม","choices":["A","B","C"],"answer":0,"explain":"เหตุผล","hint":"คำใบ้"}]'></textarea></label>
      <p class="pp5-mg-code-safety">ระบบปิด fetch, network, iframe, external scripts และการเข้าถึงหน้าหลักขณะเล่น โค้ดทำงานใน iframe sandbox ที่แยกออกจากข้อมูลของ ปพ.5</p>
      <div id="mg-code-preview" class="pp5-mg-preview hidden"></div><div class="pp5-mg-dialog-actions"><button type="button" id="mg-code-preview-button">ดูตัวอย่างอย่างปลอดภัย</button><button type="button" id="mg-code-save">${game ? 'บันทึกฉบับร่าง' : 'บันทึกเกมฉบับร่าง'}</button></div>
    </div></section>`
  document.body.append(overlay)
  const close = () => overlay.remove()
  overlay.querySelectorAll('[data-mg-close]').forEach(button => button.addEventListener('click', close))
  overlay.addEventListener('click', event => { if (event.target === overlay) close() })
  const title = overlay.querySelector('#mg-new-title')
  const topic = overlay.querySelector('#mg-new-topic')
  const prompt = overlay.querySelector('#mg-code-prompt')
  const copy = overlay.querySelector('#mg-code-prompt-copy')
  const codeInput = overlay.querySelector('#mg-code-source')
  const qInput = overlay.querySelector('#mg-code-questions')
  const preview = overlay.querySelector('#mg-code-preview')
  overlay.querySelector('#mg-code-prompt-build').addEventListener('click', () => {
    if (!title.value.trim() || !topic.value.trim()) return showToast('ระบุชื่อเกมและแนวคิดก่อนสร้าง Prompt', 'warning')
    prompt.value = `สร้างเกมการเรียนรู้สำหรับนักเรียนไทย ชื่อ “${title.value.trim()}”\nแนวคิด: ${topic.value.trim()}\nเวลาจำกัดที่ครูกำหนด: ${Number(overlay.querySelector('#mg-code-time-limit').value || 0)} วินาที (0 = ไม่จำกัด)\n\nตอบกลับ 2 ส่วนเท่านั้น:\n1) โค้ด HTML fragment (ไม่รวมแท็ก html/head/body) มี HTML, CSS, JavaScript inline ในส่วนเดียว\n2) JSON array ของคำถามอย่างน้อย 5 ข้อ รูปแบบ {"q":"...","choices":["...","...","..."],"answer":0,"explain":"...","hint":"..."}; answer เป็น index เริ่มจาก 0\n\nข้อกำหนดโค้ด: ใช้เฉพาะ HTML/CSS/JavaScript ที่ฝังในข้อความ ห้ามใช้ fetch, XMLHttpRequest, WebSocket, EventSource, import, eval, new Function, external script/style/image, form, iframe, window.top, window.location หรือ localStorage. ใช้ window.PP5_GAME_DATA.questions อ่านคลังคำถาม. เมื่อผู้เล่นตอบ ให้เรียก window.PP5_GAME_API.answer(correctBoolean, questionIndex). ใช้ window.PP5_GAME_API.listenBonus(fn) รับโบนัส โดย fn ได้รับ {bonus, inventory, index, remaining_seconds}; รองรับ 50/50, teacher_hint, reveal_answer, fix_wrong, replace_question, extra_time และ streak_guard ตามที่เหมาะกับเกม และถ้ามีเวลาจำกัดให้ปรับเวลาเมื่อได้ extra_time. ทำให้เล่นได้บนมือถือ มีปุ่มขนาดใหญ่ แสดงผลถูก/ผิดและคำอธิบาย. สร้างโค้ดให้ครบพร้อมวางใน sandbox และไม่บันทึกผลเป็นคะแนนรายวิชา.`
    copy.disabled = false
  })
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(prompt.value); showToast('คัดลอก Prompt แล้ว', 'success') }
    catch { prompt.focus(); prompt.select(); showToast('เลือก Prompt แล้ว กดคัดลอกด้วยตนเอง', 'info') }
  })
  overlay.querySelector('#mg-code-preview-button').addEventListener('click', () => {
    try {
      const source = cleanGameCode(codeInput.value)
      preview.classList.remove('hidden')
      preview.innerHTML = '<p>ตัวอย่างเกมใน sandbox</p><iframe title="ตัวอย่างเกมที่สร้างด้วย AI" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe>'
      preview.querySelector('iframe').srcdoc = createSandboxDocument(source, parseAIJson(qInput.value || '[]'))
    } catch (error) { showToast(`เปิดตัวอย่างไม่ได้: ${getFriendlyErrorMessage(error)}`, 'warning') }
  })
  overlay.querySelector('#mg-code-save').addEventListener('click', async () => {
    try {
      const name = title.value.trim()
      const description = overlay.querySelector('#mg-new-subtitle').value.trim()
      const source = cleanGameCode(codeInput.value)
      const questions = validateQuestionRows({ kind: 'code' }, parseAIJson(qInput.value))
      if (!name || !description) throw new Error('กรอกชื่อเกมและคำอธิบายสั้น')
      if (questions.length < 1) throw new Error('เพิ่มคำถามอย่างน้อย 1 ข้อเพื่อให้โบนัสทำงานได้')
      if (!source.includes('PP5_GAME_API')) throw new Error('โค้ดต้องเรียก PP5_GAME_API.answer() เพื่อรายงานคำตอบและรับโบนัส')
      const settings = { ...game?.settings, minutes: '3–5 นาที', bonus_enabled: true, time_limit_seconds: Math.min(1800, Math.max(0, Number(overlay.querySelector('#mg-code-time-limit').value) || 0)) }
      const payload = { title: name, subtitle: description, source_code: source, settings, is_published: false, is_active: true }
      if (game) {
        await updateLearningGame(game.id, payload)
        await deactivateAllQuestions(game.id)
        for (const [index, question] of questions.entries()) await createLearningGameQuestion(game.id, question, index)
        showToast('บันทึกเกมเป็นฉบับร่างแล้ว', 'success')
        close()
        gameRows = await getLearningGames()
        await openGame(game.id)
      } else {
        const slug = `ai-${Date.now().toString(36)}`
        const created = await createLearningGame({ game_key: slug, kind: 'code', icon_key: 'code', title: name, subtitle: description, source_code: source, settings, is_published: false, is_active: true })
        await createLearningGameQuestions(created.id, questions)
        showToast('สร้างเกมฉบับร่างแล้ว · เปิดจัดการคำถามและตรวจสอบก่อนเผยแพร่', 'success')
        close()
        gameRows = await getLearningGames()
        await openGame(created.id)
      }
    } catch (error) { showToast(`บันทึกเกมไม่ได้: ${getFriendlyErrorMessage(error)}`, 'error') }
  })
}

function cleanGameCode(raw) {
  let source = String(raw || '').trim().replace(/^```(?:html|javascript|js)?\s*/i, '').replace(/\s*```$/, '')
  if (!source) throw new Error('วางโค้ดเกมก่อน')
  if (source.length > 50000) throw new Error('โค้ดยาวเกิน 50 KB')
  if (/\b(?:fetch|XMLHttpRequest|WebSocket|EventSource|importScripts)\s*\(/i.test(source) || /\bimport\s*(?:\(|['"])/i.test(source) || /\beval\s*\(/i.test(source) || /\bnew\s+Function\s*\(/i.test(source)) throw new Error('พบคำสั่งเชื่อมต่อหรือประเมินโค้ดที่ไม่อนุญาต')
  if (/<(?:iframe|object|embed|form|link)\b/i.test(source) || /<script\b[^>]*\bsrc\s*=/i.test(source)) throw new Error('เอา iframe, form, external resource หรือ external script ออกก่อน')
  if (/\b(?:window\s*\.\s*(?:top|location)|document\s*\.\s*cookie|localStorage|sessionStorage)\b/i.test(source)) throw new Error('โค้ดอ้างถึงข้อมูลหรือหน้าหลักที่ไม่อนุญาต')
  if (/javascript\s*:/i.test(source)) throw new Error('ไม่อนุญาต javascript URL')
  return source.replace(/<\/?(?:html|head|body)[^>]*>/gi, '').replace(/<link\b[^>]*>/gi, '')
}

function createSandboxDocument(source, questions) {
  const data = JSON.stringify(questions).replace(/</g, '\\u003c')
  const csp = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; media-src 'none'; object-src 'none'; frame-src 'none'; form-action 'none'; base-uri 'none'"
  const bridge = `<script>window.PP5_GAME_DATA={questions:${data}};window.PP5_GAME_API={answer:(correct,index)=>parent.postMessage({channel:'pp5-learning-game',type:'answer',correct:!!correct,index:Number(index)||0},'*'),listenBonus:fn=>window.addEventListener('message',e=>{if(e.data?.channel==='pp5-learning-game'&&e.data.type==='bonus')fn(e.data)})};</script>`
  return `<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="${csp}">${bridge}<style>body{font:16px system-ui,sans-serif;margin:0;padding:16px;color:#19231d}button{font:inherit;cursor:pointer}</style></head><body>${source}</body></html>`
}

function previewCode(source, settings, title) {
  if (!source) return showToast('เกมนี้ยังไม่มีโค้ด', 'warning')
  const overlay = document.createElement('div')
  overlay.className = 'pp5-mg-modal-backdrop'
  overlay.innerHTML = `<section class="pp5-mg-modal pp5-mg-modal-wide" role="dialog" aria-modal="true"><header><div><p class="pp5-mg-kicker">แสดงผลใน sandbox</p><h2>${esc(title || 'ตัวอย่างเกม')}</h2></div><button data-mg-close aria-label="ปิด">×</button></header><iframe class="pp5-mg-preview-frame" sandbox="allow-scripts" title="ตัวอย่างเกม"></iframe></section>`
  document.body.append(overlay)
  overlay.querySelector('[data-mg-close]').addEventListener('click', () => overlay.remove())
  overlay.querySelector('iframe').srcdoc = createSandboxDocument(cleanGameCode(source), [])
}

async function deactivateAllQuestions(gameId) {
  const rows = await getLearningGameQuestions(gameId, { activeOnly: false })
  for (const row of rows.filter(item => item.is_active)) await removeLearningGameQuestion(row.id)
}

function editGame(id) {
  const game = gameRows.find(item => item.id === id)
  if (!game) return
  if (game.kind === 'code') return openAIGameBuilder(game)
  const overlay = document.createElement('div')
  overlay.className = 'pp5-mg-modal-backdrop'
  overlay.innerHTML = `<section class="pp5-mg-modal" role="dialog" aria-modal="true"><header><div><p class="pp5-mg-kicker">ตั้งค่าเกมร่วม</p><h2>แก้ไขรายละเอียดเกม</h2></div><button data-mg-close aria-label="ปิด">×</button></header><form id="mg-edit-game" class="pp5-mg-dialog-form"><label>ชื่อเกม<input name="title" maxlength="100" required value="${esc(game.title)}"></label><label>คำอธิบายสั้น<input name="subtitle" maxlength="180" value="${esc(game.subtitle)}"></label><label>เวลาที่ใช้โดยประมาณ<input name="minutes" maxlength="30" value="${esc(game.settings?.minutes || '')}"></label><label class="pp5-mg-inline-check"><input name="bonus" type="checkbox" ${game.settings?.bonus_enabled === false ? '' : 'checked'}> เปิดโบนัสในเกมคำถาม</label><div class="pp5-mg-dialog-actions"><button type="button" data-mg-close>ยกเลิก</button><button type="submit">บันทึก</button></div></form></section>`
  document.body.append(overlay)
  if (['quiz', 'sort'].includes(game.kind)) {
    const timerLabel = document.createElement('label')
    timerLabel.innerHTML = `เวลาจำกัด (วินาที, 0 = ไม่จำกัด)<input name="timeLimit" type="number" min="0" max="1800" step="30" value="${Number(game.settings?.time_limit_seconds || 0)}">`
    overlay.querySelector('.pp5-mg-inline-check').before(timerLabel)
  }
  overlay.querySelectorAll('[data-mg-close]').forEach(button => button.addEventListener('click', () => overlay.remove()))
  overlay.querySelector('form').addEventListener('submit', async event => {
    event.preventDefault()
    const form = event.currentTarget
    const settings = { ...game.settings, minutes: form.elements.minutes.value.trim(), bonus_enabled: form.elements.bonus.checked }
    if (form.elements.timeLimit) settings.time_limit_seconds = Math.min(1800, Math.max(0, Number(form.elements.timeLimit.value) || 0))
    try {
      await updateLearningGame(game.id, { title: form.elements.title.value.trim(), subtitle: form.elements.subtitle.value.trim(), settings })
      overlay.remove()
      gameRows = await getLearningGames()
      if (selectedGame?.id === game.id) selectedGame = gameRows.find(row => row.id === game.id)
      renderGameList()
      showToast('บันทึกรายละเอียดเกมแล้ว', 'success')
    } catch (error) { showToast(`บันทึกไม่สำเร็จ: ${getFriendlyErrorMessage(error)}`, 'error') }
  })
}

function openGameIconEditor(id) {
  const game = gameRows.find(item => item.id === id)
  if (!game) return
  const presets = ['🎮', '🧠', '📚', '🔍', '💧', '🎯', '🧩', '🗺️', '🚀', '🎨', '🧮', '⚡', '🐾', '🌱', '🔬', '🏆']
  const currentEmoji = presets.includes(game.icon_key) ? game.icon_key : ({ match: '🧠', sort: '🔍', sequence: '💧', quiz: '🎯', code: '🧩', spark: '✨' }[game.icon_key] || '🎮')
  const overlay = document.createElement('div')
  overlay.className = 'pp5-mg-modal-backdrop'
  overlay.innerHTML = `<section class="pp5-mg-modal" role="dialog" aria-modal="true" aria-labelledby="mg-icon-title"><header><div><p class="pp5-mg-kicker">ตั้งค่าการ์ดเกม</p><h2 id="mg-icon-title">ไอคอนเกม</h2></div><button type="button" data-mg-close aria-label="ปิด">×</button></header><div class="pp5-mg-icon-editor"><div class="pp5-mg-icon-preview" id="mg-icon-preview"></div><label>เลือกอิโมจิ<input id="mg-icon-emoji" maxlength="12" value="${esc(game.icon_key && !['match','sort','sequence','quiz','code'].includes(game.icon_key) ? game.icon_key : currentEmoji)}"></label><div class="pp5-mg-emoji-grid">${presets.map(emoji => `<button type="button" data-emoji="${emoji}" aria-label="เลือก ${emoji}">${emoji}</button>`).join('')}</div><label class="pp5-mg-upload-label">หรือเลือกรูป PNG<input id="mg-icon-file" type="file" accept="image/png,.png"><small>PNG ไม่เกิน 512 KB</small></label><div class="pp5-mg-dialog-actions"><button type="button" data-mg-close>ยกเลิก</button><button type="button" id="mg-icon-save">บันทึก</button></div></div></section>`
  document.body.append(overlay)
  const emojiInput = overlay.querySelector('#mg-icon-emoji')
  const fileInput = overlay.querySelector('#mg-icon-file')
  const preview = overlay.querySelector('#mg-icon-preview')
  let previewUrl = null
  let removeCurrentImage = false
  const close = () => { if (previewUrl) URL.revokeObjectURL(previewUrl); overlay.remove() }
  const renderPreview = imageUrl => {
    preview.innerHTML = imageUrl
      ? `<img src="${esc(imageUrl)}" alt="ตัวอย่างไอคอน">`
      : `<span>${esc(emojiInput.value.trim() || '🎮')}</span>`
  }
  renderPreview(game.settings?.icon_url || '')
  overlay.querySelectorAll('[data-mg-close]').forEach(button => button.addEventListener('click', close))
  overlay.addEventListener('click', event => { if (event.target === overlay) close() })
  overlay.querySelectorAll('[data-emoji]').forEach(button => button.addEventListener('click', () => {
    emojiInput.value = button.dataset.emoji
    fileInput.value = ''
    removeCurrentImage = true
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    previewUrl = null
    renderPreview('')
  }))
  emojiInput.addEventListener('input', () => {
    fileInput.value = ''
    removeCurrentImage = true
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    previewUrl = null
    renderPreview('')
  })
  fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0]
    if (!file) return
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    previewUrl = URL.createObjectURL(file)
    removeCurrentImage = false
    renderPreview(previewUrl)
  })
  overlay.querySelector('#mg-icon-save').addEventListener('click', async event => {
    const button = event.currentTarget
    button.disabled = true
    try {
      const settings = { ...game.settings }
      const file = fileInput.files?.[0]
      if (file) settings.icon_url = await uploadLearningGameIcon(game.game_key, file)
      else if (removeCurrentImage) delete settings.icon_url
      const iconKey = emojiInput.value.trim() || currentEmoji
      if (!file && !removeCurrentImage && game.settings?.icon_url) settings.icon_url = game.settings.icon_url
      await updateLearningGame(game.id, { icon_key: iconKey, settings })
      gameRows = await getLearningGames()
      close()
      renderGameList()
      showToast('บันทึกไอคอนแล้ว', 'success')
    } catch (error) {
      button.disabled = false
      showToast(`บันทึกรูปไม่ได้: ${getFriendlyErrorMessage(error)}`, 'error')
    }
  })
}

async function saveGameSettings() {
  const categories = (root()?.querySelector('#mg-categories')?.value || '').split(',').map(value => value.trim()).filter(Boolean)
  if (categories.length < 2) return showToast('เกมจัดหมวดต้องมีอย่างน้อย 2 หมวด', 'warning')
  try {
    selectedGame = await updateLearningGame(selectedGame.id, { settings: { ...selectedGame.settings, categories } })
    gameRows = await getLearningGames()
    renderQuestionHub()
    showToast('บันทึกหมวดหมู่แล้ว', 'success')
  } catch (error) { showToast(`บันทึกไม่ได้: ${getFriendlyErrorMessage(error)}`, 'error') }
}

async function togglePublish(id) {
  const game = gameRows.find(item => item.id === id)
  if (!game) return
  try {
    const updated = await updateLearningGame(id, { is_published: !game.is_published, is_active: true })
    gameRows = gameRows.map(item => item.id === id ? updated : item)
    selectedGame = updated
    renderQuestionHub()
    showToast(updated.is_published ? 'เผยแพร่เกมให้นักเรียนแล้ว' : 'ยกเลิกการเผยแพร่แล้ว', 'success')
  } catch (error) { showToast(`เปลี่ยนสถานะไม่ได้: ${getFriendlyErrorMessage(error)}`, 'error') }
}

async function archiveGame(id) {
  const ok = await showDangerConfirm({ title: 'นำเกมออกจากคลัง?', message: 'เกมจะหายจากหน้าของนักเรียน แต่ครูยังดูและกู้คืนได้จากคลังส่วนจัดการ' })
  if (!ok) return
  try {
    await updateLearningGame(id, { is_active: false, is_published: false })
    gameRows = await getLearningGames()
    renderGameList()
    showToast('นำเกมออกจากรายการนักเรียนแล้ว', 'success')
  } catch (error) { showToast(`นำเกมออกไม่ได้: ${getFriendlyErrorMessage(error)}`, 'error') }
}

async function restoreGame(id) {
  const game = gameRows.find(item => item.id === id)
  if (!game) return
  try {
    await updateLearningGame(id, { is_active: true })
    gameRows = await getLearningGames()
    renderGameList()
    showToast('กู้คืนเกมแล้ว', 'success')
  } catch (error) { showToast(`กู้คืนเกมไม่ได้: ${getFriendlyErrorMessage(error)}`, 'error') }
}

function gameIcon(game) {
  const url = game.settings?.icon_url
  if (typeof url === 'string' && url.startsWith('https://')) return `<span class="pp5-mg-card-mark"><img src="${esc(url)}" alt=""></span>`
  const defaults = { match: '🧠', sort: '🔍', sequence: '💧', quiz: '🎯', code: '🧩', spark: '✨' }
  const emoji = Object.values(defaults).includes(game.icon_key) ? game.icon_key : defaults[game.icon_key] || game.icon_key || defaults[game.kind] || '🎮'
  return `<span class="pp5-mg-card-mark" aria-hidden="true">${esc(emoji)}</span>`
}
