// Sandboxed, read-only multi-role preview simulator for the Student Council system.
// Allows admins and council advisors to preview Member Hub, female pink theme,
// watch/over-20% alerts, chair view, general student, and advisor views using
// realistic in-memory mock data — zero writes to Supabase.

import { councilIcon } from './council-member-hub.js'

export const PREVIEW_ROLE_PRESETS = [
  {
    key: 'member_m_safe',
    label: 'สมาชิกสภาชาย · ปลอดภัย (92%)',
    shortLabel: 'สมาชิกชาย (92%)',
    badge: 'ธีมเขียว · ปกติ',
    tone: 'ok',
    description: 'ฮับสมาชิก 4 แท็บ, เข้าร่วม 92% (ขาด 8%), ฝากเงินออมต่อเนื่อง 4 สัปดาห์ และงานค้างให้ลองติ๊ก',
    icon: 'briefcase',
  },
  {
    key: 'member_w_watch',
    label: 'สมาชิกสภาหญิง · เฝ้าระวังใกล้ 20% (82%)',
    shortLabel: 'สมาชิกหญิง (82%)',
    badge: 'ธีมชมพู · เฝ้าระวัง',
    tone: 'gold',
    description: 'เปิดธีมชมพูสภาหญิงอัตโนมัติ, ขาด 18% พร้อมข้อความเตือนเชิงจิตวิทยาและชวนฝากออมสัปดาห์นี้',
    icon: 'alertTriangle',
  },
  {
    key: 'member_over20',
    label: 'สมาชิกสภา · ขาดเกิน 20% (72%)',
    shortLabel: 'ขาดเกิน 20% (72%)',
    badge: 'แจ้งเตือน >20%',
    tone: 'bad',
    description: 'ทดสอบหน้าตาแจ้งเตือนสีแดงเมื่อขาดสะสม 28% เกินเพดาน 20% พร้อมข้อความเชิงบวก Growth Mindset',
    icon: 'alertTriangle',
  },
  {
    key: 'chair_m',
    label: 'ประธานสภานักเรียน (ชาย)',
    shortLabel: 'ประธานสภา',
    badge: 'ดีเยี่ยม · 96%',
    tone: 'primary',
    description: 'ฮับประธานสภาพร้อมปุ่มลัดจัดการเวรรายวัน มอบหมายงาน เสนอคณะทำงาน และหน้าลงคะแนน',
    icon: 'award',
  },
  {
    key: 'student_general',
    label: 'นักเรียนทั่วไป (ไม่ใช่สมาชิกสภา)',
    shortLabel: 'นักเรียนทั่วไป',
    badge: 'มุมมองสาธารณะ',
    tone: 'neutral',
    description: 'ดูหน้าหลักสำหรับนักเรียนทั่วไปที่ไม่ได้เป็นสมาชิกสภา (ปุ่มสมัคร/เลือกตั้ง และเมนูสาธารณะ)',
    icon: 'users',
  },
  {
    key: 'council_advisor',
    label: 'ครูที่ปรึกษาสภานักเรียน',
    shortLabel: 'ครูที่ปรึกษาสภา',
    badge: 'งานครู',
    tone: 'neutral',
    description: 'จำลองสิทธิ์และแถบเมนูฝั่งครูที่ปรึกษาสภา (เห็นงานครู/ใบสมัคร/ตั้งค่า ยกเว้นมอบสิทธิ์แอดมิน)',
    icon: 'clipboard',
  },
]

const TONE_BADGE_CLS = {
  ok: 'bg-[var(--ok-soft)] text-[var(--ok)] border-[var(--ok-soft-line)]',
  gold: 'bg-[var(--gold-soft)] text-[var(--gold-ink)] border-[var(--gold-soft-line)]',
  bad: 'bg-[var(--bad-soft)] text-[var(--bad)] border-[var(--bad-soft-line)]',
  primary: 'bg-[var(--primary-soft)] text-[var(--primary)] border-[var(--primary-soft-line)]',
  neutral: 'bg-[var(--surface-2)] text-[var(--muted)] border-[var(--line)]',
}

function localDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function shiftDays(base, delta) {
  const d = new Date(base.getTime())
  d.setDate(d.getDate() + delta)
  return d
}

function mondayOf(date) {
  const d = new Date(date.getTime())
  const day = d.getDay()
  const diff = (day === 0 ? -6 : 1) - day
  d.setDate(d.getDate() + diff)
  d.setHours(0, 0, 0, 0)
  return d
}

function buildDailyDutyRows({ totalAssembly, absentAssembly, totalDhuhr, absentDhuhr, totalAsr, absentAsr, includeToday = true, today = new Date() }) {
  const rows = []
  const pushSeries = (type, total, absentCount, todayStatus = 'present') => {
    for (let i = 0; i < total; i += 1) {
      const dateKey = localDateKey(shiftDays(today, -i))
      const isAbsent = i >= (total - absentCount)
      let status = isAbsent ? 'absent' : (i === 2 && !isAbsent ? 'late' : 'present')
      if (i === 0 && includeToday) status = todayStatus
      rows.push({
        duty_date: dateKey,
        duty_type: type,
        status,
        note: status === 'late' ? 'มาช้าประมาณ 5 นาที' : null,
        updated_at: new Date().toISOString(),
      })
    }
  }
  pushSeries('assembly', totalAssembly, absentAssembly, 'present')
  pushSeries('dhuhr', totalDhuhr, absentDhuhr, 'present')
  pushSeries('asr', totalAsr, absentAsr, 'present')
  // Add 1 excused sample row for realism when enough history exists
  if (totalAssembly >= 8) {
    rows.push({
      duty_date: localDateKey(shiftDays(today, -(totalAssembly + 1))),
      duty_type: 'assembly',
      status: 'excused',
      note: 'ลาป่วยมีใบรับรอง',
      updated_at: new Date().toISOString(),
    })
  }
  return rows.sort((a, b) => b.duty_date.localeCompare(a.duty_date) || a.duty_type.localeCompare(b.duty_type))
}

