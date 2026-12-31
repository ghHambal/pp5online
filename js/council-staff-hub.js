// Admin & Council Advisor Command Center, 4-group workflow navigation metadata,
// quick menu search helper, live action queue calculator, and unified hub tab bars.

import { councilIcon, computeMandatoryAttendanceSummary } from './council-member-hub.js'

function normalizeStaffGender(raw) {
  if (raw === 'ชาย' || raw === 'M') return 'M'
  if (raw === 'หญิง' || raw === 'W') return 'W'
  return ''
}

function staffDateKey(date) {
  const d = date instanceof Date ? date : new Date(date)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function staffParseDateKey(key) {
  const m = String(key || '').match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (!m) return null
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
  d.setHours(0, 0, 0, 0)
  return Number.isNaN(d.getTime()) ? null : d
}

function staffMondayOfKey(key) {
  const d = staffParseDateKey(key)
  if (!d) return null
  const day = d.getDay()
  const diff = (day === 0 ? -6 : 1) - day
  d.setDate(d.getDate() + diff)
  return staffDateKey(d)
}

function formatWeekRangeTh(weekStartKey) {
  const start = staffParseDateKey(weekStartKey)
  if (!start) return weekStartKey || '—'
  const end = new Date(start.getTime())
  end.setDate(end.getDate() + 6)
  const opts = { day: 'numeric', month: 'short' }
  return `${start.toLocaleDateString('th-TH', opts)} – ${end.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: '2-digit' })}`
}

function summarizeWatchlistCounts(rows) {
  return {
    agreement: rows.filter(r => r.riskLevel === 'agreement').length,
    followup: rows.filter(r => r.riskLevel === 'followup').length,
    normal: rows.filter(r => r.riskLevel === 'normal').length,
    noData: rows.filter(r => r.riskLevel === 'no_data').length,
    total: rows.length,
  }
}

export function computeStaffDutyWatchlist({
  members = [],
  dutyRows = [],
  activities = [],
  activityAttendanceMap = {},
  countAsr = false,
  minAttendancePct = 80,
} = {}) {
  const dutyByMember = new Map()
  for (const row of dutyRows || []) {
    const id = Number(row.membership_id)
    if (!dutyByMember.has(id)) dutyByMember.set(id, [])
    dutyByMember.get(id).push(row)
  }

  const parsedMin = Number(minAttendancePct)
  const effectiveMinPct = Number.isFinite(parsedMin) && parsedMin > 0 && parsedMin <= 100 ? parsedMin : 80
  const maxAbsencePct = Math.max(0, Math.round((100 - effectiveMinPct) * 10) / 10)
  const riskOrder = { agreement: 0, followup: 1, normal: 2, no_data: 3 }

  const rows = (members || []).map(member => {
    const gender = normalizeStaffGender(member.council_positions?.gender || member.students?.gender)
    const memberDutyRows = dutyByMember.get(Number(member.id)) || []
    const eligibleActs = (activities || []).filter(a => !a.gender || normalizeStaffGender(a.gender) === gender)
    const myAttendanceIds = new Set()
    for (const act of eligibleActs) {
      const setOrArr = activityAttendanceMap?.[act.id]
      if (!setOrArr) continue
      const hasStudent = setOrArr instanceof Set
        ? setOrArr.has(member.student_id) || setOrArr.has(Number(member.student_id))
        : Array.isArray(setOrArr) && setOrArr.map(Number).includes(Number(member.student_id))
      if (hasStudent) myAttendanceIds.add(Number(act.id))
    }

    const summary = computeMandatoryAttendanceSummary({
      dailyDutyRows: memberDutyRows,
      activities: eligibleActs,
      myAttendanceIds,
      countAsr,
      minAttendancePct: effectiveMinPct,
    })

    const band = summary.overall.statusBand
    const riskLevel = band === 'over_limit'
      ? 'agreement'
      : band === 'watch'
        ? 'followup'
        : band === 'no_data'
          ? 'no_data'
          : 'normal'

    const countedDutyBuckets = ['assembly', 'dhuhr', ...(countAsr ? ['asr'] : [])]
      .map(k => summary.buckets[k])
    const dutyPresent = countedDutyBuckets.reduce((s, b) => s + b.present, 0)
    const dutyLate = countedDutyBuckets.reduce((s, b) => s + b.late, 0)
    const dutyAbsent = countedDutyBuckets.reduce((s, b) => s + b.absent, 0)
    const dutyExcused = countedDutyBuckets.reduce((s, b) => s + b.excused, 0)
    const dutyTotal = countedDutyBuckets.reduce((s, b) => s + b.total, 0)

    return {
      membershipId: member.id,
      studentId: member.student_id,
      fullName: member.students?.full_name || '—',
      studentCode: member.students?.student_code || '',
      mainRoom: member.students?.main_room || '',
      positionName: member.council_positions?.position_name || 'สมาชิกสภา',
      gender,
      riskLevel,
      attendancePct: summary.overall.attendancePct,
      absencePct: summary.overall.absencePct,
      countedTotal: summary.overall.countedTotal,
      attendedTotal: summary.overall.attended,
      absentTotal: summary.overall.absent,
      dutyPresent,
      dutyLate,
      dutyAbsent,
      dutyExcused,
      dutyTotal,
      actAttended: summary.buckets.activities.attended,
      actTotal: summary.buckets.activities.countedTotal,
    }
  }).sort((a, b) => {
    const rDiff = (riskOrder[a.riskLevel] ?? 9) - (riskOrder[b.riskLevel] ?? 9)
    if (rDiff) return rDiff
    const aAbs = a.absencePct ?? -1
    const bAbs = b.absencePct ?? -1
    if (bAbs !== aAbs) return bAbs - aAbs
    return String(a.fullName).localeCompare(String(b.fullName), 'th')
  })

  return {
    rows,
    counts: summarizeWatchlistCounts(rows),
    byGender: {
      M: summarizeWatchlistCounts(rows.filter(r => r.gender === 'M')),
      W: summarizeWatchlistCounts(rows.filter(r => r.gender === 'W')),
    },
    maxAbsencePct,
    minAttendancePct: effectiveMinPct,
  }
}

const RISK_META = {
  agreement: {
    label: 'เรียกทำข้อตกลง (แบบ 29)',
    shortLabel: 'ขาดเกิน 20%',
    badge: 'bg-[var(--bad-soft)] text-[var(--bad)] border border-[var(--bad-soft-line)]',
    numCls: 'text-[var(--bad)]',
  },
  followup: {
    label: 'เฝ้าระวัง · เรียกติดตาม',
    shortLabel: 'เฝ้าระวัง 15–20%',
    badge: 'bg-[var(--gold-soft)] text-[var(--gold-ink)] border border-[var(--gold-soft-line)]',
    numCls: 'text-[var(--gold-ink)]',
  },
  normal: {
    label: 'ปกติ',
    shortLabel: 'ปกติ',
    badge: 'bg-[var(--ok-soft)] text-[var(--ok)] border border-[var(--ok-soft-line)]',
    numCls: 'text-[var(--ok)]',
  },
  no_data: {
    label: 'ยังไม่มีข้อมูล',
    shortLabel: 'รอข้อมูล',
    badge: 'bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--line)]',
    numCls: 'text-[var(--muted)]',
  },
}

const GENDER_PILL = g => g === 'W'
  ? '<span class="rounded-full bg-[var(--pink-soft)] text-[var(--pink)] px-2 py-0.5 text-[0.625rem] font-bold">สภาหญิง</span>'
  : g === 'M'
    ? '<span class="rounded-full bg-[var(--primary-soft)] text-[var(--primary)] px-2 py-0.5 text-[0.625rem] font-bold">สภาชาย</span>'
    : ''

export function renderStaffWatchlistCard({ watchlist, genderFilter = 'all', esc }) {
  if (!watchlist) return ''
  const filteredRows = genderFilter === 'all'
    ? watchlist.rows
    : watchlist.rows.filter(r => r.gender === genderFilter)
  const counts = summarizeWatchlistCounts(filteredRows)
  const atRisk = filteredRows.filter(r => r.riskLevel === 'agreement' || r.riskLevel === 'followup')

  return `
    <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5 space-y-3.5">
      <div class="flex flex-wrap items-start justify-between gap-2">
        <div class="min-w-0">
          <h2 class="text-base font-extrabold text-[var(--ink)]">ติดตามการปฏิบัติหน้าที่สมาชิก</h2>
          <p class="text-xs text-[var(--muted)] mt-0.5">รวมเวรรายวันและกิจกรรมภาคบังคับ · เกณฑ์ขาดไม่เกิน ${watchlist.maxAbsencePct}% (เกินกำหนดเรียกทำข้อตกลง แบบ 29)</p>
        </div>
        <div class="flex gap-1.5">
          ${[['all', 'ทั้งหมด'], ['M', 'ชาย'], ['W', 'หญิง']].map(([k, lbl]) => `
            <button type="button" class="staff-watchlist-gender-btn min-h-9 px-3 rounded-full text-xs font-bold border transition ${genderFilter === k ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : 'bg-[var(--surface-2)] text-[var(--muted)] border-[var(--line)]'}" data-gender="${k}">${lbl}</button>`).join('')}
        </div>
      </div>

      <div class="grid grid-cols-3 gap-2 text-center">
        <div class="rounded-xl border border-[var(--bad-soft-line)] bg-[var(--bad-soft)] p-2.5">
          <p class="text-xl font-extrabold tabular-nums text-[var(--bad)]">${counts.agreement}</p>
          <p class="text-[0.6875rem] font-bold text-[var(--bad)] leading-tight mt-0.5">ต้องทำข้อตกลง (&gt;${watchlist.maxAbsencePct}%)</p>
        </div>
        <div class="rounded-xl border border-[var(--gold-soft-line)] bg-[var(--gold-soft)] p-2.5">
          <p class="text-xl font-extrabold tabular-nums text-[var(--gold-ink)]">${counts.followup}</p>
          <p class="text-[0.6875rem] font-bold text-[var(--gold-ink)] leading-tight mt-0.5">เฝ้าระวัง (15–${watchlist.maxAbsencePct}%)</p>
        </div>
        <div class="rounded-xl border border-[var(--ok-soft-line)] bg-[var(--ok-soft)] p-2.5">
          <p class="text-xl font-extrabold tabular-nums text-[var(--ok)]">${counts.normal}</p>
          <p class="text-[0.6875rem] font-bold text-[var(--ok)] leading-tight mt-0.5">ปกติ</p>
        </div>
      </div>

      ${atRisk.length ? `
        <div class="space-y-2">
          ${atRisk.slice(0, 6).map(r => {
            const meta = RISK_META[r.riskLevel]
            return `
              <div class="rounded-xl border border-[var(--line-soft)] bg-[var(--surface-2)] p-3 flex flex-wrap items-center justify-between gap-2.5">
                <div class="min-w-0 flex-1">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="text-sm font-bold text-[var(--ink)] truncate">${esc(r.fullName)}</span>
                    ${GENDER_PILL(r.gender)}
                  </div>
                  <p class="text-xs text-[var(--muted)] mt-0.5 truncate">${esc([r.mainRoom, r.positionName].filter(Boolean).join(' · '))}</p>
                  <p class="text-[0.6875rem] text-[var(--muted)] mt-0.5 tabular-nums">เวรขาด ${r.dutyAbsent} ครั้ง · กิจกรรม ${r.actAttended}/${r.actTotal} · เข้าร่วมรวม ${r.attendancePct ?? '—'}%</p>
                </div>
                <div class="flex flex-col items-end gap-1 flex-shrink-0">
                  <span class="text-sm font-extrabold tabular-nums ${meta.numCls}">ขาด ${r.absencePct}%</span>
                  <span class="rounded-full px-2.5 py-0.5 text-[0.625rem] font-bold ${meta.badge}">${meta.label}</span>
                </div>
              </div>`
          }).join('')}
        </div>`
        : counts.total > 0 && counts.noData === counts.total
          ? '<p class="rounded-xl bg-[var(--surface-2)] p-3.5 text-xs text-[var(--muted)] text-center">ยังไม่มีข้อมูลเช็คชื่อเวรหรือกิจกรรมในวาระนี้</p>'
          : `<div class="rounded-xl border border-[var(--ok-soft-line)] bg-[var(--ok-soft)] p-3.5 flex items-center gap-2 text-xs font-bold text-[var(--ok)]">${councilIcon('checkCircle', 'w-4 h-4')}<span>สมาชิกกลุ่มนี้อยู่ในเกณฑ์ปลอดภัย ยังไม่มีผู้ขาดเกิน 15%</span></div>`}

      <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[var(--line-soft)]">
        <button type="button" class="goto-view text-xs font-bold text-[var(--muted)] hover:text-[var(--primary)] min-h-9 inline-flex items-center" data-view="forms">ดูแบบฟอร์ม 29 (ข้อตกลง) →</button>
        <button type="button" data-open-duty-term="1" class="min-h-9 px-3 rounded-xl bg-[var(--primary-soft)] text-[var(--primary)] text-xs font-extrabold inline-flex items-center gap-1">ดูภาพรวมและกรองทั้งหมด ${councilIcon('chevronRight', 'w-4 h-4')}</button>
      </div>
    </section>`
}

export function renderStaffDutyTermOverview({
  watchlist,
  genderFilter = 'all',
  riskFilter = 'all',
  searchQuery = '',
  monthCardsHtml = '',
  asrEvaluationLabel = '',
  esc,
}) {
  const genderRows = genderFilter === 'all'
    ? watchlist.rows
    : watchlist.rows.filter(r => r.gender === genderFilter)
  const counts = summarizeWatchlistCounts(genderRows)
  const q = String(searchQuery || '').trim().toLocaleLowerCase()
  const visibleRows = genderRows.filter(r => {
    if (riskFilter !== 'all' && r.riskLevel !== riskFilter) return false
    if (!q) return true
    return [r.fullName, r.studentCode, r.mainRoom, r.positionName].some(v => String(v || '').toLocaleLowerCase().includes(q))
  })

  const mobileCards = visibleRows.length ? visibleRows.map(r => {
    const meta = RISK_META[r.riskLevel]
    return `
      <article class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface-2)] p-3.5 space-y-2.5">
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5">
              <p class="text-sm font-bold text-[var(--ink)]">${esc(r.fullName)}</p>
              ${GENDER_PILL(r.gender)}
            </div>
            <p class="text-xs text-[var(--muted)] mt-0.5">${esc([r.studentCode, r.mainRoom, r.positionName].filter(Boolean).join(' · '))}</p>
          </div>
          <span class="rounded-full px-2.5 py-0.5 text-[0.625rem] font-bold flex-shrink-0 ${meta.badge}">${meta.shortLabel}</span>
        </div>
        <div class="grid grid-cols-3 gap-2 text-center text-xs tabular-nums">
          <div class="rounded-xl bg-[var(--surface)] p-2">
            <p class="font-extrabold ${meta.numCls}">${r.attendancePct == null ? '—' : `${r.attendancePct}%`}</p>
            <p class="text-[0.625rem] text-[var(--muted)]">เข้าร่วมรวม</p>
          </div>
          <div class="rounded-xl bg-[var(--surface)] p-2">
            <p class="font-extrabold text-[var(--ink)]"><span class="text-[var(--ok)]">${r.dutyPresent}</span>/<span class="text-[var(--gold-ink)]">${r.dutyLate}</span>/<span class="text-[var(--bad)]">${r.dutyAbsent}</span></p>
            <p class="text-[0.625rem] text-[var(--muted)]">เวร ม/ส/ข</p>
          </div>
          <div class="rounded-xl bg-[var(--surface)] p-2">
            <p class="font-extrabold text-[var(--primary)]">${r.actAttended}/${r.actTotal}</p>
            <p class="text-[0.625rem] text-[var(--muted)]">กิจกรรม</p>
          </div>
        </div>
      </article>`
  }).join('') : '<p class="py-8 text-center text-xs text-[var(--muted)]">ไม่พบสมาชิกตามตัวกรองที่เลือก</p>'

  const desktopRows = visibleRows.length ? visibleRows.map((r, idx) => {
    const meta = RISK_META[r.riskLevel]
    return `
      <tr class="border-t border-[var(--line-soft)] hover:bg-[var(--surface-2)]/60">
        <td class="p-2.5 text-center text-[var(--muted)] tabular-nums">${idx + 1}</td>
        <td class="p-2.5">
          <div class="flex flex-wrap items-center gap-1.5">
            <b class="text-[var(--ink)]">${esc(r.fullName)}</b>
            ${GENDER_PILL(r.gender)}
          </div>
          <span class="block text-[10px] text-[var(--muted)]">${esc([r.studentCode, r.mainRoom, r.positionName].filter(Boolean).join(' · '))}</span>
        </td>
        <td class="p-2.5 text-center tabular-nums text-[var(--ok)] font-bold">${r.dutyPresent}</td>
        <td class="p-2.5 text-center tabular-nums text-[var(--gold-ink)] font-bold">${r.dutyLate}</td>
        <td class="p-2.5 text-center tabular-nums text-[var(--bad)] font-bold">${r.dutyAbsent}</td>
        <td class="p-2.5 text-center tabular-nums">${r.actAttended}/${r.actTotal}</td>
        <td class="p-2.5 text-center tabular-nums font-extrabold ${meta.numCls}">${r.attendancePct == null ? '—' : `${r.attendancePct}%`}</td>
        <td class="p-2.5 text-center tabular-nums font-bold ${r.riskLevel === 'agreement' ? 'text-[var(--bad)]' : r.riskLevel === 'followup' ? 'text-[var(--gold-ink)]' : 'text-[var(--muted)]'}">${r.absencePct == null ? '—' : `${r.absencePct}%`}</td>
        <td class="p-2.5 text-right"><span class="inline-block rounded-full px-2.5 py-0.5 text-[0.625rem] font-bold whitespace-nowrap ${meta.badge}">${meta.label}</span></td>
      </tr>`
  }).join('') : '<tr><td colspan="9" class="p-8 text-center text-[var(--muted)]">ไม่พบสมาชิกตามตัวกรองที่เลือก</td></tr>'

  return `
    <section class="space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">${monthCardsHtml || '<p class="text-xs text-[var(--muted)]">ไม่พบช่วงวันที่ของวาระ</p>'}</div>

      <div class="grid grid-cols-3 gap-2 text-center">
        <button type="button" class="duty-term-risk-btn rounded-xl border border-[var(--bad-soft-line)] bg-[var(--bad-soft)] p-3 transition ${riskFilter === 'agreement' ? 'ring-2 ring-[var(--bad)]' : ''}" data-risk="agreement">
          <p class="text-xl font-extrabold tabular-nums text-[var(--bad)]">${counts.agreement}</p>
          <p class="text-[0.6875rem] font-bold text-[var(--bad)] mt-0.5">ต้องทำข้อตกลง (&gt;${watchlist.maxAbsencePct}%)</p>
        </button>
        <button type="button" class="duty-term-risk-btn rounded-xl border border-[var(--gold-soft-line)] bg-[var(--gold-soft)] p-3 transition ${riskFilter === 'followup' ? 'ring-2 ring-[var(--gold)]' : ''}" data-risk="followup">
          <p class="text-xl font-extrabold tabular-nums text-[var(--gold-ink)]">${counts.followup}</p>
          <p class="text-[0.6875rem] font-bold text-[var(--gold-ink)] mt-0.5">เฝ้าระวัง (15–${watchlist.maxAbsencePct}%)</p>
        </button>
        <button type="button" class="duty-term-risk-btn rounded-xl border border-[var(--ok-soft-line)] bg-[var(--ok-soft)] p-3 transition ${riskFilter === 'normal' ? 'ring-2 ring-[var(--ok)]' : ''}" data-risk="normal">
          <p class="text-xl font-extrabold tabular-nums text-[var(--ok)]">${counts.normal}</p>
          <p class="text-[0.6875rem] font-bold text-[var(--ok)] mt-0.5">ปกติ</p>
        </button>
      </div>

      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5">
          ${[['all', 'ทั้งหมด'], ['M', 'สภาชาย'], ['W', 'สภาหญิง']].map(([k, lbl]) => `
            <button type="button" class="duty-term-gender-btn min-h-9 px-3 rounded-full text-xs font-bold border ${genderFilter === k ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--line)]'}" data-gender="${k}">${lbl}</button>`).join('')}
          ${riskFilter !== 'all' ? `<button type="button" class="duty-term-risk-btn min-h-9 px-3 rounded-full text-xs font-bold border border-[var(--line)] bg-[var(--surface-2)] text-[var(--ink-2)]" data-risk="all">ล้างตัวกรองสถานะ ×</button>` : ''}
        </div>
        <input id="duty-term-search" type="search" value="${esc(searchQuery)}" placeholder="ค้นหาชื่อ รหัส ห้อง หรือฝ่าย" class="min-w-0 sm:w-64 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--ink)]" />
      </div>

      <div class="space-y-2.5 md:hidden">${mobileCards}</div>
      <div class="hidden md:block overflow-x-auto rounded-xl border border-[var(--line-soft)]">
        <table class="w-full min-w-[820px] text-xs">
          <thead class="bg-[var(--bg-2)] text-[var(--muted)]">
            <tr>
              <th class="p-2.5">#</th>
              <th class="p-2.5 text-left">สมาชิก</th>
              <th class="p-2.5">เวรมา</th>
              <th class="p-2.5">เวรสาย</th>
              <th class="p-2.5">เวรขาด</th>
              <th class="p-2.5">กิจกรรม</th>
              <th class="p-2.5">เข้าร่วมรวม</th>
              <th class="p-2.5">ขาดรวม</th>
              <th class="p-2.5 text-right">การติดตาม</th>
            </tr>
          </thead>
          <tbody>${desktopRows}</tbody>
        </table>
      </div>
      <p class="text-[0.6875rem] text-[var(--muted)]">เรียงลำดับจากผู้ที่ขาดมากที่สุดขึ้นก่อน · เกณฑ์ขาดไม่เกิน ${watchlist.maxAbsencePct}% · ${esc(asrEvaluationLabel)} ในอัตราประเมิน · ลา/ยกเว้นไม่นำมาคิดในตัวหาร · อ้างอิงแบบฟอร์ม 29 เมื่อต้องการเรียกทำข้อตกลง</p>
    </section>`
}

export function computeStaffSavingsReport({
  snapshot,
  ctxMembers = [],
  selectedWeek = null,
  genderFilter = 'all',
  statusFilter = 'all',
  searchQuery = '',
  termStartDate = null,
} = {}) {
  const genderByMemberId = new Map()
  const genderByStudentId = new Map()
  for (const m of ctxMembers || []) {
    const g = normalizeStaffGender(m.council_positions?.gender || m.students?.gender)
    if (!g) continue
    if (m.id != null) genderByMemberId.set(Number(m.id), g)
    if (m.student_id != null) genderByStudentId.set(Number(m.student_id), g)
  }

  const transactions = Array.isArray(snapshot?.transactions) ? snapshot.transactions : []
  const reversedIds = new Set(
    transactions
      .filter(row => row.entry_type === 'reversal' && row.reversal_of_id != null)
      .map(row => Number(row.reversal_of_id))
  )

  const currentWeek = snapshot?.week_start || staffMondayOfKey(staffDateKey(new Date()))
  const txWeeks = transactions.map(t => t.week_start || staffMondayOfKey(t.deposit_date)).filter(Boolean)
  const earliestCandidates = [
    ...(termStartDate ? [staffMondayOfKey(termStartDate)] : []),
    ...txWeeks,
    currentWeek,
  ].filter(Boolean).sort()
  const earliestWeek = earliestCandidates[0] || currentWeek

  const availableWeeks = []
  const startDate = staffParseDateKey(earliestWeek)
  const endDate = staffParseDateKey(currentWeek)
  if (startDate && endDate && endDate >= startDate) {
    const cursor = new Date(endDate.getTime())
    for (let i = 0; i < 60 && cursor >= startDate; i += 1) {
      availableWeeks.push(staffDateKey(cursor))
      cursor.setDate(cursor.getDate() - 7)
    }
  }
  if (!availableWeeks.includes(currentWeek) && currentWeek) availableWeeks.unshift(currentWeek)
  for (const wk of txWeeks) {
    if (!availableWeeks.includes(wk)) availableWeeks.push(wk)
  }
  availableWeeks.sort((a, b) => b.localeCompare(a))

  const activeWeek = selectedWeek && availableWeeks.includes(selectedWeek) ? selectedWeek : currentWeek
  const activeWeekIndex = availableWeeks.indexOf(activeWeek)
  const isCurrentWeek = activeWeek === currentWeek

  const netByMemberWeek = new Map()
  for (const tx of transactions) {
    const wk = tx.week_start || staffMondayOfKey(tx.deposit_date)
    if (wk !== activeWeek) continue
    const mid = Number(tx.membership_id)
    const signed = tx.entry_type === 'reversal' ? -(Number(tx.amount) || 0) : (Number(tx.amount) || 0)
    netByMemberWeek.set(mid, (netByMemberWeek.get(mid) || 0) + signed)
  }

  const enrichedMembers = (snapshot?.members || []).map(member => {
    const mid = Number(member.membership_id)
    const gender = normalizeStaffGender(member.gender)
      || genderByMemberId.get(mid)
      || genderByStudentId.get(Number(member.student_id))
      || ''
    let weekAmount = netByMemberWeek.has(mid)
      ? Math.round((netByMemberWeek.get(mid) || 0) * 100) / 100
      : (isCurrentWeek ? Number(member.this_week_amount || 0) : 0)
    if (weekAmount < 0) weekAmount = 0
    return {
      ...member,
      gender,
      weekAmount,
      depositedInWeek: weekAmount > 0,
      totalAmount: Number(member.total_amount || 0),
    }
  })

  const buildStats = list => ({
    memberCount: list.length,
    depositedCount: list.filter(m => m.depositedInWeek).length,
    missingCount: list.filter(m => !m.depositedInWeek).length,
    weekTotal: Math.round(list.reduce((s, m) => s + m.weekAmount, 0) * 100) / 100,
    termTotal: Math.round(list.reduce((s, m) => s + m.totalAmount, 0) * 100) / 100,
  })

  const statsByGender = {
    all: buildStats(enrichedMembers),
    M: buildStats(enrichedMembers.filter(m => m.gender === 'M')),
    W: buildStats(enrichedMembers.filter(m => m.gender === 'W')),
  }

  const allGenderMembers = genderFilter === 'all'
    ? enrichedMembers
    : enrichedMembers.filter(m => m.gender === genderFilter)

  const q = String(searchQuery || '').trim().toLocaleLowerCase()
  const filteredMembers = allGenderMembers.filter(m => {
    if (statusFilter === 'missing' && m.depositedInWeek) return false
    if (statusFilter === 'deposited' && !m.depositedInWeek) return false
    if (!q) return true
    return [m.full_name, m.student_code, m.main_room, m.position_name]
      .some(v => String(v ?? '').toLocaleLowerCase().includes(q))
  }).sort((a, b) => {
    if (statusFilter === 'all' && a.depositedInWeek !== b.depositedInWeek) {
      return a.depositedInWeek ? 1 : -1
    }
    return String(a.full_name || '').localeCompare(String(b.full_name || ''), 'th')
  })

  const memberGenderLookup = new Map(enrichedMembers.map(m => [Number(m.membership_id), m.gender]))
  const weekTransactions = transactions.filter(row => {
    const wk = row.week_start || staffMondayOfKey(row.deposit_date)
    if (wk !== activeWeek) return false
    if (genderFilter === 'all') return true
    return (memberGenderLookup.get(Number(row.membership_id)) || '') === genderFilter
  })

  return {
    availableWeeks,
    activeWeek,
    activeWeekIndex,
    isCurrentWeek,
    statsByGender,
    activeStats: statsByGender[genderFilter] || statsByGender.all,
    members: filteredMembers,
    allGenderMembers,
    weekTransactions,
    reversedIds,
  }
}

export function renderStaffSavingsManagerView({
  snapshot,
  report,
  termLabel = '',
  genderFilter = 'all',
  statusFilter = 'all',
  searchQuery = '',
  memberSearch = '',
  selectedMember = null,
  matchingMembers = [],
  today = '',
  busy = false,
  esc,
}) {
  const { statsByGender, activeStats, availableWeeks, activeWeek, activeWeekIndex, isCurrentWeek, members, weekTransactions, reversedIds } = report
  const canPrev = activeWeekIndex >= 0 && activeWeekIndex < availableWeeks.length - 1
  const canNext = activeWeekIndex > 0
  const paymentLabel = method => method === 'cash' ? 'เงินสด' : method === 'transfer' ? 'โอนเงิน' : 'อื่น ๆ'

  const memberCards = members.length ? members.map(m => `
    <article class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface-2)] p-3.5 space-y-2.5">
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-1.5">
            <p class="text-sm font-bold text-[var(--ink)]">${esc(m.full_name)}</p>
            ${GENDER_PILL(m.gender)}
          </div>
          <p class="text-xs text-[var(--muted)] mt-0.5">${esc([m.student_code, m.main_room || 'ไม่ระบุห้อง', m.position_name].filter(Boolean).join(' · '))}</p>
        </div>
        <span class="rounded-full px-2.5 py-0.5 text-[0.625rem] font-bold flex-shrink-0 ${m.depositedInWeek ? 'bg-[var(--ok-soft)] text-[var(--ok)] border border-[var(--ok-soft-line)]' : 'bg-[var(--gold-soft)] text-[var(--gold-ink)] border border-[var(--gold-soft-line)]'}">${m.depositedInWeek ? 'ฝากแล้ว' : 'ยังไม่ฝาก'}</span>
      </div>
      <div class="flex items-center justify-between gap-2 pt-2 border-t border-[var(--line-soft)]">
        <div class="text-xs tabular-nums">
          <span class="text-[var(--muted)]">สัปดาห์นี้:</span> <strong class="${m.depositedInWeek ? 'text-[var(--ok)]' : 'text-[var(--muted)]'}">${formatMoney(m.weekAmount)}</strong>
          <span class="mx-1.5 text-[var(--line)]">|</span>
          <span class="text-[var(--muted)]">สะสม:</span> <strong class="text-[var(--primary)]">${formatMoney(m.totalAmount)}</strong>
        </div>
        <button type="button" data-savings-quick-pick="${m.membership_id}" class="min-h-9 px-3 rounded-xl bg-[var(--primary)] text-white text-xs font-bold flex-shrink-0">บันทึกฝาก</button>
      </div>
    </article>`).join('') : '<p class="py-8 text-center text-xs text-[var(--muted)]">ไม่พบสมาชิกที่ตรงกับตัวกรอง</p>'

  const memberTableRows = members.length ? members.map(m => `
    <tr class="border-t border-[var(--line-soft)] hover:bg-[var(--surface-2)]/60">
      <td class="px-3 py-2.5">
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="font-bold text-[var(--ink)]">${esc(m.full_name)}</span>
          ${GENDER_PILL(m.gender)}
        </div>
        <div class="text-[0.6875rem] text-[var(--muted)]">${esc([m.student_code, m.main_room || 'ไม่ระบุห้อง', m.position_name].filter(Boolean).join(' · '))}</div>
      </td>
      <td class="px-3 py-2.5 text-center"><span class="rounded-full px-2.5 py-0.5 text-[0.625rem] font-bold ${m.depositedInWeek ? 'bg-[var(--ok-soft)] text-[var(--ok)]' : 'bg-[var(--gold-soft)] text-[var(--gold-ink)]'}">${m.depositedInWeek ? 'ฝากแล้ว' : 'ยังไม่ฝาก'}</span></td>
      <td class="px-3 py-2.5 text-right tabular-nums font-bold ${m.depositedInWeek ? 'text-[var(--ok)]' : 'text-[var(--muted)]'}">${formatMoney(m.weekAmount)} บาท</td>
      <td class="px-3 py-2.5 text-right tabular-nums font-extrabold text-[var(--primary)]">${formatMoney(m.totalAmount)} บาท</td>
      <td class="px-3 py-2.5 text-right"><button type="button" data-savings-quick-pick="${m.membership_id}" class="min-h-8 px-3 rounded-lg bg-[var(--primary-soft)] text-[var(--primary)] text-xs font-bold hover:bg-[var(--primary)] hover:text-white transition">บันทึกฝาก</button></td>
    </tr>`).join('') : '<tr><td colspan="5" class="px-3 py-8 text-center text-[var(--muted)]">ไม่พบสมาชิกที่ตรงกับตัวกรอง</td></tr>'

  const txMobileCards = weekTransactions.length ? weekTransactions.slice(0, 80).map(row => {
    const isReversal = row.entry_type === 'reversal'
    const alreadyReversed = reversedIds.has(Number(row.id))
    return `
      <article class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface-2)] p-3.5 flex items-start justify-between gap-3">
        <div class="min-w-0 flex-1 space-y-0.5">
          <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(row.student_name)}</p>
          <p class="text-xs text-[var(--muted)]">${esc(row.deposit_date)} · ${paymentLabel(row.payment_method)}${row.note ? ` · ${esc(row.note)}` : ''}</p>
          <p class="text-[0.6875rem] text-[var(--muted-2)]">บันทึกโดย ${esc(row.recorded_by_name)}</p>
        </div>
        <div class="text-right flex-shrink-0 space-y-1">
          <p class="text-sm font-extrabold tabular-nums ${isReversal ? 'text-[var(--bad)]' : 'text-[var(--ok)]'}">${isReversal ? '−' : '+'}${formatMoney(row.amount)}</p>
          ${!isReversal && !alreadyReversed ? `<button type="button" class="btn-reverse-savings rounded-lg border border-[var(--line)] px-2.5 py-1 text-[0.625rem] font-bold text-[var(--muted)]" data-id="${row.id}">ยกเลิก</button>` : alreadyReversed ? '<span class="block text-[0.625rem] text-[var(--muted-2)]">ยกเลิกแล้ว</span>' : ''}
        </div>
      </article>`
  }).join('') : '<p class="py-8 text-center text-xs text-[var(--muted)]">ยังไม่มีรายการออมในสัปดาห์ที่เลือก</p>'

  const txTableRows = weekTransactions.length ? weekTransactions.slice(0, 80).map(row => {
    const isReversal = row.entry_type === 'reversal'
    const alreadyReversed = reversedIds.has(Number(row.id))
    return `<tr class="border-t border-[var(--line-soft)] align-top"><td class="px-3 py-2.5 whitespace-nowrap">${esc(row.deposit_date)}</td><td class="px-3 py-2.5"><div class="font-semibold">${esc(row.student_name)}</div><div class="text-[0.625rem] text-[var(--muted-2)]">${esc(row.student_code)}</div></td><td class="px-3 py-2.5"><span class="font-bold tabular-nums ${isReversal ? 'text-[var(--bad)]' : 'text-[var(--ok)]'}">${isReversal ? '−' : '+'}${formatMoney(row.amount)} บาท</span><div class="text-[0.625rem] text-[var(--muted-2)]">${paymentLabel(row.payment_method)}${row.note ? ` · ${esc(row.note)}` : ''} · บันทึกโดย ${esc(row.recorded_by_name)}</div></td><td class="px-3 py-2.5 text-right">${!isReversal && !alreadyReversed ? `<button type="button" class="btn-reverse-savings rounded-lg border border-[var(--line)] px-2.5 py-1.5 text-[0.625rem] font-bold text-[var(--muted)] hover:bg-[var(--surface-2)]" data-id="${row.id}">ยกเลิก</button>` : alreadyReversed ? '<span class="text-[0.625rem] text-[var(--muted-2)]">ยกเลิกแล้ว</span>' : ''}</td></tr>`
  }).join('') : '<tr><td colspan="4" class="px-3 py-8 text-center text-[var(--muted)]">ยังไม่มีรายการออมในสัปดาห์ที่เลือก</td></tr>'

  return `
    <div class="space-y-4">
      <header class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 class="text-xl font-extrabold text-[var(--ink)]">เงินออมสภานักเรียน</h2>
          <p class="mt-0.5 text-xs text-[var(--muted)]">${esc(termLabel)} · แยกสภาชาย/หญิง และเลือกดูสถิติย้อนหลังรายสัปดาห์ได้</p>
        </div>
        <div class="flex gap-1.5">
          ${[
            ['all', `ทั้งหมด (${statsByGender.all.memberCount})`],
            ['M', `สภาชาย (${statsByGender.M.memberCount})`],
            ['W', `สภาหญิง (${statsByGender.W.memberCount})`],
          ].map(([g, label]) => `
            <button type="button" class="savings-gender-tab min-h-10 px-3.5 rounded-full text-xs font-extrabold border transition ${genderFilter === g ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--line)]'}" data-gender="${g}">${label}</button>`).join('')}
        </div>
      </header>

      <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-3 flex items-center justify-between gap-2">
        <button type="button" id="savings-week-prev" ${canPrev ? '' : 'disabled'} class="min-h-10 px-3 rounded-xl border border-[var(--line)] text-xs font-bold text-[var(--ink-2)] disabled:opacity-40 flex-shrink-0">‹ สัปดาห์ก่อน</button>
        <div class="min-w-0 flex-1 text-center">
          <select id="savings-week-select" aria-label="เลือกสัปดาห์เงินออม" class="w-full max-w-xs rounded-xl border border-[var(--line)] bg-[var(--surface-2)] px-3 py-2 text-xs font-bold text-[var(--ink)] text-center">
            ${availableWeeks.map((wk, idx) => `<option value="${wk}" ${wk === activeWeek ? 'selected' : ''}>${idx === 0 ? 'สัปดาห์นี้ · ' : 'สัปดาห์ · '}${formatWeekRangeTh(wk)}</option>`).join('')}
          </select>
        </div>
        <button type="button" id="savings-week-next" ${canNext ? '' : 'disabled'} class="min-h-10 px-3 rounded-xl border border-[var(--line)] text-xs font-bold text-[var(--ink-2)] disabled:opacity-40 flex-shrink-0">สัปดาห์ถัดไป ›</button>
      </section>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4">
          <p class="text-xs text-[var(--muted)]">${isCurrentWeek ? 'ยอดออมสัปดาห์นี้' : 'ยอดออมสัปดาห์ที่เลือก'}</p>
          <p class="mt-1 text-2xl font-extrabold tabular-nums text-[var(--primary)]">${formatMoney(activeStats.weekTotal)} <span class="text-xs font-bold text-[var(--muted)]">บาท</span></p>
          <p class="mt-1 text-[0.6875rem] text-[var(--muted)]">${formatWeekRangeTh(activeWeek)}</p>
        </div>
        <div class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4">
          <p class="text-xs text-[var(--muted)]">สถานะการฝากในสัปดาห์นี้</p>
          <p class="mt-1 text-2xl font-extrabold tabular-nums text-[var(--ok)]">${activeStats.depositedCount} <span class="text-sm font-bold text-[var(--muted)]">/ ${activeStats.memberCount} คน</span></p>
          <p class="mt-1 text-[0.6875rem] font-bold ${activeStats.missingCount > 0 ? 'text-[var(--gold-ink)]' : 'text-[var(--ok)]'}">${activeStats.missingCount > 0 ? `ยังไม่ฝาก ${activeStats.missingCount} คน` : 'ฝากครบทุกคนแล้ว'}</p>
        </div>
        <div class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4">
          <p class="text-xs text-[var(--muted)]">ยอดออมสะสมทั้งวาระ</p>
          <p class="mt-1 text-2xl font-extrabold tabular-nums text-[var(--ink)]">${formatMoney(activeStats.termTotal)} <span class="text-xs font-bold text-[var(--muted)]">บาท</span></p>
          <p class="mt-1 text-[0.6875rem] text-[var(--muted)]">${genderFilter === 'all' ? `ชาย ${formatMoney(statsByGender.M.termTotal)} · หญิง ${formatMoney(statsByGender.W.termTotal)}` : genderFilter === 'M' ? 'เฉพาะสภาชาย' : 'เฉพาะสภาหญิง'}</p>
        </div>
      </div>

      <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4">
        <h3 class="mb-3 text-sm font-extrabold text-[var(--ink)]">บันทึกเงินออม</h3>
        <form id="council-savings-form" class="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-6">
          <div class="text-xs font-bold text-[var(--muted)] lg:col-span-2">
            <label for="council-savings-member-search">สมาชิก</label>
            <div class="mt-1 flex gap-2">
              <input id="council-savings-member-search" type="search" autocomplete="off" value="${esc(memberSearch)}" placeholder="ค้นหาชื่อ รหัส ฝ่าย หรือห้อง" class="min-w-0 flex-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--ink)]">
              <button id="council-savings-scan" type="button" class="shrink-0 rounded-xl border border-[var(--primary-soft-line)] bg-[var(--primary-soft)] px-3 py-2 text-xs font-bold text-[var(--primary)] inline-flex items-center gap-1">${councilIcon('qrScan', 'w-4 h-4')} สแกน QR</button>
            </div>
            <input type="hidden" name="membership_id" value="${esc(selectedMember?.membership_id ?? '')}">
            ${selectedMember ? `<div class="mt-2 flex items-center justify-between gap-2 rounded-xl bg-[var(--primary-soft)] border border-[var(--primary-soft-line)] px-3 py-2"><span class="truncate text-xs font-bold text-[var(--primary)]">✓ ${esc(selectedMember.full_name)} · ${esc(selectedMember.student_code)}</span><button id="council-savings-clear-member" type="button" class="shrink-0 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2 py-1 text-[0.625rem] font-bold text-[var(--muted)]">เปลี่ยน</button></div>` : ''}
            ${memberSearch.trim() ? `<div class="mt-1 max-h-56 overflow-y-auto rounded-xl border border-[var(--line)] bg-[var(--surface)] shadow-lg">${matchingMembers.length ? matchingMembers.map(member => `<button type="button" data-savings-select-member="${member.membership_id}" class="block w-full border-b border-[var(--line-soft)] px-3 py-2.5 text-left last:border-0 hover:bg-[var(--surface-2)]"><span class="block truncate text-xs font-bold text-[var(--ink)]">${esc(member.full_name)}</span><span class="mt-0.5 block truncate text-[0.625rem] text-[var(--muted)]">${esc(member.student_code)} · ${esc(member.position_name)} · ${esc(member.main_room ?? 'ไม่ระบุห้อง')}</span></button>`).join('') : '<p class="px-3 py-3 text-xs font-normal text-[var(--muted)]">ไม่พบสมาชิกที่ตรงกับคำค้น</p>'}</div>` : ''}
          </div>
          <label class="text-xs font-bold text-[var(--muted)]">จำนวนเงิน (บาท)<input name="amount" type="number" min="0.01" max="100000" step="0.01" required class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--ink)]" placeholder="เช่น 20"></label>
          <label class="text-xs font-bold text-[var(--muted)]">วันที่รับเงิน<input name="deposit_date" type="date" value="${today}" required class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--ink)]"></label>
          <label class="text-xs font-bold text-[var(--muted)]">วิธีรับ<select name="payment_method" class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--ink)]"><option value="cash">เงินสด</option><option value="transfer">โอนเงิน</option><option value="other">อื่น ๆ</option></select></label>
          <label class="text-xs font-bold text-[var(--muted)] lg:col-span-2">หมายเหตุ (ถ้ามี)<input name="note" maxlength="500" class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--ink)]" placeholder="หมายเหตุหรือเลขอ้างอิง"></label>
          <div class="flex items-end lg:col-span-2"><button type="submit" class="w-full min-h-11 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50" ${busy || !(snapshot.members?.length) ? 'disabled' : ''}>บันทึกรายการออม</button></div>
        </form>
        <p class="mt-2 text-[0.6875rem] text-[var(--muted)]">กดปุ่ม “บันทึกฝาก” ด้านล่างรายชื่อเพื่อดึงชื่อเข้าฟอร์มนี้ได้ทันที · รายการที่บันทึกแล้วแก้ทับไม่ได้ หากผิดให้ยกเลิกแล้วบันทึกใหม่</p>
      </section>

      <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 space-y-3">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1.5">
            ${[
              ['missing', `ยังไม่ฝาก (${activeStats.missingCount})`],
              ['deposited', `ฝากแล้ว (${activeStats.depositedCount})`],
              ['all', `ทั้งหมด (${activeStats.memberCount})`],
            ].map(([k, lbl]) => `
              <button type="button" class="savings-status-tab min-h-9 px-3 rounded-full text-xs font-bold border ${statusFilter === k ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : 'bg-[var(--surface-2)] text-[var(--muted)] border-[var(--line)]'}" data-status="${k}">${lbl}</button>`).join('')}
          </div>
          <input id="council-savings-search" type="search" value="${esc(searchQuery)}" placeholder="ค้นหาชื่อ รหัส ฝ่าย ห้อง" class="min-w-0 sm:w-60 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--ink)]">
        </div>
        <div class="space-y-2 md:hidden">${memberCards}</div>
        <div class="hidden md:block overflow-x-auto rounded-xl border border-[var(--line-soft)]">
          <table class="w-full min-w-[680px] text-xs">
            <thead class="bg-[var(--surface-2)] text-[var(--muted)]">
              <tr><th class="px-3 py-2 text-left">สมาชิก</th><th class="px-3 py-2 text-center">สถานะสัปดาห์นี้</th><th class="px-3 py-2 text-right">สัปดาห์ที่เลือก</th><th class="px-3 py-2 text-right">ยอดสะสม</th><th class="px-3 py-2 text-right">จัดการ</th></tr>
            </thead>
            <tbody>${memberTableRows}</tbody>
          </table>
        </div>
      </section>

      <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h3 class="text-sm font-extrabold text-[var(--ink)]">รายการฝากในสัปดาห์ที่เลือก</h3>
            <p class="text-[0.6875rem] text-[var(--muted)]">${formatWeekRangeTh(activeWeek)} · ${weekTransactions.length} รายการ</p>
          </div>
        </div>
        <div class="space-y-2 md:hidden">${txMobileCards}</div>
        <div class="hidden md:block overflow-x-auto rounded-xl border border-[var(--line-soft)]">
          <table class="w-full min-w-[540px] text-xs">
            <thead class="bg-[var(--surface-2)] text-[var(--muted)]">
              <tr><th class="px-3 py-2 text-left">วันที่</th><th class="px-3 py-2 text-left">สมาชิก</th><th class="px-3 py-2 text-left">รายการ</th><th class="px-3 py-2 text-right">จัดการ</th></tr>
            </thead>
            <tbody>${txTableRows}</tbody>
          </table>
        </div>
      </section>
    </div>`
}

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
  dutyWatchlist = null,
  watchlistGenderFilter = 'all',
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
      ${dutyWatchlist ? renderStaffWatchlistCard({ watchlist: dutyWatchlist, genderFilter: watchlistGenderFilter, esc }) : ''}
      ${kpiCard}
      ${pipelineCard}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        ${actsCard}
        ${chairsCard}
      </div>
    </div>`
}
