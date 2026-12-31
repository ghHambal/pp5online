import test from 'node:test'
import assert from 'node:assert/strict'
import {
  computeMandatoryAttendanceSummary,
  computeMySavingsSummary,
  getPsychologicalFeedback,
} from '../js/council-member-hub.js'
import {
  PREVIEW_ROLE_PRESETS,
  buildPreviewState,
} from '../js/council-role-preview.js'

test('computeMandatoryAttendanceSummary computes all 4 pillars and respects excused and countAsr', () => {
  const dailyDutyRows = [
    { duty_date: '2026-12-31', duty_type: 'assembly', status: 'present' },
    { duty_date: '2026-12-30', duty_type: 'assembly', status: 'late' },
    { duty_date: '2026-12-29', duty_type: 'assembly', status: 'excused' },
    { duty_date: '2026-12-31', duty_type: 'dhuhr', status: 'present' },
    { duty_date: '2026-12-30', duty_type: 'dhuhr', status: 'absent' },
    { duty_date: '2026-12-31', duty_type: 'asr', status: 'absent' },
  ]
  const activities = [
    { id: 1, title: 'ประชุมสภา 1', status: 'completed', counts_for_evaluation: true },
    { id: 2, title: 'ประชุมสภา 2', status: 'ongoing', counts_for_evaluation: true },
    { id: 3, title: 'กิจกรรมอาสา', status: 'completed', counts_for_evaluation: false },
    { id: 4, title: 'แผนงานอนาคต', status: 'planned', counts_for_evaluation: true },
  ]

  const excludedAsr = computeMandatoryAttendanceSummary({
    dailyDutyRows,
    activities,
    myAttendanceIds: new Set([1, 2]),
    countAsr: false,
    minAttendancePct: 80,
    todayDate: '2026-12-31',
  })

  assert.equal(excludedAsr.buckets.assembly.countedTotal, 2)
  assert.equal(excludedAsr.buckets.assembly.attended, 2)
  assert.equal(excludedAsr.buckets.assembly.excused, 1)
  assert.equal(excludedAsr.buckets.dhuhr.countedTotal, 2)
  assert.equal(excludedAsr.buckets.dhuhr.absent, 1)
  assert.equal(excludedAsr.buckets.asr.countsForEvaluation, false)
  assert.equal(excludedAsr.buckets.asr.absent, 1)
  assert.equal(excludedAsr.buckets.activities.countedTotal, 2)
  assert.equal(excludedAsr.buckets.activities.attended, 2)
  // overall = 5 / 6 = 83.3%, absence = 16.7% -> watch band (15-20% absent)
  assert.equal(excludedAsr.overall.countedTotal, 6)
  assert.equal(excludedAsr.overall.attended, 5)
  assert.equal(excludedAsr.overall.attendancePct, 83.3)
  assert.equal(excludedAsr.overall.absencePct, 16.7)
  assert.equal(excludedAsr.overall.isOverLimit, false)
  assert.equal(excludedAsr.overall.statusBand, 'watch')
  assert.equal(excludedAsr.todayRecords.length, 3)

  const includedAsr = computeMandatoryAttendanceSummary({
    dailyDutyRows,
    activities,
    myAttendanceIds: new Set([1, 2]),
    countAsr: true,
    minAttendancePct: 80,
    todayDate: '2026-12-31',
  })
  // overall = 5 / 7 = 71.4%, absence = 28.6% -> over_limit
  assert.equal(includedAsr.overall.countedTotal, 7)
  assert.equal(includedAsr.overall.attendancePct, 71.4)
  assert.equal(includedAsr.overall.absencePct, 28.6)
  assert.equal(includedAsr.overall.isOverLimit, true)
  assert.equal(includedAsr.overall.statusBand, 'over_limit')
})

