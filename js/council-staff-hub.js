// Admin & Council Advisor Command Center, 4-group workflow navigation metadata,
// quick menu search helper, live action queue calculator, and unified hub tab bars.

import { councilIcon } from './council-member-hub.js'

export const STAFF_NAV_GROUPS = {
  main: { label: 'ศูนย์หลัก', icon: '🏠', svg: 'home' },
  operations: { label: 'งานประจำ', icon: '📋', svg: 'briefcase' },
  recruitment: { label: 'คัดเลือก/เลือกตั้ง', icon: '🗳️', svg: 'vote' },
  adminTools: { label: 'คลัง/ตั้งค่า', icon: '⚙️', svg: 'settings' },
}

export const STAFF_MENU_KEYWORDS = {
  overview: ['หน้าหลัก', 'ศูนย์บัญชาการ', 'สรุป', 'คิวงาน', 'dashboard', 'home', 'command'],
  dutyTracker: ['เวร', 'รายวัน', 'เข้าแถว', 'ละหมาด', 'ดุฮรี', 'อัศรี', 'qr', 'เช็คชื่อ', 'เช็กชื่อ', 'attendance', 'duty'],
  activities: ['กิจกรรม', 'ประชุม', 'เช็คชื่อ', 'เกียรติบัตร', 'activity', 'event', 'qr'],
  savings: ['เงินออม', 'ออม', 'ฝาก', 'เหรัญญิก', 'สัปดาห์', 'เงิน', 'savings', 'money', 'finance'],
  news: ['ประกาศ', 'ข่าว', 'แจ้ง', 'รับทราบ', 'ปักหมุด', 'news', 'announcement'],
  docs: ['เอกสาร', 'โครงการ', '09', '09.1', 'อนุมัติ', 'งบ', 'proposal', 'docs', 'project'],
  eval: ['ประเมิน', 'เกียรติบัตร', 'คะแนน', 'ใบรับรอง', 'eval', 'certificate'],
  ibadatScanner: ['สแกน', 'ละหมาด', 'อีบาดัต', 'ibadat', 'prayer', 'scanner'],
  endorse: ['รับรอง', 'ครูที่ปรึกษา', 'endorse', 'homeroom'],
  apps: ['สมัคร', 'ใบสมัคร', '1', 'คัดเลือก', 'apply', 'application'],
  interview: ['สัมภาษณ์', '2', 'นัด', 'คะแนน', 'interview'],
  yla: ['yla', '3', 'ผู้นำ', 'อบรม', 'ค่าย', 'leadership'],
  candidateAdmin: ['เลือกตั้ง', '4', 'ประธาน', 'ผู้สมัคร', 'หาเสียง', 'บอร์ด', 'ปิดหีบ', 'ผล', 'kiosk', 'election', 'candidate', 'result'],
  appoint: ['แต่งตั้ง', '5', 'สมาชิกใหม่', 'appoint'],
  chairteam: ['คณะทำงาน', 'ทีมงาน', 'หัวหน้าฝ่าย', 'proposal', 'team', 'chairteam'],
  roster: ['โครงสร้าง', 'รายชื่อ', 'สมาชิก', 'ฝ่าย', 'เลขานุการ', 'เหรัญญิก', 'สภา', 'roster', 'member'],
  printCenter: ['พิมพ์', 'ใบรายชื่อ', 'pdf', 'ลงทะเบียน', 'print', 'roster'],
  regulation: ['ระเบียบ', 'ข้อบังคับ', 'แบบฟอร์ม', '01', '30', 'คลัง', 'โครงการ', 'forms', 'regulation', 'resource'],
  dashboard: ['ภาพรวม', 'ผู้บริหาร', 'รายงาน', 'สถิติ', 'executive', 'dashboard', 'report'],
  termAdmin: ['วาระ', 'ปีการศึกษา', 'เปิดวาระ', 'ปิดวาระ', 'term'],
  settings: ['ตั้งค่า', 'ระบบ', 'ตำแหน่ง', 'เกณฑ์', 'โมดูล', 'เปิดรับสมัคร', 'settings', 'config'],
  perms: ['สิทธิ์', 'มอบสิทธิ์', 'ที่ปรึกษา', 'แอดมิน', 'ผู้บริหาร', 'permission', 'role'],
  myCouncilProfile: ['โปรไฟล์', 'ลายเซ็น', 'รูป', 'ลงนาม', 'profile', 'signature'],
}

