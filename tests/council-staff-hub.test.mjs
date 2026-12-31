import test from 'node:test'
import assert from 'node:assert/strict'
import {
  STAFF_NAV_GROUPS,
  filterNavItemsByQuery,
  computeStaffActionQueues,
  renderStaffCommandCenter,
  renderStaffElectionHubTabs,
  renderStaffResourceHubTabs,
  computeStaffDutyWatchlist,
  computeStaffSavingsReport,
} from '../js/council-staff-hub.js'
import { buildPreviewState } from '../js/council-role-preview.js'

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

test('computeStaffActionQueues respects admin vs scoped council advisor permissions', () => {
  const adminApps = [
    { id: 1, status: 'pending' },
    { id: 2, status: 'pending' },
    { id: 3, status: 'interview_scheduled' },
    { id: 4, status: 'interviewed' },
  ]
  const docs = [
    { id: 10, position_id: 1, status: 'pending_advisor' },
    { id: 11, position_id: 2, status: 'pending_advisor' },
    { id: 12, position_id: 1, status: 'pending_dept_head' },
    { id: 13, position_id: 1, status: 'pending_director' },
  ]
  const teamProposals = [{ id: 1, status: 'proposed' }, { id: 2, status: 'approved' }]
  const campaignReviews = [{ id: 1, campaign_status: 'pending' }, { id: 2, campaign_status: 'approved' }]

  const adminQueues = computeStaffActionQueues({
    ctx: { role: 'admin', isAdmin: true, isCouncilAdvisor: false },
    adminApps,
    docs,
    teamProposals,
    campaignReviews,
  })
  assert.equal(adminQueues.countsByView.docs, 4)
  assert.equal(adminQueues.countsByView.apps, 2)
  assert.equal(adminQueues.countsByView.interview, 1)
  assert.equal(adminQueues.countsByView.appoint, 1)
  assert.equal(adminQueues.countsByView.chairteam, 1)
  assert.equal(adminQueues.countsByView.candidateAdmin, 1)
  assert.equal(adminQueues.totalPending, 10)

  const advisorQueues = computeStaffActionQueues({
    ctx: { role: 'teacher', isAdmin: false, isCouncilAdvisor: true },
    adminApps,
    docs,
    teamProposals,
    campaignReviews,
    pendingEndorsements: [{ id: 99 }],
    myAdvisorPositionIds: [1],
  })
  assert.equal(advisorQueues.countsByView.docs, 1)
  assert.equal(advisorQueues.countsByView.endorse, 1)
  assert.equal(advisorQueues.totalPending, 8)
})

test('filterNavItemsByQuery matches Thai synonyms and English keywords', () => {
  const items = [
    { id: 'overview', label: 'ศูนย์บัญชาการ', group: 'main' },
    { id: 'dutyTracker', label: 'บันทึกเวรรายวัน', group: 'operations' },
    { id: 'savings', label: 'เงินออมสภา', group: 'operations' },
    { id: 'docs', label: 'งานเอกสารโครงการ', group: 'operations' },
    { id: 'yla', label: '3. กิจกรรม YLA', group: 'recruitment' },
    { id: 'candidateAdmin', label: '4. ศูนย์เลือกตั้งประธาน', group: 'recruitment' },
    { id: 'printCenter', label: 'ศูนย์พิมพ์ใบรายชื่อ', group: 'adminTools' },
    { id: 'settings', label: 'ตั้งค่าระบบ', group: 'adminTools' },
  ]
  assert.equal(Object.keys(STAFF_NAV_GROUPS).length, 4)
  assert.equal(filterNavItemsByQuery(items, '').length, items.length)
  assert.deepEqual(filterNavItemsByQuery(items, 'เวร').map(i => i.id), ['dutyTracker'])
  assert.deepEqual(filterNavItemsByQuery(items, 'ออม').map(i => i.id), ['savings'])
  assert.deepEqual(filterNavItemsByQuery(items, '09').map(i => i.id), ['docs'])
  assert.deepEqual(filterNavItemsByQuery(items, 'kiosk').map(i => i.id), ['candidateAdmin'])
  assert.deepEqual(filterNavItemsByQuery(items, 'yla').map(i => i.id), ['yla'])
  assert.deepEqual(filterNavItemsByQuery(items, 'พิมพ์').map(i => i.id), ['printCenter'])
  assert.deepEqual(filterNavItemsByQuery(items, 'config').map(i => i.id), ['settings'])
})

