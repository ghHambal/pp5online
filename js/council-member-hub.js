// Member Hub analytics, psychological feedback copy, crisp SVG icon set,
// SVG donut/bar charts, and mobile-first views for Student Council members.

const DAY_NAMES_TH = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์']

export const DUTY_TYPE_LABELS = {
  assembly: 'กิจกรรมเข้าแถว',
  dhuhr: 'เวรละหมาดดุฮรี',
  asr: 'เวรละหมาดอัศรี',
}

export const DUTY_STATUS_META = {
  present: { label: 'มา', cls: 'bg-[var(--ok-soft)] text-[var(--ok)] border-[var(--ok-soft-line)]' },
  late: { label: 'สาย', cls: 'bg-[var(--gold-soft)] text-[var(--gold-ink)] border-[var(--gold-soft-line)]' },
  absent: { label: 'ขาด', cls: 'bg-[var(--bad-soft)] text-[var(--bad)] border-[var(--bad-soft-line)]' },
  excused: { label: 'ลา', cls: 'bg-[var(--surface-2)] text-[var(--muted)] border-[var(--line)]' },
}

export const COUNCIL_SVG_ICONS = {
  home: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5"/><path d="M9.5 21v-6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/>',
  bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  compass: '<circle cx="12" cy="12" r="9"/><polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"/>',
  qrScan: '<path d="M4 8V6a2 2 0 0 1 2-2h2"/><path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M20 16v2a2 2 0 0 1-2 2h-2"/><path d="M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M4 12h16"/>',
  qrCard: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2z"/><path d="M18 14h2v2h-2z"/><path d="M14 18h2v2h-2z"/><path d="M18 18h2v2h-2z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4"/><path d="M8 3v4"/><path d="M3 10h18"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v2H5a2 2 0 0 0-2 2z"/><path d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2H5a2 2 0 0 1-2-2"/><circle cx="16.5" cy="13.5" r="1"/>',
  award: '<circle cx="12" cy="8.5" r="5"/><path d="M8.5 12.5 7 21l5-2.5L17 21l-1.5-8.5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  vote: '<path d="M9 12l2 2 4-4"/><path d="M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7z"/><path d="M2 19h20"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V6H9V4.5z"/><path d="M9 11h6"/><path d="M9 15h4"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  chevronRight: '<path d="M9 18l6-6-6-6"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.2l2.3 2.3 4.7-4.8"/>',
  alertTriangle: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  flame: '<path d="M12 22c4.4 0 7-2.9 7-7 0-4.2-3.5-7.4-5.4-10.3-.3-.4-.9-.3-1 .2-.4 1.9-1.2 3.4-2.4 4.3-.2-1.4-.7-2.6-1.5-3.6-.3-.4-.9-.3-1 .2C6.4 9.5 5 12.1 5 15c0 4.1 2.6 7 7 7z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" stroke="none"/>',
  arrowLeft: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  refresh: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
}

export function councilIcon(name, className = 'w-5 h-5') {
  const path = COUNCIL_SVG_ICONS[name] || COUNCIL_SVG_ICONS.compass
  return `<svg class="${className} flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`
}