test('computeMandatoryAttendanceSummary handles exact 20% absence boundary and no_data', () => {
  const exact20 = computeMandatoryAttendanceSummary({
    dailyDutyRows: [
      { duty_date: '2026-12-01', duty_type: 'assembly', status: 'present' },
      { duty_date: '2026-12-02', duty_type: 'assembly', status: 'present' },
      { duty_date: '2026-12-03', duty_type: 'assembly', status: 'present' },
      { duty_date: '2026-12-04', duty_type: 'assembly', status: 'present' },
      { duty_date: '2026-12-05', duty_type: 'assembly', status: 'absent' },
    ],
    minAttendancePct: 80,
  })
  assert.equal(exact20.overall.attendancePct, 80)
  assert.equal(exact20.overall.absencePct, 20)
  assert.equal(exact20.overall.isOverLimit, false)
  assert.equal(exact20.overall.statusBand, 'watch')
  assert.equal(exact20.overall.remainingAbsencesBeforeLimit, 0)

  const over20 = computeMandatoryAttendanceSummary({
    dailyDutyRows: Array.from({ length: 10 }, (_, i) => ({
      duty_date: `2026-12-${String(i + 1).padStart(2, '0')}`,
      duty_type: 'assembly',
      status: i < 3 ? 'absent' : 'present',
    })),
    minAttendancePct: 80,
  })
  assert.equal(over20.overall.absencePct, 30)
  assert.equal(over20.overall.isOverLimit, true)
  assert.equal(over20.overall.statusBand, 'over_limit')

  const empty = computeMandatoryAttendanceSummary({})
  assert.equal(empty.overall.statusBand, 'no_data')
  assert.equal(empty.overall.attendancePct, null)
  assert.equal(empty.overall.remainingAbsencesBeforeLimit, null)
})

test('computeMySavingsSummary calculates member net total, reversals, consistency, and streak', () => {
  const snapshot = {
    my_membership_id: 10,
    is_manager: true,
    week_start: '2026-12-28',
    transactions: [
      { id: 1, membership_id: 10, entry_type: 'deposit', amount: 20, deposit_date: '2026-12-07', week_start: '2026-12-07' },
      { id: 2, membership_id: 10, entry_type: 'deposit', amount: 30, deposit_date: '2026-12-14', week_start: '2026-12-14' },
      { id: 3, membership_id: 10, entry_type: 'reversal', amount: 30, deposit_date: '2026-12-14', week_start: '2026-12-14', reversal_of_id: 2 },
      { id: 4, membership_id: 10, entry_type: 'deposit', amount: 20, deposit_date: '2026-12-21', week_start: '2026-12-21' },
      { id: 5, membership_id: 10, entry_type: 'deposit', amount: 25, deposit_date: '2026-12-28', week_start: '2026-12-28' },
      // other member must be excluded
      { id: 6, membership_id: 99, entry_type: 'deposit', amount: 500, deposit_date: '2026-12-28', week_start: '2026-12-28' },
    ],
  }

  const summary = computeMySavingsSummary({ snapshot, termStartDate: '2026-12-07' })
  assert.equal(summary.myTotalAmount, 65)
  assert.equal(summary.myThisWeekAmount, 25)
  assert.equal(summary.depositedThisWeek, true)
  assert.equal(summary.depositedWeeksCount, 3)
  assert.equal(summary.totalElapsedWeeks, 4)
  assert.equal(summary.weeklyConsistencyPct, 75)
  assert.equal(summary.streakWeeks, 2)
  assert.equal(summary.activeDepositCount, 3)
  assert.equal(summary.myTransactions.length, 5)
})

test('getPsychologicalFeedback produces tailored non-empty Thai messages for every band', () => {
  const bands = [
    { statusBand: 'no_data', attendancePct: null, absencePct: null, maxAbsencePct: 20, minAttendancePct: 80 },
    { statusBand: 'excellent', attendancePct: 97, absencePct: 3, maxAbsencePct: 20, minAttendancePct: 80 },
    { statusBand: 'safe', attendancePct: 88, absencePct: 12, maxAbsencePct: 20, minAttendancePct: 80, remainingAbsencesBeforeLimit: 1 },
    { statusBand: 'watch', attendancePct: 82, absencePct: 18, maxAbsencePct: 20, minAttendancePct: 80, remainingAbsencesBeforeLimit: 0 },
    { statusBand: 'over_limit', attendancePct: 70, absencePct: 30, maxAbsencePct: 20, minAttendancePct: 80, remainingAbsencesBeforeLimit: 0 },
  ]
  const headlines = new Set()
  for (const overall of bands) {
    const fb = getPsychologicalFeedback({
      overall,
      savings: { depositedThisWeek: true, myThisWeekAmount: 20, myTotalAmount: 100, streakWeeks: 3 },
    })
    assert.ok(fb.attendance.headline.length > 0)
    assert.ok(fb.attendance.message.length > 0)
    assert.ok(fb.savings.headline.length > 0)
    headlines.add(fb.attendance.headline)
  }
  assert.equal(headlines.size, 5)

  const pendingSavings = getPsychologicalFeedback({
    overall: bands[1],
    savings: { depositedThisWeek: false, myThisWeekAmount: 0, myTotalAmount: 60, streakWeeks: 2 },
  })
  assert.equal(pendingSavings.savings.tone, 'gold')
  assert.match(pendingSavings.savings.message, /2 สัปดาห์/)
})