test('renderStaffCommandCenter and hub tabs render advisor preview queues cleanly', () => {
  const realCtx = {
    role: 'admin',
    isAdmin: true,
    cfg: { council_visible_to_all: 'true' },
    positions: [{ id: 1, position_name: 'ฝ่ายประชาสัมพันธ์' }],
    members: [],
    elections: [],
    officers: [],
  }
  const advisorPreview = buildPreviewState('council_advisor', realCtx, 42)
  const queues = computeStaffActionQueues({
    ctx: advisorPreview.ctx,
    adminApps: advisorPreview.data.adminApps,
    docs: advisorPreview.data.docs,
    teamProposals: advisorPreview.data.teamProposals,
    campaignReviews: advisorPreview.data.campaignReviews,
    myAdvisorPositionIds: advisorPreview.ctx.advisorPositionIds,
  })
  assert.ok(queues.totalPending >= 6)

  const html = renderStaffCommandCenter({
    ctx: advisorPreview.ctx,
    esc,
    studentPhoto: () => '',
    term: { term_label: 'วาระ 2569' },
    actionQueues: queues,
    members: [],
    activities: advisorPreview.data.activities,
    adminApps: advisorPreview.data.adminApps,
    savingsSnapshot: advisorPreview.data.councilSavingsSnapshot,
    advisorDepartmentNames: ['ฝ่ายประชาสัมพันธ์'],
    canUsePreview: true,
    isPreviewActive: true,
  })
  assert.match(html, /ศูนย์งานครูที่ปรึกษาสภานักเรียน/)
  assert.match(html, /ฝ่ายประชาสัมพันธ์/)
  assert.match(html, /เอกสารโครงการรออนุมัติ/)
  assert.match(html, /เส้นทางคัดเลือกและเลือกตั้งประจำวาระ/)

  const electionTabs = renderStaffElectionHubTabs({ activeView: 'candidateAdmin', esc })
  assert.match(electionTabs, /council-election\.html/)
  assert.match(electionTabs, /ผลเลือกตั้ง &amp; ปิดหีบ/)

  const resourceTabs = renderStaffResourceHubTabs({ activeView: 'forms', esc })
  assert.match(resourceTabs, /แบบฟอร์ม 01–30/)
})

test('computeStaffDutyWatchlist classifies risk tiers, splits gender, and sorts highest risk first', () => {
  const members = [
    { id: 1, student_id: 101, students: { full_name: 'ชายปกติ', main_room: 'ม.5/1' }, council_positions: { position_name: 'ฝ่ายกิจกรรม', gender: 'M' } },
    { id: 2, student_id: 102, students: { full_name: 'ชายเกิน20', main_room: 'ม.4/2' }, council_positions: { position_name: 'ฝ่ายวินัย', gender: 'M' } },
    { id: 3, student_id: 103, students: { full_name: 'หญิงเฝ้าระวัง', main_room: 'ม.5/2' }, council_positions: { position_name: 'ฝ่ายสื่อ', gender: 'W' } },
    { id: 4, student_id: 104, students: { full_name: 'หญิงรอข้อมูล', main_room: 'ม.4/1' }, council_positions: { position_name: 'ฝ่ายวิชาการ', gender: 'W' } },
  ]
  const dutyRows = [
    // member 1: 9/10 present -> 10% absent (normal)
    ...Array.from({ length: 10 }, (_, i) => ({ membership_id: 1, duty_date: `2026-12-${String(i + 1).padStart(2, '0')}`, duty_type: 'assembly', status: i === 0 ? 'absent' : 'present' })),
    // member 2: 7/10 present + 1 excused (excluded!) -> 3/10 = 30% absent (agreement)
    ...Array.from({ length: 10 }, (_, i) => ({ membership_id: 2, duty_date: `2026-12-${String(i + 1).padStart(2, '0')}`, duty_type: 'assembly', status: i < 3 ? 'absent' : 'present' })),
    { membership_id: 2, duty_date: '2026-12-20', duty_type: 'dhuhr', status: 'excused' },
    // member 3: 8/10 present -> 20% absent (followup boundary)
    ...Array.from({ length: 10 }, (_, i) => ({ membership_id: 3, duty_date: `2026-12-${String(i + 1).padStart(2, '0')}`, duty_type: 'assembly', status: i < 2 ? 'absent' : 'present' })),
  ]

  const wl = computeStaffDutyWatchlist({ members, dutyRows, activities: [], activityAttendanceMap: {}, countAsr: false, minAttendancePct: 80 })
  assert.equal(wl.counts.agreement, 1)
  assert.equal(wl.counts.followup, 1)
  assert.equal(wl.counts.normal, 1)
  assert.equal(wl.counts.noData, 1)
  assert.equal(wl.byGender.M.agreement, 1)
  assert.equal(wl.byGender.W.followup, 1)
  assert.deepEqual(wl.rows.map(r => r.membershipId), [2, 3, 1, 4])
})

