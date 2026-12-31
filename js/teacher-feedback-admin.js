// หน้าแดชบอร์ดฝั่งแอดมินและครูผู้รับผิดชอบ: ประเมินการสอนและร้องเรียนครูผู้สอน
import { getAcademicTerms, getSystemConfig } from './api.js'
import { academicTermKey, collectAcademicTerms, currentAcademicTerm, renderAcademicTermOptions } from './academic-term-switcher.js'
import { showToast } from './ui.js'
import {
  TFB_MIGRATION_FILE,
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

const _icon = (paths, size = 18, strokeWidth = 1.75) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`

const _ICONS = {
  shield: _icon('<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>', 20),
  inbox: _icon('<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>', 17),
  chart: _icon('<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>', 17),
  sliders: _icon('<line x1="4" x2="20" y1="7" y2="7"/><line x1="4" x2="20" y1="17" y2="17"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>', 17),
  users: _icon('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>', 17),
  lock: _icon('<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>', 14),
  eyeOff: _icon('<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>', 14),
  search: _icon('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', 16),
  refresh: _icon('<path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/>', 16),
  book: _icon('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>', 14),
  alert: _icon('<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>', 15),
  close: _icon('<path d="M18 6 6 18M6 6l12 12"/>', 19),
  chevron: _icon('<path d="m9 18 6-6-6-6"/>', 16, 2),
  check: _icon('<path d="m5 12 5 5L20 7"/>', 16, 2.2),
  plus: _icon('<path d="M12 5v14M5 12h14"/>', 16, 2),
  save: _icon('<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>', 15),
}

const _STATUS_STEPS = [
  { key: 'received', label: 'รับเรื่อง' },
  { key: 'reviewing', label: 'ตรวจสอบ' },
  { key: 'action_taken', label: 'ดำเนินการ' },
  { key: 'closed', label: 'ปิดเรื่อง' },
]

const _STATUS_BADGE = {
  received: 'bg-sky-50 text-sky-800 border-sky-200',
  reviewing: 'bg-amber-50 text-amber-800 border-amber-200',
  action_taken: 'bg-teal-50 text-teal-800 border-teal-200',
  closed: 'bg-emerald-50 text-emerald-800 border-emerald-200',
}

const _STATUS_INDEX = { received: 0, reviewing: 1, action_taken: 2, closed: 3 }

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
  if (!Number.isFinite(n)) return '#94A3B8'
  if (n >= 4.2) return '#0D7A5F'
  if (n >= 3.4) return '#0284C7'
  if (n >= 2.6) return '#B45309'
  return '#DC2626'
}

function _avatarHtml(name, url) {
  if (url) {
    return `<img src="${_esc(url)}" alt="" class="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0">`
  }
  const initial = String(name ?? 'ค').trim().charAt(0) || 'ค'
  return `<div class="w-10 h-10 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-sm flex items-center justify-center shrink-0">${_esc(initial)}</div>`
}

export async function renderTeacherFeedbackDashboard({ host = 'admin', access = null } = {}) {
  _setActiveNav(host)
  const titleEl = document.getElementById('page-title')
  if (titleEl) titleEl.textContent = 'ประเมินครูและร้องเรียน'
  const root = document.getElementById('main-content')
  if (!root) return

  root.innerHTML = `<div class="max-w-6xl mx-auto space-y-4 pb-10">
    <div class="h-24 rounded-2xl bg-slate-200/70 animate-pulse"></div>
    <div class="grid grid-cols-2 lg:grid-cols-6 gap-3">${Array.from({ length: 6 }, () => '<div class="h-20 rounded-2xl bg-slate-200/60 animate-pulse"></div>').join('')}</div>
    <div class="h-64 rounded-2xl bg-slate-200/50 animate-pulse"></div>
  </div>`

  let myAccess = access
  if (!myAccess) {
    try {
      myAccess = await getTfbMyAccess()
    } catch (error) {
      root.innerHTML = `<div class="max-w-2xl mx-auto mt-6 rounded-2xl border ${isTfbMissingRpcError(error) ? 'border-amber-200 bg-amber-50' : 'border-red-200 bg-red-50'} p-6">
        <h2 class="text-lg font-bold ${isTfbMissingRpcError(error) ? 'text-amber-900' : 'text-red-900'}">ไม่สามารถเปิดระบบประเมินครูและร้องเรียนได้</h2>
        <p class="text-sm mt-2 ${isTfbMissingRpcError(error) ? 'text-amber-800' : 'text-red-800'}">${_esc(formatTfbError(error))}</p>
        ${isTfbMissingRpcError(error) ? `<p class="text-xs text-amber-800 mt-3 font-mono bg-white/80 border border-amber-200 rounded-xl px-3 py-2 break-all">${_esc(TFB_MIGRATION_FILE)}</p>` : ''}
      </div>`
      return
    }
  }

  const tabs = []
  if (myAccess?.can_manage_complaints) tabs.push({ id: 'complaints', icon: _ICONS.inbox, label: 'ร้องเรียนและติดตาม' })
  if (myAccess?.can_view_evaluations) tabs.push({ id: 'evaluations', icon: _ICONS.chart, label: 'ผลประเมินการสอน' })
  if (myAccess?.is_admin) {
    tabs.push({ id: 'settings', icon: _ICONS.sliders, label: 'ตั้งค่าและกลุ่มทดสอบ' })
    tabs.push({ id: 'managers', icon: _ICONS.users, label: 'มอบสิทธิ์ผู้รับผิดชอบ' })
  }

  if (!tabs.length) {
    root.innerHTML = `<div class="max-w-xl mx-auto mt-10 rounded-2xl border border-slate-200 bg-white p-8 text-center">
      <div class="w-12 h-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-3">${_ICONS.lock}</div>
      <h2 class="text-lg font-bold text-slate-900">ยังไม่มีสิทธิ์เข้าถึงหน้านี้</h2>
      <p class="text-sm text-slate-500 mt-2">เฉพาะแอดมินหรือครูที่ได้รับมอบสิทธิ์เท่านั้นที่สามารถดูผลประเมินและจัดการเรื่องร้องเรียนได้</p>
    </div>`
    return
  }

  const state = {
    activeTab: tabs[0].id,
    complaintStatus: 'open',
    complaintSearch: '',
    complaintData: null,
    complaintLoading: false,
    terms: [],
    currentTermKey: '',
    selectedTermKey: '',
    evalView: 'teacher',
    evalSearch: '',
    evalOnlyVisible: false,
    evalData: null,
    evalLoading: false,
    adminData: null,
    adminLoading: false,
    draftSettings: null,
    teacherQuery: '',
    teacherResults: [],
    teacherSearching: false,
    searchTimer: null,
  }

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
    root.innerHTML = `<div class="max-w-6xl mx-auto space-y-5 pb-10" style="font-family:'Noto Sans Thai','Sarabun',sans-serif;font-variant-numeric:tabular-nums">
      <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div class="flex items-start gap-3 min-w-0">
            <div class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style="background:#ECFDF5;color:#0D7A5F">${_ICONS.shield}</div>
            <div class="min-w-0">
              <h2 class="text-[17px] sm:text-xl font-bold text-slate-900 leading-tight" style="text-wrap:balance">ศูนย์ประเมินและเรื่องร้องเรียน</h2>
              <p class="text-xs sm:text-sm text-slate-500 mt-0.5">
                ${myAccess.is_admin
                  ? 'จัดการเรื่องร้องเรียน ดูผลประเมินภาพรวม ตั้งค่าการแสดงผล และมอบสิทธิ์ครูผู้รับผิดชอบ'
                  : 'ดูและติดตามข้อมูลเฉพาะส่วนที่แอดมินมอบสิทธิ์ไว้ให้'}
              </p>
            </div>
          </div>
          <div class="flex flex-wrap gap-1.5 text-[11px] font-semibold">
            ${myAccess.can_manage_complaints ? `<span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">เรื่องร้องเรียน</span>` : ''}
            ${myAccess.can_view_evaluations ? `<span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">ผลประเมิน</span>` : ''}
            ${myAccess.is_admin ? `<span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">ผู้ดูแลระบบ</span>` : ''}
          </div>
        </div>
        <div class="flex gap-1.5 overflow-x-auto bg-slate-100 p-1 rounded-xl" role="tablist">
          ${tabs.map(t => `<button type="button" role="tab" aria-selected="${state.activeTab === t.id}" data-tfb-tab="${t.id}"
            class="shrink-0 inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-lg text-sm font-semibold transition ${
              state.activeTab === t.id
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }">${t.icon}<span>${t.label}</span></button>`).join('')}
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

  // ── 1) แท็บร้องเรียนและติดตาม ───────────────────────────────────────────────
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
      panel.innerHTML = `<div class="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">${_esc(formatTfbError(error))}</div>`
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

    const kpi = (label, value, tone = 'default') => {
      const n = value ?? 0
      const cls = tone === 'urgent' && n > 0
        ? 'border-red-200 bg-red-50 text-red-800'
        : tone === 'ok'
          ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
          : 'border-slate-200 bg-white text-slate-900'
      return `<div class="rounded-2xl border p-3.5 sm:p-4 ${cls}">
        <p class="text-xs font-medium opacity-75">${label}</p>
        <p class="text-2xl font-bold mt-1">${n}</p>
      </div>`
    }

    panel.innerHTML = `<div class="space-y-4">
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
        ${kpi('เร่งด่วน (เปิดอยู่)', counts.urgent_open, 'urgent')}
        ${kpi('เปิดอยู่ทั้งหมด', counts.open)}
        ${kpi(TFB_STATUSES.received, counts.received)}
        ${kpi(TFB_STATUSES.reviewing, counts.reviewing)}
        ${kpi(TFB_STATUSES.action_taken, counts.action_taken)}
        ${kpi(TFB_STATUSES.closed, counts.closed, 'ok')}
      </div>

      <section class="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div class="p-4 border-b border-slate-100 space-y-3">
          <div class="flex flex-wrap gap-2 items-center">
            <div class="relative flex-1 min-w-[200px]">
              <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">${_ICONS.search}</span>
              <input id="tfb-c-search" type="search" value="${_esc(state.complaintSearch)}"
                placeholder="ค้นหาเลขรับเรื่อง, ครู, วิชา, รายละเอียด..."
                class="w-full min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3.5 text-base sm:text-sm text-slate-900 focus:bg-white focus:border-emerald-600 focus:outline-none">
            </div>
            <button type="button" id="tfb-c-refresh" class="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              ${_ICONS.refresh}<span>รีเฟรช</span>
            </button>
          </div>
          <div class="flex gap-1.5 overflow-x-auto sm:flex-wrap pb-0.5">
            ${filters.map(([key, label, count]) => `<button type="button" data-tfb-c-filter="${key}"
              class="shrink-0 inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-full text-xs font-semibold border transition ${
                state.complaintStatus === key
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }"><span>${label}</span><span class="px-1.5 py-0.5 rounded-full text-[11px] ${state.complaintStatus === key ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}">${count ?? 0}</span></button>`).join('')}
          </div>
          <p class="flex items-center gap-1.5 text-xs text-slate-500">${_ICONS.lock}<span>เรื่องร้องเรียนที่บัญชีของคุณเป็นผู้ถูกร้องเรียนจะถูกซ่อนอัตโนมัติ</span></p>
        </div>

        <div class="divide-y divide-slate-100">
          ${state.complaintLoading ? `<div class="p-10 text-center text-sm text-slate-400">กำลังโหลดรายการเรื่องร้องเรียน...</div>`
            : !items.length ? `<div class="p-12 text-center text-slate-400">
                <div class="w-11 h-11 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-2 text-slate-500">${_ICONS.inbox}</div>
                <p class="text-sm font-semibold text-slate-700">ไม่พบเรื่องร้องเรียนในเงื่อนไขนี้</p>
              </div>`
            : items.map(item => {
              const badgeCls = _STATUS_BADGE[item.status] || 'bg-slate-100 text-slate-700 border-slate-200'
              const isUrgentOpen = item.is_urgent && item.status !== 'closed'
              const subjectLine = item.subject_name
                ? `${item.subject_name}${item.class_name ? ` (${item.class_name})` : ''}${item.teacher_name ? ` · ${item.teacher_name}` : ''}`
                : 'เรื่องทั่วไป'
              const reporterLine = item.privacy === 'anonymous'
                ? `${_ICONS.eyeOff}<span>ไม่ระบุตัวตน</span>`
                : `${_ICONS.lock}<span>${_esc(item.student?.full_name ?? 'นักเรียน')} (${_esc(item.student?.student_code ?? '—')}${item.student?.main_room ? ` · ${_esc(item.student.main_room)}` : ''})</span>`
              return `<button type="button" data-tfb-open-case="${item.id}"
                class="w-full text-left p-4 hover:bg-slate-50 transition flex flex-col sm:flex-row sm:items-start gap-3 ${isUrgentOpen ? 'bg-red-50/60' : ''}">
                <div class="flex-1 min-w-0">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="font-mono text-xs font-bold text-slate-800">${_esc(item.ticket_code)}</span>
                    ${isUrgentOpen ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-red-600 text-white">${_ICONS.alert}<span>เร่งด่วน</span></span>` : ''}
                    <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold border ${badgeCls}">${_esc(TFB_STATUSES[item.status] || item.status)}</span>
                    <span class="text-xs font-semibold text-slate-700">${_esc(TFB_TOPICS[item.topic] || item.topic)}</span>
                  </div>
                  <p class="text-sm text-slate-800 mt-1.5 line-clamp-2 leading-relaxed">${_esc(item.detail_preview)}</p>
                  <div class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span class="inline-flex items-center gap-1">${_ICONS.book}<span>${_esc(subjectLine)}</span></span>
                    <span class="inline-flex items-center gap-1">${reporterLine}</span>
                  </div>
                </div>
                <div class="shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-1 text-xs text-slate-500">
                  <span>${_esc(_fmtDateTime(item.created_at))}</span>
                  <span class="inline-flex items-center gap-0.5 font-semibold" style="color:#0D7A5F"><span>เปิดจัดการ</span>${_ICONS.chevron}</span>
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
    modal.className = 'fixed inset-0 z-[120] flex items-end sm:items-center justify-center bg-slate-950/55 sm:p-6'
    modal.innerHTML = `<div class="bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden" style="font-family:'Noto Sans Thai','Sarabun',sans-serif">
      <div class="p-8 text-center text-sm text-slate-400">กำลังโหลดรายละเอียดเคส...</div>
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
          <button type="button" data-close class="min-h-[44px] px-4 rounded-xl border border-slate-200 text-sm font-semibold">ปิด</button>
        </div>`
        modal.querySelector('[data-close]')?.addEventListener('click', () => modal.remove())
        return
      }
      const c = data.complaint
      const updates = data.updates ?? []
      const stepIdx = _STATUS_INDEX[c.status] ?? 0
      const box = modal.querySelector('div')
      box.innerHTML = `
        <div class="px-5 py-4 border-b border-slate-100 flex items-start justify-between gap-3 bg-slate-50/70">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-mono text-sm font-bold text-slate-900">${_esc(c.ticket_code)}</span>
              ${c.is_urgent && c.status !== 'closed' ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-red-600 text-white">${_ICONS.alert}<span>เร่งด่วน</span></span>` : ''}
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${_STATUS_BADGE[c.status] || ''}">${_esc(TFB_STATUSES[c.status] || c.status)}</span>
            </div>
            <h3 class="text-base font-bold text-slate-900 mt-1">${_esc(TFB_TOPICS[c.topic] || c.topic)}</h3>
          </div>
          <button type="button" data-close aria-label="ปิด" class="w-10 h-10 rounded-xl text-slate-500 hover:bg-slate-200/70 flex items-center justify-center shrink-0">${_ICONS.close}</button>
        </div>
        <div class="flex-1 overflow-y-auto p-5 space-y-5">
          <div class="grid grid-cols-4 gap-1.5">
            ${_STATUS_STEPS.map((st, idx) => `<div class="text-center">
              <div class="h-1.5 rounded-full ${idx <= stepIdx ? 'bg-emerald-600' : 'bg-slate-200'}"></div>
              <span class="block mt-1.5 text-[11px] font-semibold ${idx <= stepIdx ? 'text-slate-900' : 'text-slate-400'}">${st.label}</span>
            </div>`).join('')}
          </div>

          <div class="grid sm:grid-cols-2 gap-3 text-xs">
            <div class="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
              <p class="text-slate-500 font-semibold">รายวิชา / ครู</p>
              <p class="text-slate-900 font-semibold mt-1 text-sm">${_esc(c.subject_name ? `${c.subject_name}${c.class_name ? ` (${c.class_name})` : ''}` : 'เรื่องทั่วไป ไม่ระบุรายวิชา')}</p>
              ${c.teacher_name ? `<p class="text-slate-600 mt-0.5">${_esc(c.teacher_name)}${c.teacher_code ? ` (${_esc(c.teacher_code)})` : ''}</p>` : ''}
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
              <p class="text-slate-500 font-semibold">ผู้แจ้งเรื่อง</p>
              ${c.privacy === 'anonymous'
                ? `<p class="text-slate-900 font-semibold mt-1 text-sm inline-flex items-center gap-1.5">${_ICONS.eyeOff}<span>ไม่ระบุตัวตน</span></p><p class="text-slate-500 mt-0.5">ระบบไม่เปิดเผยชื่อผู้แจ้ง</p>`
                : `<p class="text-slate-900 font-semibold mt-1 text-sm inline-flex items-center gap-1.5">${_ICONS.lock}<span>${_esc(c.student?.full_name ?? 'นักเรียน')}</span></p><p class="text-slate-600 mt-0.5">รหัส ${_esc(c.student?.student_code ?? '—')}${c.student?.main_room ? ` · ${_esc(c.student.main_room)}` : ''}</p>`}
            </div>
          </div>

          <div>
            <p class="text-xs font-bold text-slate-500 mb-1.5">รายละเอียดเหตุการณ์ (${_esc(_fmtDateTime(c.created_at))})</p>
            <div class="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">${_esc(c.detail)}</div>
          </div>

          <div>
            <p class="text-xs font-bold text-slate-500 mb-2">ประวัติการติดตามและบันทึก (${updates.length})</p>
            <div class="space-y-2.5 border-l-2 border-slate-200 pl-4 ml-1">
              ${updates.map(u => `<div class="relative rounded-xl p-3 border ${u.is_internal ? 'bg-amber-50 border-amber-200' : 'bg-slate-50 border-slate-200'}">
                <span class="absolute -left-[22px] top-4 w-2.5 h-2.5 rounded-full ${u.is_internal ? 'bg-amber-500' : 'bg-emerald-600'} ring-4 ring-white"></span>
                <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="font-bold text-slate-800">${_esc(u.author)}</span>
                    ${u.status ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold border ${_STATUS_BADGE[u.status] || ''}">${_esc(TFB_STATUSES[u.status] || u.status)}</span>` : ''}
                    ${u.is_internal ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-200 text-amber-950">โน้ตภายใน</span>` : `<span class="px-2 py-0.5 rounded-full text-[11px] bg-emerald-100 text-emerald-900">นักเรียนเห็น</span>`}
                  </div>
                  <span class="text-slate-500">${_esc(_fmtDateTime(u.created_at))}</span>
                </div>
                ${u.message ? `<p class="text-sm text-slate-800 mt-1.5 whitespace-pre-wrap">${_esc(u.message)}</p>` : ''}
              </div>`).join('')}
            </div>
          </div>

          <form id="tfb-update-form" class="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <p class="text-sm font-bold text-slate-900">อัปเดตสถานะ / บันทึกข้อความ</p>
            <div class="grid sm:grid-cols-2 gap-3">
              <label class="text-xs font-semibold text-slate-700">เปลี่ยนสถานะ
                <select name="status" class="mt-1 w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 text-base sm:text-sm">
                  ${Object.entries(TFB_STATUSES).map(([k, v]) => `<option value="${k}" ${k === c.status ? 'selected' : ''}>${v}</option>`).join('')}
                </select>
              </label>
              <label class="flex items-start gap-2.5 text-xs text-slate-700 sm:pt-5 cursor-pointer">
                <input type="checkbox" name="is_internal" class="mt-0.5 h-4 w-4 rounded border-slate-300 accent-amber-600">
                <span><strong>บันทึกเป็นโน้ตภายในเท่านั้น</strong><span class="block text-slate-500">ไม่แสดงให้นักเรียนเห็น</span></span>
              </label>
            </div>
            <label class="block text-xs font-semibold text-slate-700">ข้อความอัปเดต / ตอบกลับ
              <textarea name="message" rows="3" maxlength="2000" placeholder="เช่น รับเรื่องแล้ว กำลังประสานงานตรวจสอบ..."
                class="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm focus:border-emerald-600 focus:outline-none"></textarea>
            </label>
            <div class="flex justify-end gap-2">
              <button type="button" data-close class="min-h-[44px] px-4 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50">ปิด</button>
              <button type="submit" class="min-h-[44px] px-5 rounded-xl text-white text-sm font-bold" style="background:#0D7A5F">บันทึกอัปเดต</button>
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
      panel.innerHTML = `<div class="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">${_esc(formatTfbError(error))}</div>`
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
        <div class="rounded-2xl border border-slate-200 bg-white p-4">
          <p class="text-xs font-medium text-slate-500">แบบประเมินที่ส่ง</p>
          <p class="text-2xl font-bold mt-1" style="color:#0D7A5F">${totals.responses}</p>
        </div>
        <div class="rounded-2xl border border-slate-200 bg-white p-4">
          <p class="text-xs font-medium text-slate-500">นักเรียนที่ร่วมประเมิน</p>
          <p class="text-2xl font-bold mt-1 text-slate-900">${totals.students}</p>
        </div>
        <div class="rounded-2xl border border-slate-200 bg-white p-4">
          <p class="text-xs font-medium text-slate-500">ห้องที่มีผู้ตอบ</p>
          <p class="text-2xl font-bold mt-1 text-slate-900">${totals.classes_with_responses} <span class="text-sm font-medium text-slate-400">/ ${totals.classes}</span></p>
        </div>
        <div class="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
          <p class="text-xs font-medium text-emerald-800">ครบเกณฑ์แสดงผล (≥ ${minResp} คน)</p>
          <p class="text-2xl font-bold mt-1 text-emerald-900">${totals.classes_visible}</p>
        </div>
      </div>

      <section class="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div class="p-4 border-b border-slate-100 space-y-3">
          <div class="flex flex-wrap items-center gap-2 justify-between">
            <div class="flex flex-wrap items-center gap-2">
              <select id="tfb-e-term" aria-label="เลือกภาคเรียน" class="min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-700">
                ${renderAcademicTermOptions(state.terms, state.selectedTermKey, state.currentTermKey)}
              </select>
              <div class="inline-flex rounded-xl bg-slate-100 p-1">
                <button type="button" data-tfb-e-view="teacher" class="min-h-[34px] px-3 rounded-lg text-xs font-bold transition ${state.evalView === 'teacher' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}">รายครู</button>
                <button type="button" data-tfb-e-view="class" class="min-h-[34px] px-3 rounded-lg text-xs font-bold transition ${state.evalView === 'class' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}">รายวิชา / ห้อง</button>
              </div>
              <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 cursor-pointer ml-1">
                <input type="checkbox" id="tfb-e-visible-only" ${state.evalOnlyVisible ? 'checked' : ''} class="h-4 w-4 rounded border-slate-300 accent-emerald-700">
                เฉพาะที่ครบเกณฑ์
              </label>
            </div>
            <div class="relative w-full sm:w-64">
              <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">${_ICONS.search}</span>
              <input id="tfb-e-search" type="search" value="${_esc(state.evalSearch)}"
                placeholder="ค้นหาครู, วิชา, ห้อง..."
                class="w-full min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-base sm:text-sm focus:bg-white focus:border-emerald-600 focus:outline-none">
            </div>
          </div>
          <p class="flex items-center gap-1.5 text-xs text-slate-500">${_ICONS.lock}<span>ไม่แสดงชื่อผู้ประเมิน และซ่อนคะแนนจนกว่าจะมีผู้ตอบครบ ${minResp} คน</span></p>
        </div>

        <div class="divide-y divide-slate-100">
          ${state.evalLoading ? `<div class="p-10 text-center text-sm text-slate-400">กำลังโหลดผลประเมิน...</div>`
            : !rows.length ? `<div class="p-12 text-center text-slate-400 text-sm">ไม่พบรายการที่ตรงกับเงื่อนไข</div>`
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
                    <h3 class="font-bold text-slate-900 text-sm sm:text-base">${_esc(title)}</h3>
                    <p class="text-xs text-slate-500 mt-0.5">${_esc(subtitle)} · ตอบแล้ว ${r.responses}/${r.enrolled} คน (${pct}%)</p>
                  </div>
                  ${r.visible
                    ? `<div class="flex items-center gap-3">
                        <div class="text-right">
                          <span class="text-2xl font-bold" style="color:${_scoreColor(r.overall)}">${r.overall != null ? Number(r.overall).toFixed(2) : '—'}</span>
                          <span class="text-xs text-slate-400">/ 5.00</span>
                        </div>
                        <button type="button" data-tfb-comments="${state.evalView === 'teacher' ? `teacher:${r.teacher_id}` : `class:${r.class_id}`}" data-title="${_esc(title)}"
                          class="min-h-[38px] px-3 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-bold hover:bg-emerald-100">
                          ข้อเสนอแนะ (${r.comments ?? 0})
                        </button>
                      </div>`
                    : `<span class="px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                        รอครบ ${minResp} คน (${r.responses})
                      </span>`}
                </div>
                ${r.visible && scoreEntries.length ? `<div class="grid sm:grid-cols-2 gap-2.5 pt-1">
                  ${scoreEntries.map(([qId, score]) => {
                    const label = qMap.get(String(qId)) || `คำถาม #${qId}`
                    const barPct = Math.max(0, Math.min(100, (Number(score) / 5) * 100))
                    return `<div class="rounded-xl bg-slate-50 border border-slate-100 p-2.5">
                      <div class="flex items-center justify-between gap-2 text-xs">
                        <span class="text-slate-700 line-clamp-1" title="${_esc(label)}">${_esc(label)}</span>
                        <span class="font-bold shrink-0" style="color:${_scoreColor(score)}">${Number(score).toFixed(2)}</span>
                      </div>
                      <div class="mt-1.5 h-1.5 rounded-full bg-slate-200 overflow-hidden">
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
        if (restored) { restored.focus(); restored.setSelectionRange(restored.value.length, restored.value.length) }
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
    modal.className = 'fixed inset-0 z-[120] flex items-end sm:items-center justify-center bg-slate-950/55 sm:p-4'
    modal.innerHTML = `<div class="bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl w-full max-w-xl max-h-[85vh] flex flex-col overflow-hidden" style="font-family:'Noto Sans Thai','Sarabun',sans-serif">
      <div class="p-6 text-center text-sm text-slate-400">กำลังโหลดข้อเสนอแนะ...</div>
    </div>`
    modal.addEventListener('click', e => { if (e.target === modal) modal.remove() })
    document.body.appendChild(modal)

    try {
      const res = await getTfbEvaluationComments({ ...target, academicYear: yr, semester: sem })
      const comments = res.comments ?? []
      modal.querySelector('div').innerHTML = `
        <div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
          <div>
            <h3 class="font-bold text-slate-900">ข้อเสนอแนะแบบไม่ระบุตัวตน</h3>
            <p class="text-xs text-slate-500 mt-0.5">${_esc(title)} · ผู้ตอบ ${res.responses} คน</p>
          </div>
          <button type="button" data-close aria-label="ปิด" class="w-10 h-10 rounded-xl text-slate-500 hover:bg-slate-100 flex items-center justify-center">${_ICONS.close}</button>
        </div>
        <div class="flex-1 overflow-y-auto p-5 space-y-3">
          ${!res.visible
            ? `<p class="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-4">ยังแสดงข้อเสนอแนะไม่ได้ เพราะมีผู้ตอบน้อยกว่าเกณฑ์ขั้นต่ำ (${res.min_responses} คน)</p>`
            : !comments.length
              ? `<p class="text-sm text-slate-400 text-center py-8">ยังไม่มีข้อความข้อเสนอแนะเพิ่มเติม</p>`
              : comments.map(c => `<div class="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p class="text-sm text-slate-800 whitespace-pre-wrap">${_esc(c.text)}</p>
                  <p class="text-xs text-slate-500 mt-2">${_esc(c.subject_name || '')}${c.class_name ? ` (${_esc(c.class_name)})` : ''} · ${_esc(_fmtDate(c.date))}</p>
                </div>`).join('')}
        </div>`
      modal.querySelector('[data-close]')?.addEventListener('click', () => modal.remove())
    } catch (error) {
      modal.querySelector('div').innerHTML = `<div class="p-6 text-sm text-red-700">${_esc(formatTfbError(error))}</div>`
    }
  }

  // ── 3) โหลดข้อมูลแอดมิน ─────────────────────────────────────────────────────
  const loadAdminData = async () => {
    const panel = getPanel()
    if (!panel) return
    state.adminLoading = true
    panel.innerHTML = `<div class="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-400">กำลังโหลดข้อมูลการตั้งค่า...</div>`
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
      panel.innerHTML = `<div class="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">${_esc(formatTfbError(error))}</div>`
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
        <p class="font-semibold text-sm text-slate-900">${title}</p>
        <p class="text-xs text-slate-500 mt-0.5">${desc}</p>
      </div>
      <button type="button" role="switch" aria-checked="${checked}" data-tfb-switch="${id}"
        class="shrink-0 inline-flex items-center gap-2 min-h-[40px] rounded-full px-3 text-xs font-bold transition ${checked ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-slate-100 text-slate-600 border border-slate-200'}">
        <span class="relative inline-flex h-5 w-9 items-center rounded-full transition ${checked ? 'bg-emerald-600' : 'bg-slate-400'}">
          <span class="inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${checked ? 'translate-x-4' : 'translate-x-0.5'}"></span>
        </span>
        ${checked ? 'เปิด' : 'ปิด'}
      </button>
    </div>`

    panel.innerHTML = `<div class="space-y-5">
      <section class="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div>
          <h3 class="text-base font-bold text-slate-900">การแสดงปุ่มให้นักเรียนเห็นและเกณฑ์ความเป็นส่วนตัว</h3>
          <p class="text-xs text-slate-500 mt-0.5">เมื่อปิดปุ่มสำหรับนักเรียนทั่วไป นักเรียนที่อยู่ในรายชื่อกลุ่มทดสอบด้านล่างจะยังเห็นปุ่มและใช้งานจริงได้</p>
        </div>

        <div class="divide-y divide-slate-100 border-y border-slate-100">
          ${switchRow('student_button_visible', 'แสดงปุ่ม “ประเมินการสอนและแจ้งเรื่อง” ให้นักเรียนทุกคนเห็น', 'เมื่อเปิด นักเรียนทุกคนจะเห็นการ์ดทางเข้าในหน้าหลักและหน้ารายวิชา', d.student_button_visible)}
          ${switchRow('evaluation_enabled', 'เปิดรับแบบประเมินการสอน', 'อนุญาตให้นักเรียนส่งคะแนนประเมินและข้อเสนอแนะรายวิชา', d.evaluation_enabled)}
          ${switchRow('complaint_enabled', 'เปิดรับเรื่องร้องเรียน / ขอความช่วยเหลือ', 'อนุญาตให้นักเรียนส่งเรื่องร้องเรียนและติดตามสถานะด้วยเลขรับเรื่อง', d.complaint_enabled)}
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <label class="text-sm font-semibold text-slate-800" for="tfb-min-resp">จำนวนผู้ตอบขั้นต่ำก่อนแสดงผลประเมิน (คน)</label>
          <input id="tfb-min-resp" type="number" min="1" max="50" value="${d.min_report_responses}"
            class="w-24 min-h-[42px] rounded-xl border border-slate-300 px-3 text-base sm:text-sm font-bold text-center">
          <span class="text-xs text-slate-500">เพื่อปกป้องตัวตนของนักเรียนที่ตอบ</span>
        </div>

        <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
          <div>
            <h4 class="text-sm font-bold text-slate-900">รายชื่อรหัสนักเรียนทดสอบ (Pilot Allowlist)</h4>
            <p class="text-xs text-slate-600 mt-0.5">พิมพ์หรือวางรหัสนักเรียนได้หลายคน คั่นด้วยเครื่องหมายจุลภาค (,), เว้นวรรค หรือขึ้นบรรทัดใหม่</p>
          </div>
          <div class="flex flex-col sm:flex-row gap-2">
            <textarea id="tfb-test-input" rows="2" placeholder="เช่น 69001, 69002 หรือวางหลายบรรทัด..."
              class="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm focus:border-emerald-600 focus:outline-none"></textarea>
            <button type="button" id="tfb-test-add" class="shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold">
              ${_ICONS.plus}<span>เพิ่มรหัส</span>
            </button>
          </div>

          <div class="space-y-2">
            <p class="text-xs font-semibold text-slate-600">รหัสที่เลือกไว้ (${d.test_student_codes.length} คน)</p>
            ${!d.test_student_codes.length
              ? `<p class="text-xs text-slate-400 bg-white border border-dashed border-slate-200 rounded-xl p-3">ยังไม่มีรหัสนักเรียนทดสอบ</p>`
              : `<div class="flex flex-wrap gap-2">
                  ${d.test_student_codes.map(code => {
                    const info = testInfoMap.get(code)
                    let cls = 'bg-white border-slate-300 text-slate-800'
                    let sub = 'ยังไม่บันทึก (รอตรวจสอบ)'
                    if (info) {
                      if (!info.found) { cls = 'bg-red-50 border-red-200 text-red-800'; sub = 'ไม่พบรหัสนี้' }
                      else if (!info.has_account) { cls = 'bg-amber-50 border-amber-200 text-amber-800'; sub = `${info.full_name} · ยังไม่มีบัญชีล็อกอิน` }
                      else { cls = 'bg-emerald-50 border-emerald-200 text-emerald-900'; sub = `${info.full_name}${info.main_room ? ` · ${info.main_room}` : ''}` }
                    }
                    return `<span class="inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs ${cls}">
                      <span><strong class="font-mono">${_esc(code)}</strong> <span class="opacity-80">· ${_esc(sub)}</span></span>
                      <button type="button" data-tfb-remove-code="${_esc(code)}" aria-label="ลบรหัส ${_esc(code)}" class="w-5 h-5 flex items-center justify-center rounded-md hover:bg-black/5 opacity-70 hover:opacity-100">${_icon('<path d="M18 6 6 18M6 6l12 12"/>', 13, 2)}</button>
                    </span>`
                  }).join('')}
                </div>`}
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p class="text-xs text-slate-500">${state.adminData.settings?.updated_at ? `อัปเดตล่าสุด: ${_esc(_fmtDateTime(state.adminData.settings.updated_at))}` : ''}</p>
          <button type="button" id="tfb-save-settings" class="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-xl text-white text-sm font-bold" style="background:#0D7A5F">
            ${_ICONS.save}<span>บันทึกการตั้งค่า</span>
          </button>
        </div>
      </section>

      <section class="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div>
          <h3 class="text-base font-bold text-slate-900">หัวข้อคำถามแบบประเมินการสอน</h3>
          <p class="text-xs text-slate-500 mt-0.5">คำถามที่เปิดใช้งานจะแสดงให้นักเรียนให้คะแนน 1–5 (หรือเลือก “ยังประเมินไม่ได้”)</p>
        </div>
        <div class="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
          ${questions.map(q => `<div class="p-3.5 flex flex-wrap sm:flex-nowrap items-center gap-3 ${q.is_active ? 'bg-white' : 'bg-slate-50 opacity-75'}">
            <input type="number" value="${q.sort_order}" data-q-order="${q.id}" title="ลำดับ"
              class="w-16 min-h-[40px] rounded-lg border border-slate-200 px-2 text-xs text-center">
            <input type="text" value="${_esc(q.text)}" data-q-text="${q.id}" maxlength="300"
              class="flex-1 min-w-[200px] min-h-[40px] rounded-lg border border-slate-200 px-3 text-base sm:text-sm">
            <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 shrink-0 cursor-pointer">
              <input type="checkbox" data-q-active="${q.id}" ${q.is_active ? 'checked' : ''} class="h-4 w-4 rounded border-slate-300 accent-emerald-700">
              เปิดใช้
            </label>
            <button type="button" data-q-save="${q.id}" class="shrink-0 min-h-[40px] px-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold">
              บันทึก
            </button>
          </div>`).join('')}
        </div>
        <form id="tfb-new-question-form" class="flex flex-col sm:flex-row gap-2">
          <input name="question_text" type="text" maxlength="300" placeholder="เพิ่มหัวข้อคำถามใหม่ เช่น ครูแจ้งเกณฑ์การให้คะแนนชัดเจน..."
            class="flex-1 min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-base sm:text-sm focus:border-emerald-600 focus:outline-none">
          <button type="submit" class="shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl text-white text-sm font-bold" style="background:#0D7A5F">
            ${_ICONS.plus}<span>เพิ่มคำถาม</span>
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
      if (!added.length) { showToast('กรุณากรอกรหัสนักเรียนอย่างน้อย 1 รหัส', 'warning'); return }
      const existing = new Set(state.draftSettings.test_student_codes)
      let addedCount = 0
      for (const code of added) {
        if (!existing.has(code)) { state.draftSettings.test_student_codes.push(code); existing.add(code); addedCount++ }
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
      const pendingRaw = panel.querySelector('#tfb-test-input')?.value ?? ''
      const pending = parseTestStudentCodes(pendingRaw)
      if (pending.length) {
        const set = new Set(state.draftSettings.test_student_codes)
        for (const c of pending) if (!set.has(c)) { state.draftSettings.test_student_codes.push(c); set.add(c) }
      }
      state.draftSettings.min_report_responses = Number(panel.querySelector('#tfb-min-resp')?.value) || 5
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
      if (text.length < 3) { showToast('กรุณาพิมพ์คำถามอย่างน้อย 3 ตัวอักษร', 'warning'); return }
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

  // ── 3b) แท็บมอบสิทธิ์ครูผู้รับผิดชอบ ────────────────────────────────────────
  const runTeacherSearch = async q => {
    const trimmed = q.trim()
    state.teacherQuery = q
    if (!trimmed) { state.teacherResults = []; state.teacherSearching = false; renderTeacherResults(); return }
    state.teacherSearching = true
    renderTeacherResults()
    try { state.teacherResults = await searchTfbTeachers(trimmed) }
    catch (error) { state.teacherResults = []; showToast(formatTfbError(error), 'error') }
    finally { state.teacherSearching = false }
    renderTeacherResults()
  }

  const renderTeacherResults = () => {
    const box = getPanel()?.querySelector('#tfb-teacher-results')
    if (!box) return
    const q = state.teacherQuery.trim()
    if (!q) { box.innerHTML = `<p class="text-xs text-slate-400 p-4 text-center">พิมพ์คำค้นด้านบนเพื่อค้นหาครูและมอบสิทธิ์</p>`; return }
    if (state.teacherSearching) { box.innerHTML = `<p class="text-xs text-slate-400 p-4 text-center">กำลังค้นหา...</p>`; return }
    if (!state.teacherResults.length) { box.innerHTML = `<p class="text-xs text-slate-500 p-4 text-center">ไม่พบครูที่ตรงกับ “${_esc(q)}”</p>`; return }
    box.innerHTML = `<div class="divide-y divide-slate-100">
      ${state.teacherResults.map(t => {
        const meta = [t.teacher_code, t.dept_name || t.dept, t.subject_group, t.position].filter(Boolean).join(' · ')
        return `<div class="p-3.5 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <div class="flex items-center gap-3 min-w-0">
            ${_avatarHtml(t.full_name, t.image_url)}
            <div class="min-w-0">
              <p class="font-bold text-sm text-slate-900 truncate">${_esc(t.full_name)}</p>
              <p class="text-xs text-slate-500 truncate">${_esc(meta || '—')}</p>
            </div>
          </div>
          ${!t.has_account
            ? `<span class="shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">ยังไม่มีบัญชีล็อกอิน</span>`
            : `<div class="flex flex-wrap items-center gap-2.5 shrink-0">
                <label class="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                  <input type="checkbox" data-gr-eval="${_esc(t.profile_id)}" ${t.is_manager ? (t.can_view_evaluations ? 'checked' : '') : 'checked'} class="h-4 w-4 rounded border-slate-300 accent-emerald-700">
                  ผลประเมิน
                </label>
                <label class="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                  <input type="checkbox" data-gr-comp="${_esc(t.profile_id)}" ${t.is_manager ? (t.can_manage_complaints ? 'checked' : '') : 'checked'} class="h-4 w-4 rounded border-slate-300 accent-amber-600">
                  ร้องเรียน
                </label>
                <button type="button" data-tfb-grant="${_esc(t.profile_id)}"
                  class="min-h-[38px] px-3.5 rounded-xl text-xs font-bold text-white transition" style="background:${t.is_manager ? '#0D7A5F' : '#0F172A'}">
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
        if (!canEval && !canComp) { showToast('กรุณาเลือกสิทธิ์อย่างน้อย 1 รายการ', 'warning'); return }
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
      <section class="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
        <div>
          <h3 class="text-base font-bold text-slate-900">ค้นหาและเพิ่มสิทธิ์ครูผู้รับผิดชอบ</h3>
          <p class="text-xs text-slate-500 mt-0.5">พิมพ์หลายคำคั่นด้วยช่องว่างได้ ค้นจากชื่อ รหัสครู กลุ่มสาระ แผนก/ฝ่าย ตำแหน่ง username อีเมล หรือเบอร์โทร</p>
        </div>
        <div class="relative">
          <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">${_ICONS.search}</span>
          <input id="tfb-teacher-search" type="search" autocomplete="off" value="${_esc(state.teacherQuery)}"
            placeholder="พิมพ์ชื่อ, รหัสครู, กลุ่มสาระ, ตำแหน่ง หรือเบอร์โทร..."
            class="w-full min-h-[46px] rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-4 text-base sm:text-sm focus:bg-white focus:border-emerald-600 focus:outline-none">
        </div>
        <div id="tfb-teacher-results" class="rounded-xl border border-slate-200 bg-white overflow-hidden"></div>
      </section>

      <section class="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
        <div>
          <h3 class="text-base font-bold text-slate-900">ครูที่ได้รับมอบสิทธิ์ทั้งหมด (${managers.length} คน)</h3>
          <p class="text-xs text-slate-500 mt-0.5">ครูที่มีสิทธิ์จะเห็นเมนู “ประเมินครูและร้องเรียน” และจะไม่เห็นเรื่องร้องเรียนที่ตนเองเป็นผู้ถูกร้องเรียน</p>
        </div>
        ${!managers.length
          ? `<div class="rounded-xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-400">ยังไม่มีครูที่ได้รับมอบสิทธิ์เพิ่มเติม (แอดมินเข้าถึงได้อยู่แล้ว)</div>`
          : `<div class="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
              ${managers.map(m => {
                const t = m.teacher
                const name = t?.full_name || 'บัญชีครู'
                const meta = [t?.teacher_code, t?.dept, t?.subject_group].filter(Boolean).join(' · ')
                return `<div class="p-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                  <div class="flex items-center gap-3 min-w-0">
                    ${_avatarHtml(name, t?.image_url)}
                    <div class="min-w-0">
                      <p class="font-bold text-sm text-slate-900 truncate">${_esc(name)}</p>
                      <p class="text-xs text-slate-500 truncate">${_esc(meta || m.profile_id)}</p>
                    </div>
                  </div>
                  <div class="flex flex-wrap items-center gap-2 shrink-0">
                    <label class="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 rounded-lg bg-emerald-50 text-emerald-900 text-xs font-semibold cursor-pointer">
                      <input type="checkbox" data-mgr-eval="${_esc(m.profile_id)}" ${m.can_view_evaluations ? 'checked' : ''} class="h-4 w-4 rounded border-emerald-300 accent-emerald-700">
                      ดูผลประเมิน
                    </label>
                    <label class="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 rounded-lg bg-amber-50 text-amber-900 text-xs font-semibold cursor-pointer">
                      <input type="checkbox" data-mgr-comp="${_esc(m.profile_id)}" ${m.can_manage_complaints ? 'checked' : ''} class="h-4 w-4 rounded border-amber-300 accent-amber-600">
                      จัดการร้องเรียน
                    </label>
                    <button type="button" data-tfb-save-mgr="${_esc(m.profile_id)}" class="min-h-[36px] px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold">บันทึก</button>
                    <button type="button" data-tfb-revoke="${_esc(m.profile_id)}" data-name="${_esc(name)}" class="min-h-[36px] px-3 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 text-xs font-bold">ถอดสิทธิ์</button>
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
        if (!canEval && !canComp) { showToast('กรุณาเลือกสิทธิ์อย่างน้อย 1 รายการ หรือกด "ถอดสิทธิ์"', 'warning'); return }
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
