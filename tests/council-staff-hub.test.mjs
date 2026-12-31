import test from 'node:test'
import assert from 'node:assert/strict'
import {
  STAFF_NAV_GROUPS,
  filterNavItemsByQuery,
  computeStaffActionQueues,
  renderStaffCommandCenter,
  renderStaffElectionHubTabs,
  renderStaffResourceHubTabs,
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