function buildMockActivities(today = new Date()) {
  return [
    { id: 9901, title: 'ประชุมสามัญสภานักเรียน ครั้งที่ 4', activity_date: localDateKey(shiftDays(today, -2)), location: 'ห้องประชุมสภา', status: 'completed', counts_for_evaluation: true, open_to_general: false },
    { id: 9902, title: 'อบรมทักษะการเขียนโครงการ YLA', activity_date: localDateKey(shiftDays(today, -9)), location: 'หอประชุมใหญ่', status: 'completed', counts_for_evaluation: true, open_to_general: false },
    { id: 9903, title: 'กิจกรรมรณรงค์ความสะอาดและคัดแยกขยะ', activity_date: localDateKey(shiftDays(today, -16)), location: 'ลานกิจกรรมหน้าเสาธง', status: 'completed', counts_for_evaluation: true, open_to_general: true },
    { id: 9904, title: 'ประชุมวางแผนกิจกรรมกีฬาสีประจำเดือน', activity_date: localDateKey(shiftDays(today, 3)), location: 'ห้องประชุมสภา', status: 'ongoing', counts_for_evaluation: true, open_to_general: false },
    { id: 9905, title: 'กิจกรรมจิตอาสาเยี่ยมชุมชน (ไม่นับผล)', activity_date: localDateKey(shiftDays(today, -22)), location: 'ชุมชนรอบโรงเรียน', status: 'completed', counts_for_evaluation: false, open_to_general: true },
  ]
}

function buildMockSavings({ membershipId, termId, deposits, today = new Date(), contributorCount = 24, memberCount = 30 }) {
  const currentMonday = mondayOf(today)
  const transactions = deposits.map((dep, idx) => {
    const wk = shiftDays(currentMonday, dep.weekOffset * 7)
    const depDate = shiftDays(wk, Math.min(4, Math.max(0, dep.dayOffset ?? 1)))
    return {
      id: 9500 + idx,
      membership_id: membershipId,
      entry_type: dep.entryType || 'deposit',
      amount: dep.amount,
      deposit_date: localDateKey(depDate),
      week_start: localDateKey(wk),
      payment_method: dep.method || 'cash',
      note: dep.note || '',
      reversal_of_id: null,
      recorded_by_name: 'เหรัญญิกสภา (ข้อมูลตัวอย่าง)',
      created_at: depDate.toISOString(),
    }
  }).sort((a, b) => b.deposit_date.localeCompare(a.deposit_date))

  const myTotal = transactions.reduce((sum, t) => sum + (t.entry_type === 'reversal' ? -t.amount : t.amount), 0)
  const weekKey = localDateKey(currentMonday)
  const myThisWeek = transactions.filter(t => t.week_start === weekKey).reduce((sum, t) => sum + (t.entry_type === 'reversal' ? -t.amount : t.amount), 0)

  return {
    term_id: termId,
    week_start: weekKey,
    total_amount: Math.max(myTotal + 2450, 2600),
    this_week_amount: Math.max(myThisWeek + 420, 420),
    contributors_this_week: contributorCount,
    member_count: memberCount,
    is_manager: false,
    my_membership_id: membershipId,
    members: [],
    transactions,
  }
}

