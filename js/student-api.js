import { getAssignmentImageReviews, getReviewImageUrl } from './assignment-annotations-api.js'
import { supabase } from './supabase.js'
import { isMissingFunction } from './supabase-errors.js'
import { _generateSessions, _dateInputValue } from './teacher-views-utils.js'
import { getClassSessionDOWs, getSystemConfig } from './api.js'
import { isGradeColumn, effectiveScore, scoreForGrade } from './score-display.js'

// ─── Student Profile ──────────────────────────────────────────────────────────
const STUDENT_PROFILE_CACHE_PREFIX = 'pp5-student-profile-preferences-v1:'
const STUDENT_AVATAR_DB = 'pp5-student-profile-cache'
let _studentAvatarDbPromise

function _profileCacheKey(profileId) {
  return `${STUDENT_PROFILE_CACHE_PREFIX}${profileId}`
}

export function getCachedMyStudentProfilePreferences(profileId) {
  if (!profileId) return null
  try {
    const cached = JSON.parse(localStorage.getItem(_profileCacheKey(profileId)) || 'null')
    return cached?.preferences ? cached.preferences : null
  } catch { return null }
}

export function isMyStudentProfilePreferencesCacheFresh(profileId, maxAgeMs = 6 * 60 * 60 * 1000) {
  if (!profileId) return false
  try {
    const cached = JSON.parse(localStorage.getItem(_profileCacheKey(profileId)) || 'null')
    return Boolean(cached?.preferences && Number.isFinite(cached.savedAt) && Date.now() - cached.savedAt < maxAgeMs)
  } catch { return false }
}

function _cacheMyStudentProfilePreferences(profileId, preferences) {
  if (!profileId || !preferences) return
  try {
    localStorage.setItem(_profileCacheKey(profileId), JSON.stringify({ preferences, savedAt: Date.now() }))
  } catch { /* Private mode or a full local store: fall back to the server. */ }
}

function _openStudentAvatarDb() {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null)
  if (!_studentAvatarDbPromise) {
    _studentAvatarDbPromise = new Promise(resolve => {
      try {
        const request = indexedDB.open(STUDENT_AVATAR_DB, 1)
        request.onupgradeneeded = () => {
          const db = request.result
          if (!db.objectStoreNames.contains('avatars')) db.createObjectStore('avatars', { keyPath: 'profileId' })
        }
        request.onsuccess = () => resolve(request.result)
        request.onerror = request.onblocked = () => resolve(null)
      } catch { resolve(null) }
    })
  }
  return _studentAvatarDbPromise
}

export async function getCachedMyStudentProfileImage(profileId, expectedPath) {
  if (!profileId || !expectedPath) return null
  const db = await _openStudentAvatarDb()
  if (!db) return null
  return new Promise(resolve => {
    try {
      const request = db.transaction('avatars', 'readonly').objectStore('avatars').get(profileId)
      request.onsuccess = () => {
        const cached = request.result
        resolve(cached?.path === expectedPath && cached.blob instanceof Blob ? URL.createObjectURL(cached.blob) : null)
      }
      request.onerror = () => resolve(null)
    } catch { resolve(null) }
  })
}

export async function cacheMyStudentProfileImage(profileId, path, blob) {
  if (!profileId || !path || !(blob instanceof Blob)) return
  const db = await _openStudentAvatarDb()
  if (!db) return
  await new Promise(resolve => {
    try {
      const transaction = db.transaction('avatars', 'readwrite')
      transaction.objectStore('avatars').put({ profileId, path, blob, savedAt: Date.now() })
      transaction.oncomplete = transaction.onerror = transaction.onabort = () => resolve()
    } catch { resolve() }
  })
}

export async function getMyStudentProfile() {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return null
  const { data, error } = await supabase
    .from('students')
    .select('id, student_code, full_name, main_room, religion_room, gender, image_url, profile_id, house_color, team_color_id, sports_shirt_size, can_scan_prayer')
    .eq('profile_id', session.user.id)
    .maybeSingle()
  if (error) throw error
  return data
}

export async function getMyStudentProfilePreferences() {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return null
  const { data, error } = await supabase
    .from('student_profile_preferences')
    .select('profile_image_path, theme_color')
    .eq('profile_id', session.user.id)
    .maybeSingle()
  if (error) throw error
  const preferences = { profile_image_path: data?.profile_image_path ?? null, theme_color: data?.theme_color ?? 'mint' }
  _cacheMyStudentProfilePreferences(session.user.id, preferences)
  if (!data?.profile_image_path) return { ...preferences, profile_image_url: null }
  const { data: signed, error: urlError } = await supabase.storage
    .from('student-profile-avatars')
    .createSignedUrl(data.profile_image_path, 3600)
  if (urlError) throw urlError
  return { ...preferences, profile_image_url: signed.signedUrl }
}

export async function saveMyStudentProfilePreferences({ themeColor, profileImagePath } = {}) {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) throw new Error('กรุณาเข้าสู่ระบบอีกครั้ง')
  const { data: current, error: readError } = await supabase
    .from('student_profile_preferences')
    .select('profile_image_path, theme_color')
    .eq('profile_id', session.user.id)
    .maybeSingle()
  if (readError) throw readError
  const values = {
    profile_id: session.user.id,
    profile_image_path: profileImagePath === undefined ? current?.profile_image_path ?? null : profileImagePath,
    theme_color: themeColor === undefined ? current?.theme_color ?? 'mint' : themeColor,
    updated_at: new Date().toISOString(),
  }
  const { error } = await supabase
    .from('student_profile_preferences')
    .upsert(values, { onConflict: 'profile_id' })
  if (error) throw error
  _cacheMyStudentProfilePreferences(session.user.id, {
    profile_image_path: values.profile_image_path,
    theme_color: values.theme_color,
  })
}