export function filterNavItemsByQuery(items = [], query = '') {
  const q = String(query ?? '').trim().toLocaleLowerCase()
  if (!q) return items
  return items.filter(item => {
    const groupLabel = STAFF_NAV_GROUPS[item.group]?.label || ''
    const keywords = STAFF_MENU_KEYWORDS[item.id] || []
    const haystack = [item.label, item.id, groupLabel, ...keywords].join(' ').toLocaleLowerCase()
    return haystack.includes(q)
  })
}

export function computeStaffActionQueues({
  ctx,
  adminApps = [],
  docs = [],
  teamProposals = [],
  campaignReviews = [],
  pendingEndorsements = [],
  myAdvisorPositionIds = null,
} = {}) {
  const isAdmin = Boolean(ctx?.isAdmin)
  const isCouncilAdvisor = Boolean(ctx?.isCouncilAdvisor)
  const isStudentAffairsHead = Boolean(ctx?.isStudentAffairsHead)
  const isSchoolDirector = Boolean(ctx?.isSchoolDirector)

  const endorseCount = ctx?.role === 'teacher' ? (pendingEndorsements?.length || 0) : 0

  const docsCount = (docs || []).filter(d => {
    if (!d) return false
    if (d.status === 'pending_advisor') {
      if (isAdmin) return true
      if (isCouncilAdvisor) {
        if (myAdvisorPositionIds == null) return false
        return myAdvisorPositionIds.map(Number).includes(Number(d.position_id))
      }
      return false
    }
    if (d.status === 'pending_dept_head') return isAdmin || isStudentAffairsHead
    if (d.status === 'pending_director') return isAdmin || isSchoolDirector
    return false
  }).length

  const teamProposalCount = (isAdmin || isCouncilAdvisor)
    ? (teamProposals || []).filter(p => p?.status === 'proposed').length
    : 0

  const campaignReviewCount = (isAdmin || isCouncilAdvisor)
    ? (campaignReviews || []).filter(r => ['pending', 'submitted'].includes(r?.campaign_status || r?.status)).length
    : 0

  const appsPendingCount = (isAdmin || isCouncilAdvisor)
    ? (adminApps || []).filter(a => a?.status === 'pending').length
    : 0

  const interviewScheduledCount = (isAdmin || isCouncilAdvisor)
    ? (adminApps || []).filter(a => a?.status === 'interview_scheduled').length
    : 0

  const appointReadyCount = (isAdmin || isCouncilAdvisor)
    ? (adminApps || []).filter(a => a?.status === 'interviewed').length
    : 0

  const queues = [
    { key: 'endorse', view: 'endorse', label: 'ใบสมัครรอครูที่ปรึกษาห้องรับรอง', sub: 'ตรวจคุณสมบัติและกดรับรอง/ไม่รับรอง', count: endorseCount, tone: 'gold', icon: 'clipboard' },
    { key: 'docs', view: 'docs', label: 'เอกสารโครงการรออนุมัติ', sub: 'แบบ 09 / 09.1 ที่รอการพิจารณาตามลำดับขั้น', count: docsCount, tone: 'bad', icon: 'book' },
    { key: 'chairteam', view: 'chairteam', label: 'ข้อเสนอคณะทำงานรออนุมัติ', sub: 'ตรวจรายชื่อหัวหน้าฝ่ายและสมาชิกที่ประธานเสนอ', count: teamProposalCount, tone: 'gold', icon: 'users' },
    { key: 'candidateAdmin', view: 'candidateAdmin', label: 'บอร์ดหาเสียงรอตรวจสอบ', sub: 'อนุมัติหรือขอให้ผู้สมัครประธานแก้ไขข้อมูล', count: campaignReviewCount, tone: 'gold', icon: 'vote' },
    { key: 'apps', view: 'apps', label: 'ใบสมัครใหม่รอตรวจสอบ', sub: 'คัดกรองและนัดหมายวันสัมภาษณ์', count: appsPendingCount, tone: 'primary', icon: 'clipboard' },
    { key: 'interview', view: 'interview', label: 'รอสัมภาษณ์และบันทึกคะแนน', sub: 'กรอกผลสัมภาษณ์เพื่อส่งต่อ YLA หรือแต่งตั้ง', count: interviewScheduledCount, tone: 'primary', icon: 'calendar' },
    { key: 'appoint', view: 'appoint', label: 'ผ่านสัมภาษณ์รอแต่งตั้ง', sub: 'ยืนยันแต่งตั้งเข้าสู่ตำแหน่งสมาชิกสภา', count: appointReadyCount, tone: 'ok', icon: 'checkCircle' },
  ]

  const activeQueues = queues.filter(q => q.count > 0)
  const totalPending = activeQueues.reduce((sum, q) => sum + q.count, 0)
  const countsByView = {}
  for (const q of queues) {
    if (q.count > 0) countsByView[q.view] = q.count
  }

  return { queues, activeQueues, totalPending, countsByView }
}