export function buildPreviewState(presetKey, realCtx, selectedTermId = null) {
  const preset = PREVIEW_ROLE_PRESETS.find(p => p.key === presetKey)
  if (!preset || !realCtx) return null

  const today = new Date()
  const todayDow = today.getDay()
  const mockTermId = selectedTermId ?? 999
  const baseCfg = {
    ...(realCtx.cfg || {}),
    council_min_attendance_pct: realCtx.cfg?.council_min_attendance_pct || '80',
    council_duty_asr_counts_for_evaluation: 'false',
  }

  const sharedCtxFields = {
    positions: realCtx.positions || [],
    members: realCtx.members || [],
    elections: realCtx.elections || [],
    officers: realCtx.officers || [],
    cfg: baseCfg,
    homeroomMainRooms: [],
    pendingEndorsements: [],
    endorsementPhrases: [],
    advisorPositionIds: [],
    applications: [],
  }

  const baseAnnouncements = [
    {
      id: 9801,
      title: 'นัดประชุมวางแผนงานสภาประจำเดือน วันศุกร์นี้ 15:30 น.',
      body: 'ขอให้สมาชิกสภาทุกคนเข้าประชุมพร้อมกันที่ห้องประชุมสภา และนำสมุดบันทึกงานฝ่ายมาด้วย',
      type: 'ack',
      audience: 'all',
      pinned: true,
      created_at: shiftDays(today, -1).toISOString(),
      teachers: { full_name: 'ครูที่ปรึกษาสภานักเรียน' },
    },
    {
      id: 9802,
      title: 'แจ้งเปิดจุดสแกน QR เวรเข้าแถวและเวรละหมาด',
      body: 'สามารถเปิดกล้องสแกนเช็คอินได้ทันทีจากปุ่ม “สแกนเช็คอิน” บนหน้าหลักสภา',
      type: 'info',
      audience: 'all',
      pinned: false,
      created_at: shiftDays(today, -3).toISOString(),
      students: { full_name: 'ประธานสภานักเรียน' },
    },
    {
      id: 9803,
      title: 'เตือนความจำ: ฝากเงินออมประจำสัปดาห์กับเหรัญญิก',
      body: 'รอบสัปดาห์นี้ปิดรับบันทึกวันอาทิตย์ เวลา 18:00 น.',
      type: 'urgent',
      audience: 'all',
      pinned: false,
      created_at: shiftDays(today, -4).toISOString(),
      students: { full_name: 'เหรัญญิกสภานักเรียน' },
    },
  ]

  const baseEvalCriteria = [
    { id: 9701, name: 'ความสม่ำเสมอการปฏิบัติหน้าที่', weight: 40 },
    { id: 9702, name: 'การเข้าร่วมกิจกรรมและการประชุม', weight: 30 },
    { id: 9703, name: 'ความรับผิดชอบและจิตอาสา', weight: 30 },
  ]

  const mockActivities = buildMockActivities(today)

  if (presetKey === 'member_m_safe') {
    const memberId = 9001
    const student = { id: 9101, full_name: 'นายอับดุลเลาะห์ ซาและ (ตัวอย่าง)', student_code: '69001', main_room: 'ม.5/1', gender: 'ชาย', image_url: null }
    const membership = [{
      id: memberId,
      student_id: student.id,
      status: 'active',
      source: 'appointed',
      position_role: 'member',
      term_start_date: localDateKey(shiftDays(today, -60)),
      council_positions: { id: 1, position_name: 'ฝ่ายประชาสัมพันธ์และสื่อ', gender: 'M', is_elected: false },
    }]
    // 10 assembly (1 absent) + 10 dhuhr (1 absent) + 4 activities (4 attended) => 22/24 = 91.7% (abs 8.3% -> safe!)
    const dailyDutyRows = buildDailyDutyRows({ totalAssembly: 10, absentAssembly: 1, totalDhuhr: 10, absentDhuhr: 1, totalAsr: 8, absentAsr: 2, today })
    return {
      ctx: {
        ...sharedCtxFields,
        role: 'student',
        isAdmin: false,
        isChair: false,
        isCouncilAdvisor: false,
        isSavingsTreasurer: false,
        isStudentAffairsHead: false,
        isSchoolDirector: false,
        isExecutive: false,
        canCreateActivities: false,
        chairGender: null,
        canScanIbadatPrayer: false,
        isAttendanceDelegate: false,
        attendanceManagerGender: null,
        student,
        membership,
        teacher: null,
      },
      data: {
        announcements: baseAnnouncements,
        myAcks: new Set([9802]),
        myRoutines: [
          { id: 9201, day_of_week: todayDow, time_range: '07:10–07:35', location: 'ลานหน้าเสาธง', task: 'ถ่ายภาพบรรยากาศกิจกรรมเข้าแถวและลงสตอรี่สภา' },
          { id: 9202, day_of_week: todayDow, time_range: '12:30–12:50', location: 'มัสยิดโรงเรียน', task: 'ดูแลความเรียบร้อยแถวละหมาดดุฮรี' },
          { id: 9203, day_of_week: (todayDow + 2) % 7, time_range: '15:30–16:00', location: 'ห้องสภา', task: 'สรุปรายการโพสต์ประจำสัปดาห์' },
        ],
        myRoutineLogDone: new Set([9202]),
        myAssignments: [
          { id: 9301, task: 'ออกแบบโปสเตอร์ประชาสัมพันธ์กิจกรรมวันศุกร์', due_date: localDateKey(shiftDays(today, 2)), status: 'open' },
          { id: 9302, task: 'ส่งร่างแคปชันสรุปกิจกรรม YLA', due_date: localDateKey(shiftDays(today, 4)), status: 'open' },
          { id: 9303, task: 'อัปโหลดรูปภาพกิจกรรมเข้าแถวสัปดาห์ก่อน', due_date: localDateKey(shiftDays(today, -3)), status: 'done' },
        ],
        mySummaryData: {
          activities: mockActivities,
          myAttendance: [{ activity_id: 9901 }, { activity_id: 9902 }, { activity_id: 9903 }, { activity_id: 9904 }],
        },
        myDailyDutyOverview: { unavailable: false, membership_id: memberId, records: dailyDutyRows },
        councilSavingsSnapshot: buildMockSavings({
          membershipId: memberId,
          termId: mockTermId,
          today,
          deposits: [
            { weekOffset: -3, amount: 20, method: 'cash', note: 'ออมประจำสัปดาห์' },
            { weekOffset: -2, amount: 20, method: 'transfer', note: 'โอนพร้อมเพย์' },
            { weekOffset: -1, amount: 30, method: 'cash', note: 'ออมเพิ่ม' },
            { weekOffset: 0, amount: 20, method: 'cash', note: 'ฝากสัปดาห์นี้แล้ว' },
          ],
        }),
        evalCriteria: baseEvalCriteria,
        evaluations: {
          [memberId]: { member_id: memberId, total_score: 91, max_score: 100, decision: 'pass', comment: 'รับผิดชอบงานประชาสัมพันธ์ได้ตรงเวลาและเป็นแบบอย่างที่ดี', certificate_issued_at: null },
        },
        activities: mockActivities,
      },
    }
  }

  if (presetKey === 'member_w_watch') {
    const memberId = 9002
    const student = { id: 9102, full_name: 'น.ส.ฟาตีมะห์ มะมิง (ตัวอย่าง)', student_code: '69002', main_room: 'ม.4/2', gender: 'หญิง', image_url: null }
    const membership = [{
      id: memberId,
      student_id: student.id,
      status: 'active',
      source: 'appointed',
      position_role: 'head',
      term_start_date: localDateKey(shiftDays(today, -60)),
      council_positions: { id: 2, position_name: 'ฝ่ายกิจกรรมและนันทนาการ', gender: 'W', is_elected: false },
    }]
    // 11 assembly (2 absent) + 10 dhuhr (2 absent) + 4 activities (4 attended) => 21/25 = 84% -> wait, let's make 18/22 = 81.8% (abs 18.2% -> watch!)
    const dailyDutyRows = buildDailyDutyRows({ totalAssembly: 9, absentAssembly: 2, totalDhuhr: 9, absentDhuhr: 1, totalAsr: 8, absentAsr: 3, today })
    return {
      ctx: {
        ...sharedCtxFields,
        role: 'student',
        isAdmin: false,
        isChair: false,
        isCouncilAdvisor: false,
        isSavingsTreasurer: false,
        isStudentAffairsHead: false,
        isSchoolDirector: false,
        isExecutive: false,
        canCreateActivities: false,
        chairGender: null,
        canScanIbadatPrayer: false,
        isAttendanceDelegate: false,
        attendanceManagerGender: null,
        student,
        membership,
        teacher: null,
      },
      data: {
        announcements: baseAnnouncements,
        myAcks: new Set(),
        myRoutines: [
          { id: 9211, day_of_week: todayDow, time_range: '07:05–07:30', location: 'ลานกิจกรรมหญิง', task: 'จัดระเบียบแถวนักเรียนหญิงหน้าเสาธง' },
          { id: 9212, day_of_week: todayDow, time_range: '12:30–12:50', location: 'ห้องละหมาดหญิง', task: 'ตรวจสอบรายชื่อผู้เข้าปฏิบัติเวร' },
        ],
        myRoutineLogDone: new Set(),
        myAssignments: [
          { id: 9311, task: 'สรุปกำหนดการกีฬาสานสัมพันธ์หอพัก', due_date: localDateKey(shiftDays(today, 1)), status: 'open' },
        ],
        mySummaryData: {
          activities: mockActivities,
          myAttendance: [{ activity_id: 9901 }, { activity_id: 9902 }, { activity_id: 9903 }], // 3/4 attended -> total 18/22 = 81.8% (abs 18.2%)
        },
        myDailyDutyOverview: { unavailable: false, membership_id: memberId, records: dailyDutyRows },
        councilSavingsSnapshot: buildMockSavings({
          membershipId: memberId,
          termId: mockTermId,
          today,
          deposits: [
            { weekOffset: -3, amount: 20, method: 'cash' },
            { weekOffset: -2, amount: 20, method: 'cash' },
            { weekOffset: -1, amount: 20, method: 'transfer' },
          ],
        }),
        evalCriteria: baseEvalCriteria,
        evaluations: {},
        activities: mockActivities,
      },
    }
  }

  if (presetKey === 'member_over20') {
    const memberId = 9003
    const student = { id: 9103, full_name: 'นายมูฮัมหมัด รอฮิม (ตัวอย่าง)', student_code: '69003', main_room: 'ม.5/3', gender: 'ชาย', image_url: null }
    const membership = [{
      id: memberId,
      student_id: student.id,
      status: 'active',
      source: 'appointed',
      position_role: 'member',
      term_start_date: localDateKey(shiftDays(today, -60)),
      council_positions: { id: 3, position_name: 'ฝ่ายระเบียบวินัย', gender: 'M', is_elected: false },
    }]
    // 10 assembly (3 absent) + 11 dhuhr (2 absent) + 4 activities (2 attended) => 18/25 = 72% (abs 28% -> over_limit!)
    const dailyDutyRows = buildDailyDutyRows({ totalAssembly: 10, absentAssembly: 3, totalDhuhr: 11, absentDhuhr: 2, totalAsr: 8, absentAsr: 4, includeToday: false, today })
    return {
      ctx: {
        ...sharedCtxFields,
        role: 'student',
        isAdmin: false,
        isChair: false,
        isCouncilAdvisor: false,
        isSavingsTreasurer: false,
        isStudentAffairsHead: false,
        isSchoolDirector: false,
        isExecutive: false,
        canCreateActivities: false,
        chairGender: null,
        canScanIbadatPrayer: false,
        isAttendanceDelegate: false,
        attendanceManagerGender: null,
        student,
        membership,
        teacher: null,
      },
      data: {
        announcements: baseAnnouncements,
        myAcks: new Set(),
        myRoutines: [
          { id: 9221, day_of_week: todayDow, time_range: '07:05–07:30', location: 'ประตูหน้าโรงเรียน', task: 'ต้อนรับนักเรียนและตรวจเครื่องแต่งกาย' },
        ],
        myRoutineLogDone: new Set(),
        myAssignments: [
          { id: 9321, task: 'นัดพูดคุยกับหัวหน้าฝ่ายเรื่องการปรับตารางเวร', due_date: localDateKey(shiftDays(today, 1)), status: 'open' },
          { id: 9322, task: 'ส่งบันทึกการตรวจระเบียบประจำสัปดาห์', due_date: localDateKey(shiftDays(today, 3)), status: 'open' },
        ],
        mySummaryData: {
          activities: mockActivities,
          myAttendance: [{ activity_id: 9901 }, { activity_id: 9902 }],
        },
        myDailyDutyOverview: { unavailable: false, membership_id: memberId, records: dailyDutyRows },
        councilSavingsSnapshot: buildMockSavings({
          membershipId: memberId,
          termId: mockTermId,
          today,
          deposits: [],
        }),
        evalCriteria: baseEvalCriteria,
        evaluations: {},
        activities: mockActivities,
      },
    }
  }

  if (presetKey === 'chair_m') {
    const memberId = 9004
    const student = { id: 9104, full_name: 'นายซัยฟุดดีน อาแซ (ตัวอย่าง)', student_code: '69004', main_room: 'ม.5/1', gender: 'ชาย', image_url: null }
    const membership = [{
      id: memberId,
      student_id: student.id,
      status: 'active',
      source: 'elected',
      position_role: 'head',
      term_start_date: localDateKey(shiftDays(today, -60)),
      council_positions: { id: 4, position_name: 'ประธานสภานักเรียนฝ่ายชาย', gender: 'M', is_elected: true },
    }]
    // 11 assembly (0 absent) + 10 dhuhr (1 absent) + 4 activities (4 attended) => 24/25 = 96% (excellent!)
    const dailyDutyRows = buildDailyDutyRows({ totalAssembly: 11, absentAssembly: 0, totalDhuhr: 10, absentDhuhr: 1, totalAsr: 8, absentAsr: 1, today })
    return {
      ctx: {
        ...sharedCtxFields,
        role: 'student',
        isAdmin: false,
        isChair: true,
        isCouncilAdvisor: false,
        isSavingsTreasurer: false,
        isStudentAffairsHead: false,
        isSchoolDirector: false,
        isExecutive: false,
        canCreateActivities: true,
        chairGender: 'M',
        canScanIbadatPrayer: false,
        isAttendanceDelegate: true,
        attendanceManagerGender: 'M',
        student,
        membership,
        teacher: null,
      },
      data: {
        announcements: baseAnnouncements,
        myAcks: new Set([9801, 9802]),
        myRoutines: [
          { id: 9231, day_of_week: todayDow, time_range: '07:15–07:40', location: 'หน้าเสาธง', task: 'นำกล่าวคำปฏิญาณและสรุปงานเช้า' },
        ],
        myRoutineLogDone: new Set([9231]),
        myAssignments: [
          { id: 9331, task: 'ตรวจวาระประชุมสามัญสภานักเรียน ครั้งที่ 4', due_date: localDateKey(shiftDays(today, 2)), status: 'open' },
        ],
        mySummaryData: {
          activities: mockActivities,
          myAttendance: [{ activity_id: 9901 }, { activity_id: 9902 }, { activity_id: 9903 }, { activity_id: 9904 }],
        },
        myDailyDutyOverview: { unavailable: false, membership_id: memberId, records: dailyDutyRows },
        councilSavingsSnapshot: buildMockSavings({
          membershipId: memberId,
          termId: mockTermId,
          today,
          deposits: [
            { weekOffset: -3, amount: 50, method: 'transfer' },
            { weekOffset: -2, amount: 50, method: 'transfer' },
            { weekOffset: -1, amount: 50, method: 'transfer' },
            { weekOffset: 0, amount: 50, method: 'transfer' },
          ],
        }),
        evalCriteria: baseEvalCriteria,
        evaluations: {},
        activities: mockActivities,
      },
    }
  }

  if (presetKey === 'student_general') {
    const student = { id: 9105, full_name: 'นายอิสมาอีล ดือราแม (ตัวอย่าง)', student_code: '69005', main_room: 'ม.4/1', gender: 'ชาย', image_url: null }
    return {
      ctx: {
        ...sharedCtxFields,
        role: 'student',
        isAdmin: false,
        isChair: false,
        isCouncilAdvisor: false,
        isSavingsTreasurer: false,
        isStudentAffairsHead: false,
        isSchoolDirector: false,
        isExecutive: false,
        canCreateActivities: false,
        chairGender: null,
        canScanIbadatPrayer: false,
        isAttendanceDelegate: false,
        attendanceManagerGender: null,
        student,
        membership: [],
        teacher: null,
      },
      data: {
        announcements: baseAnnouncements,
        myAcks: new Set(),
        myRoutines: [],
        myRoutineLogDone: new Set(),
        myAssignments: [],
        mySummaryData: { activities: [], myAttendance: [] },
        myDailyDutyOverview: { unavailable: false, membership_id: null, records: [] },
        councilSavingsSnapshot: null,
        evalCriteria: baseEvalCriteria,
        evaluations: {},
        activities: mockActivities,
      },
    }
  }

  // council_advisor
  const teacher = { id: 9991, full_name: 'ครูที่ปรึกษาสภานักเรียน (ตัวอย่าง)', position: 'council_advisor', positions: ['council_advisor'] }
  const firstPosId = realCtx.positions?.[0]?.id ?? 1
  const mockAdvisorMembers = [
    { id: 9011, student_id: 9511, status: 'active', position_role: 'head', students: { full_name: 'นายอับดุลเลาะห์ ซาและ', student_code: '69011', main_room: 'ม.5/1', gender: 'ชาย' }, council_positions: { id: firstPosId, position_name: 'ฝ่ายประชาสัมพันธ์', gender: 'M', is_elected: true, sort_order: 1 } },
    { id: 9012, student_id: 9512, status: 'active', position_role: 'member', students: { full_name: 'นายฟารีส อาแว', student_code: '69012', main_room: 'ม.4/2', gender: 'ชาย' }, council_positions: { id: firstPosId, position_name: 'ฝ่ายระเบียบวินัย', gender: 'M', is_elected: false, sort_order: 2 } },
    { id: 9013, student_id: 9513, status: 'active', position_role: 'head', students: { full_name: 'น.ส.ฟาตีมะห์ มะมิง', student_code: '69013', main_room: 'ม.5/2', gender: 'หญิง' }, council_positions: { id: firstPosId, position_name: 'ฝ่ายกิจกรรม', gender: 'W', is_elected: true, sort_order: 3 } },
    { id: 9014, student_id: 9514, status: 'active', position_role: 'member', students: { full_name: 'น.ส.อามีนะห์ สาและ', student_code: '69014', main_room: 'ม.4/1', gender: 'หญิง' }, council_positions: { id: firstPosId, position_name: 'ฝ่ายวิชาการ', gender: 'W', is_elected: false, sort_order: 4 } },
  ]
  const mockAdvisorDutyRows = [
    // 9011 (male, normal): 10 assembly (0 abs) + 10 dhuhr (1 abs)
    ...buildDailyDutyRows({ totalAssembly: 10, absentAssembly: 0, totalDhuhr: 10, absentDhuhr: 1, totalAsr: 8, absentAsr: 1, today }).map(r => ({ ...r, membership_id: 9011 })),
    // 9012 (male, agreement >20%): 10 assembly (3 abs) + 10 dhuhr (3 abs)
    ...buildDailyDutyRows({ totalAssembly: 10, absentAssembly: 3, totalDhuhr: 10, absentDhuhr: 3, totalAsr: 8, absentAsr: 4, includeToday: false, today }).map(r => ({ ...r, membership_id: 9012 })),
    // 9013 (female, followup 16.7%): 10 assembly (2 abs) + 10 dhuhr (1 abs) + 4 activities (1 abs) = 4/24 absent
    ...buildDailyDutyRows({ totalAssembly: 10, absentAssembly: 2, totalDhuhr: 10, absentDhuhr: 1, totalAsr: 8, absentAsr: 2, today }).map(r => ({ ...r, membership_id: 9013 })),
    // 9014 (female, normal): 10 assembly (1 abs) + 10 dhuhr (0 abs)
    ...buildDailyDutyRows({ totalAssembly: 10, absentAssembly: 1, totalDhuhr: 10, absentDhuhr: 0, totalAsr: 8, absentAsr: 0, today }).map(r => ({ ...r, membership_id: 9014 })),
  ]
  const mockActivityAttendance = {
    9901: new Set([9511, 9512, 9513, 9514]),
    9902: new Set([9511, 9513, 9514]),
    9903: new Set([9511, 9513, 9514]),
    9904: new Set([9511, 9514]),
  }
  const curMonday = mondayOf(today)
  const makeTx = (id, mid, studentName, code, weekOffset, amount, method = 'cash', note = '') => {
    const wk = shiftDays(curMonday, weekOffset * 7)
    const dep = shiftDays(wk, 1)
    return {
      id,
      membership_id: mid,
      student_name: studentName,
      student_code: code,
      entry_type: 'deposit',
      amount,
      deposit_date: localDateKey(dep),
      week_start: localDateKey(wk),
      payment_method: method,
      note,
      reversal_of_id: null,
      recorded_by_name: 'เหรัญญิกสภา (ตัวอย่าง)',
      created_at: dep.toISOString(),
    }
  }
  const mockSavingsTransactions = [
    makeTx(9601, 9011, 'นายอับดุลเลาะห์ ซาและ', '69011', 0, 20, 'cash', 'ออมสัปดาห์นี้'),
    makeTx(9602, 9013, 'น.ส.ฟาตีมะห์ มะมิง', '69013', 0, 30, 'transfer', 'โอนพร้อมเพย์'),
    makeTx(9603, 9011, 'นายอับดุลเลาะห์ ซาและ', '69011', -1, 20, 'cash'),
    makeTx(9604, 9012, 'นายฟารีส อาแว', '69012', -1, 20, 'cash'),
    makeTx(9605, 9013, 'น.ส.ฟาตีมะห์ มะมิง', '69013', -1, 20, 'transfer'),
    makeTx(9606, 9014, 'น.ส.อามีนะห์ สาและ', '69014', -1, 20, 'cash'),
    makeTx(9607, 9011, 'นายอับดุลเลาะห์ ซาและ', '69011', -2, 20, 'cash'),
    makeTx(9608, 9014, 'น.ส.อามีนะห์ สาและ', '69014', -2, 20, 'cash'),
  ]
  const mockSavingsMembers = [
    { membership_id: 9011, student_id: 9511, full_name: 'นายอับดุลเลาะห์ ซาและ', student_code: '69011', main_room: 'ม.5/1', position_name: 'ฝ่ายประชาสัมพันธ์', gender: 'M', this_week_amount: 20, total_amount: 60 },
    { membership_id: 9012, student_id: 9512, full_name: 'นายฟารีส อาแว', student_code: '69012', main_room: 'ม.4/2', position_name: 'ฝ่ายระเบียบวินัย', gender: 'M', this_week_amount: 0, total_amount: 20 },
    { membership_id: 9013, student_id: 9513, full_name: 'น.ส.ฟาตีมะห์ มะมิง', student_code: '69013', main_room: 'ม.5/2', position_name: 'ฝ่ายกิจกรรม', gender: 'W', this_week_amount: 30, total_amount: 50 },
    { membership_id: 9014, student_id: 9514, full_name: 'น.ส.อามีนะห์ สาและ', student_code: '69014', main_room: 'ม.4/1', position_name: 'ฝ่ายวิชาการ', gender: 'W', this_week_amount: 0, total_amount: 40 },
  ]
  const mockAdvisorApps = [
    { id: 9401, student_id: 9501, position_id: firstPosId, status: 'pending', created_at: shiftDays(today, -1).toISOString(), students: { full_name: 'นายฮาซัน ยูโซะ (ตัวอย่าง)', student_code: '69101', main_room: 'ม.4/3' }, council_positions: { position_name: 'ฝ่ายกิจกรรม', gender: 'M' } },
    { id: 9402, student_id: 9502, position_id: firstPosId, status: 'pending', created_at: shiftDays(today, -2).toISOString(), students: { full_name: 'น.ส.อามีนะห์ สาและ (ตัวอย่าง)', student_code: '69102', main_room: 'ม.5/2' }, council_positions: { position_name: 'ฝ่ายประชาสัมพันธ์', gender: 'W' } },
    { id: 9403, student_id: 9503, position_id: firstPosId, status: 'interview_scheduled', created_at: shiftDays(today, -4).toISOString(), students: { full_name: 'นายฟารีส อาแว (ตัวอย่าง)', student_code: '69103', main_room: 'ม.4/1' }, council_positions: { position_name: 'ฝ่ายระเบียบวินัย', gender: 'M' } },
    { id: 9404, student_id: 9504, position_id: firstPosId, status: 'interviewed', created_at: shiftDays(today, -6).toISOString(), students: { full_name: 'น.ส.ซอฟียะห์ มะ (ตัวอย่าง)', student_code: '69104', main_room: 'ม.5/1' }, council_positions: { position_name: 'ฝ่ายวิชาการ', gender: 'W' } },
  ]
  const mockAdvisorDocs = [
    { id: 9601, title: 'โครงการค่ายเสริมทักษะผู้นำ YLA (ตัวอย่าง)', form_key: 'FORM_09_1_PROJECT_PROPOSAL', position_id: firstPosId, status: 'pending_advisor', budget_total: 15000, form_version: 1 },
  ]
  const mockTeamProposals = [
    { id: 9701, gender: 'M', status: 'proposed', comment: 'เสนอรายชื่อคณะทำงานฝ่ายประชาสัมพันธ์', council_team_proposal_members: [{}, {}, {}] },
  ]
  const mockCampaignReviews = [
    { id: 9751, campaign_status: 'pending', status: 'pending' },
  ]
  return {
    ctx: {
      ...sharedCtxFields,
      members: mockAdvisorMembers,
      role: 'teacher',
      isAdmin: false,
      isChair: false,
      isCouncilAdvisor: true,
      isSavingsTreasurer: false,
      isStudentAffairsHead: false,
      isSchoolDirector: false,
      isExecutive: false,
      canCreateActivities: true,
      chairGender: null,
      canScanIbadatPrayer: true,
      isAttendanceDelegate: false,
      attendanceManagerGender: null,
      advisorPositionIds: [firstPosId],
      student: null,
      membership: [],
      teacher,
    },
    data: {
      announcements: baseAnnouncements,
      myAcks: new Set(),
      myRoutines: [],
      myRoutineLogDone: new Set(),
      myAssignments: [],
      mySummaryData: { activities: [], myAttendance: [] },
      myDailyDutyOverview: { unavailable: false, membership_id: null, records: [] },
      dutyCalendarRecords: mockAdvisorDutyRows,
      dutyCalendarActivities: mockActivities,
      dutyCalendarActivityAttendance: mockActivityAttendance,
      councilSavingsSnapshot: {
        term_id: mockTermId,
        week_start: localDateKey(curMonday),
        total_amount: 170,
        this_week_amount: 50,
        contributors_this_week: 2,
        member_count: 4,
        is_manager: true,
        my_membership_id: null,
        members: mockSavingsMembers,
        transactions: mockSavingsTransactions,
      },
      evalCriteria: baseEvalCriteria,
      evaluations: {},
      activities: mockActivities,
      adminApps: mockAdvisorApps,
      docs: mockAdvisorDocs,
      teamProposals: mockTeamProposals,
      campaignReviews: mockCampaignReviews,
    },
  }
}

