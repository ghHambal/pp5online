// หน้าจอฝั่งนักเรียน: ประเมินการสอนและร้องเรียนครูผู้สอน (ยึดโครงสร้างและสไตล์จาก teacher-feedback-preview.html)
import { showToast } from './ui.js'
import {
  TFB_PRIVACY_LABELS,
  TFB_STATUSES,
  TFB_TOPICS,
  formatTfbError,
  getTfbStudentHome,
  submitTfbComplaint,
  submitTfbEvaluation,
} from './teacher-feedback-api.js'

const _esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[ch]))

const _fmtDate = iso => {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleDateString('th-TH', { dateStyle: 'medium' })
  } catch {
    return String(iso)
  }
}

const _STATUS_STYLE = {
  received: { color: '#0369a1', bg: '#e0f2fe' },
  reviewing: { color: '#8d5c07', bg: '#fff5db' },
  action_taken: { color: '#4338ca', bg: '#eeedff' },
  closed: { color: '#16724d', bg: '#e8f6ef' },
}

function _injectStyles() {
  if (document.getElementById('tfb-student-styles')) return
  const style = document.createElement('style')
  style.id = 'tfb-student-styles'
  style.textContent = `
    .tfb-app { --tfb-ink:#201c36; --tfb-muted:#645f78; --tfb-line:#e7e4f0; --tfb-brand:#4338ca; --tfb-green:#16724d; --tfb-green-soft:#e8f6ef; --tfb-amber:#8d5c07; --tfb-amber-soft:#fff5db; max-width:680px; margin:0 auto; padding:4px 0 28px; color:var(--tfb-ink); }
    .tfb-app .tfb-screen { animation:tfbArrive .22s cubic-bezier(.2,.8,.2,1) both; }
    @keyframes tfbArrive { from { opacity:.6; transform:translateY(5px); } to { opacity:1; transform:none; } }
    .tfb-app h1 { font-size:23px; letter-spacing:-.02em; line-height:1.25; margin:0 0 6px; font-weight:700; color:var(--tfb-ink); }
    .tfb-app h2 { font-size:18px; line-height:1.3; letter-spacing:-.01em; margin:0 0 5px; font-weight:700; color:var(--tfb-ink); }
    .tfb-app .tfb-muted { color:var(--tfb-muted); }
    .tfb-app .tfb-small { font-size:12.5px; line-height:1.5; }
    .tfb-app .tfb-back { display:inline-flex; align-items:center; gap:5px; border:0; padding:4px 0 12px; background:none; font-size:13px; font-weight:600; color:#554e70; cursor:pointer; }
    .tfb-app .tfb-hero { border-radius:20px; padding:18px; color:#fff; background:linear-gradient(132deg,#4338ca,#5147d5 55%,#6259e5); box-shadow:0 8px 18px #352da52b; overflow:hidden; position:relative; }
    .tfb-app .tfb-hero:after { content:""; position:absolute; width:125px; height:125px; border:1px solid #ffffff28; border-radius:50%; right:-54px; top:-49px; box-shadow:0 0 0 20px #ffffff0a,0 0 0 42px #ffffff08; pointer-events:none; }
    .tfb-app .tfb-hero-row { display:flex; justify-content:space-between; align-items:flex-start; gap:12px; position:relative; z-index:1; }
    .tfb-app .tfb-hero h2 { color:#fff; font-size:20px; margin:2px 0 5px; }
    .tfb-app .tfb-hero p { color:#f4f3ff; font-size:12.5px; line-height:1.5; margin:0; max-width:340px; }
    .tfb-app .tfb-pilot-tag { display:inline-flex; align-items:center; gap:4px; margin-bottom:6px; padding:2px 9px; border-radius:999px; background:#ffffff26; border:1px solid #ffffff45; color:#fff; font-size:11px; font-weight:700; }
    .tfb-app .tfb-hero-btn { display:flex; align-items:center; justify-content:space-between; gap:8px; width:100%; min-height:40px; border:0; border-top:1px solid #ffffff52; background:transparent; color:#fff; font-weight:700; font-size:14px; margin-top:13px; padding:10px 0 0; cursor:pointer; position:relative; z-index:1; }
    .tfb-app .tfb-privacy-line { display:flex; align-items:center; gap:7px; margin:11px 2px 0; color:#4d4782; font-size:12px; line-height:1.45; }
    .tfb-app .tfb-sec-head { display:flex; justify-content:space-between; align-items:center; gap:12px; margin:22px 0 10px; }
    .tfb-app .tfb-sec-head h2 { margin:0; }
    .tfb-app .tfb-text-act { border:0; background:none; color:var(--tfb-brand); font-size:13px; font-weight:700; padding:6px 0; cursor:pointer; }
    .tfb-app .tfb-list { display:grid; gap:10px; }
    .tfb-app .tfb-course { text-align:left; display:flex; align-items:center; gap:12px; width:100%; padding:13px 14px; background:#fff; border:1px solid var(--tfb-line); border-radius:16px; cursor:pointer; transition:border-color .15s,transform .15s; }
    .tfb-app .tfb-course:hover { border-color:#bbb6ec; }
    .tfb-app .tfb-course:active { transform:scale(.99); }
    .tfb-app .tfb-course-icon { width:40px; height:40px; border-radius:12px; display:grid; place-items:center; flex:none; color:#4439c6; background:#f2f1ff; }
    .tfb-app .tfb-course-info { min-width:0; flex:1; }
    .tfb-app .tfb-course-info strong { display:block; font-size:14px; color:var(--tfb-ink); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .tfb-app .tfb-course-info span { display:block; color:var(--tfb-muted); font-size:12px; margin-top:2px; }
    .tfb-app .tfb-done-badge { flex:none; font-size:11px; font-weight:700; color:var(--tfb-green); background:var(--tfb-green-soft); border-radius:999px; padding:3px 9px; }
    .tfb-app .tfb-report-row { display:flex; align-items:center; gap:12px; width:100%; text-align:left; background:#fff; border:1px solid var(--tfb-line); border-radius:16px; padding:13px 14px; margin-top:16px; cursor:pointer; }
    .tfb-app .tfb-report-row:hover { border-color:#d9bf94; background:#fffdf7; }
    .tfb-app .tfb-report-icon { width:38px; height:38px; border-radius:12px; background:#fff5db; color:#9a5e0a; display:grid; place-items:center; flex:none; }
    .tfb-app .tfb-note { padding:13px 14px; border:1px solid #dedaf5; border-radius:14px; background:#f3f2ff; color:#4d477a; font-size:12.5px; line-height:1.55; margin:14px 0; }
    .tfb-app .tfb-note strong { display:block; margin-bottom:2px; color:#383274; }
    .tfb-app .tfb-note.urgent { background:var(--tfb-amber-soft); border-color:#f0dfb8; color:#74500e; }
    .tfb-app .tfb-note.urgent strong { color:#74500e; }
    .tfb-app .tfb-btn { display:inline-flex; align-items:center; justify-content:center; gap:8px; width:100%; min-height:46px; padding:11px 14px; border-radius:13px; border:1px solid transparent; cursor:pointer; font-size:14px; font-weight:700; transition:transform .15s,opacity .15s; }
    .tfb-app .tfb-btn:disabled { opacity:.6; cursor:not-allowed; }
    .tfb-app .tfb-btn.primary { background:var(--tfb-brand); color:#fff; }
    .tfb-app .tfb-btn.secondary { background:#fff; color:#544e6a; border-color:var(--tfb-line); }
    .tfb-app .tfb-progress { height:5px; background:#e9e6f3; overflow:hidden; border-radius:99px; margin:12px 0 14px; }
    .tfb-app .tfb-progress span { display:block; height:100%; background:var(--tfb-brand); border-radius:99px; transition:width .2s; }
    .tfb-app .tfb-question { padding:14px 0; border-top:1px solid var(--tfb-line); }
    .tfb-app .tfb-q-title { font-size:14px; line-height:1.45; font-weight:600; margin-bottom:10px; color:var(--tfb-ink); }
    .tfb-app .tfb-scale { display:grid; grid-template-columns:repeat(5,1fr); gap:7px; }
    .tfb-app .tfb-scale button { min-height:44px; border:1px solid #e0ddec; border-radius:12px; background:#fff; color:#514c65; cursor:pointer; font-weight:700; font-size:14px; }
    .tfb-app .tfb-scale button span { display:block; font-size:11px; font-weight:500; color:#817c90; margin-top:1px; }
    .tfb-app .tfb-scale button.selected { background:var(--tfb-brand); border-color:var(--tfb-brand); color:#fff; }
    .tfb-app .tfb-scale button.selected span { color:#efeeff; }
    .tfb-app .tfb-footer-grid { display:grid; grid-template-columns:1fr 1fr; gap:9px; margin-top:16px; }
    .tfb-app .tfb-label { display:block; margin:14px 0 6px; font-size:13px; font-weight:700; color:var(--tfb-ink); }
    .tfb-app .tfb-select, .tfb-app .tfb-textarea { width:100%; border:1px solid #dcd8e8; border-radius:12px; padding:11px 12px; background:#fff; color:var(--tfb-ink); font-size:14px; }
    .tfb-app .tfb-textarea { min-height:112px; resize:vertical; line-height:1.5; }
    .tfb-app .tfb-choices { display:grid; gap:9px; margin-top:8px; }
    .tfb-app .tfb-choice { display:flex; align-items:flex-start; gap:10px; border:1px solid var(--tfb-line); border-radius:13px; padding:11px 12px; background:#fff; cursor:pointer; }
    .tfb-app .tfb-choice:has(input:checked) { border-color:#7770dd; background:#f5f4ff; }
    .tfb-app .tfb-choice input { accent-color:var(--tfb-brand); margin-top:3px; }
    .tfb-app .tfb-choice strong { display:block; font-size:13px; color:var(--tfb-ink); }
    .tfb-app .tfb-choice small { display:block; font-size:12px; color:var(--tfb-muted); line-height:1.4; margin-top:2px; }
    .tfb-app .tfb-ticket { padding:14px 15px; border:1px solid var(--tfb-line); border-radius:16px; background:#fff; }
    .tfb-app .tfb-ticket-btn { width:100%; text-align:left; cursor:pointer; transition:border-color .15s; }
    .tfb-app .tfb-ticket-btn:hover { border-color:#bbb6ec; }
    .tfb-app .tfb-ticket-id { color:#4439be; font-size:13px; font-weight:700; font-family:ui-monospace,monospace; }
    .tfb-app .tfb-status-pill { display:inline-flex; align-items:center; gap:5px; padding:2px 9px; border-radius:999px; font-size:11.5px; font-weight:700; }
    .tfb-app .tfb-timeline { margin:14px 0 0 6px; border-left:2px solid #d9d5e6; padding-left:15px; }
    .tfb-app .tfb-timeline-item { position:relative; font-size:13px; padding:0 0 14px; color:#3d3852; }
    .tfb-app .tfb-timeline-item:before { content:""; position:absolute; width:9px; height:9px; border-radius:50%; background:#5b52d6; left:-21px; top:5px; box-shadow:0 0 0 3px #eeedff; }
    .tfb-app .tfb-timeline-item small { display:block; color:#777187; font-size:11.5px; margin-top:2px; }
    .tfb-app .tfb-success { text-align:center; padding:32px 10px 20px; }
    .tfb-app .tfb-success-mark { width:64px; height:64px; margin:0 auto 14px; display:grid; place-items:center; color:var(--tfb-green); background:var(--tfb-green-soft); border-radius:50%; }
    .tfb-backdrop { position:fixed; z-index:130; inset:0; padding:18px; background:#15132b75; display:flex; align-items:center; justify-content:center; }
    .tfb-dialog { width:min(100%,420px); padding:20px; border-radius:22px; background:#fff; box-shadow:0 18px 55px #15132b38; }
    .tfb-dialog-head { display:flex; align-items:flex-start; justify-content:space-between; gap:10px; margin-bottom:14px; }
    .tfb-dialog-head h2 { font-size:19px; margin:0 0 3px; font-weight:700; color:#201c36; }
    .tfb-dialog-head p { margin:0; color:#645f78; font-size:12.5px; }
    .tfb-dialog-close { width:36px; height:36px; flex:none; border:0; border-radius:12px; background:#f3f2f8; color:#5f5972; display:grid; place-items:center; cursor:pointer; font-size:20px; }
    .tfb-choice-action { display:flex; align-items:center; gap:12px; width:100%; text-align:left; padding:13px 4px; border:0; border-top:1px solid #e7e4f0; background:transparent; cursor:pointer; }
    .tfb-choice-action:hover { background:#faf9ff; }
    .tfb-choice-action strong { display:block; font-size:14px; color:#201c36; }
    .tfb-choice-action small { display:block; color:#645f78; font-size:12px; margin-top:2px; }
    .tfb-choice-icon { width:40px; height:40px; border-radius:12px; display:grid; place-items:center; flex:none; background:#eeedff; color:#4338ca; }
    .tfb-choice-action.complaint .tfb-choice-icon { background:#fff5db; color:#8d5c07; }
    @media (max-width:360px) { .tfb-app .tfb-scale { gap:4px; } }
  `
  document.head.appendChild(style)
}