function toLocalDateKey(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function parseDateKey(dateKey) {
  const match = String(dateKey || '').match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (!match) return null
  const d = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  d.setHours(0, 0, 0, 0)
  return Number.isNaN(d.getTime()) ? null : d
}

function mondayOfDateKey(dateKey) {
  const d = parseDateKey(dateKey)
  if (!d) return null
  const day = d.getDay()
  const diff = (day === 0 ? -6 : 1) - day
  d.setDate(d.getDate() + diff)
  return toLocalDateKey(d)
}

function round1(value) {
  return Math.round(value * 10) / 10
}

function formatMoney(value) {
  return Number(value || 0).toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function formatThaiDate(dateKey, opts = { day: 'numeric', month: 'short' }) {
  const d = parseDateKey(dateKey)
  if (!d) return dateKey || '—'
  return d.toLocaleDateString('th-TH', opts)
}

function finalizeBucket({ key, label, total, present = 0, late = 0, absent = 0, excused = 0, attended, countsForEvaluation, maxAbsencePct }) {
  const countedTotal = Math.max(0, total - excused)
  const effectiveAttended = attended != null ? attended : (present + late)
  const attendancePct = countedTotal > 0 ? round1((effectiveAttended / countedTotal) * 100) : null
  const absencePct = attendancePct != null ? round1(Math.max(0, 100 - attendancePct)) : null
  const isOverLimit = absencePct != null && absencePct > maxAbsencePct
  return {
    key,
    label,
    total,
    present,
    late,
    absent,
    excused,
    countedTotal,
    attended: effectiveAttended,
    attendancePct,
    absencePct,
    countsForEvaluation: Boolean(countsForEvaluation),
    isOverLimit,
  }
}

export function computeMandatoryAttendanceSummary({
  dailyDutyRows = [],
  activities = [],
  myAttendanceIds = new Set(),
  countAsr = false,
  minAttendancePct = 80,
  todayDate = null,
} = {}) {
  const parsedMin = Number(minAttendancePct)
  const effectiveMinPct = Number.isFinite(parsedMin) && parsedMin > 0 && parsedMin <= 100 ? parsedMin : 80
  const maxAbsencePct = Math.max(0, round1(100 - effectiveMinPct))
  const attendedSet = myAttendanceIds instanceof Set
    ? new Set([...myAttendanceIds].map(Number))
    : new Set((Array.isArray(myAttendanceIds) ? myAttendanceIds : []).map(Number))

  const rawDuty = {
    assembly: { total: 0, present: 0, late: 0, absent: 0, excused: 0 },
    dhuhr: { total: 0, present: 0, late: 0, absent: 0, excused: 0 },
    asr: { total: 0, present: 0, late: 0, absent: 0, excused: 0 },
  }

  const todayKey = todayDate || toLocalDateKey(new Date())
  const todayRecords = []

  for (const row of dailyDutyRows || []) {
    const type = row?.duty_type
    if (!rawDuty[type]) continue
    rawDuty[type].total += 1
    if (row.status === 'present') rawDuty[type].present += 1
    else if (row.status === 'late') rawDuty[type].late += 1
    else if (row.status === 'absent') rawDuty[type].absent += 1
    else if (row.status === 'excused') rawDuty[type].excused += 1
    if (String(row.duty_date || '').slice(0, 10) === todayKey) todayRecords.push(row)
  }

  const mandatoryActivities = (activities || []).filter(a =>
    a && Boolean(a.counts_for_evaluation) && ['ongoing', 'completed'].includes(a.status)
  )
  const actAttended = mandatoryActivities.filter(a => attendedSet.has(Number(a.id))).length
  const actAbsent = Math.max(0, mandatoryActivities.length - actAttended)

  const buckets = {
    assembly: finalizeBucket({
      key: 'assembly',
      label: DUTY_TYPE_LABELS.assembly,
      ...rawDuty.assembly,
      countsForEvaluation: true,
      maxAbsencePct,
    }),
    dhuhr: finalizeBucket({
      key: 'dhuhr',
      label: DUTY_TYPE_LABELS.dhuhr,
      ...rawDuty.dhuhr,
      countsForEvaluation: true,
      maxAbsencePct,
    }),
    asr: finalizeBucket({
      key: 'asr',
      label: DUTY_TYPE_LABELS.asr,
      ...rawDuty.asr,
      countsForEvaluation: Boolean(countAsr),
      maxAbsencePct,
    }),
    activities: finalizeBucket({
      key: 'activities',
      label: 'กิจกรรมและการประชุม',
      total: mandatoryActivities.length,
      present: actAttended,
      late: 0,
      absent: actAbsent,
      excused: 0,
      attended: actAttended,
      countsForEvaluation: true,
      maxAbsencePct,
    }),
  }

  const countedBuckets = Object.values(buckets).filter(b => b.countsForEvaluation)
  const countedTotal = countedBuckets.reduce((sum, b) => sum + b.countedTotal, 0)
  const attended = countedBuckets.reduce((sum, b) => sum + b.attended, 0)
  const absent = countedBuckets.reduce((sum, b) => sum + b.absent, 0)
  const excused = ['assembly', 'dhuhr', 'asr']
    .filter(k => buckets[k].countsForEvaluation)
    .reduce((sum, k) => sum + buckets[k].excused, 0)

  const attendancePct = countedTotal > 0 ? round1((attended / countedTotal) * 100) : null
  const absencePct = attendancePct != null ? round1(Math.max(0, 100 - attendancePct)) : null
  const isOverLimit = absencePct != null && absencePct > maxAbsencePct

  let statusBand = 'no_data'
  if (countedTotal > 0) {
    if (isOverLimit) statusBand = 'over_limit'
    else if (absencePct >= Math.max(0, maxAbsencePct - 5)) statusBand = 'watch'
    else if (attendancePct >= 95) statusBand = 'excellent'
    else statusBand = 'safe'
  }

  const remainingAbsencesBeforeLimit = countedTotal > 0
    ? Math.max(0, Math.floor((maxAbsencePct / 100) * countedTotal) - absent)
    : null

  return {
    overall: {
      countedTotal,
      attended,
      absent,
      excused,
      attendancePct,
      absencePct,
      minAttendancePct: effectiveMinPct,
      maxAbsencePct,
      isOverLimit,
      statusBand,
      remainingAbsencesBeforeLimit,
    },
    buckets,
    todayRecords,
  }
}

export function computeMySavingsSummary({ snapshot, termStartDate = null, todayDate = null } = {}) {
  const allTx = Array.isArray(snapshot?.transactions) ? snapshot.transactions : []
  const myMembershipId = snapshot?.my_membership_id
  const myTransactions = myMembershipId != null
    ? allTx.filter(t => Number(t.membership_id) === Number(myMembershipId))
    : (!snapshot?.is_manager ? allTx : [])

  const reversedIds = new Set(
    myTransactions
      .filter(t => t.entry_type === 'reversal' && t.reversal_of_id != null)
      .map(t => Number(t.reversal_of_id))
  )

  const currentWeekKey = snapshot?.week_start || mondayOfDateKey(todayDate || toLocalDateKey(new Date()))
  const netByWeek = new Map()
  let myTotalAmount = 0
  let myThisWeekAmount = 0
  let activeDepositCount = 0

  for (const tx of myTransactions) {
    const amount = Number(tx.amount) || 0
    const signed = tx.entry_type === 'reversal' ? -amount : amount
    myTotalAmount += signed
    const weekKey = tx.week_start || mondayOfDateKey(tx.deposit_date)
    if (weekKey) {
      netByWeek.set(weekKey, (netByWeek.get(weekKey) || 0) + signed)
      if (weekKey === currentWeekKey) myThisWeekAmount += signed
    }
    if (tx.entry_type === 'deposit' && !reversedIds.has(Number(tx.id))) {
      activeDepositCount += 1
    }
  }

  myTotalAmount = Math.round(myTotalAmount * 100) / 100
  myThisWeekAmount = Math.round(myThisWeekAmount * 100) / 100
  const depositedThisWeek = myThisWeekAmount > 0

  const positiveWeeks = [...netByWeek.entries()].filter(([, net]) => net > 0).map(([wk]) => wk).sort()
  const depositedWeeksCount = positiveWeeks.length

  const startCandidates = []
  const termMonday = termStartDate ? mondayOfDateKey(termStartDate) : null
  if (termMonday) startCandidates.push(termMonday)
  if (positiveWeeks.length) startCandidates.push(positiveWeeks[0])
  const earliestMonday = startCandidates.sort()[0] || currentWeekKey

  let totalElapsedWeeks = 1
  const startDateObj = parseDateKey(earliestMonday)
  const endDateObj = parseDateKey(currentWeekKey)
  if (startDateObj && endDateObj && endDateObj >= startDateObj) {
    totalElapsedWeeks = Math.floor((endDateObj.getTime() - startDateObj.getTime()) / (7 * 86400000)) + 1
  }
  totalElapsedWeeks = Math.max(1, depositedWeeksCount, totalElapsedWeeks)
  const weeklyConsistencyPct = Math.min(100, Math.round((depositedWeeksCount / totalElapsedWeeks) * 100))

  // Streak: count consecutive weeks with net deposit > 0 going backwards from current week (or previous week if pending this week)
  let streakWeeks = 0
  if (endDateObj) {
    const cursor = new Date(endDateObj.getTime())
    if (!depositedThisWeek) cursor.setDate(cursor.getDate() - 7)
    for (let i = 0; i < 200; i += 1) {
      const wk = toLocalDateKey(cursor)
      if ((netByWeek.get(wk) || 0) > 0) {
        streakWeeks += 1
        cursor.setDate(cursor.getDate() - 7)
      } else {
        break
      }
    }
  }

  return {
    myTotalAmount,
    myThisWeekAmount,
    depositedThisWeek,
    depositedWeeksCount,
    totalElapsedWeeks,
    weeklyConsistencyPct,
    streakWeeks,
    activeDepositCount,
    myTransactions,
    reversedIds,
    currentWeekKey,
  }
}

export function getPsychologicalFeedback({ overall, savings, pendingTasksCount = 0, unackedAnnouncementsCount = 0 } = {}) {
  const maxAbs = overall?.maxAbsencePct ?? 20
  const minAtt = overall?.minAttendancePct ?? 80
  const absPct = overall?.absencePct
  const attPct = overall?.attendancePct
  const rem = overall?.remainingAbsencesBeforeLimit

  let attendance
  switch (overall?.statusBand) {
    case 'excellent':
      attendance = {
        badge: 'ดีเยี่ยม',
        tone: 'ok',
        headline: 'สุดยอด! คุณคือแบบอย่างความรับผิดชอบของสภา',
        message: `เข้าร่วมแล้ว ${attPct}% (ขาดเพียง ${absPct}% จากเพดาน ${maxAbs}%) ความสม่ำเสมอของคุณสร้างพลังบวกให้ทีมมาก รักษามาตรฐานนี้ต่อไปนะ`,
        actionHint: pendingTasksCount > 0 || unackedAnnouncementsCount > 0
          ? `ยังมีภารกิจเล็กๆ รอจัดการอีก ${pendingTasksCount + unackedAnnouncementsCount} รายการ`
          : 'พร้อมลุยภารกิจวันนี้ได้อย่างมั่นใจ',
      }
      break
    case 'safe':
      attendance = {
        badge: 'อยู่ในเกณฑ์ปลอดภัย',
        tone: 'primary',
        headline: 'ทำได้ดีมาก รักษาจังหวะนี้ไว้เลย',
        message: `ตอนนี้เข้าร่วม ${attPct}% และขาดอยู่ ${absPct}% (ผ่านเกณฑ์ขั้นต่ำ ${minAtt}%) ทุกครั้งที่คุณมาสแกนเช็คอินคือการดูแลเพื่อนร่วมทีมและบทบาทของตัวเอง`,
        actionHint: rem != null && rem > 0
          ? `หากวางแผนล่วงหน้า คุณยังมีระยะปลอดภัยก่อนแตะเพดานขาด ${maxAbs}%`
          : 'อย่าลืมเช็คอินภารกิจรอบถัดไปอย่างต่อเนื่อง',
      }
      break
    case 'watch':
      attendance = {
        badge: `เฝ้าระวังใกล้เกิน ${maxAbs}%`,
        tone: 'gold',
        headline: `อีกนิดเดียวจะแตะเพดานขาด ${maxAbs}% แล้ว`,
        message: rem != null && rem <= 0
          ? `ตอนนี้ขาดสะสม ${absPct}% — ครั้งถัดไปไม่ควรขาดเพิ่มเพื่อให้ยังอยู่ในเกณฑ์ ${minAtt}% คุณกลับมาคุมจังหวะได้แน่นอน แค่เช็กอินรอบถัดไปให้ครบ`
          : `ตอนนี้ขาดสะสม ${absPct}% (เหลือโอกาสขาดอีกเพียง ${rem} ครั้งก่อนเกิน ${maxAbs}%) ค่อยๆ โฟกัสทีละรอบ เช็กอินครั้งหน้าให้ครบเพื่อเพิ่มพื้นที่ปลอดภัยกันนะ`,
        actionHint: 'หากมีเหตุจำเป็นหรือติดภารกิจ แจ้งลาและพูดคุยกับหัวหน้าฝ่ายล่วงหน้าได้เสมอ',
      }
      break
    case 'over_limit':
      attendance = {
        badge: `ขาดเกิน ${maxAbs}%`,
        tone: 'bad',
        headline: 'ตอนนี้ขาดเกินเกณฑ์แล้ว แต่ยังดึงคะแนนกลับขึ้นมาได้',
        message: `อัตราขาดสะสมอยู่ที่ ${absPct}% (เกินเพดาน ${maxAbs}%) ไม่ต้องกังวลจนท้อ ทุกการเข้าร่วมต่อจากนี้จะช่วยดึงเปอร์เซ็นต์ของคุณให้ดีขึ้นทันที ลองเริ่มจากเช็กอินรอบถัดไปให้ตรงเวลา`,
        actionHint: 'แนะนำให้ทักพูดคุยกับครูที่ปรึกษาหรือหัวหน้าฝ่ายเพื่อวางแผนปรับสมดุลงานด้วยกัน',
      }
      break
    default:
      attendance = {
        badge: 'เพิ่งเริ่มต้น',
        tone: 'primary',
        headline: 'ยินดีต้อนรับสู่ฮับสภานักเรียนของวาระนี้',
        message: `ยังไม่มีข้อมูลเช็กชื่อภาคบังคับที่นับผล เริ่มต้นสแกนเช็กอินครั้งแรกวันนี้เพื่อสะสมสถิติและดูแลเป้าหมายการเข้าร่วมไม่น้อยกว่า ${minAtt}% ไปด้วยกัน`,
        actionHint: 'กดปุ่ม “สแกนเช็คอิน” เมื่อถึงเวลาเข้าแถว ละหมาด หรือประชุม',
      }
      break
  }

  let savingsFeedback
  if (savings?.depositedThisWeek) {
    const streakText = savings.streakWeeks >= 2 ? ` ต่อเนื่อง ${savings.streakWeeks} สัปดาห์แล้ว` : ''
    savingsFeedback = {
      badge: 'ออมสัปดาห์นี้แล้ว',
      tone: 'ok',
      headline: `วินัยการออมเยี่ยมมาก${streakText}`,
      message: `สัปดาห์นี้คุณฝากเพิ่ม ${formatMoney(savings.myThisWeekAmount)} บาท รวมสะสม ${formatMoney(savings.myTotalAmount)} บาท เงินออมเล็กๆ ที่ทำสม่ำเสมอจะกลายเป็นพลังใหญ่ในวันข้างหน้า`,
    }
  } else if ((savings?.myTotalAmount ?? 0) > 0) {
    savingsFeedback = {
      badge: 'รอฝากสัปดาห์นี้',
      tone: 'gold',
      headline: 'สัปดาห์นี้ยังไม่มียอดฝากออม',
      message: savings.streakWeeks >= 1
        ? `คุณมียอดออมต่อเนื่อง ${savings.streakWeeks} สัปดาห์แล้ว ลองแวะฝากกับเหรัญญิกสัปดาห์นี้เพื่อรักษาสถิติและยอดสะสม ${formatMoney(savings.myTotalAmount)} บาทให้โตต่อ`
        : `ยอดสะสมของคุณอยู่ที่ ${formatMoney(savings.myTotalAmount)} บาท เริ่มต้นฝากสัปดาห์นี้ใหม่ได้ทุกเมื่อ ไม่มีคำว่าสายสำหรับการสร้างวินัยการเงิน`,
    }
  } else {
    savingsFeedback = {
      badge: 'เริ่มออมสัปดาห์แรก',
      tone: 'primary',
      headline: 'ชวนเริ่มต้นฝากเงินออมสัปดาห์นี้',
      message: 'แม้จำนวนไม่มากแต่ความสม่ำเสมอสำคัญที่สุด แวะฝากเงินออมกับเหรัญญิกสภาแล้วกลับมาดูสถิติและยอดสะสมเติบโตที่นี่ได้เลย',
    }
  }

  return { attendance, savings: savingsFeedback }
}

const TONE_STYLES = {
  ok: {
    stroke: 'var(--ok)',
    text: 'text-[var(--ok)]',
    badge: 'bg-[var(--ok-soft)] text-[var(--ok)] border border-[var(--ok-soft-line)]',
    callout: 'bg-[var(--ok-soft)] border-[var(--ok-soft-line)]',
    icon: 'checkCircle',
  },
  primary: {
    stroke: 'var(--primary)',
    text: 'text-[var(--primary)]',
    badge: 'bg-[var(--primary-soft)] text-[var(--primary)] border border-[var(--primary-soft-line)]',
    callout: 'bg-[var(--primary-soft)] border-[var(--primary-soft-line)]',
    icon: 'checkCircle',
  },
  gold: {
    stroke: 'var(--gold)',
    text: 'text-[var(--gold-ink)]',
    badge: 'bg-[var(--gold-soft)] text-[var(--gold-ink)] border border-[var(--gold-soft-line)]',
    callout: 'bg-[var(--gold-soft)] border-[var(--gold-soft-line)]',
    icon: 'alertTriangle',
  },
  bad: {
    stroke: 'var(--bad)',
    text: 'text-[var(--bad)]',
    badge: 'bg-[var(--bad-soft)] text-[var(--bad)] border border-[var(--bad-soft-line)]',
    callout: 'bg-[var(--bad-soft)] border-[var(--bad-soft-line)]',
    icon: 'alertTriangle',
  },
}

export function renderDonutChartSvg({
  pct = null,
  tone = 'primary',
  size = 108,
  strokeWidth = 10,
  centerText = '—',
  subText = '',
  ariaLabel = 'กราฟเปอร์เซ็นต์',
} = {}) {
  const safePct = pct == null ? 0 : Math.max(0, Math.min(100, Number(pct)))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - safePct / 100)
  const style = TONE_STYLES[tone] || TONE_STYLES.primary
  const fontSize = size >= 96 ? 22 : 16
  const subFontSize = size >= 96 ? 10 : 9
  return `
    <div class="relative inline-flex items-center justify-center flex-shrink-0" style="width:${size}px;height:${size}px" role="img" aria-label="${ariaLabel}">
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="-rotate-90">
        <circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke="var(--bg-2)" stroke-width="${strokeWidth}"></circle>
        ${pct != null ? `<circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke="${style.stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-dasharray="${circumference.toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}" class="transition-all duration-500"></circle>` : ''}
      </svg>
      <div class="absolute inset-0 flex flex-col items-center justify-center text-center leading-tight">
        <span class="font-extrabold tabular-nums text-[var(--ink)]" style="font-size:${fontSize}px">${centerText}</span>
        ${subText ? `<span class="text-[var(--muted)] font-semibold mt-0.5" style="font-size:${subFontSize}px">${subText}</span>` : ''}
      </div>
    </div>`
}

export function renderThresholdBar({ pct = null, minPct = 80, tone = 'primary' } = {}) {
  const safePct = pct == null ? 0 : Math.max(0, Math.min(100, Number(pct)))
  const style = TONE_STYLES[tone] || TONE_STYLES.primary
  const safeMin = Math.max(0, Math.min(100, Number(minPct) || 80))
  return `
    <div class="relative h-2.5 w-full rounded-full bg-[var(--bg-2)] overflow-visible">
      <div class="h-full rounded-full transition-all duration-500" style="width:${safePct}%;background:${pct == null ? 'transparent' : style.stroke}"></div>
      <div class="absolute -top-0.5 -bottom-0.5 w-[2px] rounded-full bg-[var(--ink-2)] opacity-45" style="left:${safeMin}%" title="เกณฑ์ขั้นต่ำ ${safeMin}%"></div>
    </div>`
}

function bucketTone(bucket, maxAbsencePct) {
  if (bucket.attendancePct == null) return 'primary'
  if (bucket.isOverLimit) return 'bad'
  if (bucket.absencePct >= Math.max(0, maxAbsencePct - 5)) return 'gold'
  if (bucket.attendancePct >= 95) return 'ok'
  return 'primary'
}

function renderMandatoryOverviewCard({ mandatorySummary, feedback, dutyUnavailable = false, showDetailLink = true, esc }) {
  const { overall, buckets, todayRecords } = mandatorySummary
  const style = TONE_STYLES[feedback.attendance.tone] || TONE_STYLES.primary
  const bucketList = [buckets.assembly, buckets.dhuhr, buckets.asr, buckets.activities]

  const todayStrip = todayRecords.length ? `
    <div class="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[var(--line-soft)]">
      <span class="text-[0.6875rem] font-bold text-[var(--muted)] mr-1">วันนี้:</span>
      ${['assembly', 'dhuhr', 'asr'].map(type => {
        const rec = todayRecords.find(r => r.duty_type === type)
        if (!rec) return `<span class="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface-2)] px-2.5 py-1 text-[0.6875rem] font-semibold text-[var(--muted)]">${DUTY_TYPE_LABELS[type]} · รอเช็ก</span>`
        const meta = DUTY_STATUS_META[rec.status] || DUTY_STATUS_META.excused
        return `<span class="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[0.6875rem] font-bold ${meta.cls}">${DUTY_TYPE_LABELS[type]} · ${meta.label}</span>`
      }).join('')}
    </div>` : ''

  return `
    <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5 space-y-4">
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <h2 class="text-base font-extrabold text-[var(--ink)]">ภาพรวมการเข้าร่วมภาคบังคับ</h2>
          <p class="text-xs text-[var(--muted)] mt-0.5">เกณฑ์ต้องเข้าร่วม ≥ ${overall.minAttendancePct}% (ขาดได้ไม่เกิน ${overall.maxAbsencePct}%)</p>
        </div>
        <span class="flex-shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.6875rem] font-bold ${style.badge}">
          ${esc(feedback.attendance.badge)}
        </span>
      </div>

      <div class="flex items-center gap-4">
        ${renderDonutChartSvg({
          pct: overall.attendancePct,
          tone: feedback.attendance.tone,
          size: 108,
          strokeWidth: 10,
          centerText: overall.attendancePct == null ? '—' : `${overall.attendancePct}%`,
          subText: overall.attendancePct == null ? 'ยังไม่มีข้อมูล' : 'เข้าร่วม',
          ariaLabel: overall.attendancePct == null ? 'ยังไม่มีข้อมูลการเข้าร่วม' : `เข้าร่วม ${overall.attendancePct}% ขาด ${overall.absencePct}%`,
        })}
        <div class="min-w-0 flex-1 space-y-2">
          <div class="grid grid-cols-3 gap-1.5 text-center">
            <div class="rounded-xl bg-[var(--surface-2)] p-2">
              <p class="text-sm font-extrabold tabular-nums text-[var(--ok)]">${overall.attended}</p>
              <p class="text-[0.625rem] text-[var(--muted)]">มา/ร่วม</p>
            </div>
            <div class="rounded-xl bg-[var(--surface-2)] p-2">
              <p class="text-sm font-extrabold tabular-nums ${overall.isOverLimit ? 'text-[var(--bad)]' : 'text-[var(--ink)]'}">${overall.absent}</p>
              <p class="text-[0.625rem] text-[var(--muted)]">ขาด</p>
            </div>
            <div class="rounded-xl bg-[var(--surface-2)] p-2">
              <p class="text-sm font-extrabold tabular-nums text-[var(--muted)]">${overall.excused}</p>
              <p class="text-[0.625rem] text-[var(--muted)]">ลา</p>
            </div>
          </div>
          <p class="text-xs text-[var(--muted)] tabular-nums">
            ${overall.absencePct == null
              ? 'เริ่มเก็บสถิติเมื่อมีการเช็กชื่อรอบแรก'
              : `ขาดสะสม <strong class="${overall.isOverLimit ? 'text-[var(--bad)]' : 'text-[var(--ink)]'}">${overall.absencePct}%</strong> · ${overall.isOverLimit ? `เกินเกณฑ์ ${overall.maxAbsencePct}%` : `ไม่เกินเกณฑ์ ${overall.maxAbsencePct}%`}`}
          </p>
        </div>
      </div>

      <div class="rounded-xl border ${style.callout} p-3.5 flex items-start gap-2.5">
        <span class="${style.text} mt-0.5">${councilIcon(style.icon, 'w-5 h-5')}</span>
        <div class="min-w-0 flex-1">
          <p class="text-sm font-extrabold text-[var(--ink)] leading-snug">${esc(feedback.attendance.headline)}</p>
          <p class="text-xs text-[var(--ink-2)] mt-1 leading-relaxed">${esc(feedback.attendance.message)}</p>
          <p class="text-[0.6875rem] font-semibold ${style.text} mt-1.5">${esc(feedback.attendance.actionHint)}</p>
        </div>
      </div>

      <div class="space-y-3 pt-1">
        ${bucketList.map(b => {
          const isDailyDuty = b.key !== 'activities'
          const tone = bucketTone(b, overall.maxAbsencePct)
          const tStyle = TONE_STYLES[tone]
          const metaRight = b.attendancePct == null
            ? (isDailyDuty && dutyUnavailable ? 'รอเปิดใช้งานฐานข้อมูล' : 'ยังไม่มีรายการ')
            : `${b.attended}/${b.countedTotal} ครั้ง · <strong class="${tStyle.text} tabular-nums">${b.attendancePct}%</strong>`
          return `
            <div class="space-y-1.5">
              <div class="flex items-center justify-between gap-2 text-xs">
                <div class="min-w-0 flex items-center gap-1.5">
                  <span class="font-bold text-[var(--ink)] truncate">${esc(b.label)}</span>
                  ${!b.countsForEvaluation ? '<span class="rounded-full bg-[var(--surface-2)] px-2 py-0.5 text-[0.625rem] font-semibold text-[var(--muted)] flex-shrink-0">ไม่นับรวม</span>' : ''}
                  ${b.isOverLimit ? `<span class="rounded-full bg-[var(--bad-soft)] text-[var(--bad)] px-2 py-0.5 text-[0.625rem] font-bold flex-shrink-0">ขาด ${b.absencePct}%</span>` : ''}
                </div>
                <span class="text-[0.6875rem] text-[var(--muted)] flex-shrink-0 tabular-nums">${metaRight}</span>
              </div>
              ${renderThresholdBar({ pct: b.attendancePct, minPct: overall.minAttendancePct, tone })}
            </div>`
        }).join('')}
        ${dutyUnavailable ? `<p class="rounded-xl bg-[var(--surface-2)] px-3 py-2 text-[0.6875rem] text-[var(--muted)]">หมายเหตุ: ประวัติเวรรายวันส่วนตัวยังรอการเปิดใช้งาน RPC ฝั่งฐานข้อมูล — ปัจจุบันคำนวณจากกิจกรรมและการประชุมที่มีข้อมูลจริงแล้ว</p>` : ''}
      </div>

      ${todayStrip}

      ${showDetailLink ? `
        <div class="pt-1 flex justify-end">
          <button type="button" class="goto-view inline-flex items-center gap-1 min-h-10 px-3 rounded-xl text-xs font-bold text-[var(--primary)] hover:bg-[var(--primary-soft)] transition" data-view="mysummary">
            ดูประวัติเช็คอินและผลประเมินทั้งหมด ${councilIcon('chevronRight', 'w-4 h-4')}
          </button>
        </div>` : ''}
    </section>`
}

function renderSavingsSnapshotCard({ savingsSummary, savingsSnapshot, savingsLoading, feedback, esc }) {
  if (savingsLoading && !savingsSnapshot) {
    return `
      <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h2 class="text-base font-extrabold text-[var(--ink)]">เงินออมรายสัปดาห์ของฉัน</h2>
          <span class="text-xs text-[var(--muted)]">กำลังโหลด…</span>
        </div>
        <div class="h-20 rounded-xl bg-[var(--surface-2)] animate-pulse"></div>
      </section>`
  }

  const sTone = TONE_STYLES[feedback.savings.tone] || TONE_STYLES.primary
  const consistencyPct = savingsSummary?.weeklyConsistencyPct ?? 0

  return `
    <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5 space-y-3.5">
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <h2 class="text-base font-extrabold text-[var(--ink)]">เงินออมรายสัปดาห์ของฉัน</h2>
          <p class="text-xs text-[var(--muted)] mt-0.5">สรุปยอดสะสมส่วนตัวและความสม่ำเสมอรายสัปดาห์</p>
        </div>
        <span class="flex-shrink-0 rounded-full px-2.5 py-1 text-[0.6875rem] font-bold ${sTone.badge}">${esc(feedback.savings.badge)}</span>
      </div>

      <div class="flex items-center gap-4">
        ${renderDonutChartSvg({
          pct: consistencyPct,
          tone: feedback.savings.tone,
          size: 88,
          strokeWidth: 9,
          centerText: `${consistencyPct}%`,
          subText: `${savingsSummary.depositedWeeksCount}/${savingsSummary.totalElapsedWeeks} สัปฯ`,
          ariaLabel: `ฝากออมแล้ว ${savingsSummary.depositedWeeksCount} จาก ${savingsSummary.totalElapsedWeeks} สัปดาห์`,
        })}
        <div class="min-w-0 flex-1 space-y-1.5">
          <div>
            <p class="text-[0.6875rem] text-[var(--muted)]">ยอดออมสะสมของฉัน</p>
            <p class="text-2xl font-extrabold tabular-nums text-[var(--primary)] leading-tight">${formatMoney(savingsSummary.myTotalAmount)} <span class="text-xs font-bold text-[var(--muted)]">บาท</span></p>
          </div>
          <div class="flex flex-wrap gap-x-3 gap-y-1 text-xs text-[var(--muted)]">
            <span>สัปดาห์นี้: <strong class="tabular-nums text-[var(--ink)]">${formatMoney(savingsSummary.myThisWeekAmount)}</strong> บาท</span>
            ${savingsSummary.streakWeeks > 0 ? `<span class="inline-flex items-center gap-1 font-bold text-[var(--ok)]">${councilIcon('flame', 'w-3.5 h-3.5')} ต่อเนื่อง ${savingsSummary.streakWeeks} สัปดาห์</span>` : ''}
          </div>
        </div>
      </div>

      <div class="rounded-xl border ${sTone.callout} p-3">
        <p class="text-xs font-bold text-[var(--ink)]">${esc(feedback.savings.headline)}</p>
        <p class="text-xs text-[var(--ink-2)] mt-0.5 leading-relaxed">${esc(feedback.savings.message)}</p>
      </div>

      <div class="flex justify-end">
        <button type="button" class="goto-view inline-flex items-center gap-1 min-h-10 px-3 rounded-xl text-xs font-bold text-[var(--primary)] hover:bg-[var(--primary-soft)] transition" data-view="savings">
          ดูสถิติและประวัติการฝากทั้งหมด ${councilIcon('chevronRight', 'w-4 h-4')}
        </button>
      </div>
    </section>`
}

export function renderMemberHubHome({
  ctx,
  esc,
  studentPhoto,
  termLabel,
  termSwitcherHtml = '',
  mandatorySummary,
  dutyUnavailable = false,
  savingsSummary,
  savingsSnapshot = null,
  savingsLoading = false,
  unackedAnnouncements = [],
  recentAnnouncements = [],
  pendingAssignments = [],
  todayRoutines = [],
  allRoutines = [],
  routineLogDone = new Set(),
  upcomingActivities = [],
  myAttendanceIds = new Set(),
  pendingPeerCount = 0,
}) {
  const member = ctx.membership.find(m => m.status === 'active') || ctx.membership[0]
  const roleTag = ctx.isChair
    ? 'ประธานสภานักเรียน'
    : member?.position_role === 'head'
      ? 'หัวหน้าฝ่าย'
      : 'สมาชิกสภานักเรียน'
  const posName = member?.council_positions?.position_name || 'สมาชิกสภานักเรียน'
  const genderLabel = member?.council_positions?.gender === 'W' ? 'สภาหญิง' : member?.council_positions?.gender === 'M' ? 'สภาชาย' : ''

  const pendingActionCount = unackedAnnouncements.length + pendingAssignments.length + pendingPeerCount
  const feedback = getPsychologicalFeedback({
    overall: mandatorySummary.overall,
    savings: savingsSummary,
    pendingTasksCount: pendingAssignments.length,
    unackedAnnouncementsCount: unackedAnnouncements.length,
  })

  const routineSource = todayRoutines.length ? todayRoutines : allRoutines.filter(r => !routineLogDone.has(r.id)).slice(0, 4)

  const chairActions = ctx.isChair ? `
    <div class="flex flex-wrap gap-2 mt-3 pt-3 border-t border-white/15">
      <button type="button" class="goto-view min-h-10 px-3 rounded-xl bg-white/15 text-white text-xs font-bold hover:bg-white/25 transition" data-view="dutyTracker">บันทึกเวรรายวัน</button>
      <button type="button" class="goto-view min-h-10 px-3 rounded-xl bg-white/15 text-white text-xs font-bold hover:bg-white/25 transition" data-view="assignments">มอบหมายงาน</button>
      <button type="button" class="goto-view min-h-10 px-3 rounded-xl bg-white/15 text-white text-xs font-bold hover:bg-white/25 transition" data-view="chairteam">เสนอคณะทำงาน</button>
      <a href="council-election.html" target="_blank" class="inline-flex items-center min-h-10 px-3 rounded-xl bg-white/15 text-white text-xs font-bold hover:bg-white/25 transition">หน้าลงคะแนน</a>
    </div>` : ''

  const digitalMemberCard = `
    <section class="rounded-2xl bg-gradient-to-br from-[var(--hero-1)] via-[var(--hero-2)] to-[var(--hero-3)] p-4 sm:p-5 text-white">
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-center gap-3 min-w-0 flex-1">
          ${studentPhoto(ctx.student, 'w-14 h-[4.5rem]')}
          <div class="min-w-0 flex-1">
            <p class="text-base sm:text-lg font-extrabold leading-snug truncate">${esc(ctx.student?.full_name ?? 'สมาชิกสภานักเรียน')}</p>
            <p class="text-xs text-white/85 truncate mt-0.5">${esc(posName)}${genderLabel ? ` · ${genderLabel}` : ''}</p>
            <div class="flex flex-wrap items-center gap-1.5 mt-2">
              <span class="rounded-full bg-white/15 px-2.5 py-0.5 text-[0.6875rem] font-bold">${esc(roleTag)}</span>
              ${termLabel ? `<span class="rounded-full bg-white/15 px-2.5 py-0.5 text-[0.6875rem] font-semibold">${esc(termLabel)}</span>` : ''}
            </div>
          </div>
        </div>
        ${termSwitcherHtml}
      </div>

      <div class="grid grid-cols-2 gap-2.5 mt-4">
        <button id="btn-hub-scan-qr" type="button" class="min-h-12 rounded-xl bg-[var(--hero-btn)] text-[var(--hero-btn-fg)] px-3 py-2.5 text-sm font-extrabold flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.99] transition">
          ${councilIcon('qrScan', 'w-5 h-5')}
          <span>สแกนเช็คอิน</span>
        </button>
        <button id="btn-hub-show-qr" type="button" class="min-h-12 rounded-xl bg-white/15 border border-white/25 text-white px-3 py-2.5 text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-white/25 active:scale-[0.99] transition">
          ${councilIcon('qrCard', 'w-5 h-5')}
          <span>QR ของฉัน</span>
        </button>
      </div>
      ${chairActions}
    </section>`

  const hasActionItems = pendingActionCount > 0 || routineSource.length > 0
  const actionInbox = `
    <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5 space-y-3">
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-base font-extrabold text-[var(--ink)]">สิ่งที่ต้องดำเนินการตอนนี้</h2>
        ${pendingActionCount > 0
          ? `<span class="rounded-full bg-[var(--gold-soft)] text-[var(--gold-ink)] border border-[var(--gold-soft-line)] px-2.5 py-0.5 text-[0.6875rem] font-bold tabular-nums">${pendingActionCount} รายการ</span>`
          : `<span class="rounded-full bg-[var(--ok-soft)] text-[var(--ok)] border border-[var(--ok-soft-line)] px-2.5 py-0.5 text-[0.6875rem] font-bold">เรียบร้อย</span>`}
      </div>

      ${!hasActionItems ? `
        <div class="rounded-xl bg-[var(--ok-soft)] border border-[var(--ok-soft-line)] p-3.5 flex items-center gap-2.5 text-sm text-[var(--ok)] font-semibold">
          ${councilIcon('checkCircle', 'w-5 h-5')}
          <span>เคลียร์งานเร่งด่วนและประกาศรับทราบครบแล้ววันนี้</span>
        </div>` : `
        <div class="space-y-2.5">
          ${pendingPeerCount > 0 ? `
            <button type="button" class="goto-view w-full min-h-12 rounded-xl border border-[var(--primary-soft-line)] bg-[var(--primary-soft)] p-3 flex items-center justify-between gap-3 text-left" data-view="peerEndorse">
              <div class="min-w-0">
                <p class="text-sm font-bold text-[var(--primary)]">มีคำขอรับรองผู้สมัครสภา ${pendingPeerCount} รายการ</p>
                <p class="text-xs text-[var(--muted)]">แตะเพื่อตรวจสอบและกดรับรอง</p>
              </div>
              ${councilIcon('chevronRight', 'w-4 h-4 text-[var(--primary)]')}
            </button>` : ''}

          ${unackedAnnouncements.slice(0, 3).map(a => `
            <div class="rounded-xl border border-[var(--gold-soft-line)] bg-[var(--gold-soft)]/60 p-3 flex items-center justify-between gap-3">
              <div class="min-w-0 flex-1">
                <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(a.title)}</p>
                <p class="text-xs text-[var(--gold-ink)]">ประกาศสำคัญรอคุณกดรับทราบ</p>
              </div>
              <button type="button" class="btn-ack-ann flex-shrink-0 min-h-10 px-3.5 rounded-xl bg-[var(--gold)] hover:bg-[var(--gold-ink)] text-white text-xs font-extrabold transition" data-id="${a.id}">รับทราบ</button>
            </div>`).join('')}

          ${pendingAssignments.slice(0, 4).map(a => `
            <label class="flex items-center gap-3 rounded-xl border border-[var(--line-soft)] bg-[var(--surface-2)] p-3 min-h-12 cursor-pointer">
              <input type="checkbox" class="assignment-check w-5 h-5 flex-shrink-0 accent-[var(--primary)]" data-id="${a.id}" />
              <div class="min-w-0 flex-1">
                <p class="text-sm font-semibold text-[var(--ink)] truncate">${esc(a.task)}</p>
                <p class="text-[0.6875rem] text-[var(--muted)]">${a.due_date ? `กำหนดส่ง ${formatThaiDate(String(a.due_date).slice(0, 10), { day: 'numeric', month: 'short', year: 'numeric' })}` : 'งานที่ได้รับมอบหมาย'}</p>
              </div>
            </label>`).join('')}

          ${routineSource.length ? `
            <div class="pt-1 space-y-1.5">
              <div class="flex items-center justify-between">
                <p class="text-xs font-bold text-[var(--muted)]">${todayRoutines.length ? `รูทีนวัน${DAY_NAMES_TH[new Date().getDay()]}` : 'รูทีนสัปดาห์นี้ที่ยังค้าง'}</p>
                <button type="button" class="goto-view text-xs font-bold text-[var(--primary)]" data-view="myduty">จัดการทั้งหมด →</button>
              </div>
              ${routineSource.map(r => {
                const done = routineLogDone.has(r.id)
                return `
                  <label class="flex items-center gap-3 rounded-xl border ${done ? 'border-[var(--ok-soft-line)] bg-[var(--ok-soft)]' : 'border-[var(--line-soft)] bg-[var(--surface)]'} p-2.5 min-h-11 cursor-pointer">
                    <input type="checkbox" class="routine-check w-5 h-5 flex-shrink-0 accent-[var(--primary)]" data-id="${r.id}" ${done ? 'checked' : ''} />
                    <div class="min-w-0 flex-1">
                      <p class="text-sm ${done ? 'text-[var(--ok)] line-through' : 'text-[var(--ink)]'} truncate">${esc(r.task)}</p>
                      ${r.time_range || r.location ? `<p class="text-[0.6875rem] text-[var(--muted)]">${esc([r.time_range, r.location].filter(Boolean).join(' · '))}</p>` : ''}
                    </div>
                  </label>`
              }).join('')}
            </div>` : ''}
        </div>`}
    </section>`

  const activitiesCard = `
    <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5 space-y-3">
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-base font-extrabold text-[var(--ink)]">กำหนดการและกิจกรรม</h2>
        <button type="button" class="goto-view text-xs font-bold text-[var(--primary)] min-h-9 inline-flex items-center" data-view="activities">ดูทั้งหมด →</button>
      </div>
      ${upcomingActivities.length ? `<div class="space-y-2">${upcomingActivities.slice(0, 4).map(a => {
        const attended = myAttendanceIds.has(Number(a.id))
        return `
          <div class="flex items-center justify-between gap-3 py-2 border-b border-[var(--line-soft)] last:border-0">
            <div class="min-w-0 flex-1">
              <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(a.title)}</p>
              <p class="text-xs text-[var(--muted)]">${a.activity_date ? formatThaiDate(String(a.activity_date).slice(0, 10), { day: 'numeric', month: 'short', year: 'numeric' }) : 'ยังไม่กำหนดวัน'}${a.location ? ` · ${esc(a.location)}` : ''}</p>
            </div>
            <span class="flex-shrink-0 rounded-full px-2.5 py-1 text-[0.6875rem] font-bold ${attended ? 'bg-[var(--ok-soft)] text-[var(--ok)] border border-[var(--ok-soft-line)]' : 'bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--line)]'}">${attended ? 'เช็คชื่อแล้ว' : (a.counts_for_evaluation ? 'ภาคบังคับ' : 'กิจกรรม')}</span>
          </div>`
      }).join('')}</div>` : '<p class="text-xs text-[var(--muted)] text-center py-6">ยังไม่มีกำหนดการกิจกรรมในช่วงนี้</p>'}
    </section>`

  const newsCard = `
    <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5 space-y-3">
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-base font-extrabold text-[var(--ink)]">ประกาศสภาล่าสุด</h2>
        <button type="button" class="goto-view text-xs font-bold text-[var(--primary)] min-h-9 inline-flex items-center" data-view="news">ดูทั้งหมด →</button>
      </div>
      ${recentAnnouncements.length ? `<div class="space-y-2">${recentAnnouncements.slice(0, 3).map(a => `
        <button type="button" class="goto-view w-full text-left py-2 border-b border-[var(--line-soft)] last:border-0 block" data-view="news">
          <div class="flex items-center gap-2">
            ${a.pinned ? '<span class="rounded-full bg-[var(--gold-soft)] text-[var(--gold-ink)] px-2 py-0.5 text-[0.625rem] font-bold flex-shrink-0">ปักหมุด</span>' : ''}
            ${a.type === 'urgent' ? '<span class="rounded-full bg-[var(--bad-soft)] text-[var(--bad)] px-2 py-0.5 text-[0.625rem] font-bold flex-shrink-0">ด่วน</span>' : ''}
            <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(a.title)}</p>
          </div>
          <p class="text-xs text-[var(--muted)] mt-0.5">${new Date(a.created_at).toLocaleDateString('th-TH', { dateStyle: 'medium' })}</p>
        </button>`).join('')}</div>` : '<p class="text-xs text-[var(--muted)] text-center py-6">ยังไม่มีประกาศล่าสุด</p>'}
    </section>`

  return `
    <div class="space-y-4">
      ${digitalMemberCard}
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div class="lg:col-span-7 space-y-4">
          ${renderMandatoryOverviewCard({ mandatorySummary, feedback, dutyUnavailable, showDetailLink: true, esc })}
          ${actionInbox}
        </div>
        <div class="lg:col-span-5 space-y-4">
          ${renderSavingsSnapshotCard({ savingsSummary, savingsSnapshot, savingsLoading, feedback, esc })}
          ${activitiesCard}
          ${newsCard}
        </div>
      </div>
    </div>`
}

export function renderMemberSavingsView({ snapshot, savingsSummary, termLabel = '', esc }) {
  const feedback = getPsychologicalFeedback({
    overall: { statusBand: 'no_data', maxAbsencePct: 20, minAttendancePct: 80 },
    savings: savingsSummary,
  })
  const sTone = TONE_STYLES[feedback.savings.tone] || TONE_STYLES.primary
  const paymentLabel = method => method === 'cash' ? 'เงินสด' : method === 'transfer' ? 'โอนเงิน' : 'อื่น ๆ'

  const txCards = savingsSummary.myTransactions.length
    ? savingsSummary.myTransactions.slice(0, 80).map(row => {
      const isReversal = row.entry_type === 'reversal'
      const alreadyReversed = savingsSummary.reversedIds.has(Number(row.id))
      return `
        <article class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-3.5 flex items-start justify-between gap-3">
          <div class="min-w-0 flex-1 space-y-1">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="rounded-full px-2 py-0.5 text-[0.625rem] font-bold ${isReversal ? 'bg-[var(--bad-soft)] text-[var(--bad)]' : 'bg-[var(--ok-soft)] text-[var(--ok)]'}">${isReversal ? 'ยกเลิกรายการ' : 'ฝากออม'}</span>
              <span class="rounded-full bg-[var(--surface-2)] text-[var(--muted)] px-2 py-0.5 text-[0.625rem] font-semibold">${paymentLabel(row.payment_method)}</span>
              ${alreadyReversed ? '<span class="rounded-full bg-[var(--surface-2)] text-[var(--muted-2)] px-2 py-0.5 text-[0.625rem] font-semibold">ถูกยกเลิกแล้ว</span>' : ''}
            </div>
            <p class="text-xs font-bold text-[var(--ink)]">${esc(formatThaiDate(row.deposit_date, { day: 'numeric', month: 'short', year: 'numeric' }))} <span class="font-normal text-[var(--muted)]">· สัปดาห์ ${esc(formatThaiDate(row.week_start))}</span></p>
            ${row.note ? `<p class="text-xs text-[var(--ink-2)]">${esc(row.note)}</p>` : ''}
            <p class="text-[0.6875rem] text-[var(--muted-2)]">บันทึกโดย ${esc(row.recorded_by_name)}</p>
          </div>
          <p class="flex-shrink-0 text-base font-extrabold tabular-nums ${isReversal ? 'text-[var(--bad)]' : 'text-[var(--ok)]'}">${isReversal ? '−' : '+'}${formatMoney(row.amount)}</p>
        </article>`
    }).join('')
    : `<div class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-8 text-center space-y-1">
        <p class="text-sm font-bold text-[var(--ink)]">ยังไม่มีรายการฝากออมของคุณในวาระนี้</p>
        <p class="text-xs text-[var(--muted)]">เมื่อเหรัญญิกบันทึกยอดฝาก รายการจะแสดงที่นี่ทันที</p>
      </div>`

  return `
    <div class="space-y-4">
      <header class="space-y-1">
        <h2 class="text-xl font-extrabold text-[var(--ink)]">เงินออมสภาของฉัน</h2>
        <p class="text-xs text-[var(--muted)]">${esc(termLabel || 'วาระปัจจุบัน')} · นับรอบสัปดาห์วันจันทร์ถึงวันอาทิตย์</p>
      </header>

      <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5 space-y-4">
        <div class="flex items-center gap-4">
          ${renderDonutChartSvg({
            pct: savingsSummary.weeklyConsistencyPct,
            tone: feedback.savings.tone,
            size: 102,
            strokeWidth: 10,
            centerText: `${savingsSummary.weeklyConsistencyPct}%`,
            subText: 'สม่ำเสมอ',
            ariaLabel: `ความสม่ำเสมอการออม ${savingsSummary.weeklyConsistencyPct}%`,
          })}
          <div class="min-w-0 flex-1 space-y-1">
            <p class="text-xs text-[var(--muted)]">ยอดออมสะสมของฉัน</p>
            <p class="text-3xl font-extrabold tabular-nums text-[var(--primary)] leading-tight">${formatMoney(savingsSummary.myTotalAmount)} <span class="text-xs font-bold text-[var(--muted)]">บาท</span></p>
            <span class="inline-flex rounded-full px-2.5 py-0.5 text-[0.6875rem] font-bold ${sTone.badge}">${esc(feedback.savings.badge)}</span>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-2 text-center">
          <div class="rounded-xl bg-[var(--surface-2)] p-2.5">
            <p class="text-sm font-extrabold tabular-nums text-[var(--ink)]">${formatMoney(savingsSummary.myThisWeekAmount)}</p>
            <p class="text-[0.625rem] text-[var(--muted)] mt-0.5">สัปดาห์นี้ (฿)</p>
          </div>
          <div class="rounded-xl bg-[var(--surface-2)] p-2.5">
            <p class="text-sm font-extrabold tabular-nums text-[var(--ink)]">${savingsSummary.depositedWeeksCount}/${savingsSummary.totalElapsedWeeks}</p>
            <p class="text-[0.625rem] text-[var(--muted)] mt-0.5">สัปดาห์ที่ฝาก</p>
          </div>
          <div class="rounded-xl bg-[var(--surface-2)] p-2.5">
            <p class="text-sm font-extrabold tabular-nums text-[var(--ok)]">${savingsSummary.streakWeeks}</p>
            <p class="text-[0.625rem] text-[var(--muted)] mt-0.5">ต่อเนื่อง (สัปฯ)</p>
          </div>
        </div>

        <div class="rounded-xl border ${sTone.callout} p-3.5 flex items-start gap-2.5">
          <span class="${sTone.text} mt-0.5">${councilIcon(sTone.icon, 'w-5 h-5')}</span>
          <div class="min-w-0">
            <p class="text-sm font-bold text-[var(--ink)]">${esc(feedback.savings.headline)}</p>
            <p class="text-xs text-[var(--ink-2)] mt-0.5 leading-relaxed">${esc(feedback.savings.message)}</p>
          </div>
        </div>
      </section>

      <section class="grid grid-cols-2 gap-3">
        <div class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-3.5">
          <p class="text-[0.6875rem] text-[var(--muted)]">ยอดออมรวมทั้งสภา</p>
          <p class="text-lg font-extrabold tabular-nums text-[var(--ink)] mt-0.5">${formatMoney(snapshot?.total_amount)} <span class="text-xs font-normal text-[var(--muted)]">฿</span></p>
        </div>
        <div class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-3.5">
          <p class="text-[0.6875rem] text-[var(--muted)]">เพื่อนร่วมออมสัปดาห์นี้</p>
          <p class="text-lg font-extrabold tabular-nums text-[var(--ink)] mt-0.5">${snapshot?.contributors_this_week ?? 0} <span class="text-xs font-normal text-[var(--muted)]">/ ${snapshot?.member_count ?? 0} คน</span></p>
        </div>
      </section>

      <section class="space-y-2.5">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-extrabold text-[var(--ink)]">ประวัติการฝากออมของฉัน</h3>
          <span class="text-xs text-[var(--muted)] tabular-nums">${savingsSummary.myTransactions.length} รายการ</span>
        </div>
        ${txCards}
      </section>
    </div>`
}

const ACTIVITY_STATUS_LABEL = {
  planned: ['ยังไม่จัด', 'text-[var(--gold-ink)]'],
  ongoing: ['กำลังดำเนินการ', 'text-[var(--primary)]'],
  completed: ['เสร็จแล้ว', 'text-[var(--ok)]'],
  cancelled: ['ยกเลิก', 'text-[var(--muted-2)]'],
}

const EVAL_DECISION_META = {
  pass: ['ผ่าน', 'bg-[var(--ok-soft)] text-[var(--ok)] border-[var(--ok-soft-line)]'],
  improve: ['ควรปรับปรุง', 'bg-[var(--gold-soft)] text-[var(--gold-ink)] border-[var(--gold-soft-line)]'],
  fail: ['ไม่ผ่าน', 'bg-[var(--bad-soft)] text-[var(--bad)] border-[var(--bad-soft-line)]'],
}

export function renderMemberSummaryDetailView({
  mandatorySummary,
  dutyUnavailable = false,
  dutyRows = [],
  activities = [],
  myAttendanceIds = new Set(),
  evaluation = null,
  evalCriteria = [],
  member = null,
  esc,
}) {
  const feedback = getPsychologicalFeedback({ overall: mandatorySummary.overall })
  const maxWeight = (evalCriteria || []).reduce((sum, c) => sum + Number(c.weight || 0), 0)

  const recentDutySection = dutyUnavailable
    ? `<section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4">
        <h3 class="text-sm font-extrabold text-[var(--ink)] mb-1">ประวัติเวรรายวันของฉัน</h3>
        <p class="text-xs text-[var(--muted)] leading-relaxed">ระบบส่วนแสดงประวัติเวรรายวันส่วนตัวรอการเปิดใช้งานฟังก์ชันฐานข้อมูลเพิ่มเติม เมื่ออัปเดตแล้วคุณจะตรวจสอบสถานะเข้าแถว ดุฮรี และอัศรีรายวันได้ที่นี่</p>
      </section>`
    : `<section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-sm font-extrabold text-[var(--ink)]">ประวัติเช็คอินเวรรายวันล่าสุด</h3>
          <span class="text-xs text-[var(--muted)] tabular-nums">${dutyRows.length} รายการ</span>
        </div>
        ${dutyRows.length ? `<div class="space-y-2">${dutyRows.slice(0, 30).map(r => {
          const meta = DUTY_STATUS_META[r.status] || DUTY_STATUS_META.excused
          return `
            <div class="flex items-center justify-between gap-3 rounded-xl border border-[var(--line-soft)] bg-[var(--surface-2)] px-3 py-2.5">
              <div class="min-w-0">
                <p class="text-sm font-bold text-[var(--ink)]">${esc(DUTY_TYPE_LABELS[r.duty_type] || r.duty_type)}</p>
                <p class="text-xs text-[var(--muted)]">${esc(formatThaiDate(r.duty_date, { day: 'numeric', month: 'short', year: 'numeric' }))}${r.note ? ` · ${esc(r.note)}` : ''}</p>
              </div>
              <span class="flex-shrink-0 rounded-full border px-2.5 py-1 text-[0.6875rem] font-bold ${meta.cls}">${meta.label}</span>
            </div>`
        }).join('')}</div>` : '<p class="text-xs text-[var(--muted)] text-center py-6">ยังไม่มีบันทึกเวรรายวันในวาระนี้</p>'}
      </section>`

  const activitiesSection = `
    <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 space-y-3">
      <div class="flex items-center justify-between gap-2">
        <h3 class="text-sm font-extrabold text-[var(--ink)]">กิจกรรมและการประชุม</h3>
        <span class="text-xs text-[var(--muted)] tabular-nums">${activities.length} รายการ</span>
      </div>
      ${activities.length ? `<div class="space-y-2">${activities.map(a => {
        const attended = myAttendanceIds.has(Number(a.id))
        const [stLabel, stCls] = ACTIVITY_STATUS_LABEL[a.status] || ['—', 'text-[var(--muted)]']
        return `
          <div class="flex items-center gap-3 rounded-xl border border-[var(--line-soft)] bg-[var(--surface-2)] p-3">
            <div class="min-w-0 flex-1">
              <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(a.title)}</p>
              <p class="text-xs text-[var(--muted)] mt-0.5">${a.activity_date ? esc(formatThaiDate(String(a.activity_date).slice(0, 10), { day: 'numeric', month: 'short', year: 'numeric' })) : 'ยังไม่กำหนดวัน'} · <span class="${stCls}">${stLabel}</span>${!a.counts_for_evaluation ? ' · ไม่นับผล' : ''}</p>
            </div>
            <span class="flex-shrink-0 rounded-full border px-2.5 py-1 text-[0.6875rem] font-bold ${attended ? 'bg-[var(--ok-soft)] text-[var(--ok)] border-[var(--ok-soft-line)]' : 'bg-[var(--bad-soft)] text-[var(--bad)] border-[var(--bad-soft-line)]'}">${attended ? 'เช็คชื่อแล้ว' : 'ยังไม่เช็คชื่อ'}</span>
          </div>`
      }).join('')}</div>` : '<p class="text-xs text-[var(--muted)] text-center py-6">ยังไม่มีกิจกรรมที่เริ่มหรือเสร็จสิ้นในวาระนี้</p>'}
    </section>`

  const [evLabel, evCls] = evaluation?.decision ? (EVAL_DECISION_META[evaluation.decision] || ['ประเมินแล้ว', 'bg-[var(--surface-2)] text-[var(--ink)] border-[var(--line)]']) : ['รอผลประเมิน', 'bg-[var(--surface-2)] text-[var(--muted)] border-[var(--line)]']
  const evalSection = `
    <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 space-y-3">
      <div class="flex items-center justify-between gap-2">
        <h3 class="text-sm font-extrabold text-[var(--ink)]">ผลการประเมินและเกียรติบัตร</h3>
        <span class="rounded-full border px-2.5 py-1 text-[0.6875rem] font-bold ${evCls}">${evLabel}</span>
      </div>
      ${evaluation ? `
        <div class="flex items-baseline gap-2">
          <span class="text-2xl font-extrabold tabular-nums text-[var(--primary)]">${evaluation.total_score ?? '—'}</span>
          <span class="text-xs text-[var(--muted)]">/ ${evaluation.max_score ?? (maxWeight || '—')} คะแนน</span>
        </div>
        ${evaluation.comment ? `<p class="text-xs text-[var(--ink-2)] rounded-xl bg-[var(--surface-2)] p-3">${esc(evaluation.comment)}</p>` : ''}
        ${evaluation.decision === 'pass' && evaluation.certificate_issued_at && member
          ? `<button type="button" class="btn-view-cert min-h-11 px-4 rounded-xl border border-[var(--gold-soft-line)] bg-[var(--gold-soft)] text-[var(--gold-ink)] text-sm font-bold inline-flex items-center gap-2" data-member-id="${member.id}">${councilIcon('award', 'w-4 h-4')} ดูเกียรติบัตรของฉัน</button>`
          : ''}
      ` : '<p class="text-xs text-[var(--muted)]">ยังไม่มีผลการประเมินในวาระนี้ — ตัวเลข % ด้านบนใช้เป็นข้อมูลติดตามตนเองและประกอบการประเมินของครูที่ปรึกษา</p>'}
    </section>`

  return `
    <div class="space-y-4">
      ${renderMandatoryOverviewCard({ mandatorySummary, feedback, dutyUnavailable, showDetailLink: false, esc })}
      ${recentDutySection}
      ${activitiesSection}
      ${evalSection}
    </div>`
}