export function renderRolePreviewBanner({ preset, esc }) {
  if (!preset) return ''
  return `
    <div class="bg-[var(--gold-soft)] border-b border-[var(--gold-soft-line)] px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2 min-w-0">
        <span class="rounded-full bg-[var(--gold)] text-white px-2.5 py-0.5 text-[0.6875rem] font-extrabold flex-shrink-0">โหมดจำลอง</span>
        <p class="text-xs font-bold text-[var(--gold-ink)] truncate">${esc(preset.label)} <span class="font-normal opacity-80 hidden sm:inline">· ข้อมูลตัวอย่าง ไม่บันทึกลงฐานข้อมูลจริง</span></p>
      </div>
      <div class="flex items-center gap-1.5 flex-shrink-0">
        <button type="button" id="btn-preview-switch-role" class="min-h-9 px-3 rounded-xl border border-[var(--gold-soft-line)] bg-[var(--surface)] text-[var(--ink)] text-xs font-bold hover:opacity-90 transition">เปลี่ยนบทบาท</button>
        <button type="button" id="btn-preview-exit" class="min-h-9 px-3 rounded-xl bg-[var(--ink)] text-[var(--surface)] text-xs font-bold hover:opacity-90 transition">กลับมุมมองจริง</button>
      </div>
    </div>`
}