const _svgShield = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>`
const _svgBook = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20"/></svg>`
const _svgList = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>`
const _svgChat = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/></svg>`
const _svgLock = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/></svg>`
const _svgCheck = `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>`

export async function renderStudentTeacherFeedback(student, { initialClassId = null, initialIntent = null } = {}) {
  _injectStyles()
  const host = document.getElementById('stu-content')
  if (!host) return

  host.innerHTML = `<div class="tfb-app"><div style="text-align:center;padding:48px 16px;color:#817c90;font-size:13px">กำลังโหลดข้อมูลรายวิชา...</div></div>`

  let data
  const reload = async () => {
    data = await getTfbStudentHome()
    window._pp5TfbAccess = data.access
  }

  try {
    await reload()
  } catch (error) {
    host.innerHTML = `<div class="tfb-app"><div class="tfb-screen">
      <button type="button" class="tfb-back" id="tfb-go-overview">‹ กลับหน้าภาพรวม</button>
      <div class="tfb-note urgent"><strong>ยังไม่สามารถเข้าถึงหน้านี้ได้</strong>${_esc(formatTfbError(error))}</div>
    </div></div>`
    host.querySelector('#tfb-go-overview')?.addEventListener('click', () => window._stuNav?.('overview'))
    return
  }

  const state = {
    screen: 'home', // home | subjects | subject | evaluation | complaint | success | ticket
    selectedClassId: initialClassId ? Number(initialClassId) : null,
    pendingIntent: null,
    previousScreen: 'home',
    selectedTicketCode: null,
    lastSuccess: null,
    draftAnswers: {},
    draftComment: '',
  }

  const getClass = id => (data.classes ?? []).find(c => Number(c.class_id) === Number(id)) || null
  const getAccess = () => data.access ?? {}
  const isPilotMode = () => !!getAccess().is_test_student && !getAccess().student_visible ? false : !!getAccess().is_test_student

  const initEvalDraft = cls => {
    const existing = cls?.answers && typeof cls.answers === 'object' ? cls.answers : {}
    const draft = {}
    for (const q of data.questions ?? []) {
      const k = String(q.id)
      if (Object.prototype.hasOwnProperty.call(existing, k)) {
        draft[k] = existing[k] === null ? 'NA' : Number(existing[k])
      }
    }
    state.draftAnswers = draft
    state.draftComment = cls?.comment || ''
  }

  const go = screen => {
    state.screen = screen
    render()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openChoiceDialog = cls => {
    const access = getAccess()
    if (!access.evaluation_enabled && !access.complaint_enabled) {
      showToast('ขณะนี้ปิดรับแบบประเมินและเรื่องร้องเรียนชั่วคราว', 'warning')
      return
    }
    if (cls) state.selectedClassId = cls.class_id
    document.getElementById('tfb-choice-backdrop')?.remove()
    const backdrop = document.createElement('div')
    backdrop.id = 'tfb-choice-backdrop'
    backdrop.className = 'tfb-backdrop'
    backdrop.innerHTML = `<section class="tfb-dialog" role="dialog" aria-modal="true" aria-labelledby="tfb-choice-title">
      <div class="tfb-dialog-head">
        <div>
          <h2 id="tfb-choice-title">ต้องการทำรายการใด?</h2>
          <p>${cls ? `รายวิชา ${_esc(cls.subject_name || cls.class_name)}${cls.teacher_name ? ` · ${_esc(cls.teacher_name)}` : ''}` : 'เลือกรายการที่ต้องการ ระบบจะพาไปยังขั้นตอนถัดไป'}</p>
        </div>
        <button type="button" class="tfb-dialog-close" aria-label="ปิด">×</button>
      </div>
      <div>
        ${access.evaluation_enabled ? `<button type="button" class="tfb-choice-action" data-intent="evaluation">
          <span class="tfb-choice-icon">${_svgList}</span>
          <span><strong>ประเมินการสอน</strong><small>ให้ข้อเสนอแนะเกี่ยวกับการสอนและเวลาเรียน</small></span>
        </button>` : ''}
        ${access.complaint_enabled ? `<button type="button" class="tfb-choice-action complaint" data-intent="complaint">
          <span class="tfb-choice-icon">${_svgChat}</span>
          <span><strong>ร้องเรียนครูผู้สอน</strong><small>ส่งเรื่องให้ผู้รับผิดชอบที่ได้รับมอบหมายตรวจสอบ</small></span>
        </button>` : ''}
      </div>
    </section>`
    backdrop.addEventListener('click', e => { if (e.target === backdrop) backdrop.remove() })
    backdrop.querySelector('.tfb-dialog-close')?.addEventListener('click', () => backdrop.remove())
    backdrop.querySelectorAll('[data-intent]').forEach(btn => {
      btn.addEventListener('click', () => {
        const intent = btn.dataset.intent
        backdrop.remove()
        if (intent === 'evaluation') {
          if (!cls) {
            state.pendingIntent = 'evaluation'
            go('subjects')
            showToast('เลือกรายวิชาที่ต้องการประเมิน', 'info')
            return
          }
          initEvalDraft(cls)
          go('evaluation')
        } else {
          state.previousScreen = cls ? 'subject' : 'home'
          go('complaint')
        }
      })
    })
    document.body.appendChild(backdrop)
  }

  const courseRowHtml = cls => `<button type="button" class="tfb-course" data-pick-class="${cls.class_id}">
    <span class="tfb-course-icon">${_svgBook}</span>
    <span class="tfb-course-info">
      <strong>${_esc(cls.subject_name || cls.class_name)}</strong>
      <span>${_esc(cls.teacher_name || 'ไม่ระบุครูผู้สอน')} · ${_esc(cls.class_name)}</span>
    </span>
    ${cls.evaluated_at ? `<span class="tfb-done-badge">ประเมินแล้ว ✓</span>` : `<span style="color:#837e97;font-size:18px">›</span>`}
  </button>`

  const statusPillHtml = status => {
    const st = _STATUS_STYLE[status] || { color: '#475569', bg: '#f1f5f9' }
    return `<span class="tfb-status-pill" style="color:${st.color};background:${st.bg}">● ${_esc(TFB_STATUSES[status] || status)}</span>`
  }

  const renderHome = () => {
    const access = getAccess()
    const classes = data.classes ?? []
    const complaints = data.complaints ?? []
    const term = data.term ?? {}
    return `<div class="tfb-screen">
      <button type="button" class="tfb-back" data-go-portal>‹ กลับหน้าภาพรวม</button>
      <div style="margin:2px 0 14px">
        <h1>ประเมินการเรียนและแจ้งเรื่อง</h1>
        <p class="tfb-muted tfb-small" style="margin:0">ภาคเรียนที่ ${_esc(term.semester ?? '—')}/${_esc(term.academic_year ?? '—')} · มีเรื่องเกี่ยวกับการเรียนที่อยากสะท้อนหรือแจ้งให้โรงเรียนทราบไหม</p>
      </div>

      ${access.student_visible ? `<div class="tfb-hero">
        <div class="tfb-hero-row">
          <div>
            ${isPilotMode() ? `<span class="tfb-pilot-tag">🧪 โหมดทดสอบสำหรับคุณ</span>` : ''}
            <h2>เสียงของคุณช่วยพัฒนาการเรียน</h2>
            <p>ประเมินการสอน หรือแจ้งเรื่องกับผู้รับผิดชอบได้อย่างเป็นส่วนตัว</p>
          </div>
          <div style="width:40px;height:40px;display:grid;place-items:center;flex:none">${_svgShield}</div>
        </div>
        <button type="button" class="tfb-hero-btn" id="tfb-open-hero-choice">
          <span>ประเมินหรือร้องเรียนครูผู้สอน</span><span aria-hidden="true">›</span>
        </button>
      </div>
      <div class="tfb-privacy-line">${_svgLock}<span>ผลประเมินแสดงเป็นภาพรวม ส่วนเรื่องร้องเรียนเข้าถึงได้เฉพาะผู้รับผิดชอบ</span></div>` : `<div class="tfb-note"><strong>ขณะนี้ปิดรับรายการใหม่</strong>คุณยังสามารถติดตามสถานะเรื่องที่เคยแจ้งไว้ได้ด้านล่าง</div>`}

      ${access.complaint_enabled ? `<button type="button" class="tfb-report-row" id="tfb-quick-complaint">
        <span class="tfb-report-icon">${_svgChat}</span>
        <span style="min-width:0;flex:1">
          <strong style="display:block;font-size:13.5px;color:#201c36">ต้องการร้องเรียนหรือขอความช่วยเหลือ?</strong>
          <span style="display:block;font-size:12px;color:#645f78;margin-top:2px">ส่งเรื่องถึงผู้รับผิดชอบและติดตามด้วยเลขรับเรื่อง</span>
        </span>
        <span style="color:#8a849a;font-size:18px">›</span>
      </button>` : ''}

      ${complaints.length ? `
        <div class="tfb-sec-head"><h2>เรื่องที่แจ้งไว้ (${complaints.length})</h2></div>
        <div class="tfb-list">
          ${complaints.map(c => `<button type="button" class="tfb-ticket tfb-ticket-btn" data-open-ticket="${_esc(c.ticket_code)}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
              <span class="tfb-ticket-id">${_esc(c.ticket_code)}</span>
              ${statusPillHtml(c.status)}
            </div>
            <div style="font-size:13px;font-weight:700;margin-top:6px;color:#201c36">${_esc(TFB_TOPICS[c.topic] || c.topic)}</div>
            <div class="tfb-small tfb-muted" style="margin-top:2px">${_esc(c.subject_name ? `${c.subject_name}${c.teacher_name ? ` · ${c.teacher_name}` : ''}` : 'เรื่องทั่วไป')} · ${_esc(_fmtDate(c.created_at))}</div>
          </button>`).join('')}
        </div>` : ''}

      ${access.student_visible ? `
        <div class="tfb-sec-head">
          <h2>รายวิชาของฉัน (${classes.length})</h2>
          ${classes.length > 4 ? `<button type="button" class="tfb-text-act" id="tfb-see-all-subjects">ดูทั้งหมด</button>` : ''}
        </div>
        ${classes.length
          ? `<div class="tfb-list">${classes.slice(0, 6).map(courseRowHtml).join('')}</div>`
          : `<div class="tfb-note">ยังไม่มีรายวิชาที่ลงทะเบียนในภาคเรียนปัจจุบัน</div>`}` : ''}
    </div>`
  }

  const renderSubjects = () => {
    const classes = data.classes ?? []
    return `<div class="tfb-screen">
      <button type="button" class="tfb-back" data-go-screen="home">‹ กลับหน้าหลัก</button>
      <h1>รายวิชาของฉัน</h1>
      <p class="tfb-muted tfb-small" style="margin-bottom:14px">${state.pendingIntent === 'evaluation' ? 'เลือกรายวิชาที่ต้องการประเมินการสอน' : 'เลือกวิชาเพื่อประเมินการสอนหรือแจ้งเรื่อง'}</p>
      <div class="tfb-list">${classes.map(courseRowHtml).join('')}</div>
    </div>`
  }

  const renderSubject = () => {
    const cls = getClass(state.selectedClassId)
    if (!cls) return renderSubjects()
    const questions = data.questions ?? []
    return `<div class="tfb-screen">
      <button type="button" class="tfb-back" data-go-screen="subjects">‹ กลับไปรายวิชา</button>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
        <span class="tfb-course-icon" style="width:48px;height:48px">${_svgBook}</span>
        <div style="min-width:0">
          <h1 style="font-size:20px;margin:0 0 2px">${_esc(cls.subject_name || cls.class_name)}</h1>
          <p class="tfb-small tfb-muted" style="margin:0">${_esc(cls.teacher_name || 'ไม่ระบุครูผู้สอน')} · ${_esc(cls.class_name)}</p>
        </div>
      </div>
      <div class="tfb-note"><strong>แบบประเมินเป็นความลับ</strong>ครูจะเห็นผลสรุปเมื่อมีผู้ตอบถึงเกณฑ์ที่โรงเรียนกำหนด ระบบไม่แสดงว่าใครเลือกคะแนนใด</div>
      ${cls.evaluated_at ? `<div class="tfb-small" style="color:#16724d;font-weight:700;margin-bottom:12px">✓ คุณเคยส่งแบบประเมินวิชานี้แล้วเมื่อ ${_esc(_fmtDate(cls.evaluated_at))} (สามารถแก้ไขส่งใหม่ได้)</div>` : ''}
      <button type="button" class="tfb-btn primary" id="tfb-subject-choice">${_svgList}<span>ประเมินหรือร้องเรียนวิชานี้</span></button>
      <div style="font-size:12.5px;font-weight:700;margin:18px 0 6px;color:#201c36">หัวข้อที่ใช้ประเมิน</div>
      ${questions.map(q => `<div style="display:flex;gap:8px;padding:7px 0;font-size:12.5px;color:#49445e;line-height:1.45"><span style="color:#16724d;font-weight:700">✓</span><span>${_esc(q.text)}</span></div>`).join('')}
    </div>`
  }

  const renderEvaluation = () => {
    const cls = getClass(state.selectedClassId)
    const questions = data.questions ?? []
    if (!cls) return renderSubjects()
    const answeredCount = questions.filter(q => state.draftAnswers[String(q.id)] !== undefined).length
    const pct = questions.length ? Math.round((answeredCount / questions.length) * 100) : 0
    return `<div class="tfb-screen">
      <button type="button" class="tfb-back" data-go-screen="subject">‹ กลับหน้ารายวิชา</button>
      <h1>ประเมินการสอน</h1>
      <p class="tfb-muted tfb-small" style="margin:0">${_esc(cls.subject_name || cls.class_name)} · ${_esc(cls.teacher_name || 'ไม่ระบุครูผู้สอน')}</p>
      <div class="tfb-note"><strong>คำตอบของคุณเป็นความลับ</strong>ระบบแสดงผลเป็นภาพรวมเมื่อมีผู้ตอบถึงจำนวนขั้นต่ำ เลือก “ยังประเมินไม่ได้” ได้ทุกข้อ</div>
      <div class="tfb-progress"><span id="tfb-eval-bar" style="width:${pct}%"></span></div>
      <p class="tfb-small tfb-muted" style="margin-bottom:6px">ตอบแล้ว <strong id="tfb-eval-count">${answeredCount}/${questions.length}</strong> ข้อ · ใช้ระดับ 1–5 (1 = ควรปรับปรุง, 5 = ดีมาก)</p>

      ${questions.map(q => {
        const k = String(q.id)
        const val = state.draftAnswers[k]
        return `<div class="tfb-question" data-q="${_esc(k)}">
          <div class="tfb-q-title">${_esc(q.text)}</div>
          <div class="tfb-scale">
            ${[1, 2, 3, 4, 5].map(n => `<button type="button" data-q-score="${n}" class="${val === n ? 'selected' : ''}" aria-label="${_esc(q.text)} ระดับ ${n}">
              ${n}<span>${n === 1 ? 'น้อย' : n === 3 ? 'กลาง' : n === 5 ? 'มาก' : '&nbsp;'}</span>
            </button>`).join('')}
          </div>
          <button type="button" class="tfb-text-act" data-q-na style="font-size:12px;color:${val === 'NA' ? '#4338ca' : '#645f78'}">
            ${val === 'NA' ? '✓ เลือกแล้ว · ยังประเมินไม่ได้' : val != null ? 'ล้างคำตอบ' : 'ยังประเมินไม่ได้'}
          </button>
        </div>`
      }).join('')}

      <label class="tfb-label" for="tfb-eval-comment">ข้อเสนอแนะเพิ่มเติม <span class="tfb-muted" style="font-weight:400">(ไม่บังคับ)</span></label>
      <textarea class="tfb-textarea" id="tfb-eval-comment" maxlength="1000" placeholder="เขียนข้อเสนอแนะโดยไม่ใส่ชื่อหรือข้อมูลส่วนตัวของใคร">${_esc(state.draftComment)}</textarea>
      <div class="tfb-footer-grid">
        <button type="button" class="tfb-btn secondary" data-go-screen="subject">ยกเลิก</button>
        <button type="button" class="tfb-btn primary" id="tfb-submit-eval">ส่งแบบประเมิน</button>
      </div>
    </div>`
  }

  const renderComplaint = () => {
    const classes = data.classes ?? []
    const backTo = state.previousScreen === 'subject' && getClass(state.selectedClassId) ? 'subject' : 'home'
    return `<div class="tfb-screen">
      <button type="button" class="tfb-back" data-go-screen="${backTo}">‹ กลับ</button>
      <h1>ร้องเรียน / ขอความช่วยเหลือ</h1>
      <p class="tfb-muted tfb-small" style="margin:0">เรื่องนี้จะส่งให้ผู้รับผิดชอบที่ได้รับมอบหมาย ไม่แสดงบนหน้าของครูผู้ถูกร้องเรียน</p>
      <div class="tfb-note urgent"><strong>ต้องการให้ผู้ใหญ่ช่วยด่วน?</strong>หากกังวลเรื่องความปลอดภัย ให้เลือกหัวข้อเร่งด่วนและบอกผู้ใหญ่ที่ไว้ใจได้โดยตรงด้วย</div>

      <label class="tfb-label" for="tfb-c-class">รายวิชา</label>
      <select class="tfb-select" id="tfb-c-class">
        <option value="">เรื่องทั่วไป ไม่ระบุรายวิชา</option>
        ${classes.map(c => `<option value="${c.class_id}" ${Number(state.selectedClassId) === Number(c.class_id) ? 'selected' : ''}>${_esc(c.subject_name || c.class_name)}${c.teacher_name ? ` · ${_esc(c.teacher_name)}` : ''} (${_esc(c.class_name)})</option>`).join('')}
      </select>

      <label class="tfb-label" for="tfb-c-topic">เรื่องที่ต้องการแจ้ง</label>
      <select class="tfb-select" id="tfb-c-topic">
        <option value="">เลือกหัวข้อ</option>
        ${Object.entries(TFB_TOPICS).map(([k, v]) => `<option value="${k}">${_esc(v)}</option>`).join('')}
      </select>

      <label class="tfb-label" for="tfb-c-detail">เล่าเหตุการณ์เท่าที่สะดวก <span class="tfb-muted" style="font-weight:400">(อย่างน้อย 10 ตัวอักษร)</span></label>
      <textarea class="tfb-textarea" id="tfb-c-detail" maxlength="3000" placeholder="เกิดอะไรขึ้น โดยประมาณเมื่อไร และมีอะไรที่อยากให้โรงเรียนช่วย"></textarea>

      <label class="tfb-label">วิธีส่งเรื่อง</label>
      <div class="tfb-choices">
        <label class="tfb-choice">
          <input type="radio" name="tfb-privacy" value="confidential" checked>
          <span><strong>${_esc(TFB_PRIVACY_LABELS.confidential)}</strong><small>ผู้รับผิดชอบอาจติดต่อคุณเพื่อถามข้อมูลเพิ่มเติม</small></span>
        </label>
        <label class="tfb-choice">
          <input type="radio" name="tfb-privacy" value="anonymous">
          <span><strong>${_esc(TFB_PRIVACY_LABELS.anonymous)}</strong><small>อาจติดตามรายละเอียดหรือสอบสวนได้จำกัด และระบบจะไม่แสดงชื่อผู้แจ้ง</small></span>
        </label>
      </div>

      <label class="tfb-choice" style="margin-top:10px">
        <input type="checkbox" id="tfb-c-urgent">
        <span><strong>เรื่องนี้ต้องการความช่วยเหลือเร่งด่วน</strong><small>ส่งสัญญาณให้ผู้รับผิดชอบตรวจสอบก่อน</small></span>
      </label>

      <div class="tfb-footer-grid">
        <button type="button" class="tfb-btn secondary" data-go-screen="${backTo}">กลับ</button>
        <button type="button" class="tfb-btn primary" id="tfb-submit-complaint">ส่งเรื่อง</button>
      </div>
    </div>`
  }

  const renderSuccess = () => {
    const info = state.lastSuccess ?? { type: 'evaluation' }
    const isComplaint = info.type === 'complaint'
    return `<div class="tfb-screen">
      <div class="tfb-success">
        <div class="tfb-success-mark">${_svgCheck}</div>
        <h2 style="font-size:21px;margin-bottom:6px">${isComplaint ? 'ส่งเรื่องเรียบร้อยแล้ว' : 'ส่งแบบประเมินเรียบร้อยแล้ว'}</h2>
        <p class="tfb-muted tfb-small" style="max-width:360px;margin:0 auto">
          ${isComplaint
            ? 'ผู้รับผิดชอบจะตรวจสอบและอัปเดตสถานะให้คุณติดตามได้ที่หน้าหลักของเมนูนี้'
            : 'ขอบคุณที่ช่วยสะท้อนประสบการณ์การเรียน คำตอบของคุณจะแสดงเป็นภาพรวมตามเกณฑ์ความเป็นส่วนตัว'}
        </p>
        ${isComplaint && info.ticketCode ? `<div class="tfb-ticket" style="max-width:320px;margin:18px auto 0">
          <div class="tfb-small tfb-muted">เลขรับเรื่องของคุณ</div>
          <div class="tfb-ticket-id" style="font-size:17px;margin-top:3px">${_esc(info.ticketCode)}</div>
          <button type="button" class="tfb-text-act" id="tfb-view-new-ticket" style="margin-top:6px">ดูสถานะเรื่องนี้ ›</button>
        </div>` : ''}
        <button type="button" class="tfb-btn primary" style="margin-top:22px;max-width:320px" data-go-screen="home">กลับหน้าหลัก</button>
      </div>
    </div>`
  }

  const renderTicket = () => {
    const c = (data.complaints ?? []).find(x => x.ticket_code === state.selectedTicketCode)
    if (!c) return renderHome()
    const updates = c.updates ?? []
    return `<div class="tfb-screen">
      <button type="button" class="tfb-back" data-go-screen="home">‹ กลับหน้าหลัก</button>
      <h1>ติดตามเรื่อง</h1>
      <div class="tfb-ticket" style="margin-top:12px">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
          <span class="tfb-ticket-id" style="font-size:15px">${_esc(c.ticket_code)}</span>
          ${statusPillHtml(c.status)}
        </div>
        <div style="font-weight:700;font-size:14px;margin-top:8px;color:#201c36">${_esc(TFB_TOPICS[c.topic] || c.topic)}</div>
        <div class="tfb-small tfb-muted" style="margin-top:3px">${_esc(c.subject_name ? `${c.subject_name}${c.teacher_name ? ` · ${c.teacher_name}` : ''}` : 'เรื่องทั่วไป')} · ส่งเมื่อ ${_esc(_fmtDate(c.created_at))}</div>
        <div class="tfb-timeline">
          ${updates.map(u => `<div class="tfb-timeline-item">
            <div>${u.status ? `<strong>${_esc(TFB_STATUSES[u.status] || u.status)}</strong>` : ''}${u.status && u.message ? ' — ' : ''}${u.message ? _esc(u.message) : ''}</div>
            <small>${_esc(_fmtDate(u.created_at))}</small>
          </div>`).join('')}
        </div>
      </div>
      <div class="tfb-note"><strong>ข้อมูลของผู้ร้องถูกจำกัดสิทธิ์</strong>หน้านี้แสดงเฉพาะสถานะและข้อความอัปเดตถึงคุณ ครูผู้ถูกร้องเรียนไม่สามารถเห็นเรื่องนี้ได้</div>
      <button type="button" class="tfb-btn secondary" data-go-screen="home">กลับหน้าหลัก</button>
    </div>`
  }

  const render = () => {
    let body = ''
    if (state.screen === 'home') body = renderHome()
    else if (state.screen === 'subjects') body = renderSubjects()
    else if (state.screen === 'subject') body = renderSubject()
    else if (state.screen === 'evaluation') body = renderEvaluation()
    else if (state.screen === 'complaint') body = renderComplaint()
    else if (state.screen === 'success') body = renderSuccess()
    else if (state.screen === 'ticket') body = renderTicket()

    host.innerHTML = `<div class="tfb-app">${body}</div>`

    host.querySelector('[data-go-portal]')?.addEventListener('click', () => window._stuNav?.('overview'))
    host.querySelectorAll('[data-go-screen]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.pendingIntent = null
        go(btn.dataset.goScreen)
      })
    })
    host.querySelector('#tfb-open-hero-choice')?.addEventListener('click', () => openChoiceDialog(null))
    host.querySelector('#tfb-quick-complaint')?.addEventListener('click', () => {
      state.selectedClassId = null
      state.previousScreen = 'home'
      go('complaint')
    })
    host.querySelector('#tfb-see-all-subjects')?.addEventListener('click', () => {
      state.pendingIntent = null
      go('subjects')
    })
    host.querySelectorAll('[data-pick-class]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cls = getClass(btn.dataset.pickClass)
        if (!cls) return
        state.selectedClassId = cls.class_id
        if (state.pendingIntent === 'evaluation') {
          state.pendingIntent = null
          initEvalDraft(cls)
          go('evaluation')
        } else {
          go('subject')
        }
      })
    })
    host.querySelector('#tfb-subject-choice')?.addEventListener('click', () => {
      openChoiceDialog(getClass(state.selectedClassId))
    })
    host.querySelectorAll('[data-open-ticket]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedTicketCode = btn.dataset.openTicket
        go('ticket')
      })
    })
    host.querySelector('#tfb-view-new-ticket')?.addEventListener('click', () => {
      state.selectedTicketCode = state.lastSuccess?.ticketCode
      go('ticket')
    })

    // Evaluation form handlers
    if (state.screen === 'evaluation') {
      const updateProgress = () => {
        const total = (data.questions ?? []).length
        const done = (data.questions ?? []).filter(q => state.draftAnswers[String(q.id)] !== undefined).length
        const bar = host.querySelector('#tfb-eval-bar')
        const cnt = host.querySelector('#tfb-eval-count')
        if (bar) bar.style.width = `${total ? Math.round((done / total) * 100) : 0}%`
        if (cnt) cnt.textContent = `${done}/${total}`
      }
      host.querySelectorAll('[data-q]').forEach(qEl => {
        const qKey = qEl.dataset.q
        const naBtn = qEl.querySelector('[data-q-na]')
        qEl.querySelectorAll('[data-q-score]').forEach(btn => {
          btn.addEventListener('click', () => {
            const score = Number(btn.dataset.qScore)
            state.draftAnswers[qKey] = score
            qEl.querySelectorAll('[data-q-score]').forEach(b => b.classList.toggle('selected', Number(b.dataset.qScore) === score))
            if (naBtn) { naBtn.textContent = 'ล้างคำตอบ'; naBtn.style.color = '#645f78' }
            updateProgress()
          })
        })
        naBtn?.addEventListener('click', () => {
          const cur = state.draftAnswers[qKey]
          if (cur === 'NA' || (cur != null && cur !== undefined)) {
            delete state.draftAnswers[qKey]
            qEl.querySelectorAll('[data-q-score]').forEach(b => b.classList.remove('selected'))
            naBtn.textContent = 'ยังประเมินไม่ได้'
            naBtn.style.color = '#645f78'
          } else {
            state.draftAnswers[qKey] = 'NA'
            qEl.querySelectorAll('[data-q-score]').forEach(b => b.classList.remove('selected'))
            naBtn.textContent = '✓ เลือกแล้ว · ยังประเมินไม่ได้'
            naBtn.style.color = '#4338ca'
          }
          updateProgress()
        })
      })
      const commentEl = host.querySelector('#tfb-eval-comment')
      commentEl?.addEventListener('input', () => { state.draftComment = commentEl.value })
      host.querySelector('#tfb-submit-eval')?.addEventListener('click', async e => {
        const btn = e.currentTarget
        const payloadAnswers = {}
        for (const q of data.questions ?? []) {
          const k = String(q.id)
          if (state.draftAnswers[k] === 'NA') payloadAnswers[k] = null
          else if (typeof state.draftAnswers[k] === 'number') payloadAnswers[k] = state.draftAnswers[k]
        }
        btn.disabled = true
        try {
          await submitTfbEvaluation({
            classId: state.selectedClassId,
            answers: payloadAnswers,
            comment: state.draftComment,
          })
          await reload()
          state.lastSuccess = { type: 'evaluation' }
          go('success')
        } catch (error) {
          showToast(formatTfbError(error), 'error')
          btn.disabled = false
        }
      })
    }

    // Complaint form handler
    if (state.screen === 'complaint') {
      host.querySelector('#tfb-submit-complaint')?.addEventListener('click', async e => {
        const btn = e.currentTarget
        const classId = host.querySelector('#tfb-c-class')?.value || null
        const topic = host.querySelector('#tfb-c-topic')?.value || ''
        const detail = host.querySelector('#tfb-c-detail')?.value?.trim() || ''
        const privacy = host.querySelector('input[name="tfb-privacy"]:checked')?.value || 'confidential'
        const isUrgent = !!host.querySelector('#tfb-c-urgent')?.checked

        if (!topic) { showToast('กรุณาเลือกหัวข้อเรื่องที่ต้องการแจ้ง', 'warning'); return }
        if (detail.length < 10) { showToast('กรุณาเล่าเหตุการณ์อย่างน้อย 10 ตัวอักษร', 'warning'); return }
        btn.disabled = true
        try {
          const res = await submitTfbComplaint({ classId, topic, detail, privacy, isUrgent })
          await reload()
          state.lastSuccess = { type: 'complaint', ticketCode: res.ticket_code }
          go('success')
        } catch (error) {
          showToast(formatTfbError(error), 'error')
          btn.disabled = false
        }
      })
    }
  }

  // Handle deep-link options from overview or subject detail
  if (initialClassId && getClass(initialClassId)) {
    const cls = getClass(initialClassId)
    state.selectedClassId = cls.class_id
    if (initialIntent === 'evaluation' && getAccess().evaluation_enabled) {
      initEvalDraft(cls)
      state.screen = 'evaluation'
    } else if (initialIntent === 'complaint' && getAccess().complaint_enabled) {
      state.previousScreen = 'subject'
      state.screen = 'complaint'
    } else {
      state.screen = 'subject'
    }
  } else if (initialIntent === 'complaint' && getAccess().complaint_enabled) {
    state.screen = 'complaint'
  }

  render()
}