const QUEUE_TONE = {
  bad: 'bg-[var(--bad-soft)] text-[var(--bad)] border-[var(--bad-soft-line)]',
  gold: 'bg-[var(--gold-soft)] text-[var(--gold-ink)] border-[var(--gold-soft-line)]',
  primary: 'bg-[var(--primary-soft)] text-[var(--primary)] border-[var(--primary-soft-line)]',
  ok: 'bg-[var(--ok-soft)] text-[var(--ok)] border-[var(--ok-soft-line)]',
}

export function renderStaffElectionHubTabs({ activeView, esc }) {
  const tabs = [
    { id: 'candidateAdmin', label: 'จัดการผู้สมัคร & หาเสียง' },
    { id: 'candidates', label: 'รายชื่อว่าที่ประธาน' },
    { id: 'result', label: 'ผลเลือกตั้ง & ปิดหีบ' },
  ]
  return `
    <div class="mb-4 rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-2 flex flex-wrap items-center gap-1.5">
      ${tabs.map(t => `
        <button type="button" class="goto-view min-h-10 px-3.5 rounded-xl text-xs font-extrabold transition ${activeView === t.id ? 'bg-[var(--primary)] text-white' : 'text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--ink)]'}" data-view="${t.id}">${esc(t.label)}</button>`).join('')}
      <a href="council-election.html" target="_blank" rel="noopener" class="ml-auto inline-flex items-center gap-1.5 min-h-10 px-3.5 rounded-xl border border-[var(--primary-soft-line)] bg-[var(--primary-soft)] text-[var(--primary)] text-xs font-extrabold hover:opacity-90 transition">
        ${councilIcon('vote', 'w-4 h-4')}
        <span>เปิดหน้าลงคะแนน (Kiosk)</span>
      </a>
    </div>`
}

export function renderStaffResourceHubTabs({ activeView, esc }) {
  const tabs = [
    { id: 'regulation', label: 'ระเบียบ/ประกาศ' },
    { id: 'forms', label: 'แบบฟอร์ม 01–30' },
    { id: 'activityDocs', label: 'ทะเบียนโครงการและกิจกรรม' },
  ]
  return `
    <div class="mb-4 rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-2 flex flex-wrap items-center gap-1.5">
      ${tabs.map(t => `
        <button type="button" class="goto-view min-h-10 px-3.5 rounded-xl text-xs font-extrabold transition ${activeView === t.id ? 'bg-[var(--primary)] text-white' : 'text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--ink)]'}" data-view="${t.id}">${esc(t.label)}</button>`).join('')}
    </div>`
}