export function openRolePreviewPickerModal({ activeKey = null, onSelect, esc }) {
  document.getElementById('council-role-preview-modal')?.remove()
  const modal = document.createElement('div')
  modal.id = 'council-role-preview-modal'
  modal.className = 'fixed inset-0 z-[320] bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4'
  modal.setAttribute('role', 'dialog')
  modal.setAttribute('aria-modal', 'true')
  modal.setAttribute('aria-label', 'จำลองมุมมองระบบสภานักเรียน')

  modal.innerHTML = `
    <section class="council-sheet-panel w-full sm:max-w-lg max-h-[88dvh] overflow-hidden rounded-t-3xl sm:rounded-3xl border border-[var(--line-soft)] bg-[var(--surface)] shadow-2xl flex flex-col" style="padding-bottom: env(safe-area-inset-bottom);">
      <div class="flex justify-center pt-2.5 pb-1 sm:hidden"><span class="w-10 h-1 rounded-full bg-[var(--line)]"></span></div>
      <header class="flex items-start justify-between gap-3 px-5 py-4 border-b border-[var(--line-soft)]">
        <div class="min-w-0">
          <h2 class="text-base font-extrabold text-[var(--ink)]">จำลองมุมมองสภานักเรียน</h2>
          <p class="text-xs text-[var(--muted)] mt-0.5">ดูหน้าตาและทดสอบการทำงานของแต่ละบทบาทด้วยข้อมูลตัวอย่าง ไม่กระทบฐานข้อมูลจริง</p>
        </div>
        <button type="button" data-close-preview class="min-w-11 min-h-11 rounded-full flex items-center justify-center text-[var(--muted)] hover:bg-[var(--surface-2)] flex-shrink-0" aria-label="ปิด">
          ${councilIcon('x', 'w-5 h-5')}
        </button>
      </header>
      <div class="overflow-y-auto p-4 space-y-2.5">
        ${PREVIEW_ROLE_PRESETS.map(p => {
          const isCurrent = p.key === activeKey
          const badgeCls = TONE_BADGE_CLS[p.tone] || TONE_BADGE_CLS.neutral
          return `
            <button type="button" data-preview-role="${p.key}" class="w-full text-left rounded-2xl border p-3.5 transition flex items-start gap-3 min-h-[68px] ${isCurrent ? 'border-[var(--primary)] bg-[var(--primary-soft)]' : 'border-[var(--line-soft)] bg-[var(--surface-2)] hover:border-[var(--primary-45)]'}">
              <span class="mt-0.5 w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0 ${badgeCls}">
                ${councilIcon(p.icon, 'w-5 h-5')}
              </span>
              <span class="min-w-0 flex-1">
                <span class="flex flex-wrap items-center gap-1.5">
                  <span class="text-sm font-extrabold text-[var(--ink)]">${esc(p.label)}</span>
                  <span class="rounded-full border px-2 py-0.5 text-[0.625rem] font-bold ${badgeCls}">${esc(p.badge)}</span>
                </span>
                <span class="block text-xs text-[var(--muted)] mt-1 leading-relaxed">${esc(p.description)}</span>
              </span>
            </button>`
        }).join('')}
      </div>
      ${activeKey ? `
        <footer class="p-4 border-t border-[var(--line-soft)] bg-[var(--surface)]">
          <button type="button" id="modal-preview-exit" class="w-full min-h-12 rounded-2xl bg-[var(--ink)] text-[var(--surface)] text-sm font-extrabold hover:opacity-90 transition">กลับสู่มุมมองจริงของฉัน</button>
        </footer>` : ''}
    </section>`

  const close = () => {
    document.removeEventListener('keydown', onKey)
    modal.remove()
  }
  const onKey = e => {
    if (e.key === 'Escape') close()
  }
  document.addEventListener('keydown', onKey)
  modal.addEventListener('click', e => { if (e.target === modal) close() })
  modal.querySelectorAll('[data-close-preview]').forEach(btn => btn.addEventListener('click', close))
  modal.querySelectorAll('[data-preview-role]').forEach(btn => btn.addEventListener('click', () => {
    const key = btn.dataset.previewRole
    close()
    onSelect?.(key)
  }))
  modal.querySelector('#modal-preview-exit')?.addEventListener('click', () => {
    close()
    onSelect?.(null)
  })
  document.body.appendChild(modal)
}
