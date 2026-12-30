// หน้าแดชบอร์ดฝั่งแอดมินและครูผู้รับผิดชอบ: ประเมินการสอนและร้องเรียนครูผู้สอน
import { getAcademicTerms, getSystemConfig } from './api.js'
import { academicTermKey, collectAcademicTerms, currentAcademicTerm, renderAcademicTermOptions } from './academic-term-switcher.js'
import { showToast } from './ui.js'
import {
  TFB_MIGRATION_FILE,
  TFB_PRIVACY_LABELS,
  TFB_STATUSES,
  TFB_TOPICS,
  formatTfbError,
  getTfbAdminSettings,
  getTfbComplaintDetail,
  getTfbComplaintList,
  getTfbEvaluationComments,
  getTfbEvaluationSummary,
  getTfbMyAccess,
  grantTfbManager,
  isTfbMissingRpcError,
  parseTestStudentCodes,
  revokeTfbManager,
  saveTfbAdminSettings,
  saveTfbQuestion,
  searchTfbTeachers,
  updateTfbComplaint,
} from './teacher-feedback-api.js'

const _esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[ch]))

const _fmtDateTime = iso => {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' })
  } catch {
    return String(iso)
  }
}

const _fmtDate = iso => {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleDateString('th-TH', { dateStyle: 'medium' })
  } catch {
    return String(iso)
  }
}

const _STATUS_BADGE = {
  received: 'bg-sky-100 text-sky-800 border-sky-200',
  reviewing: 'bg-amber-100 text-amber-800 border-amber-200',
  action_taken: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  closed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
}

function _setActiveNav(host) {
  document.querySelectorAll('[data-nav]').forEach(el => {
    const active = el.dataset.nav === 'teacher-feedback'
    if (host === 'admin') {
      el.classList.toggle('bg-indigo-800', active)
      el.classList.toggle('text-white', active)
      el.classList.toggle('text-indigo-200', !active)
    } else {
      el.classList.toggle('bg-emerald-800', active)
      el.classList.toggle('text-white', active)
      el.classList.toggle('text-emerald-200', !active)
    }
  })
}

function _scoreColor(score) {
  const n = Number(score)
  if (!Number.isFinite(n)) return '#94a3b8'
  if (n >= 4.2) return '#16a34a'
  if (n >= 3.4) return '#4338ca'
  if (n >= 2.6) return '#d97706'
  return '#dc2626'
}

function _avatarHtml(name, url) {
  if (url) {
    return `<img src="${_esc(url)}" alt="" class="w-10 h-10 rounded-full object-cover border border-gray-200 shrink-0">`
  }
  const initial = String(name ?? 'ค').trim().charAt(0) || 'ค'
  return `<div class="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 font-bold text-sm flex items-center justify-center shrink-0">${_esc(initial)}</div>`
}