test('computeStaffSavingsReport splits gender, switches historical weeks, and filters missing deposits', () => {
  const ctxMembers = [
    { id: 1, student_id: 101, council_positions: { gender: 'M' } },
    { id: 2, student_id: 102, council_positions: { gender: 'M' } },
    { id: 3, student_id: 103, council_positions: { gender: 'W' } },
  ]
  const snapshot = {
    week_start: '2026-12-28',
    members: [
      { membership_id: 1, student_id: 101, full_name: 'ชายหนึ่ง', student_code: '001', this_week_amount: 20, total_amount: 60 },
      { membership_id: 2, student_id: 102, full_name: 'ชายสอง', student_code: '002', this_week_amount: 0, total_amount: 20 },
      { membership_id: 3, student_id: 103, full_name: 'หญิงหนึ่ง', student_code: '003', this_week_amount: 30, total_amount: 50 },
    ],
    transactions: [
      { id: 1, membership_id: 1, entry_type: 'deposit', amount: 20, deposit_date: '2026-12-29', week_start: '2026-12-28' },
      { id: 2, membership_id: 3, entry_type: 'deposit', amount: 30, deposit_date: '2026-12-29', week_start: '2026-12-28' },
      { id: 3, membership_id: 1, entry_type: 'deposit', amount: 20, deposit_date: '2026-12-22', week_start: '2026-12-21' },
      { id: 4, membership_id: 2, entry_type: 'deposit', amount: 20, deposit_date: '2026-12-22', week_start: '2026-12-21' },
      { id: 5, membership_id: 3, entry_type: 'deposit', amount: 20, deposit_date: '2026-12-22', week_start: '2026-12-21' },
      { id: 6, membership_id: 3, entry_type: 'reversal', amount: 20, deposit_date: '2026-12-22', week_start: '2026-12-21', reversal_of_id: 5 },
    ],
  }

  const cur = computeStaffSavingsReport({ snapshot, ctxMembers, genderFilter: 'M', statusFilter: 'missing' })
  assert.equal(cur.statsByGender.all.weekTotal, 50)
  assert.equal(cur.statsByGender.M.weekTotal, 20)
  assert.equal(cur.statsByGender.W.weekTotal, 30)
  assert.equal(cur.statsByGender.M.missingCount, 1)
  assert.equal(cur.members.length, 1)
  assert.equal(cur.members[0].membership_id, 2)

  const prev = computeStaffSavingsReport({ snapshot, ctxMembers, selectedWeek: '2026-12-21', genderFilter: 'all' })
  assert.equal(prev.isCurrentWeek, false)
  assert.equal(prev.statsByGender.all.weekTotal, 40)
  assert.equal(prev.statsByGender.M.depositedCount, 2)
  assert.equal(prev.statsByGender.W.depositedCount, 0)
})

test('council_advisor preview populates watchlist alerts and multi-week gender-split savings', () => {
  const realCtx = { role: 'admin', isAdmin: true, cfg: {}, positions: [{ id: 1, position_name: 'ฝ่ายประชาสัมพันธ์' }], members: [], elections: [], officers: [] }
  const preview = buildPreviewState('council_advisor', realCtx, 1)
  const wl = computeStaffDutyWatchlist({
    members: preview.ctx.members,
    dutyRows: preview.data.dutyCalendarRecords,
    activities: preview.data.dutyCalendarActivities,
    activityAttendanceMap: preview.data.dutyCalendarActivityAttendance,
  })
  assert.ok(wl.counts.agreement >= 1)
  assert.ok(wl.counts.followup >= 1)
  const sav = computeStaffSavingsReport({ snapshot: preview.data.councilSavingsSnapshot, ctxMembers: preview.ctx.members })
  assert.ok(sav.availableWeeks.length >= 3)
  assert.equal(sav.statsByGender.M.memberCount, 2)
  assert.equal(sav.statsByGender.W.memberCount, 2)
})