export async function uploadMyStudentProfileImage(file) {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) throw new Error('กรุณาเข้าสู่ระบบอีกครั้ง')
  const extension = ({ 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' })[file?.type]
  if (!extension) throw new Error('รองรับไฟล์ JPG, PNG หรือ WebP เท่านั้น')
  if (file.size > 5 * 1024 * 1024) throw new Error('ขนาดรูปต้องไม่เกิน 5 MB')
  const path = `${session.user.id}/avatar-${Date.now()}.${extension}`
  const { error } = await supabase.storage.from('student-profile-avatars').upload(path, file, {
    contentType: file.type,
    cacheControl: '3600',
    upsert: false,
  })
  if (error) throw error
  return path
}

export async function deleteMyStudentProfileImage(path) {
  if (!path) return
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) throw new Error('กรุณาเข้าสู่ระบบอีกครั้ง')
  const { error } = await supabase.storage.from('student-profile-avatars').remove([path])
  if (error) throw error
}

// ผูกอีเมลส่วนตัวของตัวเอง (สำหรับกู้คืนรหัสผ่านในอนาคต) — อัปเดตทันที ไม่ต้องกดยืนยันจากอีเมล
export async function updateStudentEmail(newEmail) {
  const { error } = await supabase.rpc('student_update_own_email', { p_new_email: newEmail })
  if (error) throw error
}

// ─── Enrolled Classes ─────────────────────────────────────────────────────────
export async function getMyEnrolledClasses(studentId, selectedAcademicYear = null, selectedSemester = null) {
  if (selectedAcademicYear != null && selectedSemester != null) {
    const cfg = await getSystemConfig().catch(() => ({}))
    const currentYear = Number(cfg.academicYear ?? cfg.academic_year)
    const currentSemester = Number(cfg.semester)
    if (Number(selectedAcademicYear) !== currentYear || Number(selectedSemester) !== currentSemester) {
      const { data, error } = await supabase.rpc('get_student_enrolled_classes_for_term', {
        p_student_id: studentId,
        p_academic_year: Number(selectedAcademicYear),
        p_semester: Number(selectedSemester),
      })
      if (!error && Array.isArray(data)) return data
      if (error && !isMissingFunction(error, 'get_student_enrolled_classes_for_term')) throw error
    }
  }
  const { data: rpcClasses, error: rpcErr } = await supabase
    .rpc('get_student_enrolled_classes', { p_student_id: studentId })
  const rpcHasTermFields = Array.isArray(rpcClasses)
    && rpcClasses.every(row => row?.academic_year != null && row?.semester != null)
  if (!rpcErr && Array.isArray(rpcClasses) && rpcHasTermFields) {
    const cfg = await getSystemConfig().catch(() => ({}))
    const academicYear = Number(cfg.academicYear ?? cfg.academic_year)
    const semester = Number(cfg.semester)
    if (!Number.isInteger(academicYear) || ![1, 2].includes(semester)) return []
    return rpcClasses.filter(row => Number(row.academic_year) === academicYear && Number(row.semester) === semester)
  }

  if (rpcErr && !isMissingFunction(rpcErr, 'get_student_enrolled_classes')) {
    throw rpcErr ?? new Error('ข้อมูลรายวิชาจากระบบไม่ถูกต้อง')
  }

  const cfg = await getSystemConfig().catch(() => ({}))
  const academicYear = Number(cfg.academicYear ?? cfg.academic_year)
  const semester = Number(cfg.semester)
  if (!Number.isInteger(academicYear) || ![1, 2].includes(semester)) return []
  const isCurrentTerm = row => Number(row?.academic_year) === academicYear && Number(row?.semester) === semester

  const { data, error } = await supabase
    .from('class_students')
    .select(`
      class_id,
      classes (
        id, class_name, skill_group, google_sheet_id, subject_group_override, academic_year, semester,
        day1_date, day2_date, day3_date, day4_date, day5_date, day6_date,
        master_subjects (
          id, subject_code, subject_name, dept, grade_level, credit, teacher_id, subject_group,
          teachers ( id, full_name, phone, image_url, category )
        )
      )
    `)
    .eq('student_id', studentId)
  if (!error) {
    const classes = (data ?? []).map(r => r.classes).filter(Boolean).filter(isCurrentTerm)
    if (classes.length || !data?.length) return classes
  }
  // Only a missing embed relationship can use the compatibility query.
  if (error && error.code !== 'PGRST200') throw error

  // Fallback for the student portal: if a deep PostgREST embed fails or returns
  // null nested rows, keep the page useful by loading the class rows directly.
  const { data: enrollments, error: enrollErr } = await supabase
    .from('class_students')
    .select('class_id')
    .eq('student_id', studentId)
  if (enrollErr) throw (error ?? enrollErr)

  const classIds = [...new Set((enrollments ?? []).map(r => r.class_id).filter(Boolean))]
  if (!classIds.length) {
    if (error) throw error
    return []
  }

  const { data: classes, error: classErr } = await supabase
    .from('classes')
    .select(`
      id, class_name, skill_group, google_sheet_id, subject_group_override, academic_year, semester,
      day1_date, day2_date, day3_date, day4_date, day5_date, day6_date,
      master_subjects (
        id, subject_code, subject_name, dept, grade_level, credit, teacher_id, subject_group,
        teachers ( id, full_name, phone, image_url, category )
      )
    `)
    .in('id', classIds)
  if (classErr) throw (error ?? classErr)
  return (classes ?? []).filter(isCurrentTerm)
}

// ─── Scores ───────────────────────────────────────────────────────────────────
export async function getMyScores(studentId, classId) {
  const { data: cols, error: colsError } = await supabase
    .from('class_score_columns')
    .select('id, assignment_name, assignment_type, max_score, sheet_column, column_type, formula, formula_refs, bonus_formula, sort_order')
    .eq('class_id', classId)
    .order('sort_order', { ascending: true })
    .order('id')
  if (colsError) throw colsError
  if (!cols?.length) return { columns: [], scores: [] }

  const { data: scores, error } = await supabase
    .from('student_scores')
    .select('assignment_id, original_score, retake_score, final_score, score_formula, score_formula_refs')
    .eq('student_id', studentId)
    .in('assignment_id', cols.map(c => c.id))
  if (error) throw error

  return { columns: cols ?? [], scores: scores ?? [] }
}

// ─── Attendance ───────────────────────────────────────────────────────────────
export async function getMyAttendance(studentId, classId) {
  const { data, error } = await supabase
    .from('attendances')
    .select('session_number, check_date, status')
    .eq('student_id', studentId)
    .eq('class_id', classId)
    .order('session_number')
  if (error) throw error
  return data ?? []
}