test('buildPreviewState builds valid isolated presets for all 6 roles without mutating realCtx', () => {
  const realCtx = {
    role: 'admin',
    isAdmin: true,
    cfg: { council_min_attendance_pct: '80' },
    positions: [],
    members: [],
    elections: [],
    officers: [],
  }
  const realCtxSnapshot = JSON.stringify(realCtx)
  assert.equal(PREVIEW_ROLE_PRESETS.length, 6)

  for (const preset of PREVIEW_ROLE_PRESETS) {
    const built = buildPreviewState(preset.key, realCtx, 42)
    assert.ok(built && built.ctx && built.data, `preset ${preset.key} should build state`)
  }
  assert.equal(buildPreviewState('unknown_role', realCtx, 42), null)
  assert.equal(JSON.stringify(realCtx), realCtxSnapshot)

  const mSafe = buildPreviewState('member_m_safe', realCtx, 42)
  const mSafeAtt = computeMandatoryAttendanceSummary({
    dailyDutyRows: mSafe.data.myDailyDutyOverview.records,
    activities: mSafe.data.mySummaryData.activities,
    myAttendanceIds: new Set(mSafe.data.mySummaryData.myAttendance.map(r => r.activity_id)),
    countAsr: false,
    minAttendancePct: 80,
  })
  const mSafeSav = computeMySavingsSummary({ snapshot: mSafe.data.councilSavingsSnapshot })
  assert.equal(mSafe.ctx.membership[0].council_positions.gender, 'M')
  assert.equal(mSafeAtt.overall.isOverLimit, false)
  assert.ok(['safe', 'excellent'].includes(mSafeAtt.overall.statusBand))
  assert.equal(mSafeSav.depositedThisWeek, true)

  const wWatch = buildPreviewState('member_w_watch', realCtx, 42)
  const wWatchAtt = computeMandatoryAttendanceSummary({
    dailyDutyRows: wWatch.data.myDailyDutyOverview.records,
    activities: wWatch.data.mySummaryData.activities,
    myAttendanceIds: new Set(wWatch.data.mySummaryData.myAttendance.map(r => r.activity_id)),
    countAsr: false,
    minAttendancePct: 80,
  })
  assert.equal(wWatch.ctx.membership[0].council_positions.gender, 'W')
  assert.equal(wWatchAtt.overall.statusBand, 'watch')
  assert.equal(wWatchAtt.overall.isOverLimit, false)

  const over20 = buildPreviewState('member_over20', realCtx, 42)
  const over20Att = computeMandatoryAttendanceSummary({
    dailyDutyRows: over20.data.myDailyDutyOverview.records,
    activities: over20.data.mySummaryData.activities,
    myAttendanceIds: new Set(over20.data.mySummaryData.myAttendance.map(r => r.activity_id)),
    countAsr: false,
    minAttendancePct: 80,
  })
  assert.equal(over20Att.overall.statusBand, 'over_limit')
  assert.equal(over20Att.overall.isOverLimit, true)

  const general = buildPreviewState('student_general', realCtx, 42)
  assert.equal(general.ctx.membership.length, 0)
  assert.equal(general.ctx.isAdmin, false)

  const advisor = buildPreviewState('council_advisor', realCtx, 42)
  assert.equal(advisor.ctx.role, 'teacher')
  assert.equal(advisor.ctx.isCouncilAdvisor, true)
  assert.equal(advisor.ctx.isAdmin, false)
})