export async function renderTeacherFeedbackDashboard({ host = 'admin', access = null } = {}) {
  _setActiveNav(host)
  const titleEl = document.getElementById('page-title')
  if (titleEl) titleEl.textContent = 'ประเมินครูและร้องเรียน'
  const root = document.getElementById('main-content')
  if (!root) return

  root.innerHTML = `<div class="max-w-6xl mx-auto py-16 text-center text-gray-400">
    <div class="inline-block animate-spin rounded-full h-8 w-8 border-2 border-indigo-200 border-t-indigo-600 mb-3"></div>
    <p class="text-sm">กำลังโหลดระบบประเมินครูและร้องเรียน...</p>
  </div>`

  let myAccess = access
  if (!myAccess) {
    try {
      myAccess = await getTfbMyAccess()
    } catch (error) {
      root.innerHTML = `<div class="max-w-2xl mx-auto mt-6 rounded-2xl border ${isTfbMissingRpcError(error) ? 'border-amber-200 bg-amber-50' : 'border-red-200 bg-red-50'} p-6">
        <h2 class="text-lg font-bold ${isTfbMissingRpcError(error) ? 'text-amber-900' : 'text-red-900'}">ไม่สามารถเปิดระบบประเมินครูและร้องเรียนได้</h2>
        <p class="text-sm mt-2 ${isTfbMissingRpcError(error) ? 'text-amber-800' : 'text-red-800'}">${_esc(formatTfbError(error))}</p>
        ${isTfbMissingRpcError(error) ? `<p class="text-xs text-amber-700 mt-3 font-mono bg-white/70 border border-amber-200 rounded-xl px-3 py-2 break-all">${_esc(TFB_MIGRATION_FILE)}</p>` : ''}
      </div>`
      return
    }
  }

  const tabs = []
  if (myAccess?.can_manage_complaints) tabs.push({ id: 'complaints', icon: '📥', label: 'ร้องเรียน / ติดตามเรื่อง' })
  if (myAccess?.can_view_evaluations) tabs.push({ id: 'evaluations', icon: '📊', label: 'ผลประเมินการสอน' })
  if (myAccess?.is_admin) {
    tabs.push({ id: 'settings', icon: '⚙️', label: 'ตั้งค่าและกลุ่มทดสอบ' })
    tabs.push({ id: 'managers', icon: '👥', label: 'มอบสิทธิ์ครูผู้รับผิดชอบ' })
  }

  if (!tabs.length) {
    root.innerHTML = `<div class="max-w-xl mx-auto mt-10 rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
      <div class="text-4xl mb-3">🔒</div>
      <h2 class="text-lg font-bold text-gray-800">ยังไม่มีสิทธิ์เข้าถึงหน้านี้</h2>
      <p class="text-sm text-gray-500 mt-2">เฉพาะแอดมินหรือครูที่ได้รับมอบสิทธิ์จากแอดมินเท่านั้นที่สามารถดูผลประเมินและจัดการเรื่องร้องเรียนได้</p>
    </div>`
    return
  }

  const state = {
    activeTab: tabs[0].id,
    // complaints
    complaintStatus: 'open',
    complaintSearch: '',
    complaintData: null,
    complaintLoading: false,
    // evaluations
    terms: [],
    currentTermKey: '',
    selectedTermKey: '',
    evalView: 'teacher', // teacher | class
    evalSearch: '',
    evalOnlyVisible: false,
    evalData: null,
    evalLoading: false,
    // settings & managers
    adminData: null,
    adminLoading: false,
    draftSettings: null,
    editingQuestionId: null,
    teacherQuery: '',
    teacherResults: [],
    teacherSearching: false,
    searchTimer: null,
  }

  // โหลดรายการภาคเรียนไว้สำหรับแท็บผลประเมิน
  const initTerms = async () => {
    const [cfg, termRows] = await Promise.all([
      getSystemConfig().catch(() => ({})),
      getAcademicTerms().catch(() => []),
    ])
    const terms = collectAcademicTerms(termRows, cfg)
    const curKey = academicTermKey(currentAcademicTerm(cfg))
    state.terms = terms
    state.currentTermKey = curKey
    state.selectedTermKey = terms.some(t => academicTermKey(t) === curKey) ? curKey : academicTermKey(terms[0] ?? currentAcademicTerm(cfg))
  }

  const renderShell = () => {
    root.innerHTML = `<div class="max-w-6xl mx-auto space-y-5 animate-fade pb-10">
      <section class="rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 via-white to-violet-50 p-5 shadow-sm">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 class="text-xl font-bold text-gray-900">🛡️ ศูนย์ประเมินการสอนและเรื่องร้องเรียน</h2>
            <p class="text-sm text-gray-600 mt-1">
              ${myAccess.is_admin
                ? 'สิทธิ์ผู้ดูแลระบบ: จัดการเรื่องร้องเรียน ดูผลประเมินภาพรวม ตั้งค่าการแสดงผล และมอบสิทธิ์ครูผู้รับผิดชอบได้'
                : 'สิทธิ์ครูผู้รับผิดชอบ: ดูและติดตามข้อมูลเฉพาะส่วนที่แอดมินมอบสิทธิ์ไว้ให้เท่านั้น'}
            </p>
          </div>
          <div class="flex flex-wrap gap-2 text-xs font-semibold">
            ${myAccess.can_manage_complaints ? `<span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200">จัดการเรื่องร้องเรียน</span>` : ''}
            ${myAccess.can_view_evaluations ? `<span class="px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 border border-indigo-200">ดูผลประเมิน</span>` : ''}
            ${myAccess.is_admin ? `<span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">ผู้ดูแลระบบ</span>` : ''}
          </div>
        </div>
        <div class="mt-4 flex gap-2 overflow-x-auto pb-1">
          ${tabs.map(t => `<button type="button" data-tfb-tab="${t.id}"
            class="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold border transition ${
              state.activeTab === t.id
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-white text-gray-600 border-gray-200 hover:bg-indigo-50 hover:text-indigo-700'
            }">${t.icon} ${t.label}</button>`).join('')}
        </div>
      </section>
      <div id="tfb-panel"></div>
    </div>`

    root.querySelectorAll('[data-tfb-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.tfbTab
        if (next === state.activeTab) return
        state.activeTab = next
        renderShell()
        loadAndRenderActiveTab()
      })
    })
  }

  const getPanel = () => root.querySelector('#tfb-panel')

  const loadAndRenderActiveTab = async () => {
    if (state.activeTab === 'complaints') {
      await loadComplaints()
    } else if (state.activeTab === 'evaluations') {
      if (!state.terms.length) await initTerms()
      await loadEvaluations()
    } else if (state.activeTab === 'settings') {
      await loadAdminData()
      renderSettingsTab()
    } else if (state.activeTab === 'managers') {
      await loadAdminData()
      renderManagersTab()
    }
  }

  // ── 1) แท็บร้องเรียน / ติดตามเรื่อง ─────────────────────────────────────────
  const loadComplaints = async () => {
    const panel = getPanel()
    if (!panel) return
    state.complaintLoading = true
    renderComplaintsTab()
    try {
      state.complaintData = await getTfbComplaintList({
        status: state.complaintStatus === 'all' ? null : state.complaintStatus,
        search: state.complaintSearch.trim() || null,
        limit: 300,
      })
    } catch (error) {
      panel.innerHTML = `<div class="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">${_esc(formatTfbError(error))}</div>`
      return
    } finally {
      state.complaintLoading = false
    }
    renderComplaintsTab()
  }

  const renderComplaintsTab = () => {
    const panel = getPanel()
    if (!panel) return
    const counts = state.complaintData?.counts ?? { total: 0, open: 0, received: 0, reviewing: 0, action_taken: 0, closed: 0, urgent_open: 0 }
    const items = state.complaintData?.items ?? []

    const filters = [
      ['open', 'เปิดอยู่', counts.open],
      ['urgent', 'เร่งด่วน', counts.urgent_open],
      ['received', TFB_STATUSES.received, counts.received],
      ['reviewing', TFB_STATUSES.reviewing, counts.reviewing],
      ['action_taken', TFB_STATUSES.action_taken, counts.action_taken],
      ['closed', TFB_STATUSES.closed, counts.closed],
      ['all', 'ทั้งหมด', counts.total],
    ]

    panel.innerHTML = `<div class="space-y-4">
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div class="rounded-2xl border ${counts.urgent_open > 0 ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'} p-4 shadow-sm">
          <p class="text-xs font-semibold ${counts.urgent_open > 0 ? 'text-red-700' : 'text-gray-500'}">🚨 เร่งด่วน (เปิดอยู่)</p>
          <p class="text-2xl font-extrabold mt-1 ${counts.urgent_open > 0 ? 'text-red-700' : 'text-gray-800'}">${counts.urgent_open}</p>
        </div>
        <div class="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <p class="text-xs font-semibold text-gray-500">เปิดอยู่ทั้งหมด</p>
          <p class="text-2xl font-extrabold mt-1 text-gray-900">${counts.open}</p>
        </div>
        <div class="rounded-2xl border border-sky-200 bg-sky-50/60 p-4 shadow-sm">
          <p class="text-xs font-semibold text-sky-700">${TFB_STATUSES.received}</p>
          <p class="text-2xl font-extrabold mt-1 text-sky-900">${counts.received}</p>
        </div>
        <div class="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 shadow-sm">
          <p class="text-xs font-semibold text-amber-700">${TFB_STATUSES.reviewing}</p>
          <p class="text-2xl font-extrabold mt-1 text-amber-900">${counts.reviewing}</p>
        </div>
        <div class="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 shadow-sm">
          <p class="text-xs font-semibold text-indigo-700">${TFB_STATUSES.action_taken}</p>
          <p class="text-2xl font-extrabold mt-1 text-indigo-900">${counts.action_taken}</p>
        </div>
        <div class="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 shadow-sm">
          <p class="text-xs font-semibold text-emerald-700">${TFB_STATUSES.closed}</p>
          <p class="text-2xl font-extrabold mt-1 text-emerald-900">${counts.closed}</p>
        </div>
      </div>

      <section class="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        <div class="p-4 border-b border-gray-100 space-y-3">
          <div class="flex flex-wrap gap-2 items-center justify-between">
            <div class="relative flex-1 min-w-[220px]">
              <input id="tfb-c-search" type="search" value="${_esc(state.complaintSearch)}"
                placeholder="ค้นหาเลขรับเรื่อง, ชื่อครู, รายวิชา, รายละเอียด หรือชื่อนักเรียน (เฉพาะเรื่องปกปิดตัวตน)..."
                class="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-400 focus:outline-none">
            </div>
            <button type="button" id="tfb-c-refresh" class="px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
              รีเฟรช
            </button>
          </div>
          <div class="flex gap-1.5 overflow-x-auto pb-0.5">
            ${filters.map(([key, label, count]) => `<button type="button" data-tfb-c-filter="${key}"
              class="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                state.complaintStatus === key
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
              }">${label}<span class="px-1.5 py-0.5 rounded-full text-[11px] ${state.complaintStatus === key ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}">${count ?? 0}</span></button>`).join('')}
          </div>
          <p class="text-xs text-gray-400">🔒 เพื่อความเป็นธรรม ระบบจะซ่อนเรื่องร้องเรียนที่บัญชีของคุณเป็นผู้ถูกร้องเรียนเองโดยอัตโนมัติ (แม้เป็นแอดมินก็ตาม)</p>
        </div>

        <div class="divide-y divide-gray-100">
          ${state.complaintLoading ? `<div class="p-10 text-center text-sm text-gray-400">กำลังโหลดรายการเรื่องร้องเรียน...</div>`
            : !items.length ? `<div class="p-12 text-center text-gray-400">
                <div class="text-3xl mb-2">📭</div>
                <p class="text-sm font-medium text-gray-600">ไม่พบเรื่องร้องเรียนในเงื่อนไขนี้</p>
              </div>`
            : items.map(item => {
              const badgeCls = _STATUS_BADGE[item.status] || 'bg-gray-100 text-gray-700 border-gray-200'
              const isUrgentOpen = item.is_urgent && item.status !== 'closed'
              const subjectLine = item.subject_name
                ? `${item.subject_name}${item.class_name ? ` (${item.class_name})` : ''}${item.teacher_name ? ` · ${item.teacher_name}` : ''}`
                : 'เรื่องทั่วไป (ไม่ระบุรายวิชา)'
              const reporterLine = item.privacy === 'anonymous'
                ? '🕶️ ไม่ระบุตัวตน'
                : `🔒 ${item.student?.full_name ?? 'นักเรียน'} (${item.student?.student_code ?? '—'}${item.student?.main_room ? ` · ${item.student.main_room}` : ''})`
              return `<button type="button" data-tfb-open-case="${item.id}"
                class="w-full text-left p-4 hover:bg-indigo-50/40 transition flex flex-col sm:flex-row sm:items-start gap-3 ${isUrgentOpen ? 'bg-red-50/40 border-l-4 border-l-red-500' : ''}">
                <div class="flex-1 min-w-0">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="font-mono text-xs font-bold text-indigo-700">${_esc(item.ticket_code)}</span>
                    ${isUrgentOpen ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-red-600 text-white">เร่งด่วน</span>` : ''}
                    <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold border ${badgeCls}">${_esc(TFB_STATUSES[item.status] || item.status)}</span>
                    <span class="text-xs font-semibold text-gray-700">${_esc(TFB_TOPICS[item.topic] || item.topic)}</span>
                  </div>
                  <p class="text-sm text-gray-800 mt-1.5 line-clamp-2">${_esc(item.detail_preview)}</p>
                  <div class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                    <span>📚 ${_esc(subjectLine)}</span>
                    <span>${_esc(reporterLine)}</span>
                  </div>
                </div>
                <div class="shrink-0 sm:text-right text-xs text-gray-400">
                  <p>${_esc(_fmtDateTime(item.created_at))}</p>
                  <span class="inline-block mt-1.5 text-indigo-600 font-semibold">เปิดจัดการ ›</span>
                </div>
              </button>`
            }).join('')}
        </div>
      </section>
    </div>`

    panel.querySelectorAll('[data-tfb-c-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.complaintStatus = btn.dataset.tfbCFilter
        loadComplaints()
      })
    })
    panel.querySelector('#tfb-c-refresh')?.addEventListener('click', loadComplaints)
    const searchEl = panel.querySelector('#tfb-c-search')
    if (searchEl) {
      let timer = null
      searchEl.addEventListener('input', () => {
        state.complaintSearch = searchEl.value
        clearTimeout(timer)
        timer = setTimeout(loadComplaints, 280)
      })
      searchEl.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          clearTimeout(timer)
          state.complaintSearch = searchEl.value
          loadComplaints()
        }
      })
    }
    panel.querySelectorAll('[data-tfb-open-case]').forEach(btn => {
      btn.addEventListener('click', () => openComplaintModal(Number(btn.dataset.tfbOpenCase)))
    })
  }

  const openComplaintModal = async id => {
    document.getElementById('tfb-case-modal')?.remove()
    const modal = document.createElement('div')
    modal.id = 'tfb-case-modal'
    modal.className = 'fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-3 sm:p-6'
    modal.innerHTML = `<div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
      <div class="p-6 text-center text-sm text-gray-400">กำลังโหลดรายละเอียดเคส...</div>
    </div>`
    modal.addEventListener('click', e => { if (e.target === modal) modal.remove() })
    document.body.appendChild(modal)

    const renderDetail = async () => {
      let data
      try {
        data = await getTfbComplaintDetail(id)
      } catch (error) {
        modal.querySelector('div').innerHTML = `<div class="p-6 space-y-4">
          <p class="text-sm text-red-700">${_esc(formatTfbError(error))}</p>
          <button type="button" data-close class="px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold">ปิด</button>
        </div>`
        modal.querySelector('[data-close]')?.addEventListener('click', () => modal.remove())
        return
      }
      const c = data.complaint
      const updates = data.updates ?? []
      const box = modal.querySelector('div')
      box.innerHTML = `
        <div class="px-5 py-4 border-b border-gray-100 flex items-start justify-between gap-3 bg-gray-50/70">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-mono text-sm font-bold text-indigo-700">${_esc(c.ticket_code)}</span>
              ${c.is_urgent && c.status !== 'closed' ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-red-600 text-white">เร่งด่วน</span>` : ''}
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${_STATUS_BADGE[c.status] || ''}">${_esc(TFB_STATUSES[c.status] || c.status)}</span>
            </div>
            <h3 class="text-base font-bold text-gray-900 mt-1">${_esc(TFB_TOPICS[c.topic] || c.topic)}</h3>
          </div>
          <button type="button" data-close aria-label="ปิด" class="w-9 h-9 rounded-xl text-gray-400 hover:bg-gray-200/70 text-xl leading-none flex items-center justify-center">×</button>
        </div>
        <div class="flex-1 overflow-y-auto p-5 space-y-5">
          <div class="grid sm:grid-cols-2 gap-3 text-xs">
            <div class="rounded-xl bg-gray-50 border border-gray-100 p-3">
              <p class="text-gray-400 font-semibold">รายวิชา / ครู</p>
              <p class="text-gray-800 font-semibold mt-1">${_esc(c.subject_name ? `${c.subject_name}${c.class_name ? ` (${c.class_name})` : ''}` : 'เรื่องทั่วไป ไม่ระบุรายวิชา')}</p>
              ${c.teacher_name ? `<p class="text-gray-600 mt-0.5">${_esc(c.teacher_name)}${c.teacher_code ? ` (${_esc(c.teacher_code)})` : ''}</p>` : ''}
            </div>
            <div class="rounded-xl bg-gray-50 border border-gray-100 p-3">
              <p class="text-gray-400 font-semibold">ผู้แจ้งเรื่อง</p>
              ${c.privacy === 'anonymous'
                ? `<p class="text-gray-800 font-semibold mt-1">🕶️ ไม่ระบุตัวตน</p><p class="text-gray-500 mt-0.5">ระบบไม่เปิดเผยชื่อผู้แจ้ง</p>`
                : `<p class="text-gray-800 font-semibold mt-1">🔒 ${_esc(c.student?.full_name ?? 'นักเรียน')}</p><p class="text-gray-600 mt-0.5">รหัส ${_esc(c.student?.student_code ?? '—')}${c.student?.main_room ? ` · ${_esc(c.student.main_room)}` : ''}</p>`}
            </div>
          </div>

          <div>
            <p class="text-xs font-bold text-gray-500 mb-1.5">รายละเอียดเหตุการณ์ (${_esc(_fmtDateTime(c.created_at))})</p>
            <div class="rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">${_esc(c.detail)}</div>
          </div>

          <div>
            <p class="text-xs font-bold text-gray-500 mb-2">ประวัติการติดตามและบันทึก (${updates.length})</p>
            <div class="space-y-2.5 border-l-2 border-indigo-100 pl-4 ml-1">
              ${updates.map(u => `<div class="relative rounded-xl p-3 border ${u.is_internal ? 'bg-amber-50 border-amber-200' : 'bg-gray-50 border-gray-200'}">
                <span class="absolute -left-[22px] top-4 w-2.5 h-2.5 rounded-full ${u.is_internal ? 'bg-amber-500' : 'bg-indigo-500'} ring-4 ring-white"></span>
                <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="font-bold text-gray-700">${_esc(u.author)}</span>
                    ${u.status ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold border ${_STATUS_BADGE[u.status] || ''}">${_esc(TFB_STATUSES[u.status] || u.status)}</span>` : ''}
                    ${u.is_internal ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-200 text-amber-900">โน้ตภายใน (นักเรียนไม่เห็น)</span>` : `<span class="px-2 py-0.5 rounded-full text-[11px] bg-indigo-100 text-indigo-700">แสดงให้นักเรียนเห็น</span>`}
                  </div>
                  <span class="text-gray-400">${_esc(_fmtDateTime(u.created_at))}</span>
                </div>
                ${u.message ? `<p class="text-sm text-gray-800 mt-1.5 whitespace-pre-wrap">${_esc(u.message)}</p>` : ''}
              </div>`).join('')}
            </div>
          </div>

          <form id="tfb-update-form" class="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-4 space-y-3">
            <p class="text-sm font-bold text-indigo-950">อัปเดตสถานะ / บันทึกข้อความ</p>
            <div class="grid sm:grid-cols-2 gap-3">
              <label class="text-xs font-semibold text-gray-700">เปลี่ยนสถานะ
                <select name="status" class="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm">
                  ${Object.entries(TFB_STATUSES).map(([k, v]) => `<option value="${k}" ${k === c.status ? 'selected' : ''}>${v}</option>`).join('')}
                </select>
              </label>
              <label class="flex items-start gap-2 text-xs text-gray-700 sm:pt-5 cursor-pointer">
                <input type="checkbox" name="is_internal" class="mt-0.5 rounded border-gray-300 text-amber-600">
                <span><strong>บันทึกเป็นโน้ตภายในเท่านั้น</strong><span class="block text-gray-500">ไม่แสดงให้นักเรียนเห็นในหน้าติดตามเรื่อง</span></span>
              </label>
            </div>
            <label class="block text-xs font-semibold text-gray-700">ข้อความอัปเดต / ตอบกลับ
              <textarea name="message" rows="3" maxlength="2000" placeholder="เช่น รับเรื่องแล้ว กำลังประสานงานตรวจสอบกับฝ่ายที่เกี่ยวข้อง..."
                class="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none"></textarea>
            </label>
            <div class="flex justify-end gap-2">
              <button type="button" data-close class="px-4 py-2 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-600 hover:bg-gray-50">ปิด</button>
              <button type="submit" class="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-sm">บันทึกอัปเดต</button>
            </div>
          </form>
        </div>`

      box.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', () => modal.remove()))
      box.querySelector('#tfb-update-form')?.addEventListener('submit', async e => {
        e.preventDefault()
        const form = e.currentTarget
        const submitBtn = form.querySelector('button[type="submit"]')
        const status = form.status.value
        const message = form.message.value.trim()
        const isInternal = form.is_internal.checked
        if (status === c.status && !message) {
          showToast('กรุณาเปลี่ยนสถานะหรือพิมพ์ข้อความอัปเดตก่อนบันทึก', 'warning')
          return
        }
        submitBtn.disabled = true
        try {
          await updateTfbComplaint({ id, status: status !== c.status ? status : null, message: message || null, isInternal })
          showToast('บันทึกอัปเดตเรื่องร้องเรียนแล้ว', 'success')
          await Promise.all([renderDetail(), loadComplaints()])
        } catch (error) {
          showToast(formatTfbError(error), 'error')
          submitBtn.disabled = false
        }
      })
    }

    await renderDetail()
  }

  // ── 2) แท็บผลประเมินการสอน ─────────────────────────────────────────────────
  const loadEvaluations = async () => {
    const panel = getPanel()
    if (!panel) return
    state.evalLoading = true
    renderEvaluationsTab()
    const [yr, sem] = state.selectedTermKey.split(':').map(Number)
    try {
      state.evalData = await getTfbEvaluationSummary({
        academicYear: Number.isFinite(yr) ? yr : null,
        semester: Number.isFinite(sem) ? sem : null,
      })
    } catch (error) {
      panel.innerHTML = `<div class="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">${_esc(formatTfbError(error))}</div>`
      return
    } finally {
      state.evalLoading = false
    }
    renderEvaluationsTab()
  }

  const renderEvaluationsTab = () => {
    const panel = getPanel()
    if (!panel) return
    const data = state.evalData
    const totals = data?.totals ?? { responses: 0, students: 0, classes: 0, classes_with_responses: 0, classes_visible: 0 }
    const minResp = data?.min_responses ?? 5
    const questions = data?.questions ?? []
    const qMap = new Map(questions.map(q => [String(q.id), q.text]))

    const rawRows = state.evalView === 'teacher' ? (data?.teachers ?? []) : (data?.classes ?? [])
    const query = state.evalSearch.trim().toLowerCase()
    const rows = rawRows.filter(r => {
      if (state.evalOnlyVisible && !r.visible) return false
      if (!query) return true
      return [r.teacher_name, r.teacher_dept, r.subject_name, r.subject_code, r.class_name]
        .some(v => String(v ?? '').toLowerCase().includes(query))
    })

    panel.innerHTML = `<div class="space-y-4">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <p class="text-xs font-semibold text-gray-500">แบบประเมินที่ส่ง</p>
          <p class="text-2xl font-extrabold mt-1 text-indigo-700">${totals.responses}</p>
        </div>
        <div class="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <p class="text-xs font-semibold text-gray-500">นักเรียนที่ร่วมประเมิน</p>
          <p class="text-2xl font-extrabold mt-1 text-gray-900">${totals.students}</p>
        </div>
        <div class="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <p class="text-xs font-semibold text-gray-500">ห้องที่มีผู้ตอบ</p>
          <p class="text-2xl font-extrabold mt-1 text-gray-900">${totals.classes_with_responses} <span class="text-sm font-medium text-gray-400">/ ${totals.classes}</span></p>
        </div>
        <div class="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 shadow-sm">
          <p class="text-xs font-semibold text-emerald-700">ห้องที่ครบเกณฑ์แสดงผล (≥ ${minResp} คน)</p>
          <p class="text-2xl font-extrabold mt-1 text-emerald-800">${totals.classes_visible}</p>
        </div>
      </div>

      <section class="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        <div class="p-4 border-b border-gray-100 space-y-3">
          <div class="flex flex-wrap items-center gap-2 justify-between">
            <div class="flex flex-wrap items-center gap-2">
              <select id="tfb-e-term" aria-label="เลือกภาคเรียน" class="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm font-semibold text-gray-700">
                ${renderAcademicTermOptions(state.terms, state.selectedTermKey, state.currentTermKey)}
              </select>
              <div class="inline-flex rounded-xl border border-gray-200 bg-gray-50 p-1">
                <button type="button" data-tfb-e-view="teacher" class="px-3 py-1 rounded-lg text-xs font-bold transition ${state.evalView === 'teacher' ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500'}">รายครู</button>
                <button type="button" data-tfb-e-view="class" class="px-3 py-1 rounded-lg text-xs font-bold transition ${state.evalView === 'class' ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500'}">รายวิชา / ห้อง</button>
              </div>
              <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 cursor-pointer ml-1">
                <input type="checkbox" id="tfb-e-visible-only" ${state.evalOnlyVisible ? 'checked' : ''} class="rounded border-gray-300 text-indigo-600">
                เฉพาะที่ครบเกณฑ์
              </label>
            </div>
            <input id="tfb-e-search" type="search" value="${_esc(state.evalSearch)}"
              placeholder="ค้นหาครู, วิชา, ห้อง หรือกลุ่มสาระ..."
              class="w-full sm:w-64 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:bg-white focus:border-indigo-400 focus:outline-none">
          </div>
          <p class="text-xs text-gray-400">🔒 ระบบไม่แสดงชื่อผู้ประเมิน และซ่อนคะแนนเฉลี่ย/ข้อเสนอแนะจนกว่าจะมีผู้ตอบครบ ${minResp} คนขึ้นไป</p>
        </div>

        <div class="divide-y divide-gray-100">
          ${state.evalLoading ? `<div class="p-10 text-center text-sm text-gray-400">กำลังโหลดผลประเมิน...</div>`
            : !rows.length ? `<div class="p-12 text-center text-gray-400 text-sm">ไม่พบรายการที่ตรงกับเงื่อนไข</div>`
            : rows.map(r => {
              const title = state.evalView === 'teacher'
                ? (r.teacher_name || 'ไม่ระบุครูผู้สอน')
                : `${r.subject_name || 'ไม่ระบุชื่อวิชา'} (${r.class_name || '—'})`
              const subtitle = state.evalView === 'teacher'
                ? `${r.teacher_dept ? `กลุ่มสาระ ${r.teacher_dept} · ` : ''}${r.classes} ห้องเรียน`
                : `${r.subject_code ? `${r.subject_code} · ` : ''}${r.teacher_name || 'ไม่ระบุครูผู้สอน'}`
              const pct = r.enrolled > 0 ? Math.min(100, Math.round((r.responses / r.enrolled) * 100)) : 0
              const scoreEntries = r.visible && r.scores ? Object.entries(r.scores) : []
              return `<div class="p-4 sm:p-5 space-y-3">
                <div class="flex flex-wrap items-start justify-between gap-3">
                  <div class="min-w-0">
                    <h3 class="font-bold text-gray-900 text-sm sm:text-base">${_esc(title)}</h3>
                    <p class="text-xs text-gray-500 mt-0.5">${_esc(subtitle)} · ตอบแล้ว ${r.responses}/${r.enrolled} คน (${pct}%)</p>
                  </div>
                  ${r.visible
                    ? `<div class="flex items-center gap-3">
                        <div class="text-right">
                          <span class="text-2xl font-extrabold" style="color:${_scoreColor(r.overall)}">${r.overall != null ? Number(r.overall).toFixed(2) : '—'}</span>
                          <span class="text-xs text-gray-400">/ 5.00</span>
                        </div>
                        <button type="button" data-tfb-comments="${state.evalView === 'teacher' ? `teacher:${r.teacher_id}` : `class:${r.class_id}`}" data-title="${_esc(title)}"
                          class="px-3 py-1.5 rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-700 text-xs font-bold hover:bg-indigo-100">
                          ข้อเสนอแนะ (${r.comments ?? 0})
                        </button>
                      </div>`
                    : `<span class="px-3 py-1.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-600 border border-gray-200">
                        รอครบ ${minResp} คน (ตอบแล้ว ${r.responses} คน)
                      </span>`}
                </div>
                ${r.visible && scoreEntries.length ? `<div class="grid sm:grid-cols-2 gap-2.5 pt-1">
                  ${scoreEntries.map(([qId, score]) => {
                    const label = qMap.get(String(qId)) || `คำถาม #${qId}`
                    const barPct = Math.max(0, Math.min(100, (Number(score) / 5) * 100))
                    return `<div class="rounded-xl bg-gray-50 border border-gray-100 p-2.5">
                      <div class="flex items-center justify-between gap-2 text-xs">
                        <span class="text-gray-700 line-clamp-1" title="${_esc(label)}">${_esc(label)}</span>
                        <span class="font-bold shrink-0" style="color:${_scoreColor(score)}">${Number(score).toFixed(2)}</span>
                      </div>
                      <div class="mt-1.5 h-1.5 rounded-full bg-gray-200 overflow-hidden">
                        <div class="h-full rounded-full" style="width:${barPct}%;background:${_scoreColor(score)}"></div>
                      </div>
                    </div>`
                  }).join('')}
                </div>` : ''}
              </div>`
            }).join('')}
        </div>
      </section>
    </div>`

    panel.querySelector('#tfb-e-term')?.addEventListener('change', e => {
      state.selectedTermKey = e.target.value
      loadEvaluations()
    })
    panel.querySelectorAll('[data-tfb-e-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.evalView = btn.dataset.tfbEView
        renderEvaluationsTab()
      })
    })
    panel.querySelector('#tfb-e-visible-only')?.addEventListener('change', e => {
      state.evalOnlyVisible = e.target.checked
      renderEvaluationsTab()
    })
    const searchEl = panel.querySelector('#tfb-e-search')
    if (searchEl) {
      searchEl.addEventListener('input', () => {
        state.evalSearch = searchEl.value
        renderEvaluationsTab()
        const restored = getPanel()?.querySelector('#tfb-e-search')
        if (restored) {
          restored.focus()
          restored.setSelectionRange(restored.value.length, restored.value.length)
        }
      })
    }
    panel.querySelectorAll('[data-tfb-comments]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [kind, rawId] = btn.dataset.tfbComments.split(':')
        openCommentsModal(kind === 'teacher' ? { teacherId: Number(rawId) } : { classId: Number(rawId) }, btn.dataset.title)
      })
    })
  }

  const openCommentsModal = async (target, title) => {
    const [yr, sem] = state.selectedTermKey.split(':').map(Number)
    document.getElementById('tfb-comments-modal')?.remove()
    const modal = document.createElement('div')
    modal.id = 'tfb-comments-modal'
    modal.className = 'fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4'
    modal.innerHTML = `<div class="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[85vh] flex flex-col overflow-hidden">
      <div class="p-6 text-center text-sm text-gray-400">กำลังโหลดข้อเสนอแนะ...</div>
    </div>`
    modal.addEventListener('click', e => { if (e.target === modal) modal.remove() })
    document.body.appendChild(modal)

    try {
      const res = await getTfbEvaluationComments({ ...target, academicYear: yr, semester: sem })
      const comments = res.comments ?? []
      modal.querySelector('div').innerHTML = `
        <div class="px-5 py-4 border-b border-gray-100 flex items-center justify-between gap-3">
          <div>
            <h3 class="font-bold text-gray-900">ข้อเสนอแนะแบบไม่ระบุตัวตน</h3>
            <p class="text-xs text-gray-500 mt-0.5">${_esc(title)} · ผู้ตอบ ${res.responses} คน</p>
          </div>
          <button type="button" data-close class="w-9 h-9 rounded-xl text-gray-400 hover:bg-gray-100 text-xl leading-none">×</button>
        </div>
        <div class="flex-1 overflow-y-auto p-5 space-y-3">
          ${!res.visible
            ? `<p class="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-xl p-4">ยังแสดงข้อเสนอแนะไม่ได้ เพราะมีผู้ตอบน้อยกว่าเกณฑ์ขั้นต่ำ (${res.min_responses} คน)</p>`
            : !comments.length
              ? `<p class="text-sm text-gray-400 text-center py-8">ยังไม่มีข้อความข้อเสนอแนะเพิ่มเติม</p>`
              : comments.map(c => `<div class="rounded-xl border border-gray-200 bg-gray-50 p-3.5">
                  <p class="text-sm text-gray-800 whitespace-pre-wrap">${_esc(c.text)}</p>
                  <p class="text-xs text-gray-400 mt-2">${_esc(c.subject_name || '')}${c.class_name ? ` (${_esc(c.class_name)})` : ''} · ${_esc(_fmtDate(c.date))}</p>
                </div>`).join('')}
        </div>`
      modal.querySelector('[data-close]')?.addEventListener('click', () => modal.remove())
    } catch (error) {
      modal.querySelector('div').innerHTML = `<div class="p-6 text-sm text-red-700">${_esc(formatTfbError(error))}</div>`
    }
  }

  // ── 3) โหลดข้อมูลแอดมิน (ใช้ร่วมกันระหว่างแท็บตั้งค่าและมอบสิทธิ์) ──────────
  const loadAdminData = async () => {
    const panel = getPanel()
    if (!panel) return
    state.adminLoading = true
    panel.innerHTML = `<div class="rounded-2xl border border-gray-200 bg-white p-10 text-center text-sm text-gray-400">กำลังโหลดข้อมูลการตั้งค่า...</div>`
    try {
      state.adminData = await getTfbAdminSettings()
      const s = state.adminData.settings
      state.draftSettings = {
        student_button_visible: !!s.student_button_visible,
        evaluation_enabled: !!s.evaluation_enabled,
        complaint_enabled: !!s.complaint_enabled,
        min_report_responses: Number(s.min_report_responses) || 5,
        test_student_codes: [...(s.test_student_codes ?? [])],
      }
    } catch (error) {
      panel.innerHTML = `<div class="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">${_esc(formatTfbError(error))}</div>`
    } finally {
      state.adminLoading = false
    }
  }

  // ── 3a) แท็บตั้งค่าและกลุ่มทดสอบ ────────────────────────────────────────────
  const renderSettingsTab = () => {
    const panel = getPanel()
    if (!panel || !state.adminData || !state.draftSettings) return
    const d = state.draftSettings
    const testInfoMap = new Map((state.adminData.test_students ?? []).map(x => [x.code, x]))
    const questions = state.adminData.questions ?? []

    const switchRow = (id, title, desc, checked) => `<div class="flex items-center justify-between gap-4 py-3.5">
      <div class="min-w-0">
        <p class="font-semibold text-sm text-gray-900">${title}</p>
        <p class="text-xs text-gray-500 mt-0.5">${desc}</p>
      </div>
      <button type="button" role="switch" aria-checked="${checked}" data-tfb-switch="${id}"
        class="shrink-0 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold transition ${checked ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-600'}">
        <span class="relative inline-flex h-5 w-9 items-center rounded-full transition ${checked ? 'bg-emerald-500' : 'bg-gray-400'}">
          <span class="inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${checked ? 'translate-x-4' : 'translate-x-0.5'}"></span>
        </span>
        ${checked ? 'เปิด' : 'ปิด'}
      </button>
    </div>`

    panel.innerHTML = `<div class="space-y-5">
      <section class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm space-y-4">
        <div>
          <h3 class="text-base font-bold text-gray-900">👁️ การแสดงปุ่มให้นักเรียนเห็นและเกณฑ์ความเป็นส่วนตัว</h3>
          <p class="text-xs text-gray-500 mt-0.5">เมื่อปิดปุ่มสำหรับนักเรียนทั่วไป นักเรียนที่อยู่ในรายชื่อกลุ่มทดสอบด้านล่างจะยังเห็นปุ่ม (พร้อมป้าย "โหมดทดสอบ") และใช้งานจริงได้</p>
        </div>

        <div class="divide-y divide-gray-100 border-y border-gray-100">
          ${switchRow('student_button_visible', 'แสดงปุ่ม "ประเมิน/ร้องเรียนครูผู้สอน" ให้นักเรียนทุกคนเห็น', 'เมื่อเปิด นักเรียนทุกคนจะเห็นการ์ดและเมนูประเมิน/ร้องเรียนในหน้าหลักและหน้ารายวิชา', d.student_button_visible)}
          ${switchRow('evaluation_enabled', 'เปิดรับแบบประเมินการสอน', 'อนุญาตให้นักเรียนส่งคะแนนประเมินและข้อเสนอแนะรายวิชา', d.evaluation_enabled)}
          ${switchRow('complaint_enabled', 'เปิดรับเรื่องร้องเรียน / ขอความช่วยเหลือ', 'อนุญาตให้นักเรียนส่งเรื่องร้องเรียนและติดตามสถานะด้วยเลขรับเรื่อง', d.complaint_enabled)}
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <label class="text-sm font-semibold text-gray-800" for="tfb-min-resp">จำนวนผู้ตอบขั้นต่ำก่อนแสดงผลประเมิน (คน)</label>
          <input id="tfb-min-resp" type="number" min="1" max="50" value="${d.min_report_responses}"
            class="w-24 rounded-xl border border-gray-200 px-3 py-2 text-sm font-bold text-center">
          <span class="text-xs text-gray-500">เพื่อปกป้องตัวตนของนักเรียนที่ตอบแบบประเมิน</span>
        </div>

        <div class="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-4 space-y-3">
          <div>
            <h4 class="text-sm font-bold text-indigo-950">🧪 รายชื่อรหัสนักเรียนทดสอบ (Pilot Allowlist)</h4>
            <p class="text-xs text-indigo-700 mt-0.5">พิมพ์หรือวางรหัสนักเรียนได้หลายคน คั่นด้วยเครื่องหมายจุลภาค (,), เว้นวรรค หรือขึ้นบรรทัดใหม่ แล้วกด "เพิ่มรหัส" และ "บันทึกการตั้งค่า"</p>
          </div>
          <div class="flex flex-col sm:flex-row gap-2">
            <textarea id="tfb-test-input" rows="2" placeholder="เช่น 69001, 69002 หรือวางหลายบรรทัด..."
              class="flex-1 rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"></textarea>
            <button type="button" id="tfb-test-add" class="shrink-0 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold self-stretch sm:self-auto">
              + เพิ่มรหัส
            </button>
          </div>

          <div class="space-y-2">
            <p class="text-xs font-semibold text-gray-600">รหัสที่เลือกไว้ (${d.test_student_codes.length} คน)</p>
            ${!d.test_student_codes.length
              ? `<p class="text-xs text-gray-400 bg-white border border-dashed border-gray-200 rounded-xl p-3">ยังไม่มีรหัสนักเรียนทดสอบ</p>`
              : `<div class="flex flex-wrap gap-2">
                  ${d.test_student_codes.map(code => {
                    const info = testInfoMap.get(code)
                    let cls = 'bg-white border-indigo-200 text-indigo-800'
                    let sub = 'ยังไม่บันทึก (รอตรวจสอบ)'
                    if (info) {
                      if (!info.found) {
                        cls = 'bg-red-50 border-red-200 text-red-800'
                        sub = 'ไม่พบรหัสนี้'
                      } else if (!info.has_account) {
                        cls = 'bg-amber-50 border-amber-200 text-amber-800'
                        sub = `${info.full_name} · ยังไม่มีบัญชีล็อกอิน`
                      } else {
                        cls = 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        sub = `${info.full_name}${info.main_room ? ` · ${info.main_room}` : ''}`
                      }
                    }
                    return `<span class="inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs ${cls}">
                      <span><strong class="font-mono">${_esc(code)}</strong> <span class="opacity-80">· ${_esc(sub)}</span></span>
                      <button type="button" data-tfb-remove-code="${_esc(code)}" aria-label="ลบรหัส ${_esc(code)}" class="text-base leading-none opacity-60 hover:opacity-100">×</button>
                    </span>`
                  }).join('')}
                </div>`}
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p class="text-xs text-gray-400">${state.adminData.settings?.updated_at ? `อัปเดตล่าสุด: ${_esc(_fmtDateTime(state.adminData.settings.updated_at))}` : ''}</p>
          <button type="button" id="tfb-save-settings" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-sm">
            💾 บันทึกการตั้งค่า
          </button>
        </div>
      </section>

      <section class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm space-y-4">
        <div>
          <h3 class="text-base font-bold text-gray-900">📝 หัวข้อคำถามแบบประเมินการสอน</h3>
          <p class="text-xs text-gray-500 mt-0.5">คำถามที่เปิดใช้งานจะแสดงให้นักเรียนให้คะแนน 1–5 (หรือเลือก "ยังประเมินไม่ได้")</p>
        </div>
        <div class="divide-y divide-gray-100 border border-gray-200 rounded-xl overflow-hidden">
          ${questions.map(q => `<div class="p-3.5 flex flex-wrap sm:flex-nowrap items-center gap-3 ${q.is_active ? 'bg-white' : 'bg-gray-50 opacity-75'}">
            <input type="number" value="${q.sort_order}" data-q-order="${q.id}" title="ลำดับ"
              class="w-16 rounded-lg border border-gray-200 px-2 py-1.5 text-xs text-center">
            <input type="text" value="${_esc(q.text)}" data-q-text="${q.id}" maxlength="300"
              class="flex-1 min-w-[200px] rounded-lg border border-gray-200 px-3 py-1.5 text-sm">
            <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 shrink-0 cursor-pointer">
              <input type="checkbox" data-q-active="${q.id}" ${q.is_active ? 'checked' : ''} class="rounded border-gray-300 text-emerald-600">
              เปิดใช้
            </label>
            <button type="button" data-q-save="${q.id}" class="shrink-0 px-3 py-1.5 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold">
              บันทึก
            </button>
          </div>`).join('')}
        </div>
        <form id="tfb-new-question-form" class="flex flex-col sm:flex-row gap-2">
          <input name="question_text" type="text" maxlength="300" placeholder="เพิ่มหัวข้อคำถามใหม่ เช่น ครูแจ้งเกณฑ์การให้คะแนนชัดเจน..."
            class="flex-1 rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-indigo-400 focus:outline-none">
          <button type="submit" class="shrink-0 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold">
            + เพิ่มคำถาม
          </button>
        </form>
      </section>
    </div>`

    panel.querySelectorAll('[data-tfb-switch]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.tfbSwitch
        state.draftSettings[key] = !state.draftSettings[key]
        renderSettingsTab()
      })
    })
    panel.querySelector('#tfb-min-resp')?.addEventListener('change', e => {
      state.draftSettings.min_report_responses = Math.max(1, Math.min(50, Number(e.target.value) || 5))
    })
    panel.querySelector('#tfb-test-add')?.addEventListener('click', () => {
      const input = panel.querySelector('#tfb-test-input')
      const added = parseTestStudentCodes(input?.value)
      if (!added.length) {
        showToast('กรุณากรอกรหัสนักเรียนอย่างน้อย 1 รหัส', 'warning')
        return
      }
      const existing = new Set(state.draftSettings.test_student_codes)
      let addedCount = 0
      for (const code of added) {
        if (!existing.has(code)) {
          state.draftSettings.test_student_codes.push(code)
          existing.add(code)
          addedCount++
        }
      }
      if (input) input.value = ''
      showToast(addedCount > 0 ? `เพิ่ม ${addedCount} รหัสแล้ว (อย่าลืมกด "บันทึกการตั้งค่า")` : 'รหัสที่กรอกมีอยู่ในรายการแล้ว', addedCount > 0 ? 'info' : 'warning')
      renderSettingsTab()
    })
    panel.querySelectorAll('[data-tfb-remove-code]').forEach(btn => {
      btn.addEventListener('click', () => {
        const code = btn.dataset.tfbRemoveCode
        state.draftSettings.test_student_codes = state.draftSettings.test_student_codes.filter(c => c !== code)
        renderSettingsTab()
      })
    })
    panel.querySelector('#tfb-save-settings')?.addEventListener('click', async e => {
      const btn = e.currentTarget
      // รวมรหัสที่อาจพิมพ์ค้างไว้ในช่อง textarea ยังไม่ได้กด "+ เพิ่มรหัส"
      const pendingRaw = panel.querySelector('#tfb-test-input')?.value ?? ''
      const pending = parseTestStudentCodes(pendingRaw)
      if (pending.length) {
        const set = new Set(state.draftSettings.test_student_codes)
        for (const c of pending) if (!set.has(c)) { state.draftSettings.test_student_codes.push(c); set.add(c) }
      }
      const minInput = Number(panel.querySelector('#tfb-min-resp')?.value) || 5
      state.draftSettings.min_report_responses = minInput
      btn.disabled = true
      try {
        state.adminData = await saveTfbAdminSettings({
          studentButtonVisible: state.draftSettings.student_button_visible,
          evaluationEnabled: state.draftSettings.evaluation_enabled,
          complaintEnabled: state.draftSettings.complaint_enabled,
          testStudentCodes: state.draftSettings.test_student_codes,
          minReportResponses: state.draftSettings.min_report_responses,
        })
        const s = state.adminData.settings
        state.draftSettings = {
          student_button_visible: !!s.student_button_visible,
          evaluation_enabled: !!s.evaluation_enabled,
          complaint_enabled: !!s.complaint_enabled,
          min_report_responses: Number(s.min_report_responses) || 5,
          test_student_codes: [...(s.test_student_codes ?? [])],
        }
        showToast('บันทึกการตั้งค่าเรียบร้อยแล้ว', 'success')
        renderSettingsTab()
      } catch (error) {
        showToast(formatTfbError(error), 'error')
        btn.disabled = false
      }
    })
    panel.querySelectorAll('[data-q-save]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const qId = Number(btn.dataset.qSave)
        const text = panel.querySelector(`[data-q-text="${qId}"]`)?.value ?? ''
        const active = !!panel.querySelector(`[data-q-active="${qId}"]`)?.checked
        const order = panel.querySelector(`[data-q-order="${qId}"]`)?.value
        btn.disabled = true
        try {
          await saveTfbQuestion({ id: qId, questionText: text, isActive: active, sortOrder: order })
          showToast('บันทึกคำถามแล้ว', 'success')
          await loadAdminData()
          renderSettingsTab()
        } catch (error) {
          showToast(formatTfbError(error), 'error')
          btn.disabled = false
        }
      })
    })
    panel.querySelector('#tfb-new-question-form')?.addEventListener('submit', async e => {
      e.preventDefault()
      const form = e.currentTarget
      const text = form.question_text.value.trim()
      if (text.length < 3) {
        showToast('กรุณาพิมพ์คำถามอย่างน้อย 3 ตัวอักษร', 'warning')
        return
      }
      const btn = form.querySelector('button[type="submit"]')
      btn.disabled = true
      try {
        await saveTfbQuestion({ questionText: text, isActive: true })
        showToast('เพิ่มหัวข้อคำถามใหม่แล้ว', 'success')
        await loadAdminData()
        renderSettingsTab()
      } catch (error) {
        showToast(formatTfbError(error), 'error')
        btn.disabled = false
      }
    })
  }

  // ── 3b) แท็บมอบสิทธิ์ครูผู้รับผิดชอบ (ค้นหาพิมพ์อะไรก็เจอ) ───────────────────
  const runTeacherSearch = async q => {
    const trimmed = q.trim()
    state.teacherQuery = q
    if (!trimmed) {
      state.teacherResults = []
      state.teacherSearching = false
      renderTeacherResults()
      return
    }
    state.teacherSearching = true
    renderTeacherResults()
    try {
      state.teacherResults = await searchTfbTeachers(trimmed)
    } catch (error) {
      state.teacherResults = []
      showToast(formatTfbError(error), 'error')
    } finally {
      state.teacherSearching = false
    }
    renderTeacherResults()
  }

  const renderTeacherResults = () => {
    const box = getPanel()?.querySelector('#tfb-teacher-results')
    if (!box) return
    const q = state.teacherQuery.trim()
    if (!q) {
      box.innerHTML = `<p class="text-xs text-gray-400 p-4 text-center">พิมพ์คำค้นด้านบนเพื่อค้นหาครูและมอบสิทธิ์</p>`
      return
    }
    if (state.teacherSearching) {
      box.innerHTML = `<p class="text-xs text-gray-400 p-4 text-center">กำลังค้นหา...</p>`
      return
    }
    if (!state.teacherResults.length) {
      box.innerHTML = `<p class="text-xs text-gray-500 p-4 text-center">ไม่พบครูที่ตรงกับ “${_esc(q)}”</p>`
      return
    }
    box.innerHTML = `<div class="divide-y divide-gray-100">
      ${state.teacherResults.map(t => {
        const meta = [t.teacher_code, t.dept_name || t.dept, t.subject_group, t.position].filter(Boolean).join(' · ')
        return `<div class="p-3.5 flex flex-col sm:flex-row sm:items-center gap-3 justify-between" data-tr-row="${_esc(t.profile_id || '')}">
          <div class="flex items-center gap-3 min-w-0">
            ${_avatarHtml(t.full_name, t.image_url)}
            <div class="min-w-0">
              <p class="font-bold text-sm text-gray-900 truncate">${_esc(t.full_name)}</p>
              <p class="text-xs text-gray-500 truncate">${_esc(meta || '—')}</p>
            </div>
          </div>
          ${!t.has_account
            ? `<span class="shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">ยังไม่มีบัญชีล็อกอิน</span>`
            : `<div class="flex flex-wrap items-center gap-2 shrink-0">
                <label class="inline-flex items-center gap-1 text-xs text-gray-700 cursor-pointer">
                  <input type="checkbox" data-gr-eval="${_esc(t.profile_id)}" ${t.is_manager ? (t.can_view_evaluations ? 'checked' : '') : 'checked'} class="rounded border-gray-300 text-indigo-600">
                  ผลประเมิน
                </label>
                <label class="inline-flex items-center gap-1 text-xs text-gray-700 cursor-pointer">
                  <input type="checkbox" data-gr-comp="${_esc(t.profile_id)}" ${t.is_manager ? (t.can_manage_complaints ? 'checked' : '') : 'checked'} class="rounded border-gray-300 text-amber-600">
                  ร้องเรียน
                </label>
                <button type="button" data-tfb-grant="${_esc(t.profile_id)}"
                  class="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white transition ${t.is_manager ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-indigo-600 hover:bg-indigo-700'}">
                  ${t.is_manager ? 'อัปเดตสิทธิ์' : '+ เพิ่มสิทธิ์'}
                </button>
              </div>`}
        </div>`
      }).join('')}
    </div>`

    box.querySelectorAll('[data-tfb-grant]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const profileId = btn.dataset.tfbGrant
        const canEval = !!box.querySelector(`[data-gr-eval="${profileId}"]`)?.checked
        const canComp = !!box.querySelector(`[data-gr-comp="${profileId}"]`)?.checked
        if (!canEval && !canComp) {
          showToast('กรุณาเลือกสิทธิ์อย่างน้อย 1 รายการ', 'warning')
          return
        }
        btn.disabled = true
        try {
          await grantTfbManager({ profileId, canViewEvaluations: canEval, canManageComplaints: canComp })
          showToast('บันทึกสิทธิ์ครูผู้รับผิดชอบแล้ว', 'success')
          await loadAdminData()
          renderManagersTab()
          if (state.teacherQuery.trim()) runTeacherSearch(state.teacherQuery)
        } catch (error) {
          showToast(formatTfbError(error), 'error')
          btn.disabled = false
        }
      })
    })
  }

  const renderManagersTab = () => {
    const panel = getPanel()
    if (!panel || !state.adminData) return
    const managers = state.adminData.managers ?? []

    panel.innerHTML = `<div class="space-y-5">
      <section class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm space-y-3">
        <div>
          <h3 class="text-base font-bold text-gray-900">🔍 ค้นหาและเพิ่มสิทธิ์ครูผู้รับผิดชอบ</h3>
          <p class="text-xs text-gray-500 mt-0.5">พิมพ์คำค้นหลายคำคั่นด้วยช่องว่างได้ ระบบจะค้นทั้งชื่อ-นามสกุล, รหัสครู, กลุ่มสาระ, แผนก/ฝ่าย, ตำแหน่ง, username, อีเมล หรือเบอร์โทร</p>
        </div>
        <input id="tfb-teacher-search" type="search" autocomplete="off" value="${_esc(state.teacherQuery)}"
          placeholder="พิมพ์ชื่อ, นามสกุล, รหัสครู, กลุ่มสาระ, แผนก/ฝ่าย, ตำแหน่ง, username หรือเบอร์โทร..."
          class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none">
        <div id="tfb-teacher-results" class="rounded-xl border border-gray-200 bg-white overflow-hidden"></div>
      </section>

      <section class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h3 class="text-base font-bold text-gray-900">👥 ครูที่ได้รับมอบสิทธิ์ทั้งหมด (${managers.length} คน)</h3>
            <p class="text-xs text-gray-500 mt-0.5">ครูที่มีสิทธิ์จะเห็นเมนู "ประเมินครูและร้องเรียน" ในหน้าครู และไม่สามารถเปิดดูเรื่องร้องเรียนที่ตนเองเป็นผู้ถูกร้องเรียนได้</p>
          </div>
        </div>
        ${!managers.length
          ? `<div class="rounded-xl border border-dashed border-gray-200 p-8 text-center text-sm text-gray-400">ยังไม่มีครูที่ได้รับมอบสิทธิ์เพิ่มเติม (แอดมินเข้าถึงได้อยู่แล้ว)</div>`
          : `<div class="divide-y divide-gray-100 border border-gray-200 rounded-xl overflow-hidden">
              ${managers.map(m => {
                const t = m.teacher
                const name = t?.full_name || 'บัญชีครู'
                const meta = [t?.teacher_code, t?.dept, t?.subject_group].filter(Boolean).join(' · ')
                return `<div class="p-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                  <div class="flex items-center gap-3 min-w-0">
                    ${_avatarHtml(name, t?.image_url)}
                    <div class="min-w-0">
                      <p class="font-bold text-sm text-gray-900 truncate">${_esc(name)}</p>
                      <p class="text-xs text-gray-500 truncate">${_esc(meta || m.profile_id)}</p>
                    </div>
                  </div>
                  <div class="flex flex-wrap items-center gap-2 shrink-0">
                    <label class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-indigo-50 text-indigo-800 text-xs font-semibold cursor-pointer">
                      <input type="checkbox" data-mgr-eval="${_esc(m.profile_id)}" ${m.can_view_evaluations ? 'checked' : ''} class="rounded border-indigo-300 text-indigo-600">
                      ดูผลประเมิน
                    </label>
                    <label class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-800 text-xs font-semibold cursor-pointer">
                      <input type="checkbox" data-mgr-comp="${_esc(m.profile_id)}" ${m.can_manage_complaints ? 'checked' : ''} class="rounded border-amber-300 text-amber-600">
                      จัดการร้องเรียน
                    </label>
                    <button type="button" data-tfb-save-mgr="${_esc(m.profile_id)}" class="px-3 py-1.5 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold">บันทึก</button>
                    <button type="button" data-tfb-revoke="${_esc(m.profile_id)}" data-name="${_esc(name)}" class="px-3 py-1.5 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 text-xs font-bold">ถอดสิทธิ์</button>
                  </div>
                </div>`
              }).join('')}
            </div>`}
      </section>
    </div>`

    renderTeacherResults()
    const input = panel.querySelector('#tfb-teacher-search')
    input?.addEventListener('input', () => {
      clearTimeout(state.searchTimer)
      const val = input.value
      state.searchTimer = setTimeout(() => runTeacherSearch(val), 250)
    })

    panel.querySelectorAll('[data-tfb-save-mgr]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const pid = btn.dataset.tfbSaveMgr
        const canEval = !!panel.querySelector(`[data-mgr-eval="${pid}"]`)?.checked
        const canComp = !!panel.querySelector(`[data-mgr-comp="${pid}"]`)?.checked
        if (!canEval && !canComp) {
          showToast('กรุณาเลือกสิทธิ์อย่างน้อย 1 รายการ หรือกด "ถอดสิทธิ์"', 'warning')
          return
        }
        btn.disabled = true
        try {
          await grantTfbManager({ profileId: pid, canViewEvaluations: canEval, canManageComplaints: canComp })
          showToast('อัปเดตสิทธิ์เรียบร้อยแล้ว', 'success')
          await loadAdminData()
          renderManagersTab()
        } catch (error) {
          showToast(formatTfbError(error), 'error')
          btn.disabled = false
        }
      })
    })
    panel.querySelectorAll('[data-tfb-revoke]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const pid = btn.dataset.tfbRevoke
        const name = btn.dataset.name
        if (!confirm(`ยืนยันถอดสิทธิ์ของ ${name} ออกจากระบบประเมินครูและร้องเรียน?`)) return
        btn.disabled = true
        try {
          await revokeTfbManager(pid)
          showToast(`ถอดสิทธิ์ ${name} แล้ว`, 'success')
          await loadAdminData()
          renderManagersTab()
          if (state.teacherQuery.trim()) runTeacherSearch(state.teacherQuery)
        } catch (error) {
          showToast(formatTfbError(error), 'error')
          btn.disabled = false
        }
      })
    })
  }

  renderShell()
  await loadAndRenderActiveTab()
}