// ─── Exam Requests ────────────────────────────────────────────────────────────
export async function getMyExamRequests(studentId) {
  const { data, error } = await supabase
    .from('exam_requests')
    .select(`
      id, request_type, requested_date, requested_period_no,
      reason, status, teacher_comment, exam_attended, exam_score,
      classes ( id, class_name, master_subjects ( subject_name, subject_code ) ),
      class_score_columns ( assignment_name, max_score )
    `)
    .eq('student_id', studentId)
    .order('id', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function getMissedExamCount(studentId) {
  const { count, error } = await supabase
    .from('exam_requests')
    .select('*', { count: 'exact', head: true })
    .eq('student_id', studentId)
    .eq('exam_attended', false)
  if (error) throw error
  return count ?? 0
}

export async function submitExamRequest(payload) {
  // ตรวจสอบจำนวนผิดนัดก่อนยื่น
  const missed = await getMissedExamCount(payload.student_id)
  if (missed >= 2) throw new Error('ไม่สามารถยื่นคำร้องได้ เนื่องจากผิดนัดสอบครบ 2 ครั้งแล้ว')
  const { error } = await supabase.from('exam_requests').insert(payload)
  if (error) throw error
}

export async function cancelExamRequest(id) {
  const { error } = await supabase
    .from('exam_requests')
    .delete()
    .eq('id', id)
    .eq('status', 'pending')
  if (error) throw error
}

// ─── Teacher Full Schedule (all periods) ─────────────────────────────────────
export async function getTeacherFullSchedule(teacherId, classId = null) {
  if (classId) {
    const { data, error } = await supabase
      .rpc('get_enrolled_teacher_schedule', { p_class_id: classId })
    if (!error) return data ?? []
    console.warn('get_enrolled_teacher_schedule failed, falling back to direct query:', error)
  }

  const { data, error } = await supabase
    .from('teacher_schedules')
    .select('day_of_week, period_no, span_periods, subject_id, subject_name, class_name, teacher_name')
    .eq('teacher_id', teacherId)
    .order('day_of_week')
    .order('period_no')
  if (error) throw error
  return data ?? []
}

// ─── School Periods ───────────────────────────────────────────────────────────
export async function getSchoolPeriods() {
  const { data, error } = await supabase
    .from('school_periods')
    .select('period_no, start_time, end_time')
    .order('period_no')
  if (error) throw error
  return data ?? []
}

// ─── Score Columns for a class ────────────────────────────────────────────────
export async function getScoreColumnsForClass(classId) {
  const { data, error } = await supabase
    .from('class_score_columns')
    .select('id, assignment_name, assignment_type, max_score, column_type')
    .eq('class_id', classId)
    .order('id')
  if (error) throw error
  return data ?? []
}

// ─── My Cross-System Scores ──────────────────────────────────────────────────
export async function getMyLifeSkillScores(studentId, academicYear, semester) {
  let q = supabase.from('life_skill_columns')
    .select('id, name, max_score, sheet_col, sort_order, category')
    .eq('show_to_students', true)
    .order('sort_order').order('id')
  if (academicYear) q = q.eq('academic_year', Number(academicYear))
  if (semester) q = q.eq('semester', Number(semester))
  const { data: columns, error: colErr } = await q
  if (colErr) throw colErr
  if (!columns?.length) return { columns: [], scores: [] }

  const { data: scores, error } = await supabase.from('life_skill_scores')
    .select('column_id, score')
    .eq('student_id', studentId)
    .in('column_id', columns.map(c => c.id))
  if (error) throw error
  return { columns, scores: scores ?? [] }
}

export async function getMyReadingScores(studentId, academicYear, semester) {
  let q = supabase.from('reading_score_columns')
    .select('id, name, max_score, sheet_col, sort_order')
    .order('sort_order').order('id')
  if (academicYear) q = q.eq('academic_year', Number(academicYear))
  if (semester) q = q.eq('semester', Number(semester))
  const { data: columns, error: colErr } = await q
  if (colErr) throw colErr
  if (!columns?.length) return { columns: [], scores: [] }

  const { data: scores, error } = await supabase.from('reading_scores')
    .select('column_id, score')
    .eq('student_id', studentId)
    .in('column_id', columns.map(c => c.id))
  if (error) throw error
  return { columns, scores: scores ?? [] }
}

export async function getMyPrayerRecords(studentId, academicYear = null, semester = null, startDate = null, endDate = null) {
  let query = supabase.from('prayer_records')
    .select('check_date, status, week_number, location')
    .eq('student_id', studentId)
  // Older/scanner-created rows may not have academic_year/semester populated.
  // The term date range is the reliable scope for those records.
  if (startDate && endDate) {
    query = query.gte('check_date', startDate).lte('check_date', endDate)
  } else {
    if (academicYear != null) query = query.eq('academic_year', Number(academicYear))
    if (semester != null) query = query.eq('semester', Number(semester))
  }
  const { data, error } = await query.order('check_date')
  if (error) throw error
  return data ?? []
}

// ─── House Color ──────────────────────────────────────────────────────────────
export async function getHouseColorHex(colorName) {
  if (!colorName) return null
  const cacheKey = `pp5-student-house-color-v1:${colorName}`
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null')
    if (cached?.hex && Date.now() - cached.savedAt < 24 * 60 * 60 * 1000) return cached.hex
  } catch { /* Ignore unavailable local storage. */ }
  const { data } = await supabase
    .from('house_groups')
    .select('color_hex, gender')
    .eq('name', colorName)
    .limit(1)
    .maybeSingle()
  const hex = data?.color_hex ?? null
  if (hex) {
    try { localStorage.setItem(cacheKey, JSON.stringify({ hex, savedAt: Date.now() })) } catch { /* Cache is optional. */ }
  }
  return hex
}

// ─── Daily Schedule (for overview routine widget) ─────────────────────────────
// หาคาบที่ตรงกับ "วันนี้" ของ class_ids ที่ระบุ (class_schedule_links → teacher_schedules
// → school_periods) — แยกเป็น helper กลาง เพราะใช้ร่วมกันทั้ง getStudentDailySchedule
// (ทุกวิชาที่ลงทะเบียน) และ getMyAttendanceDelegateClasses (เฉพาะห้องที่เปิดมอบหมายเช็คชื่อ)
async function _getTodayScheduleRowsForClassIds(classIds) {
  if (!classIds?.length) return { rows: [], hasAnyLink: new Set() }
  const { data: links } = await supabase
    .from('class_schedule_links')
    .select('class_id, teacher_schedules(id, day_of_week, period_no, span_periods, subject_name, class_name)')
    .in('class_id', classIds)

  const todayDow = new Date().getDay() // 0=Sun, 1=Mon, ...
  const hasAnyLink = new Set((links ?? []).map(l => l.class_id))

  const scheduleRows = []
  for (const link of links ?? []) {
    const sched = link.teacher_schedules
    if (!sched || sched.day_of_week !== todayDow) continue
    scheduleRows.push({ classId: link.class_id, sched })
  }

  const { data: periods } = await supabase
    .from('school_periods')
    .select('period_no, start_time, end_time')
    .order('period_no')
  const periodMap = Object.fromEntries((periods ?? []).map(p => [p.period_no, p]))

  const rows = scheduleRows
    .map(({ classId, sched }) => {
      const firstPeriodNo = Number(sched.period_no)
      const span = Math.max(1, Number(sched.span_periods) || 1)
      const period = periodMap[firstPeriodNo] ?? null
      const actualEndPeriod = periodMap[firstPeriodNo + span - 1] ?? period
      return { classId, sched, period, actualEndPeriod }
    })
    .sort((a, b) => (a.sched.period_no ?? 0) - (b.sched.period_no ?? 0))

  return { rows, hasAnyLink }
}

export async function getStudentDailySchedule(studentId) {
  // ดึง class_ids ทั้งหมดที่นักเรียนลงทะเบียน
  const { data: enrollment } = await supabase
    .from('class_students')
    .select('class_id, classes(id, class_name, academic_year, semester, master_subjects(subject_name, subject_code, subject_group, teachers(full_name)))')
    .eq('student_id', studentId)
  if (!enrollment?.length) return { linked: [], unlinked: [] }

  const classIds = enrollment.map(e => e.class_id)
  const classMap = Object.fromEntries(enrollment.map(e => [e.class_id, e.classes]))
  const { rows, hasAnyLink } = await _getTodayScheduleRowsForClassIds(classIds)

  // class ที่ไม่เคย link ตารางสอนเลย (ไม่ใช่แค่ไม่มีคาบวันนี้)
  const unlinked = enrollment
    .filter(e => !hasAnyLink.has(e.class_id))
    .map(e => e.classes)
    .filter(Boolean)

  const linked = rows.map(({ classId, sched, period }) => ({ cls: classMap[classId], sched, period }))

  return { linked, unlinked }
}

// เวลาปัจจุบันอยู่ในช่วงคาบนี้ไหม (ใช้ร่วมกันทุกจุดที่ต้องเช็ค "กำลังเรียนอยู่ตอนนี้")
export function isPeriodNow(period) {
  if (!period?.start_time || !period?.end_time) return false
  const toSec = t => {
    const [h, m, s] = String(t).split(':').map(Number)
    return (h || 0) * 3600 + (m || 0) * 60 + (s || 0)
  }
  const now = new Date()
  const nowSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()
  return nowSec >= toSec(period.start_time) && nowSec < toSec(period.end_time)
}

// ─── มอบหมายเช็คชื่อแทนครู — เฉพาะห้องที่ครูมอบหมายชื่อไว้จริงในตาราง attendance_delegates
// (ครูเลือกเอง ไม่จำเป็นต้องเป็นหัวหน้า/รองหัวหน้าห้องจริง) และเปิด attendance_delegate_enabled ไว้ ──
export async function getMyAttendanceDelegateClasses(student) {
  if (!student?.id) return []
  const { data: delegateRows, error: delErr } = await supabase
    .from('attendance_delegates')
    .select(`
      class_id,
      classes!inner (
        id, class_name, course_id, attendance_delegate_enabled,
        day1_date, day2_date, day3_date, day4_date, day5_date, day6_date,
        master_subjects ( subject_name, subject_code, subject_group, credit, teachers(full_name) )
      )
    `)
    .eq('student_id', student.id)
    .eq('classes.attendance_delegate_enabled', true)
  if (delErr) throw delErr
  const classes = (delegateRows ?? []).map(r => r.classes).filter(Boolean)
  if (!classes.length) return []

  const classIds = classes.map(c => c.id)
  const { rows } = await _getTodayScheduleRowsForClassIds(classIds)
  const rowsByClass = new Map()
  rows.forEach(r => { if (!rowsByClass.has(r.classId)) rowsByClass.set(r.classId, r) })

  const todayDs = _dateInputValue(new Date())

  const result = []
  for (const cls of classes) {
    const row = rowsByClass.get(cls.id)
    if (!row) continue // ไม่มีคาบวันนี้สำหรับห้องนี้
    const ms = cls.master_subjects
    const isACDMVOC = ms?.subject_group === 'ACDMVOC'
    const dowPattern = await getClassSessionDOWs(cls.id).catch(() => [])
    const sessions = _generateSessions(cls, ms?.credit ?? 1, dowPattern.length ? dowPattern : null, isACDMVOC)
    const todaySession = sessions.find(s => s.ds === todayDs)
    if (!todaySession) continue
    result.push({ cls, ms, period: row.period, sessionNumber: todaySession.n, checkDate: todaySession.ds })
  }
  return result
}

// ─── All Announcements for student (across all enrolled classes) ──────────────
export async function getStudentAllAnnouncements(studentId) {
  const { data: enrollment } = await supabase
    .from('class_students')
    .select('class_id, classes(id, class_name, master_subjects(subject_name, subject_code))')
    .eq('student_id', studentId)
  if (!enrollment?.length) return []

  const classIds = enrollment.map(e => e.class_id)
  const classMap = Object.fromEntries(enrollment.map(e => [e.class_id, e.classes]))

  const { data, error } = await supabase
    .from('announcements')
    .select('id, title, body, priority, ann_type, file_url, attachment_urls, deadline_at, created_at, target_class_ids')
    .eq('is_active', true)
    .not('target_class_ids', 'is', null)
  if (error) throw error

  // กรองเฉพาะประกาศที่ target ห้องของนักเรียน และ attach ข้อมูลวิชา
  const result = []
  for (const ann of data ?? []) {
    const matchedClassId = (ann.target_class_ids ?? []).find(id => classIds.includes(id))
    if (!matchedClassId) continue
    result.push({ ...ann, cls: classMap[matchedClassId] ?? null })
  }

  // เรียง: pinned → deadline (closest) → general (newest)
  return result.sort((a, b) => {
    if ((b.priority||0) !== (a.priority||0)) return (b.priority||0) - (a.priority||0)
    const aIsDeadline = a.ann_type === 'deadline' && a.deadline_at
    const bIsDeadline = b.ann_type === 'deadline' && b.deadline_at
    if (aIsDeadline && bIsDeadline) return new Date(a.deadline_at) - new Date(b.deadline_at)
    if (aIsDeadline) return -1
    if (bIsDeadline) return 1
    return new Date(b.created_at) - new Date(a.created_at)
  })
}

// ─── GPA calculation for student ─────────────────────────────────────────────
const GPA_PAGE_SIZE = 1000
const GPA_ID_BATCH_SIZE = 200

// Keyset pagination: keep reading until an empty page, including when the server
// cap is lower than our requested limit. No COUNT query or short-page assumption.
// Cursor is non-null and unique within each scope: enrollment id, column id,
// assignment_id/student (score reads are restricted to known assignment IDs).
async function _fetchGpaPages(buildQuery, cursorColumn) {
  const rows = []
  let cursor = null
  while (true) {
    let query = buildQuery().order(cursorColumn, { ascending: true }).limit(GPA_PAGE_SIZE)
    if (cursor !== null) query = query.gt(cursorColumn, cursor)
    const { data, error } = await query
    if (error) throw error
    if (!Array.isArray(data)) throw new Error('ข้อมูล GPA จากระบบไม่ถูกต้อง')
    if (!data.length) return rows
    const nextCursor = data[data.length - 1][cursorColumn]
    if (nextCursor == null || !Number.isFinite(Number(nextCursor)) || (cursor !== null && Number(nextCursor) <= Number(cursor))) {
      throw new Error('ไม่สามารถโหลดข้อมูล GPA หน้าถัดไปได้')
    }
    rows.push(...data)
    cursor = nextCursor
  }
}

// GPA should remain useful when one bounded batch is temporarily unavailable.
// The affected classes/columns are marked below so the UI can show them as
// unavailable without hiding all other subjects.
async function _fetchGpaBatchesSafe(ids, buildQuery, cursorColumn) {
  const rows = []
  const errors = []
  for (let offset = 0; offset < ids.length; offset += GPA_ID_BATCH_SIZE) {
    const batch = ids.slice(offset, offset + GPA_ID_BATCH_SIZE)
    try {
      rows.push(...await _fetchGpaPages(() => buildQuery(batch), cursorColumn))
    } catch (error) {
      errors.push({ ids: batch, error })
      console.warn('[student GPA] โหลด batch ไม่สำเร็จ', { cursorColumn, ids: batch, error })
    }
  }
  return { rows, errors }
}

export async function getStudentGPA(studentId, selectedAcademicYear = null, selectedSemester = null) {
  const cfg = await getSystemConfig().catch(() => ({}))
  const academicYear = Number(selectedAcademicYear ?? cfg.academicYear ?? cfg.academic_year)
  const semester = Number(selectedSemester ?? cfg.semester)
  if (!Number.isInteger(academicYear) || ![1, 2].includes(semester)) return { samai: [], sasana: [] }
  const enrollment = await _fetchGpaPages(() => supabase
    .from('class_students')
    .select(`
      id,
      class_id,
      classes(id, academic_year, semester, subject_group_override, master_subjects(
        subject_name, subject_code, credit, subject_group,
        teachers!master_subjects_teacher_id_fkey(full_name, category)
      ))
    `)
    .eq('student_id', studentId), 'id')
  const currentEnrollment = enrollment.filter(row =>
    Number(row.classes?.academic_year) === academicYear
    && Number(row.classes?.semester) === semester
  )
  if (!currentEnrollment.length) return { samai: [], sasana: [] }

  // Preserve legacy GPA scope: use the enrolled class, not source_class_id.
  // Following source classes would change GPA behavior and is not part of H1.
  const classIds = [...new Set(currentEnrollment.filter(e => e.classes?.master_subjects).map(e => e.class_id))]
  const columnResult = await _fetchGpaBatchesSafe(classIds, ids => supabase
    .from('class_score_columns')
    .select('id, class_id, assignment_type, max_score, column_type, formula, formula_refs, bonus_formula')
    .in('class_id', ids), 'id')
  const columns = columnResult.rows
  const failedClassIds = new Set(columnResult.errors.flatMap(batch => batch.ids))
  const columnsByClass = new Map()
  for (const column of columns) {
    if (!columnsByClass.has(column.class_id)) columnsByClass.set(column.class_id, [])
    columnsByClass.get(column.class_id).push(column)
  }

  // Rounding is optional configuration. If it cannot be read, scoreForGrade()
  // falls back to the same default used by the subject-detail page.
  const { data: roundingRows, error: roundingError } = await supabase
    .from('class_score_display_settings')
    .select('class_id, rounding')
    .in('class_id', classIds)
  if (roundingError) console.warn('[student GPA] โหลดค่าปัดคะแนนไม่สำเร็จ ใช้ค่าเริ่มต้นแทน', roundingError)
  const roundingByClass = new Map((roundingRows ?? []).map(row => [row.class_id, row.rounding]))

  const scoreResult = await _fetchGpaBatchesSafe(columns.map(c => c.id), ids => supabase
    .from('student_scores')
    .select('assignment_id, original_score, retake_score, final_score')
    .eq('student_id', studentId)
    .in('assignment_id', ids), 'assignment_id')
  const scoreRows = scoreResult.rows
  const failedScoreColumnIds = new Set(scoreResult.errors.flatMap(batch => batch.ids))
  const scoresByColumn = new Map(scoreRows.map(row => [row.assignment_id, row]))

  const results = currentEnrollment.map(e => {
    const cls = e.classes
    const ms  = cls?.master_subjects
    if (!ms) return null
    const allCols = columnsByClass.get(e.class_id) ?? []
    const cols = allCols.filter(isGradeColumn)
    const classLoadError = failedClassIds.has(e.class_id)
    if (!cols.length) return {
      classId: cls.id, subjectName: ms.subject_name, subjectCode: ms.subject_code,
      credit: ms.credit ?? 1, grade: null, score: null, maxScore: null, scoredCount: 0, totalCols: 0,
      hasRetake: false, group: ms.subject_group, teacherCategory: ms.teachers?.category ?? '',
      groupOverride: cls.subject_group_override ?? null,
      teacherName: ms.teachers?.full_name ?? '—', loadError: classLoadError
    }
    // Keep bonus scores available for effectiveScore(); they are not counted
    // as grade columns, but may be referenced by a grade-column formula.
    const scores = allCols.map(c => scoresByColumn.get(c.id)).filter(Boolean)
    const scoreMap = Object.fromEntries((scores ?? []).map(s => [s.assignment_id, s]))
    // ยังคิดเกรดไม่ได้จนกว่าครูจะกรอกคะแนนครบทุกช่อง — ถ้านับช่องที่ยังไม่กรอกเป็น 0 ไปก่อน
    // นักเรียนจะเห็นเกรดเฉลี่ยต่ำผิดปกติ/ไม่ผ่าน ทั้งที่ครูแค่ยังตรวจไม่เสร็จ (เจอบั๊กจริง 2026-09-08)
    const scoredCount = cols.filter(c => {
      const sc = scoreMap[c.id]
      return sc && (sc.final_score != null || sc.original_score != null)
    }).length
    const scoreLoadError = cols.some(c => failedScoreColumnIds.has(c.id))
    const loadError = classLoadError || scoreLoadError
    const isComplete = !loadError && scoredCount === cols.length
    const maxTotal = cols.reduce((s, c) => s + (c.max_score || 0), 0)
    const total = cols.reduce((s, c) => {
      const sc = scoreMap[c.id]
      const value = sc && (sc.final_score != null || sc.original_score != null)
        ? effectiveScore(allCols, c, id => scoreMap[id]?.final_score ?? scoreMap[id]?.original_score)
        : 0
      return s + (parseFloat(value) || 0)
    }, 0)
    const hasRetake = cols.some(c => scoresByColumn.get(c.id)?.retake_score != null)
    const gradeTotal = scoreForGrade(roundingByClass.get(e.class_id), total)
    const pct   = (isComplete && maxTotal > 0) ? gradeTotal / maxTotal * 100 : null
    const grade = pct != null
      ? (pct >= 80 ? 4 : pct >= 75 ? 3.5 : pct >= 70 ? 3 : pct >= 65 ? 2.5
        : pct >= 60 ? 2 : pct >= 55 ? 1.5 : pct >= 50 ? 1 : 0)
      : null
    return {
      classId: cls.id, subjectName: ms.subject_name, subjectCode: ms.subject_code,
      credit: ms.credit ?? 1, grade, score: pct != null ? gradeTotal : null,
      maxScore: maxTotal, hasRetake, pct: pct != null ? Math.round(pct) : null,
      scoredCount, totalCols: cols.length,
      group: ms.subject_group, teacherCategory: ms.teachers?.category ?? '',
      groupOverride: cls.subject_group_override ?? null,
      teacherName: ms.teachers?.full_name ?? '—', loadError
    }
  })

  const valid = results.filter(Boolean)
  const _isSasana = r => r.groupOverride
    ? r.groupOverride === 'sasana'
    : (r.teacherCategory === 'ศาสนา' || ['AGM','AGMVOC'].includes(r.group))
  const samai  = valid.filter(r => !_isSasana(r))
  const sasana = valid.filter(r =>  _isSasana(r))
  const hasBatchErrors = columnResult.errors.length > 0 || scoreResult.errors.length > 0
  return {
    samai,
    sasana,
    error: hasBatchErrors ? 'บางรายวิชาโหลดข้อมูลคะแนนไม่ครบ ระบบจะแสดงเฉพาะวิชาที่โหลดสำเร็จ' : null,
  }
}

// ─── ขอย้ายวิชาข้ามกลุ่มสามัญ/ศาสนา (ต้องผ่านแอดมินอนุมัติก่อนมีผลจริง) ─────────
export async function requestSubjectGroupChange(classId, requestedGroup) {
  const { data, error } = await supabase.rpc('request_subject_group_change', {
    p_class_id: classId, p_requested_group: requestedGroup,
  })
  if (error) throw error
  return data
}

export async function getMySubjectGroupRequests(studentId) {
  const { data, error } = await supabase.from('subject_group_requests')
    .select('id, class_id, subject_name, requested_group, status, created_at')
    .eq('student_id', studentId)
  if (error) throw error
  return data ?? []
}

// ─── Class schedule links (day + period) for subject cards ───────────────────
export async function getClassSchedulesByIds(classIds) {
  if (!classIds?.length) return {}
  const { data, error } = await supabase
    .from('class_schedule_links')
    .select('class_id, teacher_schedules(day_of_week, period_no, span_periods)')
    .in('class_id', classIds)
  if (error) return {}
  const result = {}
  for (const l of data ?? []) {
    const s = l.teacher_schedules
    if (!s) continue
    if (!result[l.class_id]) result[l.class_id] = []
    result[l.class_id].push(s)
  }
  return result
}

// ─── Weekly timetable for student ────────────────────────────────────────────
export async function getStudentWeeklySchedule(studentId) {
  // ดึง enrolled classes + schedule links + periods ในครั้งเดียว
  const { data: enrollment } = await supabase
    .from('class_students')
    .select(`
      class_id,
      classes(id, class_name,
        master_subjects(subject_name, subject_code, subject_group, credit))
    `)
    .eq('student_id', studentId)
  if (!enrollment?.length) return { slots: [], periods: [] }

  const classIds = enrollment.map(e => e.class_id)
  const classMap = Object.fromEntries(enrollment.map(e => [e.class_id, e.classes]))

  const [linksRes, periodsRes] = await Promise.all([
    supabase
      .from('class_schedule_links')
      .select('class_id, teacher_schedules(day_of_week, period_no, span_periods)')
      .in('class_id', classIds),
    supabase
      .from('school_periods')
      .select('period_no, start_time, end_time')
      .order('period_no'),
  ])

  const periods = periodsRes.data ?? []
  const slots = []  // { dow, period_no, span, cls }

  for (const link of linksRes.data ?? []) {
    const s = link.teacher_schedules
    if (!s) continue
    const cls = classMap[link.class_id]
    if (!cls) continue
    slots.push({
      dow:      s.day_of_week,
      periodNo: s.period_no,
      span:     s.span_periods ?? 1,
      cls,
    })
  }

  return { slots, periods }
}

// ─── Scanner Roster & Sync ──────────────────────────────────────────────────
export async function getScannerRoster() {
  let all = []
  let page = 0
  const PAGE_SIZE = 1000
  while (true) {
    const { data, error } = await supabase
      .from('students')
      .select('id, student_code, full_name, main_room, image_url, gender')
      .eq('is_active', true)
      .order('student_code')
      .range(page * PAGE_SIZE, (page + 1) * PAGE_SIZE - 1)
    if (error) throw error
    if (!data?.length) break
    all.push(...data)
    if (data.length < PAGE_SIZE) break
    page++
  }
  return all
}

export async function getMonthlyManualPrayerEntryCount(studentId, dateStr) {
  if (!studentId || !dateStr) return 0
  const { data, error } = await supabase
    .rpc('count_manual_prayer_entries', {
      p_student_id: studentId,
      p_date: dateStr,
    })
  if (error) throw error
  return Number(data ?? 0)
}

export async function saveScannedPrayerRecords(records) {
  if (!records.length) return { savedCount: 0, skippedCount: 0 }

  // ตาราง prayer_records มี unique constraint (student_id, main_room, check_date) ที่ไม่แยก teacher_id
  // ถ้าครูบันทึกของนักเรียนคนนั้นวันนั้นไว้ก่อนแล้ว (teacher_id ไม่ใช่ null) การ insert record จากสแกน
  // ทับวันเดียวกันจะชน unique constraint นี้ทันที — และเพราะ insert เป็น batch เดียว แค่แถวเดียวชน
  // ก็ทำให้ทั้ง batch (นักเรียนคนอื่นที่ไม่ได้ชนด้วย) ไม่ถูกบันทึกไปด้วยทั้งหมด ต้องกรองแถวที่ชนออกก่อน
  //
  // ครูที่ปรึกษาศาสนาบางคนมาร์ก status='absent' (ขาดละหมาด) ไว้ล่วงหน้าทั้งสัปดาห์ให้ทุกคนก่อน
  // เพื่อไม่ต้องกลับมาติ๊กขาดทีหลังให้คนที่ไม่ได้สแกน — ดังนั้นถ้าครูมาร์กไว้เป็น "ขาด" (แค่ placeholder)
  // การสแกนจริงทีหลังต้องทับสถานะนั้นได้ (นักเรียนมาละหมาดจริง ไม่ควรค้างสถานะขาด)
  // แต่ถ้าครูมาร์กสถานะอื่น (usor/avoid/pray/followed เอง) ถือเป็นการตัดสินใจพิเศษของครู ไม่ทับ
  const studentIds = [...new Set(records.map(r => r.student_id))]
  const { data: teacherRows, error: teacherErr } = await supabase
    .from('prayer_records')
    .select('student_id, check_date, status')
    .in('student_id', studentIds)
    .not('teacher_id', 'is', null)
  if (teacherErr) throw teacherErr
  const teacherStatusByKey = new Map((teacherRows ?? []).map(r => [`${r.student_id}|${r.check_date}`, r.status]))

  const toSave = []
  let skipped = 0
  for (const r of records) {
    const teacherStatus = teacherStatusByKey.get(`${r.student_id}|${r.check_date}`)
    if (teacherStatus !== undefined && teacherStatus !== 'absent') { skipped++; continue }
    toSave.push(r)
  }

  // ลบ record เดิมของวันนั้น (ทั้ง scanner เดิม และ "ขาด" ที่ครูมาร์กล่วงหน้าไว้ — ที่เหลือผ่านการกรองมาแล้วว่าทับได้)
  for (const r of toSave) {
    const { error: delError } = await supabase
      .from('prayer_records')
      .delete()
      .eq('student_id', r.student_id)
      .eq('check_date', r.check_date)
    if (delError) throw delError
  }

  if (toSave.length) {
    const payloads = toSave.map(r => ({
      student_id: r.student_id,
      main_room: r.main_room,
      check_date: r.check_date,
      status: r.status,
      week_number: r.week_number,
      location: r.location || null,
      teacher_id: null, // บันทึกเป็น NULL สำหรับการสแกนสภานักเรียน
      scanned_by: r.scanned_by || null,
      input_method: r.input_method || 'qr',
      scanner_code: r.scanner_code || null,
      scanner_name: r.scanner_name || null,
      scanner_room: r.scanner_room || null,
      scanner_gender: r.scanner_gender || null,
      same_room_flag: !!r.same_room_flag
    }))

    const { error } = await supabase.from('prayer_records').insert(payloads)
    if (error) throw error
  }

  return { savedCount: toSave.length, skippedCount: skipped }
}

// ─── ประวัติการสแกนของฉัน (สภานักเรียน/แกนนำ) ──────────────────────────────────
export async function getMyScannedPrayerHistory(scannerCode, checkDate) {
  if (!scannerCode || !checkDate) return []
  const { data, error } = await supabase
    .from('prayer_records')
    .select('id, student_id, check_date, status, location, input_method, created_at, students(id, student_code, full_name, main_room, religion_room, gender, image_url)')
    .eq('scanner_code', scannerCode)
    .eq('check_date', checkDate)
    .order('created_at')
  if (error) throw error
  return data ?? []
}

// ค้นหานักเรียนด้วยรหัส เพื่อใช้ตอนจะบันทึกซ้ำจากหน้าประวัติการสแกน (ไม่พึ่ง roster ที่ต้องโหลดไว้ก่อน)
export async function findStudentByCode(studentCode) {
  if (!studentCode) return null
  const { data, error } = await supabase
    .from('students')
    .select('id, student_code, full_name, main_room, religion_room, gender, image_url')
    .eq('student_code', String(studentCode).trim())
    .maybeSingle()
  if (error) throw error
  return data
}

export async function getStudentClassroomRole(mainRoom) {
  if (!mainRoom) return null
  const { data, error } = await supabase
    .from('classroom_leaders')
    .select('class_name, head_student_id, vice_head_student_id, head_cert_url, vice_head_cert_url, show_cert')
    .eq('class_name', mainRoom)
    .maybeSingle()
  if (error) throw error
  if (data && data.show_cert === false) {
    data.head_cert_url = null
    data.vice_head_cert_url = null
  }
  return data
}

// ─── Leave Permission (Student view) ──────────────────────────────────────────
export async function getMyActiveLeavePermission(studentId) {
  const { data, error } = await supabase
    .from('student_leave_permissions')
    .select('*, classes(class_name, master_subjects(subject_name)), teachers(full_name)')
    .eq('student_id', studentId)
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()
  if (error) throw error
  return data
}

export async function getMyLeaveHistory(studentId, limit = 50) {
  const { data, error } = await supabase
    .from('student_leave_permissions')
    .select('*, classes(class_name, master_subjects(subject_name)), teachers(full_name)')
    .eq('student_id', studentId)
    .order('created_at', { ascending: false })
    .limit(limit)
  if (error) throw error
  return data || []
}

export async function getStudentRoomLeaveCapacity(classId) {
  const { data, error } = await supabase.rpc('get_student_room_leave_capacity', { p_class_id: classId })
  if (error) throw error
  return data
}

export async function getMyPendingRoomLeaveRequests(studentId) {
  const { data, error } = await supabase
    .from('student_room_leave_requests')
    .select('id, class_id, status, created_at, expires_at, classes(class_name, master_subjects(subject_name))')
    .eq('student_id', studentId)
    .eq('status', 'pending')
    .gt('expires_at', new Date().toISOString())
    .order('created_at', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function submitMyRoomLeaveRequest(classId) {
  const { data, error } = await supabase.rpc('submit_student_room_leave_request', { p_class_id: classId })
  if (error) throw error
  return data
}

export async function cancelMyRoomLeaveRequest(requestId) {
  const { data, error } = await supabase.rpc('cancel_student_room_leave_request', { p_request_id: requestId })
  if (error) throw error
  return data
}

// ─── Assignments (งานที่มอบหมาย) ────────────────────────────────────────────────
export async function getMyClassAssignments(classId, studentId) {
  const [{ data: assignments, error: aErr }, { data: mySubs, error: sErr }] = await Promise.all([
    supabase.from('class_assignments').select('*').eq('class_id', classId).order('due_at', { ascending: true, nullsFirst: false }),
    supabase.from('assignment_submissions').select('*').eq('student_id', studentId),
  ])
  if (aErr) throw aErr
  if (sErr) throw sErr
  const assignmentIds = new Set((assignments ?? []).map(a => a.id))
  const submissions = (mySubs ?? []).filter(sub => assignmentIds.has(sub.assignment_id))
  try {
    const reviews = await getAssignmentImageReviews(submissions.map(sub => sub.id))
    const visibleReviews = await Promise.all(reviews.filter(review => review.published_path).map(async review => ({
      ...review,
      image_url: await getReviewImageUrl(review.published_path),
    })))
    for (const sub of submissions) sub.image_reviews = visibleReviews.filter(review => review.submission_id === sub.id)
  } catch {
    for (const sub of submissions) sub.image_review_error = true
  }
  const subByAssignment = Object.fromEntries(submissions.map(s => [s.assignment_id, s]))
  return (assignments ?? []).map(a => ({ ...a, mySubmission: subByAssignment[a.id] ?? null }))
}

// รวมงานที่มอบหมายจากทุกวิชาที่นักเรียนคนนี้ลงทะเบียนไว้ — ใช้ทำหน้า "งานทั้งหมดของฉัน"
export async function getMyAllAssignments(studentId) {
  const classes = await getMyEnrolledClasses(studentId)
  if (!classes.length) return []
  const perClass = await Promise.all(classes.map(c => getMyClassAssignments(c.id, studentId).catch(() => [])))
  return classes.flatMap((c, i) => (perClass[i] ?? []).map(a => ({ ...a, _class: c })))
}

export async function submitAssignment(assignmentId, studentId, fileUrls, note = null) {
  // ส่งใหม่ (เช่น หลังถูกครูตีกลับ) ต้องรีเซ็ตสถานะ+เวลาที่ตรวจกลับเป็นค่าเริ่มต้น
  // เพื่อให้เข้าคิว "ยังไม่ตรวจ" ใหม่อีกครั้ง — ไม่ล้าง teacher_feedback เดิมเพื่อเก็บบริบทไว้ให้ครูดู
  const { error } = await supabase.from('assignment_submissions').upsert({
    assignment_id: assignmentId,
    student_id: studentId,
    file_urls: fileUrls,
    note,
    submitted_at: new Date().toISOString(),
    status: 'submitted',
    reviewed_at: null,
  }, { onConflict: 'assignment_id,student_id' })
  if (error) throw error
}

// ─── กำหนดการสอน (Syllabus) — นักเรียนดูหัวข้อที่กำลังสอนของวิชานี้ ────────────
export async function getClassSyllabus(classId) {
  const { data: cls, error: cErr } = await supabase.from('classes').select('course_id').eq('id', classId).single()
  if (cErr) throw cErr
  if (!cls?.course_id) return []
  const { data, error } = await supabase
    .from('course_syllabus_items')
    .select('*')
    .eq('course_id', cls.course_id)
    .order('week_start', { ascending: true })
  if (error) throw error
  return data ?? []
}