function formatMoney(value) {
  return Number(value || 0).toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export function renderStaffCommandCenter({
  ctx,
  esc,
  studentPhoto,
  term = null,
  termSwitcherHtml = '',
  actionQueues = { activeQueues: [], totalPending: 0, countsByView: {} },
  members = [],
  activities = [],
  adminApps = [],
  savingsSnapshot = null,
  advisorDepartmentNames = [],
  loading = false,
  canUsePreview = false,
  isPreviewActive = false,
}) {
  const visible = ctx.cfg?.council_visible_to_all !== 'false'
  const title = ctx.isAdmin ? 'ศูนย์บัญชาการแอดมินสภานักเรียน' : 'ศูนย์งานครูที่ปรึกษาสภานักเรียน'
  const subtitle = ctx.isAdmin
    ? 'ติดตามคิวงานอนุมัติ จัดการงานประจำ และดูแลทั้งวาระจบในหน้าเดียว'
    : 'ติดตามคิวงานของฝ่ายที่ดูแล จัดการกิจกรรม ใบสมัคร และการประเมินอย่างเป็นระบบ'

  const activeMembers = (members || []).filter(m => m.status === 'active')
  const maleCount = activeMembers.filter(m => m.council_positions?.gender === 'M').length
  const femaleCount = activeMembers.filter(m => m.council_positions?.gender === 'W').length
  const completedActs = (activities || []).filter(a => a.status === 'completed').length
  const totalActs = (activities || []).length
  const totalApps = (adminApps || []).length
  const candidateApps = (adminApps || []).filter(a => a.status === 'candidate').length
  const savingsTotal = savingsSnapshot?.total_amount

  const headerCard = `
    <section class="rounded-2xl bg-gradient-to-br from-[var(--hero-1)] via-[var(--hero-2)] to-[var(--hero-3)] p-4 sm:p-5 text-white space-y-3.5">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div class="min-w-0 flex-1 space-y-1.5">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="rounded-full px-2.5 py-0.5 text-[0.6875rem] font-bold ${visible ? 'bg-white/20 text-white' : 'bg-[var(--gold)] text-white'}">${visible ? 'เปิดให้นักเรียนเห็นแล้ว' : 'โหมดทดสอบเท่านั้น'}</span>
            ${term?.term_label ? `<span class="rounded-full bg-white/15 px-2.5 py-0.5 text-[0.6875rem] font-semibold">${esc(term.term_label)}</span>` : ''}
          </div>
          <h1 class="text-lg sm:text-xl font-extrabold leading-snug">${esc(title)}</h1>
          <p class="text-xs sm:text-sm text-white/85 leading-relaxed">${esc(subtitle)}</p>
          ${advisorDepartmentNames.length ? `
            <div class="flex flex-wrap items-center gap-1.5 pt-1">
              <span class="text-[0.6875rem] text-white/75">ดูแลฝ่าย:</span>
              ${advisorDepartmentNames.map(name => `<span class="rounded-full bg-white/15 border border-white/20 px-2.5 py-0.5 text-[0.6875rem] font-bold">${esc(name)}</span>`).join('')}
            </div>` : ''}
        </div>
        ${termSwitcherHtml}
      </div>

      <div class="flex flex-wrap gap-2 pt-1">
        <button type="button" class="goto-view min-h-11 px-4 rounded-xl bg-[var(--hero-btn)] text-[var(--hero-btn-fg)] text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 hover:opacity-95 transition" data-view="settings">
          ${councilIcon('settings', 'w-4 h-4')}
          <span>ตั้งค่าระบบ</span>
        </button>
        ${canUsePreview && !isPreviewActive ? `
          <button type="button" class="btn-open-role-preview min-h-11 px-4 rounded-xl bg-[var(--gold-soft)] border border-[var(--gold-soft-line)] text-[var(--gold-ink)] text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 hover:opacity-95 transition">
            ${councilIcon('users', 'w-4 h-4')}
            <span>จำลองมุมมองหลายบทบาท</span>
          </button>` : ''}
        <a href="council-election.html" target="_blank" rel="noopener" class="min-h-11 px-4 rounded-xl bg-white/15 border border-white/25 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 hover:bg-white/25 transition">
          ${councilIcon('vote', 'w-4 h-4')}
          <span>หน้าลงคะแนน</span>
        </a>
      </div>
    </section>`

  const queueCard = `
    <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5 space-y-3">
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-base font-extrabold text-[var(--ink)]">คิวงานรอดำเนินการตอนนี้</h2>
        ${actionQueues.totalPending > 0
          ? `<span class="rounded-full border border-[var(--bad-soft-line)] bg-[var(--bad-soft)] text-[var(--bad)] px-2.5 py-0.5 text-[0.6875rem] font-extrabold tabular-nums">${actionQueues.totalPending} รายการ</span>`
          : `<span class="rounded-full border border-[var(--ok-soft-line)] bg-[var(--ok-soft)] text-[var(--ok)] px-2.5 py-0.5 text-[0.6875rem] font-bold">${loading ? 'กำลังตรวจ…' : 'เรียบร้อย'}</span>`}
      </div>
      ${loading && !actionQueues.totalPending
        ? '<div class="h-20 rounded-xl bg-[var(--surface-2)] animate-pulse"></div>'
        : actionQueues.activeQueues.length
          ? `<div class="space-y-2">${actionQueues.activeQueues.map(q => {
            const toneCls = QUEUE_TONE[q.tone] || QUEUE_TONE.primary
            return `
              <button type="button" class="goto-view w-full min-h-[56px] rounded-xl border border-[var(--line-soft)] bg-[var(--surface-2)] hover:border-[var(--primary-45)] p-3 flex items-center gap-3 text-left transition" data-view="${q.view}">
                <span class="w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0 ${toneCls}">${councilIcon(q.icon, 'w-5 h-5')}</span>
                <span class="min-w-0 flex-1">
                  <span class="block text-sm font-bold text-[var(--ink)] truncate">${esc(q.label)}</span>
                  <span class="block text-xs text-[var(--muted)] truncate">${esc(q.sub)}</span>
                </span>
                <span class="rounded-full border px-2.5 py-1 text-xs font-extrabold tabular-nums flex-shrink-0 ${toneCls}">${q.count}</span>
                ${councilIcon('chevronRight', 'w-4 h-4 text-[var(--muted-2)]')}
              </button>`
          }).join('')}</div>`
          : `<div class="rounded-xl border border-[var(--ok-soft-line)] bg-[var(--ok-soft)] p-4 flex items-center gap-2.5 text-sm font-semibold text-[var(--ok)]">
              ${councilIcon('checkCircle', 'w-5 h-5')}
              <span>ไม่มีรายการค้างอนุมัติในตอนนี้ ทุกคิวงานเรียบร้อยดี</span>
            </div>`}
    </section>`

  const canDutyTracker = Boolean(ctx.isAdmin || (ctx.isCouncilAdvisor && ctx.advisorPositionIds?.length))
  const quickOps = [
    canDutyTracker
      ? { view: 'dutyTracker', icon: 'qrScan', label: 'บันทึกเวร & QR', sub: 'เช็คอินเข้าแถว/ละหมาด', tone: 'primary' }
      : { view: 'docs', icon: 'book', label: 'เอกสารโครงการ', sub: 'แบบ 09 / 09.1', tone: 'primary' },
    { view: 'news', icon: 'bell', label: 'ประกาศสภา', sub: 'แจ้งข่าว/ขอรับทราบ', tone: 'gold' },
    { view: 'savings', icon: 'wallet', label: 'เงินออมสภา', sub: 'บันทึกยอด/ดูรายชื่อ', tone: 'ok' },
    { view: 'activities', icon: 'calendar', label: 'กิจกรรม & เช็คชื่อ', sub: 'จัดการงานและเกียรติบัตร', tone: 'primary' },
  ]

  const quickOpsCard = `
    <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5 space-y-3">
      <h2 class="text-base font-extrabold text-[var(--ink)]">ทางลัดงานประจำวันนี้</h2>
      <div class="grid grid-cols-2 gap-2.5">
        ${quickOps.map(op => `
          <button type="button" class="goto-view rounded-2xl border border-[var(--line-soft)] bg-[var(--surface-2)] hover:border-[var(--primary-45)] p-3.5 text-left transition min-h-[84px] flex flex-col justify-between gap-2" data-view="${op.view}">
            <span class="w-9 h-9 rounded-xl border flex items-center justify-center ${QUEUE_TONE[op.tone]}">${councilIcon(op.icon, 'w-5 h-5')}</span>
            <span>
              <span class="block text-sm font-extrabold text-[var(--ink)] leading-snug">${esc(op.label)}</span>
              <span class="block text-[0.6875rem] text-[var(--muted)] mt-0.5">${esc(op.sub)}</span>
            </span>
          </button>`).join('')}
      </div>
    </section>`

  const kpiCard = `
    <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5 space-y-3">
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-base font-extrabold text-[var(--ink)]">ภาพรวมวาระปัจจุบัน</h2>
        ${(ctx.isAdmin || ctx.isExecutive) ? `<button type="button" class="goto-view text-xs font-bold text-[var(--primary)] hover:underline" data-view="dashboard">ดูรายงานฉบับเต็ม →</button>` : ''}
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <button type="button" class="goto-view rounded-xl bg-[var(--surface-2)] p-3 text-left hover:bg-[var(--primary-soft)] transition" data-view="roster">
          <p class="text-[0.6875rem] text-[var(--muted)]">สมาชิกสภา Active</p>
          <p class="text-2xl font-extrabold tabular-nums text-[var(--ink)] mt-0.5">${activeMembers.length}</p>
          <p class="text-[0.6875rem] text-[var(--muted)] mt-0.5">ชาย ${maleCount} · หญิง ${femaleCount}</p>
        </button>
        <button type="button" class="goto-view rounded-xl bg-[var(--surface-2)] p-3 text-left hover:bg-[var(--primary-soft)] transition" data-view="activities">
          <p class="text-[0.6875rem] text-[var(--muted)]">กิจกรรมประจำปี</p>
          <p class="text-2xl font-extrabold tabular-nums text-[var(--primary)] mt-0.5">${totalActs}</p>
          <p class="text-[0.6875rem] text-[var(--muted)] mt-0.5">เสร็จแล้ว ${completedActs} งาน</p>
        </button>
        <button type="button" class="goto-view rounded-xl bg-[var(--surface-2)] p-3 text-left hover:bg-[var(--primary-soft)] transition" data-view="apps">
          <p class="text-[0.6875rem] text-[var(--muted)]">ใบสมัครวาระนี้</p>
          <p class="text-2xl font-extrabold tabular-nums text-[var(--ink)] mt-0.5">${totalApps}</p>
          <p class="text-[0.6875rem] text-[var(--muted)] mt-0.5">ว่าที่ประธาน ${candidateApps} คน</p>
        </button>
        <button type="button" class="goto-view rounded-xl bg-[var(--surface-2)] p-3 text-left hover:bg-[var(--primary-soft)] transition" data-view="savings">
          <p class="text-[0.6875rem] text-[var(--muted)]">ยอดออมรวมสภา</p>
          <p class="text-xl font-extrabold tabular-nums text-[var(--ok)] mt-1 truncate">${savingsTotal != null ? `${formatMoney(savingsTotal)}` : '—'}</p>
          <p class="text-[0.6875rem] text-[var(--muted)] mt-0.5">บาท</p>
        </button>
      </div>
    </section>`

  const pipelineSteps = [
    { step: 1, view: 'apps', label: 'ใบสมัคร', sub: 'คัดกรอง/รับรอง', badge: actionQueues.countsByView?.apps || 0 },
    { step: 2, view: 'interview', label: 'สัมภาษณ์', sub: 'นัดหมาย/คะแนน', badge: actionQueues.countsByView?.interview || 0 },
    { step: 3, view: 'yla', label: 'กิจกรรม YLA', sub: 'อบรม/ประเมิน', badge: 0 },
    { step: 4, view: 'candidateAdmin', label: 'เลือกตั้งประธาน', sub: 'จัดการ/ปิดหีบ', badge: actionQueues.countsByView?.candidateAdmin || 0 },
    { step: 5, view: 'appoint', label: 'แต่งตั้ง & ทีมงาน', sub: 'เข้าสู่ตำแหน่ง', badge: (actionQueues.countsByView?.appoint || 0) + (actionQueues.countsByView?.chairteam || 0) },
  ]

  const pipelineCard = `
    <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5 space-y-3">
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-base font-extrabold text-[var(--ink)]">เส้นทางคัดเลือกและเลือกตั้งประจำวาระ</h2>
        <span class="text-[0.6875rem] text-[var(--muted)]">เรียงตามลำดับจริง 1 → 5</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-5 gap-2">
        ${pipelineSteps.map(s => `
          <button type="button" class="goto-view relative rounded-xl border border-[var(--line-soft)] bg-[var(--surface-2)] hover:border-[var(--primary-45)] p-3 text-left transition flex sm:flex-col items-center sm:items-start gap-2.5 sm:gap-1" data-view="${s.view}">
            <span class="w-6 h-6 rounded-full bg-[var(--primary-soft)] text-[var(--primary)] text-xs font-extrabold flex items-center justify-center flex-shrink-0 tabular-nums">${s.step}</span>
            <span class="min-w-0 flex-1">
              <span class="block text-sm font-bold text-[var(--ink)] truncate">${esc(s.label)}</span>
              <span class="block text-[0.6875rem] text-[var(--muted)] truncate">${esc(s.sub)}</span>
            </span>
            ${s.badge > 0 ? `<span class="rounded-full bg-[var(--gold)] text-white text-[0.625rem] font-extrabold px-2 py-0.5 tabular-nums sm:absolute sm:top-2.5 sm:right-2.5">${s.badge}</span>` : ''}
          </button>`).join('')}
      </div>
    </section>`

  const chairs = ['M', 'W'].map(g => activeMembers.find(m => m.council_positions?.gender === g && m.council_positions?.is_elected))
  const chairsCard = `
    <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5 space-y-3">
      <div class="flex items-center justify-between">
        <h2 class="text-base font-extrabold text-[var(--ink)]">ประธานสภาชุดปัจจุบัน</h2>
        <button type="button" class="goto-view text-xs font-bold text-[var(--primary)]" data-view="roster">ดูโครงสร้าง →</button>
      </div>
      <div class="space-y-2.5">
        ${chairs.map((m, i) => {
          const g = i === 0 ? 'M' : 'W'
          const label = g === 'W' ? 'หญิง' : 'ชาย'
          if (!m) return `<div class="rounded-xl border border-dashed border-[var(--line)] p-3 text-center text-xs text-[var(--muted)]">ยังไม่มีประธานสภา${label}</div>`
          return `
            <div class="flex items-center gap-3 rounded-xl border p-3 ${g === 'W' ? 'bg-[var(--pink-soft)] border-[var(--pink-soft-line)]' : 'bg-[var(--primary-soft)] border-[var(--primary-soft-line)]'}">
              ${studentPhoto(m.students, 'w-12 h-16')}
              <div class="min-w-0 flex-1">
                <p class="text-[0.6875rem] font-bold ${g === 'W' ? 'text-[var(--pink)]' : 'text-[var(--primary)]'}">${esc(m.council_positions?.position_name ?? `ประธานสภานักเรียนฝ่าย${label}`)}</p>
                <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(m.students?.full_name ?? '—')}</p>
                <p class="text-xs text-[var(--muted)]">${esc(m.students?.main_room ?? '')}</p>
              </div>
            </div>`
        }).join('')}
      </div>
    </section>`

  const upcoming = [...(activities || [])].sort((a, b) => new Date(b.activity_date || 0) - new Date(a.activity_date || 0)).slice(0, 4)
  const actsCard = `
    <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5 space-y-3">
      <div class="flex items-center justify-between">
        <h2 class="text-base font-extrabold text-[var(--ink)]">กิจกรรมล่าสุดและใกล้ถึง</h2>
        <button type="button" class="goto-view text-xs font-bold text-[var(--primary)]" data-view="activities">จัดการทั้งหมด →</button>
      </div>
      ${upcoming.length ? `<div class="space-y-1">${upcoming.map(a => `
        <div class="flex items-center justify-between gap-2 py-2 border-b border-[var(--line-soft)] last:border-0">
          <div class="min-w-0">
            <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(a.title)}</p>
            <p class="text-xs text-[var(--muted)]">${a.activity_date ? new Date(a.activity_date).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' }) : 'ยังไม่กำหนดวัน'}${a.location ? ` · ${esc(a.location)}` : ''}</p>
          </div>
          <span class="flex-shrink-0 rounded-full px-2.5 py-0.5 text-[0.625rem] font-bold ${a.status === 'completed' ? 'bg-[var(--ok-soft)] text-[var(--ok)]' : a.status === 'ongoing' ? 'bg-[var(--primary-soft)] text-[var(--primary)]' : 'bg-[var(--surface-2)] text-[var(--muted)]'}">${a.status === 'completed' ? 'เสร็จแล้ว' : a.status === 'ongoing' ? 'กำลังดำเนินการ' : a.status === 'cancelled' ? 'ยกเลิก' : 'ยังไม่จัด'}</span>
        </div>`).join('')}</div>` : '<p class="text-xs text-[var(--muted)] text-center py-6">ยังไม่มีกิจกรรมในวาระนี้</p>'}
    </section>`

  return `
    <div class="space-y-4">
      ${headerCard}
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div class="lg:col-span-7">${queueCard}</div>
        <div class="lg:col-span-5">${quickOpsCard}</div>
      </div>
      ${kpiCard}
      ${pipelineCard}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        ${actsCard}
        ${chairsCard}
      </div>
    </div>`
}
