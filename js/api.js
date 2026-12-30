import { supabase } from './supabase.js'
import { readInFlight } from './read-requests.js'
import { isMissingColumn, isMissingFunction } from './supabase-errors.js'
import { normalizeSkillGroup, isLifeSkillGroup } from './skill-groups.js'

export async function getClassScoreRounding(classId) {
  const { data, error } = await supabase.from('class_score_display_settings').select('rounding').eq('class_id', classId).maybeSingle()
  if (error) throw error
  return data?.rounding ?? null
}

export async function saveClassScoreRounding(classId, rounding) {
  const { error } = await supabase.from('class_score_display_settings').upsert({ class_id: classId, rounding }, { onConflict: 'class_id' })
  if (error) throw error
}

const STUDENT_QUERY_RANGE = [0, 9999]
const STUDENT_QUERY_PAGE_SIZE = 1000

async function _fetchAllStudents(selectColumns, configure = q => q, orderColumn = null) {
  const rows = []
  for (let from = STUDENT_QUERY_RANGE[0]; from <= STUDENT_QUERY_RANGE[1]; from += STUDENT_QUERY_PAGE_SIZE) {
    const to = Math.min(from + STUDENT_QUERY_PAGE_SIZE - 1, STUDENT_QUERY_RANGE[1])
    let q = supabase.from('students').select(selectColumns)
    q = configure(q)
    if (orderColumn) q = q.order(orderColumn)
    const { data, error } = await q.range(from, to)
    if (error) throw error
    rows.push(...(data ?? []))
    if (!data || data.length < STUDENT_QUERY_PAGE_SIZE) break
  }
  return rows
}

// วนดึงทุกแถวด้วย .range() เพื่อเลี่ยง PostgREST db-max-rows cap (default 1000)
// buildQuery ต้อง return query/rpc builder ใหม่ทุกครั้ง (ต้องมี .order() ติดมาด้วยเพื่อ pagination ที่เสถียร)
async function _fetchAllRows(buildQuery, pageSize = 1000) {
  const rows = []
  let from = 0
  while (true) {
    const { data, error } = await buildQuery().range(from, from + pageSize - 1)
    if (error) throw error
    rows.push(...(data ?? []))
    if (!data || data.length < pageSize) break
    from += pageSize
  }
  return rows
}

// ─── System Config ────────────────────────────────────────────────────────────
export function getSystemConfig() {
  return readInFlight(['system_config', 'all-keys'], () => _getSystemConfig())
}

async function _getSystemConfig() {
  const { data, error } = await supabase
    .from('system_config')
    .select('key, value')
  if (error) throw error
  return Object.fromEntries((data ?? []).map(r => [r.key, r.value]))
}

export async function getAcademicTerms() {
  const { data, error } = await supabase
    .from('academic_terms')
    .select('id, academic_year, semester, start_date, end_date, status, is_current')
    .order('academic_year', { ascending: false })
    .order('semester', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function updateSystemConfig(key, value) {
  const { error } = await supabase
    .from('system_config')
    .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' })
  if (error) throw error
}

// ขึ้นภาคเรียนใหม่ทั้งโรงเรียน — เปลี่ยนปี/เทอมกลางเป็นพื้นที่ว่าง
// ไม่ clone คอร์ส/ห้องเรียน และไม่ลงทะเบียนนักเรียนอัตโนมัติ
export async function previewNewSemester(newAcademicYear, newSemester, semesterStart, semesterEnd) {
  const { data, error } = await supabase.rpc('admin_preview_new_semester', {
    p_new_academic_year: newAcademicYear,
    p_new_semester: newSemester,
    p_new_semester_start: semesterStart,
    p_new_semester_end: semesterEnd,
  })
  if (error) throw error
  return data
}

export async function startNewSemester(newAcademicYear, newSemester, semesterStart, semesterEnd, backupId, clearSourceData = true) {
  const { data, error } = await supabase.rpc('admin_start_new_semester', {
    p_new_academic_year: newAcademicYear,
    p_new_semester: newSemester,
    p_new_semester_start: semesterStart,
    p_new_semester_end: semesterEnd,
    p_backup_id: backupId,
    p_clear_source_data: clearSourceData,
  })
  if (error) throw error
  return data
}

export async function purgeTermSourceDataBatch(table, backupId, limit = 5000) {
  const { data, error } = await supabase.rpc('admin_purge_term_source_data_batch', {
    p_table: table,
    p_backup_id: backupId,
    p_limit: limit,
  })
  if (error) throw error
  return data
}

// ─── Teacher Profile (linked via profile_id) ─────────────────────────────────
const _TEACHER_PROFILE_COLUMNS_BASE = 'id, teacher_code, username, login_email, full_name, phone, image_url, dept, subject_group, skill_group, staff_type, category, profile_id, position, positions, position_dept_id, smart_classroom_free_class_id, attendance_delegate_free_class_id, teachers_quota(total_classes_created, is_paid, package_type, paid_at)'

// overview_prefs เป็นคอลัมน์ที่เพิ่มทีหลัง (patch_teacher_overview_prefs.sql) — ถ้าใครยังไม่ได้รัน
// migration select จะ error "column does not exist" ทันที ต้อง fallback ตัดคอลัมน์นี้ออกแทนการ throw
// เพราะฟังก์ชันนี้เรียกทุกครั้งที่ครูล็อกอิน พังทั้งระบบไม่ได้แค่เพราะฟีเจอร์เสริมตัวเดียว
export function getMyTeacherProfile(profileId) {
  return readInFlight(['teacher-profile', profileId], () => _getMyTeacherProfile(profileId))
}

async function _getMyTeacherProfile(profileId) {
  let { data, error } = await supabase
    .from('teachers')
    .select(`${_TEACHER_PROFILE_COLUMNS_BASE}, overview_prefs`)
    .eq('profile_id', profileId)
    .maybeSingle()
  if (isMissingColumn(error, 'overview_prefs')) {
    console.warn('getMyTeacherProfile: overview_prefs column missing, retrying without it — run patch_teacher_overview_prefs.sql', error)
    ;({ data, error } = await supabase
      .from('teachers')
      .select(_TEACHER_PROFILE_COLUMNS_BASE)
      .eq('profile_id', profileId)
      .maybeSingle())
  }
  if (error) throw error
  return data
}

// ─── Smart Classroom — ใช้ฟรี 1 ห้องสำหรับครูที่ยังไม่ถึงระดับโดเนทที่ปลดล็อก ────
// ล็อกถาวรตั้งใจ (.is('smart_classroom_free_class_id', null) กันการเลือกซ้ำ/แข่งกันเขียน) ต้องให้แอดมิน resetSmartClassroomFreeClass ถึงจะเปลี่ยนได้
export async function setSmartClassroomFreeClass(teacherId, classId) {
  const { data, error } = await supabase.from('teachers')
    .update({ smart_classroom_free_class_id: classId })
    .eq('id', teacherId)
    .is('smart_classroom_free_class_id', null)
    .select('smart_classroom_free_class_id')
    .maybeSingle()
  if (error) throw error
  return data // null = มีคนตั้งไปแล้วก่อนหน้า (race) — ผู้เรียกควร refetch โปรไฟล์ครู
}

export async function getSmartClassroomFreeAssignments() {
  const { data, error } = await supabase.from('teachers')
    .select('id, full_name, smart_classroom_free_class_id, classes:teachers_smart_classroom_free_class_id_fkey(id, class_name)')
    .not('smart_classroom_free_class_id', 'is', null)
    .order('full_name')
  if (error) throw error
  return data ?? []
}

export async function resetSmartClassroomFreeClass(teacherId) {
  const { error } = await supabase.from('teachers')
    .update({ smart_classroom_free_class_id: null })
    .eq('id', teacherId)
  if (error) throw error
}

// ─── มอบหมายเช็คชื่อแทนครู — ใช้ฟรี 1 ห้องสำหรับครูที่ยังไม่ถึงระดับโดเนทที่ปลดล็อก ──
// (mirror ของ Smart Classroom free-class ด้านบนทุกประการ) ล็อกถาวรตั้งใจ ต้องแอดมิน
// resetAttendanceDelegateFreeClass ถึงจะเปลี่ยนได้
export async function setAttendanceDelegateFreeClass(teacherId, classId) {
  const { data, error } = await supabase.from('teachers')
    .update({ attendance_delegate_free_class_id: classId })
    .eq('id', teacherId)
    .is('attendance_delegate_free_class_id', null)
    .select('attendance_delegate_free_class_id')
    .maybeSingle()
  if (error) throw error
  return data // null = มีคนตั้งไปแล้วก่อนหน้า (race) — ผู้เรียกควร refetch โปรไฟล์ครู
}

export async function getAttendanceDelegateFreeAssignments() {
  const { data, error } = await supabase.from('teachers')
    .select('id, full_name, attendance_delegate_free_class_id, classes:teachers_attendance_delegate_free_class_id_fkey(id, class_name)')
    .not('attendance_delegate_free_class_id', 'is', null)
    .order('full_name')
  if (error) throw error
  return data ?? []
}

// ต่างจาก resetSmartClassroomFreeClass ตรงที่ต้องปิด attendance_delegate_enabled ของห้อง
// เดิมด้วย ไม่งั้นสิทธิ์เช็คชื่อแทนจะยังค้างเปิดอยู่แม้ reset การจับจองห้องฟรีไปแล้ว
export async function resetAttendanceDelegateFreeClass(teacherId) {
  const { data: teacher, error: readErr } = await supabase.from('teachers')
    .select('attendance_delegate_free_class_id').eq('id', teacherId).maybeSingle()
  if (readErr) throw readErr
  const oldClassId = teacher?.attendance_delegate_free_class_id
  if (oldClassId) {
    const { error: clsErr } = await supabase.from('classes')
      .update({ attendance_delegate_enabled: false }).eq('id', oldClassId)
    if (clsErr) throw clsErr
  }
  const { error } = await supabase.from('teachers')
    .update({ attendance_delegate_free_class_id: null })
    .eq('id', teacherId)
  if (error) throw error
}

// รายชื่อนักเรียนที่ได้รับมอบหมายเช็คชื่อแทนของห้องหนึ่งๆ — ครูเลือกเองอิสระ (ไม่ผูกกับ
// หัวหน้าห้องจริงจาก classroom_leaders) ผ่านตาราง attendance_delegates ใหม่
export async function getAttendanceDelegatesForClass(classId) {
  const { data, error } = await supabase.from('attendance_delegates')
    .select('id, student_id, students(id, full_name, student_code, image_url)')
    .eq('class_id', classId)
  if (error) throw error
  return data ?? []
}

export async function addAttendanceDelegate(classId, studentId) {
  const { error } = await supabase.from('attendance_delegates')
    .upsert({ class_id: classId, student_id: studentId }, { onConflict: 'class_id,student_id' })
  if (error) throw error
}

export async function removeAttendanceDelegate(classId, studentId) {
  const { error } = await supabase.from('attendance_delegates')
    .delete().eq('class_id', classId).eq('student_id', studentId)
  if (error) throw error
}

// ─── Donor Chat — แชทสำหรับครูผู้สนับสนุน ──────────────────────────────────────
// สิทธิ์คำนวณจากยอดโดเนทเฉพาะภาคเรียนปัจจุบัน (donor_chat_min_tier_ok ฝั่ง SQL)
// แยกจาก window._pp5DonorTierIndex เดิมที่เป็นยอดสะสมตลอดชีพ — ห้ามใช้ปนกัน
export async function checkDonorChatAccess(teacherId, minTier) {
  const { data, error } = await supabase.rpc('donor_chat_min_tier_ok', { p_teacher_id: teacherId, p_min_tier: minTier })
  if (error) throw error
  return data === true
}

export async function getDonorGroupRoomId() {
  const { data, error } = await supabase.from('chat_rooms').select('id').eq('room_type', 'donor_group').maybeSingle()
  if (error) throw error
  return data?.id ?? null
}

export async function getOrCreateAdminDmRoomId() {
  const { data, error } = await supabase.rpc('get_or_create_admin_dm_room')
  if (error) throw error
  return data
}

// เช็คว่าครูคนนี้เคยกดสร้างแชทกับแอดมินไว้แล้วหรือยัง (ไม่สร้างใหม่ — ต่างจาก
// getOrCreateAdminDmRoomId ด้านบนที่สร้างให้อัตโนมัติถ้ายังไม่มี ใช้ตัวนี้เช็คก่อน
// แสดงปุ่ม "สร้าง" ให้ครูกดเองตามสเปค ไม่ใช่สร้างเงียบๆ ให้)
export async function getMyAdminDmRoomId(teacherId) {
  const { data, error } = await supabase.from('chat_rooms')
    .select('id').eq('room_type', 'admin_dm').eq('teacher_id', teacherId).maybeSingle()
  if (error) throw error
  return data?.id ?? null
}

// ─── แชทห้องเรียน — ครูโดเนทระดับ 3+ คุยกับนักเรียนในห้องที่สอน ──────────────────
// ครูทั่วไปทดลองได้ 1 ห้อง/ภาคเรียน (chat_classroom_free_pick, คีย์ผสม
// teacher_id+academic_year+semester ทำให้ "รีเซ็ตทุกภาคเรียน" เกิดเองอัตโนมัติ)
export async function isClassroomChatUnlocked(classId) {
  const { data, error } = await supabase.rpc('classroom_chat_unlocked', { p_class_id: classId })
  if (error) throw error
  return data === true
}

export async function getOrCreateClassroomChatRoomId(classId) {
  const { data, error } = await supabase.rpc('get_or_create_classroom_chat_room', { p_class_id: classId })
  if (error) throw error
  return data
}

// ห้องฟรีที่ครูเลือกไว้ "ภาคเรียนนี้" เท่านั้น (กรองด้วย academicYear/semester
// จาก system_config สด — ตารางเก็บได้หลายภาคเรียนสะสม ต้องกรองเองเสมอ)
export async function getMyClassroomFreePick(teacherId) {
  const cfg = await getSystemConfig().catch(() => ({}))
  const { data, error } = await supabase.from('chat_classroom_free_pick')
    .select('class_id, classes:class_id(id, class_name)')
    .eq('teacher_id', teacherId)
    .eq('academic_year', cfg.academicYear ?? '')
    .eq('semester', cfg.semester ?? '')
    .maybeSingle()
  if (error) throw error
  return data
}

export async function pickClassroomChatFreeRoom(classId) {
  const { data, error } = await supabase.rpc('pick_classroom_chat_free_room', { p_class_id: classId })
  if (error) throw error
  return data === true // false = มีคนอื่นแย่งตั้งไปแล้วในเสี้ยววินาทีเดียวกัน (unique constraint กันไว้)
}

// ฝั่งแอดมิน — รายชื่อครูที่เคยสร้างแชทย่อยไว้ (สำหรับ room switcher)
export async function getAdminDmRoomsForAdmin() {
  const { data, error } = await supabase.from('chat_rooms')
    .select('id, teacher_id, created_at, teachers:teacher_id(id, full_name, teacher_code)')
    .eq('room_type', 'admin_dm')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function getChatMessages(roomId, { limit = 200 } = {}) {
  const { data, error } = await supabase.from('chat_messages')
    .select('id, room_id, author_profile_id, author_role, body, image_url, created_at, deleted_at, deleted_by, requires_ack')
    .eq('room_id', roomId)
    .order('created_at', { ascending: true })
    .limit(limit)
  if (error) throw error
  return data ?? []
}

// ลบ/ยกเลิกการส่ง — soft-delete (body/image_url ถูก null ทิ้งจริงฝั่ง DB โดย trigger
// เจ้าของข้อความเอง/แอดมิน/ครูเจ้าของห้องเรียนนั้นทำได้ ดู patch_donor_chat_message_delete.sql)
export async function deleteChatMessage(messageId) {
  const { error } = await supabase.from('chat_messages')
    .update({ deleted_at: new Date().toISOString() })
    .eq('id', messageId)
  if (error) throw error
}

// ─── อ่านแล้ว (chat_room_reads) — cursor ต่อคนต่อห้อง ────────────────────────────
export async function markChatRoomRead(roomId, lastMessageId) {
  if (!lastMessageId) return
  const { error } = await supabase.from('chat_room_reads')
    .upsert({ room_id: roomId, last_read_message_id: lastMessageId, last_read_at: new Date().toISOString() }, { onConflict: 'room_id,profile_id' })
  if (error) throw error
}

export async function getChatRoomReaders(roomId) {
  const { data, error } = await supabase.from('chat_room_reads')
    .select('profile_id, last_read_message_id')
    .eq('room_id', roomId)
  if (error) throw error
  return data ?? []
}

// ─── ประกาศให้นักเรียนรับทราบ (เฉพาะแชทห้องเรียน — ครูเจ้าของห้องเท่านั้น) ─────────────
export async function setChatMessageAck(messageId, requiresAck) {
  const { error } = await supabase.from('chat_messages')
    .update({ requires_ack: requiresAck })
    .eq('id', messageId)
  if (error) throw error
}

export async function acknowledgeChatMessage(messageId) {
  const { error } = await supabase.from('chat_message_acks').insert({ message_id: messageId })
  if (error) throw error
}

export async function getChatMessageAcks(messageIds) {
  const ids = [...new Set(messageIds)].filter(Boolean)
  if (!ids.length) return []
  const { data, error } = await supabase.from('chat_message_acks')
    .select('message_id, profile_id, acked_at')
    .in('message_id', ids)
  if (error) throw error
  return data ?? []
}

export async function sendChatMessage({ roomId, authorRole, body, imageUrl = null }) {
  const { data, error } = await supabase.from('chat_messages')
    .insert({ room_id: roomId, author_role: authorRole, body, image_url: imageUrl })
    .select('id, room_id, author_profile_id, author_role, body, image_url, created_at')
    .single()
  if (error) throw error
  return data
}

// ─── ประกาศปักหมุด (chat_announcements) — เฉพาะห้องกลุ่มใหญ่ ───────────────────
// "บนสุด" = แถว is_active=true ล่าสุด — สร้างใหม่ไม่ลบของเก่า (ยังดูได้ในประวัติ)
export async function getActiveChatAnnouncement(roomId) {
  const { data, error } = await supabase.from('chat_announcements')
    .select('id, room_id, created_by, body, image_url, is_active, created_at')
    .eq('room_id', roomId).eq('is_active', true)
    .order('created_at', { ascending: false }).limit(1).maybeSingle()
  if (error) throw error
  return data
}

export async function getChatAnnouncementHistory(roomId) {
  const { data, error } = await supabase.from('chat_announcements')
    .select('id, room_id, created_by, body, image_url, is_active, created_at')
    .eq('room_id', roomId).order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function createChatAnnouncement({ roomId, body }) {
  const { data, error } = await supabase.from('chat_announcements')
    .insert({ room_id: roomId, body }).select().single()
  if (error) throw error
  return data
}

export async function unpinChatAnnouncement(id) {
  const { error } = await supabase.from('chat_announcements').update({ is_active: false }).eq('id', id)
  if (error) throw error
}

// ─── บันทึกโน้ต (chat_bookmarks) — ทุกคนบันทึกข้อความสำคัญไว้ดูทีหลังได้ ──────────
export async function getMyBookmarkedMessageIds(messageIds) {
  const ids = [...new Set(messageIds)].filter(Boolean)
  if (!ids.length) return new Set()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return new Set()
  const { data, error } = await supabase.from('chat_bookmarks')
    .select('message_id').eq('profile_id', user.id).in('message_id', ids)
  if (error) throw error
  return new Set((data ?? []).map(r => r.message_id))
}

// toggle ตามสถานะเดิมที่ caller รู้อยู่แล้ว (กันต้อง query ซ้ำ) — คืนสถานะใหม่หลัง toggle
export async function toggleBookmark(messageId, wasBookmarked) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('ไม่พบผู้ใช้')
  if (wasBookmarked) {
    const { error } = await supabase.from('chat_bookmarks').delete()
      .eq('message_id', messageId).eq('profile_id', user.id)
    if (error) throw error
    return false
  }
  const { error } = await supabase.from('chat_bookmarks').insert({ message_id: messageId })
  if (error) throw error
  return true
}

// รายการโน้ตของฉันทั้งหมด (ทุกห้องที่เคยบันทึกไว้) — query แยกขั้นตอนกันปัญหา
// nested embed ข้าม 2 ชั้น (bookmarks→messages→rooms) พังเงียบถ้า FK ไม่ชัดเจน
export async function getMyBookmarkedMessages() {
  const { data: bookmarks, error } = await supabase.from('chat_bookmarks')
    .select('id, message_id, created_at').order('created_at', { ascending: false })
  if (error) throw error
  const rows = bookmarks ?? []
  if (!rows.length) return []

  const messageIds = rows.map(r => r.message_id)
  const { data: messages, error: msgErr } = await supabase.from('chat_messages')
    .select('id, room_id, author_profile_id, author_role, body, image_url, created_at, deleted_at, deleted_by')
    .in('id', messageIds)
  if (msgErr) throw msgErr
  const messageById = new Map((messages ?? []).map(m => [m.id, m]))

  const roomIds = [...new Set((messages ?? []).map(m => m.room_id))]
  const { data: rooms, error: roomErr } = await supabase.from('chat_rooms')
    .select('id, room_type, teacher_id').in('id', roomIds)
  if (roomErr) throw roomErr
  const roomById = new Map((rooms ?? []).map(r => [r.id, r]))

  const dmTeacherIds = [...new Set((rooms ?? []).filter(r => r.room_type === 'admin_dm' && r.teacher_id).map(r => r.teacher_id))]
  let teacherNameById = new Map()
  if (dmTeacherIds.length) {
    const { data: teacherRows } = await supabase.from('teachers').select('id, full_name').in('id', dmTeacherIds)
    teacherNameById = new Map((teacherRows ?? []).map(t => [t.id, t.full_name]))
  }

  const roomLabel = room => {
    if (!room) return ''
    if (room.room_type === 'donor_group') return '👥 กลุ่มใหญ่'
    if (room.room_type === 'admin_dm') return `🛡️ แชทกับแอดมิน${room.teacher_id && teacherNameById.get(room.teacher_id) ? ` (${teacherNameById.get(room.teacher_id)})` : ''}`
    return '🏫 แชทห้องเรียน'
  }

  return rows.map(r => {
    const msg = messageById.get(r.message_id)
    if (!msg) return null
    return { bookmarkId: r.id, ...msg, roomLabel: roomLabel(roomById.get(msg.room_id)) }
  }).filter(Boolean)
}

// batch-fetch ชื่อครูจาก profile_id หลายคนพร้อมกัน (กัน N+1 ตอน render ข้อความ)
export async function getTeacherNamesByProfileIds(profileIds) {
  const ids = [...new Set(profileIds)].filter(Boolean)
  if (!ids.length) return {}
  const { data, error } = await supabase.from('teachers').select('profile_id, full_name').in('profile_id', ids)
  if (error) throw error
  return Object.fromEntries((data ?? []).map(t => [t.profile_id, t.full_name]))
}

// batch-fetch ระดับโดเนทของภาคเรียนปัจจุบัน (สำหรับสติกเกอร์) — คนละระบบกับ
// window._pp5DonorTierIndex ที่เป็นยอดสะสมตลอดชีพ ห้ามใช้ปนกัน
export async function getChatTiersByProfileIds(profileIds) {
  const ids = [...new Set(profileIds)].filter(Boolean)
  if (!ids.length) return {}
  const { data, error } = await supabase.rpc('donor_chat_current_tiers_by_profile', { p_profile_ids: ids })
  if (error) throw error
  return Object.fromEntries((data ?? []).map(r => [r.profile_id, r.tier]))
}

export function getMyClasses(teacherId) {
  return readInFlight(['teacher-classes', teacherId, 'all-terms'], () => _getMyClasses(teacherId))
}

async function _getMyClasses(teacherId) {
  // ดึงคอร์สก่อน แล้วหา classes ที่ผูกกับคอร์สเหล่านั้น
  // หน้านี้ต้องคืนทุกภาคเรียน เพราะหน้าบันทึกคะแนนใช้เปิดประวัติย้อนหลัง
  const subjects = await _getMySubjects(teacherId, false)
  const ids = (subjects ?? []).map(s => s.id)
  if (!ids.length) return []

  const { data, error } = await supabase
    .from('classes')
    .select(`
      id, course_id, class_name, skill_group, google_sheet_id, gas_url, head_student_id,
      classroom_id, source_class_id, academic_year, semester, attendance_delegate_enabled,
      day1_date, day2_date, day3_date, day4_date, day5_date, day6_date,
      master_subjects ( id, subject_code, subject_name, dept, grade_level, subject_group, credit, teacher_id, learning_area ),
      students:students!fk_head_student ( full_name )
    `)
    .in('course_id', ids)
    .order('class_name')
  if (error) throw error
  return data ?? []
}

// ดึงรายการห้องที่ครูสอน สำหรับเลือก source class (ยกเว้นห้องตัวเอง)
export async function getTeacherClassesForLinking(teacherId, excludeClassId) {
  const subjects = await getMySubjects(teacherId)
  const ids = (subjects ?? []).map(s => s.id)
  if (!ids.length) return []
  const { data, error } = await supabase
    .from('classes')
    .select('id, class_name, source_class_id, master_subjects(subject_name, subject_code, credit)')
    .in('course_id', ids)
    .neq('id', excludeClassId)
    .order('class_name')
  if (error) throw error
  return data ?? []
}

export async function getClassStudentCount(classId) {
  const { count } = await supabase
    .from('class_students')
    .select('*', { count: 'exact', head: true })
    .eq('class_id', classId)
  return count ?? 0
}

// ACTIVE BATTLE: the database enforces the monthly limit at session start.
// This read is only for the teacher-facing quota indicator.
export async function getActiveBattleUsage() {
  const { data, error } = await supabase.rpc('active_battle_get_usage')
  if (error) throw error
  return data ?? { tier: 0, used: 0, limit: 3, unlimited: false }
}

export async function getActiveBattleSessionsForTeacher() {
  const { data, error } = await supabase.rpc('active_battle_list_for_teacher')
  if (error) throw error
  return data ?? []
}

export async function renameActiveBattleSession(sessionId, displayName) {
  const { error } = await supabase.rpc('active_battle_teacher_rename_session', {
    p_session_id: sessionId, p_display_name: displayName,
  })
  if (error) throw error
}

export async function deleteActiveBattleSession(sessionId) {
  const { error } = await supabase.rpc('active_battle_teacher_delete_session', {
    p_session_id: sessionId,
  })
  if (error) throw error
}

export async function createActiveBattleSession({ classId, questionIds, mode, inputMode, teamGroups = null, settings = {}, practiceQuestionIds = null }) {
  const { data, error } = await supabase.rpc('active_battle_create_session', {
    p_class_id: Number(classId),
    p_question_ids: questionIds,
    p_mode: mode,
    p_input_mode: inputMode,
    p_team_groups: teamGroups,
    p_settings: settings,
    p_practice_question_ids: practiceQuestionIds,
  })
  if (error) throw error
  return data
}

export async function setActiveBattleRoundDifficulties(sessionId, difficulties) {
  const { error } = await supabase.rpc('active_battle_set_round_difficulties', {
    p_session_id: sessionId,
    p_difficulties: difficulties,
  })
  if (error) throw error
}

export async function startActiveBattleSession(sessionId) {
  const { data, error } = await supabase.rpc('active_battle_start', { p_session_id: sessionId })
  if (error) throw error
  return data
}

export async function prepareActiveBattleTabletBracket(sessionId, participantIds = null) {
  const { data, error } = await supabase.rpc('active_battle_prepare_tablet_bracket', {
    p_session_id: sessionId, p_participant_ids: participantIds,
  })
  if (error) throw error
  return data
}

export async function controlActiveBattleSession(sessionId, action, { matchId = null, seconds = null, reason = null } = {}) {
  const { data, error } = await supabase.rpc('active_battle_teacher_control', {
    p_session_id: sessionId, p_action: action, p_match_id: matchId,
    p_seconds: seconds, p_reason: reason,
  })
  if (error) throw error
  return data
}

export async function getActiveBattleState(sessionId) {
  const { data, error } = await supabase.rpc('active_battle_get_state', { p_session_id: sessionId })
  if (error) throw error
  return data
}

export function subscribeActiveBattleSession(sessionId, onRefresh) {
  return supabase
    .channel(`active-battle:${sessionId}`, { config: { private: true } })
    .on('broadcast', { event: 'active_battle_refresh' }, () => onRefresh?.())
    .subscribe()
}

export async function unsubscribeActiveBattleSession(channel) {
  if (channel) await supabase.removeChannel(channel)
}

export async function listActiveBattlesForStudent() {
  const { data, error } = await supabase.rpc('active_battle_list_for_student')
  if (error) throw error
  return data ?? []
}

export async function setActiveBattleReady(sessionId, participantId, ready, deviceToken) {
  const { error } = await supabase.rpc('active_battle_set_ready', {
    p_session_id: sessionId, p_participant_id: participantId,
    p_ready: Boolean(ready), p_device_token: deviceToken ?? null,
  })
  if (error) throw error
}

export async function setActiveBattleDisplayName(sessionId, participantId, displayName) {
  const { error } = await supabase.rpc('active_battle_set_display_name', {
    p_session_id: sessionId, p_participant_id: participantId, p_display_name: displayName,
  })
  if (error) throw error
}

export async function renameActiveBattleTeam(sessionId, participantId, teamName) {
  const { error } = await supabase.rpc('active_battle_rename_team', {
    p_session_id: sessionId, p_participant_id: participantId, p_team_name: teamName,
  })
  if (error) throw error
}

export async function renameActiveBattleTeamAsTeacher(sessionId, participantId, teamName) {
  const { error } = await supabase.rpc('active_battle_teacher_rename_team', {
    p_session_id: sessionId, p_participant_id: participantId, p_team_name: teamName,
  })
  if (error) throw error
}

export async function getActiveBattlePracticeQuestion(sessionId) {
  const { data, error } = await supabase.rpc('active_battle_get_practice_question', { p_session_id: sessionId })
  if (error) throw error
  return data
}

export async function submitActiveBattlePracticeAnswer(sessionId, answer) {
  const { data, error } = await supabase.rpc('active_battle_submit_practice_answer', {
    p_session_id: sessionId, p_answer: answer,
  })
  if (error) throw error
  return data
}

export async function submitActiveBattleAnswer(sessionId, participantId, questionId, answer, deviceToken) {
  const { data, error } = await supabase.rpc('active_battle_submit_answer', {
    p_session_id: sessionId,
    p_participant_id: participantId,
    p_question_id: questionId,
    p_answer: answer,
    p_device_token: deviceToken,
  })
  if (error) throw error
  return data
}

export async function submitActiveBattleTabletAnswer(sessionId, participantId, questionId, answer, deviceToken) {
  const { data, error } = await supabase.rpc('active_battle_submit_teacher_tablet_answer', {
    p_session_id: sessionId, p_participant_id: participantId,
    p_question_id: questionId,
    p_answer: answer, p_device_token: deviceToken,
  })
  if (error) throw error
  return data
}

export async function getActiveBattleBankQuestions(bankId) {
  const { data, error } = await supabase.rpc('active_battle_get_bank_questions', { p_bank_id: bankId })
  if (error) throw error
  return data ?? []
}

export async function importActiveBattleQuestionsJson(bankId, questions) {
  const { data, error } = await supabase.rpc('active_battle_import_questions_json_limited', {
    p_bank_id: bankId, p_questions: questions,
  })
  if (error) throw error
  return data
}

export function getMySubjects(teacherId) {
  return readInFlight(['teacher-subjects', teacherId, 'current-term'], () => _getMySubjects(teacherId))
}

async function _getMySubjects(teacherId, currentOnly = true) {
  // ไม่มี teacherId = คืน [] เสมอ (fail closed) — ถ้าต้องการวิชาทั้งระบบจริงๆ ให้เรียก getMasterSubjects() ตรงๆ
  // (เดิมคืนทุกวิชาทั้งโรงเรียนถ้า teacherId ว่าง กลายเป็นช่องโหว่ถ้ามีจุดเรียกที่ teacher ยังโหลดไม่เสร็จ)
  if (!teacherId) return []

  const cfg = currentOnly ? await getSystemConfig().catch(() => ({})) : {}
  const academicYear = Number(cfg.academicYear ?? cfg.academic_year)
  const semester = Number(cfg.semester)
  const hasTerm = currentOnly && Number.isInteger(academicYear) && [1, 2].includes(semester)
  if (currentOnly && !hasTerm) return []

  // 1. owned subjects
  let ownPromise = supabase
    .from('master_subjects')
    .select('id, catalog_id, subject_code, subject_name, dept, subject_group, credit, grade_level, learning_area, teacher_id, academic_year, semester')
    .eq('teacher_id', teacherId)
  if (hasTerm) ownPromise = ownPromise.eq('academic_year', academicYear).eq('semester', semester)

  // 2. co-taught subjects
  const coPromise = supabase
    .from('subject_co_teachers')
    .select('subject_id, master_subjects(id, catalog_id, subject_code, subject_name, dept, subject_group, credit, grade_level, learning_area, teacher_id, academic_year, semester)')
    .eq('teacher_id', teacherId)

  const [ownRes, coRes] = await Promise.all([ownPromise, coPromise])
  if (ownRes.error) throw ownRes.error
  if (coRes.error) throw coRes.error

  const ownList = ownRes.data ?? []
  const coList = (coRes.data ?? []).map(x => x.master_subjects).filter(Boolean)
    .filter(s => !hasTerm || (Number(s.academic_year) === academicYear && Number(s.semester) === semester))

  const map = new Map()
  for (const s of ownList) map.set(s.id, s)
  for (const s of coList) map.set(s.id, s)

  const merged = Array.from(map.values())
  merged.sort((a, b) => (a.subject_name || '').localeCompare(b.subject_name || '', 'th'))
  return merged
}

// ─── Overview Stats ───────────────────────────────────────────────────────────
export async function getStats(academicYear = null, semester = null, termStartDate = null, termEndDate = null) {
  const hasTerm = Number.isInteger(Number(academicYear)) && Number(academicYear) > 0
    && [1, 2].includes(Number(semester))
  const hasTermDates = /^\d{4}-\d{2}-\d{2}$/.test(String(termStartDate || ''))
    && /^\d{4}-\d{2}-\d{2}$/.test(String(termEndDate || ''))
  let classesQuery = supabase.from('classes').select('*', { count: 'exact', head: true })
  let subjectsQuery = supabase.from('master_subjects').select('*', { count: 'exact', head: true })
  let prayerQuery = supabase.from('prayer_records').select('*', { count: 'exact', head: true })
  if (hasTerm) {
    classesQuery = classesQuery.eq('academic_year', Number(academicYear)).eq('semester', Number(semester))
    subjectsQuery = subjectsQuery.eq('academic_year', Number(academicYear)).eq('semester', Number(semester))
  }
  if (hasTermDates) {
    // Legacy prayer_records often have NULL term tags; their check_date is the
    // reliable source for assigning them to the selected academic term.
    prayerQuery = prayerQuery.gte('check_date', termStartDate).lte('check_date', termEndDate)
  } else if (hasTerm) {
    prayerQuery = prayerQuery.eq('academic_year', Number(academicYear)).eq('semester', Number(semester))
  }
  const [teachersRes, studentsRes, classesRes, subjectsRes, prayerRes] = await Promise.all([
    supabase.from('teachers').select('*',       { count: 'exact', head: true }),
    supabase.from('students').select('*',       { count: 'exact', head: true }).eq('is_active', true),
    classesQuery,
    subjectsQuery,
    prayerQuery,
  ])
  const queryError = [teachersRes, studentsRes, classesRes, subjectsRes, prayerRes].find(result => result.error)?.error
  if (queryError) throw queryError

  return {
    teachers: teachersRes.count ?? 0,
    students: studentsRes.count ?? 0,
    classes:  classesRes.count  ?? 0,
    subjects: subjectsRes.count ?? 0,
    prayer: prayerRes.count ?? 0,
  }
}

// สถิติหน้าภาพรวมผู้บริหาร (renderExecutiveOverview, teacher-views.js) — ต่างจาก getStats() ตรงที่
// (1) นับครูเฉพาะ is_active=true (getStats นับทุกคนรวมที่ปิดการใช้งานแล้ว) (2) คืนแถวดิบของ classes/
// master_subjects แทนแค่ count เพื่อให้ฝั่งเรียกไปจัดหมวด (สามัญมัธยม ม.ต้น/ม.ปลาย/สามัญปวช/ศาสนามัธยม/
// ศาสนาปวช) และนับ "รายวิชาไม่ซ้ำที่เปิดสอนจริง" เองได้
export async function getExecutiveOverviewStats() {
  // teachers.is_active มีคอลัมน์จริงแต่ไม่เคยถูกตั้งค่าใช้งานจริง (query .eq('is_active',true) คืน 0
  // แถวเสมอ ทั้งที่มีครู 186 คน) — นับแบบไม่กรอง ให้ตรงกับตัวเลข "ครูผู้สอน" ในหน้าภาพรวมแอดมิน
  // (getStats()) ที่ใช้กันอยู่แล้วทั่วระบบแทน จนกว่าจะมีการตั้งค่า is_active ใช้งานจริง
  const [
    { count: teacherCount },
    { count: studentCount },
    classRows,
    subjectRows,
  ] = await Promise.all([
    supabase.from('teachers').select('*', { count: 'exact', head: true }),
    supabase.from('students').select('*', { count: 'exact', head: true }).eq('is_active', true),
    // classes/master_subjects อาจมีเกิน 1,000 แถว (PostgREST ตัดคืนแค่ 1,000 แถวต่อคำขอโดยไม่แจ้งเตือน)
    // ต้องไล่ดึงทีละหน้าด้วย _fetchAllRows ไม่งั้นตัวเลขคอร์ส/รายวิชาจะขาดหายอย่างเงียบๆ
    _fetchAllRows(() => supabase.from('classes').select('id, course_id').order('id')),
    _fetchAllRows(() => supabase.from('master_subjects').select('id, subject_name, subject_group, grade_level').order('id')),
  ])
  return {
    teacherCount: teacherCount ?? 0,
    studentCount: studentCount ?? 0,
    classRows: classRows ?? [],
    subjectRows: subjectRows ?? [],
  }
}

// ─── Teachers ─────────────────────────────────────────────────────────────────
export async function getTeachers() {
  const { data, error } = await supabase
    .from('teachers')
    .select(`
      id, teacher_code, username, login_email, full_name, category, phone, image_url, profile_id,
      dept, skill_group, subject_group, staff_type, position, positions,
      teachers_quota ( total_classes_created, is_paid, package_type, paid_at )
    `)
    .order('full_name')
  if (error) throw error
  return data ?? []
}

// ลายเซ็นที่บันทึกในโปรไฟล์ครู ใช้เป็นตัวเลือกลงนามในเอกสารที่ได้รับอนุญาต
export async function getTeachersWithSignatures() {
  const { data, error } = await supabase
    .from('teachers')
    .select('id, full_name, dept, signature_url')
    .not('signature_url', 'is', null)
    .order('full_name')
  if (error) throw error
  return data ?? []
}

export async function getTeacherById(id) {
  const { data, error } = await supabase
    .from('teachers')
    .select('id, teacher_code, username, login_email, full_name, category, phone, image_url, profile_id')
    .eq('id', id)
    .single()
  if (error) throw error
  return data
}

export async function createTeacher(payload) {
  const { error } = await supabase.from('teachers').insert(payload)
  if (error) throw error
}

export async function updateTeacher(id, payload) {
  const { error } = await supabase
    .from('teachers').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteTeacher(id) {
  const { error } = await supabase
    .from('teachers').delete().eq('id', id)
  if (error) throw error
}

export async function unlinkTeacherAccount(id) {
  const { error } = await supabase
    .from('teachers').update({ profile_id: null }).eq('id', id)
  if (error) throw error
}

export async function mergeTeacherAccounts(keepId, mergeId) {
  const { error } = await supabase.rpc('merge_teacher_accounts', { keep_id: keepId, merge_id: mergeId })
  if (error) throw error
}

// ─── Master Subjects ──────────────────────────────────────────────────────────
export async function getMasterSubjects() {
  const { data, error } = await supabase
    .from('master_subjects')
    .select('id, catalog_id, subject_code, subject_name, dept, subject_group, credit, grade_level, learning_area, teacher_id, academic_year, semester')
    .order('subject_code')
  if (error) throw error
  return data ?? []
}

// คลังรายวิชาที่เตรียมจากหลักสูตร — ครูอ่านได้ แต่การเลือกจะสร้าง
// master_subjects ของครูแยกต่างหาก ไม่ทำให้รายการกลางกลายเป็นคอร์สของครู
export function getSubjectCatalog(filters = {}) {
  return readInFlight(['subject-catalog', JSON.stringify(filters)], async () => {
    const rows = await _fetchAllRows(() => {
      let q = supabase
        .from('subject_catalog')
        .select('id, catalog_key, subject_code, subject_name, subject_name_arabic, credit, subject_group, dept_label, grade_level, curriculum, course_type, learning_area, academic_year, semester, source_file')
        .eq('is_active', true)
        .order('subject_group')
        .order('grade_level')
        .order('subject_code')
        .order('subject_name')
      if (filters.subjectGroup) q = q.eq('subject_group', filters.subjectGroup)
      if (filters.gradeLevel) q = q.eq('grade_level', filters.gradeLevel)
      if (Number.isInteger(Number(filters.academicYear))) q = q.eq('academic_year', Number(filters.academicYear))
      if ([1, 2].includes(Number(filters.semester))) q = q.eq('semester', Number(filters.semester))
      return q
    })
    return rows
  })
}

// ─── Admin subject catalog / course management ───────────────────────────────
export async function getSubjectCatalogAdmin() {
  return _fetchAllRows(() => supabase
    .from('subject_catalog')
    .select('id, catalog_key, subject_code, subject_name, subject_name_arabic, credit, subject_group, dept_label, grade_level, curriculum, course_type, learning_area, academic_year, semester, source_file, is_active, created_at, updated_at')
    .order('subject_group').order('grade_level').order('subject_code').order('subject_name'))
}

export async function createSubjectCatalog(payload) {
  const { data, error } = await supabase
    .from('subject_catalog')
    .insert(payload)
    .select('id')
    .single()
  if (error) throw error
  return data
}

export async function updateSubjectCatalog(id, payload) {
  const { error } = await supabase.from('subject_catalog').update({
    ...payload,
    updated_at: new Date().toISOString(),
  }).eq('id', id)
  if (error) throw error
}

export async function setSubjectCatalogActive(id, isActive) {
  return updateSubjectCatalog(id, { is_active: Boolean(isActive) })
}

export async function getMasterSubjectsAdmin() {
  return _fetchAllRows(() => supabase
    .from('master_subjects')
    .select('id, catalog_id, subject_code, subject_name, dept, subject_group, credit, grade_level, learning_area, skill_group, teacher_id, academic_year, semester, is_active')
    .order('subject_code').order('subject_name'))
}

export async function setMasterSubjectActive(id, isActive) {
  const { error } = await supabase.from('master_subjects')
    .update({ is_active: Boolean(isActive) }).eq('id', id)
  if (error) throw error
}

export async function getMasterSubjectDependencies(subjectId) {
  const [{ count: classCount }, { count: scheduleCount }, { count: docCount }] = await Promise.all([
    supabase.from('classes').select('id', { count: 'exact', head: true }).eq('course_id', subjectId),
    supabase.from('teacher_schedules').select('id', { count: 'exact', head: true }).eq('subject_id', subjectId),
    supabase.from('course_doc_page2').select('subject_id', { count: 'exact', head: true }).eq('subject_id', subjectId),
  ])
  return {
    classCount: classCount ?? 0,
    scheduleCount: scheduleCount ?? 0,
    docCount: docCount ?? 0,
  }
}

export async function getAdminAcademicAuditLogs(tableName = '', limit = 100) {
  let query = supabase
    .from('admin_academic_audit_logs')
    .select('id, table_name, action, record_id, academic_year, semester, actor_profile_id, before_data, after_data, metadata, created_at')
    .order('created_at', { ascending: false })
    .limit(limit)
  if (tableName) query = query.eq('table_name', tableName)
  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

// ─── Classes ──────────────────────────────────────────────────────────────────
export async function getClasses() {
  const { data, error } = await supabase
    .from('classes')
    .select(`
      id, class_name, skill_group, google_sheet_id, gas_url, head_student_id, vice_head_student_id,
      head_cert_url, vice_head_cert_url,
      academic_year, semester,
      day1_date, day2_date, day3_date, day4_date, day5_date, day6_date,
      master_subjects ( subject_code, subject_name, dept, subject_group, grade_level, credit, teacher_id, learning_area )
    `)
    .order('class_name')
  if (error) throw error
  return data ?? []
}

// อ่านหัวหน้า/รองหัวหน้าห้องของห้องเดียว (ตรงข้ามกับ getClassroomLeaders ที่ดึงทุกห้อง) — ใช้เป็น
// suggestion ตอนครูมอบหมายเช็คชื่อแทนครู (attendance_delegates) ไม่ต้องดึงทั้งตาราง
export async function getClassroomLeaderForRoom(className) {
  if (!className) return null
  const { data, error } = await supabase
    .from('classroom_leaders')
    .select('class_name, head_student_id, vice_head_student_id')
    .eq('class_name', className)
    .maybeSingle()
  if (error) throw error
  return data
}

export async function getClassroomLeaders() {
  const { data, error } = await supabase
    .from('classroom_leaders')
    .select('*')
    .order('class_name')
  if (error) throw error
  return data ?? []
}

export async function updateClassroomLeaders(className, headStudentId, viceHeadStudentId, headCertUrl, viceHeadCertUrl, notes) {
  const { error } = await supabase
    .from('classroom_leaders')
    .upsert({
      class_name: className,
      head_student_id: headStudentId || null,
      vice_head_student_id: viceHeadStudentId || null,
      head_cert_url: headCertUrl || null,
      vice_head_cert_url: viceHeadCertUrl || null,
      notes: notes || null
    })
  if (error) throw error
}

export async function updateClassroomCertToggle(className, showCert) {
  const { error } = await supabase
    .from('classroom_leaders')
    .upsert({
      class_name: className,
      show_cert: showCert
    })
  if (error) throw error
}

export async function updateAllClassroomCertsToggle(showCert) {
  const { error } = await supabase
    .from('classroom_leaders')
    .update({ show_cert: showCert })
    .neq('class_name', '')
  if (error) throw error
}

// ─── Students ─────────────────────────────────────────────────────────────────
export async function getStudents() {
  return _fetchAllStudents(
    'id, student_code, full_name, main_room, religion_room, gender, image_url, house_color, sports_shirt_size',
    q => q.eq('is_active', true),
    'student_code'
  )
}

export async function updateStudent(id, payload) {
  const { error } = await supabase.from('students').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteStudent(id) {
  const { error } = await supabase.from('students').delete().eq('id', id)
  if (error) throw error
}

// ─── Homeroom Teachers ────────────────────────────────────────────────────────
export async function getHomeroomTeachers(academicYear, semester) {
  const year = Number(academicYear)
  const term = Number(semester)
  if (!Number.isInteger(year) || !Number.isInteger(term)) return []
  let q = supabase
    .from('homeroom_teachers')
    .select('id, main_room, category, academic_year, semester, teacher_id, teachers(full_name, teacher_code, phone)')
    .order('main_room')
    .order('category')
    .order('id', { ascending: false })
  q = q.eq('academic_year', year).eq('semester', term)
  const { data, error } = await q
  if (error) throw error

  // Keep the newest assignment if a legacy database still contains duplicates.
  // The database migration adds the room/category uniqueness constraint, but
  // this guard keeps documents deterministic during rollout and for old data.
  const assignments = new Map()
  for (const row of data ?? []) {
    const key = [row.main_room, row.category, row.academic_year, row.semester].join('\u0000')
    const current = assignments.get(key)
    if (!current || Number(row.id) > Number(current.id)) assignments.set(key, row)
  }
  return [...assignments.values()]
}

export async function getUniqueRooms() {
  const data = await _fetchAllStudents(
    'main_room',
    q => q.not('main_room', 'is', null),
    'main_room'
  )
  return [...new Set((data ?? []).map(s => s.main_room).filter(Boolean))].sort()
}

export async function getUniqueReligionRooms() {
  const data = await _fetchAllStudents(
    'religion_room',
    q => q.not('religion_room', 'is', null),
    'religion_room'
  )
  return [...new Set((data ?? []).map(s => s.religion_room).filter(Boolean))].sort()
}

export async function getMyHomeroomRooms(teacherId, academicYear, semester) {
  if (!teacherId) return []
  let year = Number(academicYear)
  let term = Number(semester)
  if (!Number.isInteger(year) || !Number.isInteger(term)) {
    const cfg = await getSystemConfig().catch(() => ({}))
    year = Number(cfg.academicYear ?? cfg.academic_year)
    term = Number(cfg.semester)
  }
  if (!Number.isInteger(year) || !Number.isInteger(term)) return []
  const { data, error } = await supabase
    .from('homeroom_teachers')
    .select('id, main_room, category, academic_year, semester')
    .eq('teacher_id', teacherId)
    .eq('academic_year', year)
    .eq('semester', term)
  if (error) throw error
  return data ?? []
}

// ─── เสนอชื่อตัวแทนสภานักเรียน (ครูที่ปรึกษาสามัญ ม.3-ม.5, ห้องละ 2 คน ตามบันทึกข้อความ) ──
// เครื่องมือเก็บรายชื่อเฉพาะ ไม่ผูกกับ council_members/council_applications จริง (ดูเหตุผลใน
// patch_council_rep_nominations.sql)
export async function getCouncilRepNominationsForRoom(mainRoom, academicYear, semester) {
  const { data, error } = await supabase.from('council_rep_nominations')
    .select('id, student_id, academic_year, semester, students(full_name, student_code, image_url, photo_url, gender)')
    .eq('main_room', mainRoom).eq('academic_year', academicYear).eq('semester', semester)
  if (error) throw error
  return data ?? []
}

export async function addCouncilRepNomination({ mainRoom, studentId, teacherId, academicYear, semester }) {
  const { error } = await supabase.from('council_rep_nominations').insert({
    main_room: mainRoom, student_id: studentId,
    nominated_by_teacher_id: teacherId, academic_year: academicYear, semester,
  })
  if (error) throw error
}

export async function removeCouncilRepNomination(id) {
  const { error } = await supabase.from('council_rep_nominations').delete().eq('id', id)
  if (error) throw error
}

// สำหรับหน้าสรุปแอดมิน — join ครูผู้เสนอมาด้วยในคิวรีเดียว
export async function getAllCouncilRepNominations(academicYear, semester) {
  const { data, error } = await supabase.from('council_rep_nominations')
    .select('id, main_room, created_at, academic_year, semester, students(full_name, student_code, gender), teachers:nominated_by_teacher_id(full_name)')
    .eq('academic_year', academicYear).eq('semester', semester)
    .order('main_room')
  if (error) throw error
  return data ?? []
}

// ครูที่ปรึกษารีเซ็ตรหัสผ่านนักเรียนในห้องของตัวเอง (ใช้ RPC เดียวกับแอดมิน — RPC เช็คสิทธิ์เองว่าเป็นที่ปรึกษาห้องนั้นจริง)
export async function advisorResetStudentPassword(studentId, newPassword) {
  const { error } = await supabase.rpc('admin_update_student_auth', {
    p_student_id: studentId, p_new_email: null, p_new_password: newPassword,
  })
  if (error) throw error
}

// ตั้งค่าให้หน้า login นักเรียนโชว์แบนเนอร์แจ้งว่ารหัสผ่านถูกรีเซ็ทแล้ว (เช็คด้วย lookup_student_by_code
// ตอน login, เคลียร์เองด้วย ack_password_reset_notice หลังโชว์แล้ว)
export async function markStudentPasswordResetNotice(studentId) {
  const { error } = await supabase.from('students')
    .update({ password_reset_notice_at: new Date().toISOString() })
    .eq('id', studentId)
  if (error) throw error
}

// ครูที่ปรึกษาถอดนักเรียนออกจากห้อง (แค่ null main_room/religion_room ตาม category — ไม่ลบนักเรียน)
export async function advisorRemoveStudentFromRoom(studentId, category) {
  const { error } = await supabase.rpc('advisor_remove_student_from_room', {
    p_student_id: studentId, p_category: category,
  })
  if (error) throw error
}

export async function getClassStudents(classId) {
  const { data, error } = await supabase
    .from('class_students')
    .select('id, is_active, special_result, students ( id, profile_id, student_code, full_name, image_url, main_room, religion_room, gender, house_color, sports_shirt_size )')
    .eq('class_id', classId)
    .order('students(student_code)')
  if (error) throw error
  return (data ?? [])
    .filter(r => r.is_active !== false)
    .map(r => r.students ? { ...r.students, special_result: r.special_result ?? null, enrollment_id: r.id } : null)
    .filter(Boolean)
}

export async function getClassRosterStudents(classId) {
  const { data, error } = await supabase
    .from('class_students')
    .select('id, is_active, special_result, students ( id, student_code, full_name, image_url, main_room, religion_room, gender, house_color, sports_shirt_size )')
    .eq('class_id', classId)
    .order('students(student_code)')
  if (error) throw error
  return (data ?? [])
    .map(r => r.students ? {
      ...r.students,
      enrollment_id: r.id,
      is_active: r.is_active !== false,
      special_result: r.special_result ?? null,
    } : null)
    .filter(Boolean)
}

export async function updateClassStudentSpecialResult(enrollmentId, value) {
  const { error } = await supabase
    .from('class_students')
    .update({ special_result: value || null })
    .eq('id', enrollmentId)
  if (error) throw error
}

// ─── Class Randomizer (สุ่มรายชื่อ / สุ่มจัดกลุ่ม — เฉพาะครูผู้โดเนท) ─────────────

export async function getClassRandomizerState(classId) {
  const { data, error } = await supabase
    .from('class_randomizer_state')
    .select('class_id, mode, picked_student_ids, groups, updated_at')
    .eq('class_id', classId)
    .maybeSingle()
  if (error) throw error
  return data ?? { class_id: classId, mode: 'none', picked_student_ids: [], groups: null }
}

export async function saveClassGroups(classId, groups) {
  const { error } = await supabase
    .from('class_randomizer_state')
    .upsert({ class_id: classId, groups, updated_at: new Date().toISOString() }, { onConflict: 'class_id' })
  if (error) throw error
}

export async function clearClassGroups(classId) {
  const { error } = await supabase
    .from('class_randomizer_state')
    .upsert({ class_id: classId, groups: null, updated_at: new Date().toISOString() }, { onConflict: 'class_id' })
  if (error) throw error
}

export async function saveClassRandomizerState(classId, { mode, pickedStudentIds }) {
  const payload = { class_id: classId, updated_at: new Date().toISOString() }
  if (mode !== undefined) payload.mode = mode
  if (pickedStudentIds !== undefined) payload.picked_student_ids = pickedStudentIds
  const { error } = await supabase
    .from('class_randomizer_state')
    .upsert(payload, { onConflict: 'class_id' })
  if (error) throw error
}

export async function resetClassRandomizerPicks(classId) {
  const { error } = await supabase
    .from('class_randomizer_state')
    .upsert({ class_id: classId, picked_student_ids: [], updated_at: new Date().toISOString() }, { onConflict: 'class_id' })
  if (error) throw error
}

// ─── Feedback ถึงแอดมิน/ผู้พัฒนา (จากครู/นักเรียน) ────────────────────────────
// จำกัดจำนวนการส่งต่อคนต่อเดือน กันสแปม/ส่งรัวๆ — ปรับได้จาก dashboard > ตั้งค่า > ติดต่อ
// (system_config: feedbackQuotaTeacher / feedbackQuotaStudent), ถ้ายังไม่ตั้งค่าใช้ค่าเริ่มต้นนี้
const FEEDBACK_MONTHLY_LIMIT_DEFAULT = { teacher: 5, student: 3 }
const FEEDBACK_QUOTA_CFG_KEY = { teacher: 'feedbackQuotaTeacher', student: 'feedbackQuotaStudent' }
const _feedbackChatTableMissing = error => error?.code === '42P01' || error?.code === 'PGRST205'

function _startOfThisMonthIso() {
  const d = new Date()
  d.setDate(1); d.setHours(0, 0, 0, 0)
  return d.toISOString()
}

export async function getMyFeedbackQuota(profileId, senderRole) {
  const cfg = await getSystemConfig().catch(() => ({}))
  const cfgVal = parseInt(cfg[FEEDBACK_QUOTA_CFG_KEY[senderRole] ?? FEEDBACK_QUOTA_CFG_KEY.student], 10)
  const limit = (Number.isFinite(cfgVal) && cfgVal > 0)
    ? cfgVal
    : (FEEDBACK_MONTHLY_LIMIT_DEFAULT[senderRole] ?? FEEDBACK_MONTHLY_LIMIT_DEFAULT.student)

  const { count, error } = await supabase.from('app_feedback')
    .select('id', { count: 'exact', head: true })
    .eq('profile_id', profileId)
    .gte('created_at', _startOfThisMonthIso())
  if (error) throw error
  return { used: count ?? 0, limit, remaining: Math.max(limit - (count ?? 0), 0) }
}

export async function submitAppFeedback({ profileId, senderRole, senderName, category = 'other', message }) {
  const { used, limit } = await getMyFeedbackQuota(profileId, senderRole)
  if (used >= limit) {
    const err = new Error(`ส่งความคิดเห็นครบโควต้าของเดือนนี้แล้ว (${limit} ครั้ง/เดือน)`)
    err.code = 'FEEDBACK_LIMIT_REACHED'
    err.limit = limit
    throw err
  }

  const { data, error } = await supabase.from('app_feedback')
    .insert({ profile_id: profileId, sender_role: senderRole, sender_name: senderName, category, message })
    .select('id').single()
  if (error) throw error
  return data.id
}

export async function getAllAppFeedback() {
  const { data, error } = await supabase.from('app_feedback')
    .select('id, profile_id, sender_role, sender_name, category, message, is_read, status, admin_reply, replied_at, created_at')
    .order('created_at', { ascending: false })
  if (error) throw error
  const items = data ?? []
  if (!items.length) return items
  const feedbackIds = items.map(item => item.id)
  const studentProfileIds = [...new Set(items.filter(item => item.sender_role === 'student').map(item => item.profile_id).filter(Boolean))]
  const [{ data: messages, error: messagesError }, studentResult] = await Promise.all([
    supabase.from('app_feedback_messages')
      .select('id, feedback_id, author_role, message, created_at')
      .in('feedback_id', feedbackIds)
      .order('created_at', { ascending: true }),
    studentProfileIds.length
      ? supabase.from('students').select('id, profile_id, student_code, main_room, religion_room').in('profile_id', studentProfileIds)
      : Promise.resolve({ data: [], error: null }),
  ])
  if (messagesError && !_feedbackChatTableMissing(messagesError)) throw messagesError
  if (studentResult.error) throw studentResult.error
  const studentByProfile = new Map((studentResult.data ?? []).map(student => [student.profile_id, student]))
  const messagesByFeedback = new Map()
  ;(messagesError ? [] : (messages ?? [])).forEach(message => {
    if (!messagesByFeedback.has(message.feedback_id)) messagesByFeedback.set(message.feedback_id, [])
    messagesByFeedback.get(message.feedback_id).push(message)
  })
  return items.map(item => ({
    ...item,
    student: item.sender_role === 'student' ? (studentByProfile.get(item.profile_id) ?? null) : null,
    messages: messagesByFeedback.get(item.id) ?? [],
    chatAvailable: !messagesError,
  }))
}

export async function setFeedbackRead(id, isRead) {
  const { error } = await supabase.from('app_feedback')
    .update({ is_read: isRead })
    .eq('id', id)
  if (error) throw error
}

export async function setFeedbackCategory(id, category) {
  const { error } = await supabase.from('app_feedback')
    .update({ category })
    .eq('id', id)
  if (error) throw error
}

export async function setFeedbackStatusReply(id, { status, adminReply }) {
  const reply = String(adminReply ?? '').trim()
  let chatReady = true
  if (reply) {
    try {
      await sendFeedbackMessage({ feedbackId: id, authorRole: 'admin', message: reply })
    } catch (error) {
      if (error?.message !== 'ยังไม่ได้ติดตั้งตารางสนทนา Feedback') throw error
      chatReady = false
    }
  }
  const payload = { status }
  if (reply && !chatReady) {
    payload.admin_reply = reply
    payload.replied_at = new Date().toISOString()
  }
  const { error } = await supabase.from('app_feedback')
    .update(payload)
    .eq('id', id)
  if (error) throw error
}

export async function deleteAppFeedback(id) {
  const { error } = await supabase.from('app_feedback').delete().eq('id', id)
  if (error) throw error
}

export async function getMyFeedbackHistory(profileId) {
  const { data, error } = await supabase.from('app_feedback')
    .select('id, category, message, is_read, status, admin_reply, replied_at, created_at')
    .eq('profile_id', profileId)
    .order('created_at', { ascending: false })
    .limit(30)
  if (error) throw error
  const items = data ?? []
  if (!items.length) return items
  const { data: messages, error: messagesError } = await supabase.from('app_feedback_messages')
    .select('id, feedback_id, author_role, message, created_at')
    .in('feedback_id', items.map(item => item.id))
    .order('created_at', { ascending: true })
  if (messagesError && !_feedbackChatTableMissing(messagesError)) throw messagesError
  const messagesByFeedback = new Map()
  ;(messagesError ? [] : (messages ?? [])).forEach(message => {
    if (!messagesByFeedback.has(message.feedback_id)) messagesByFeedback.set(message.feedback_id, [])
    messagesByFeedback.get(message.feedback_id).push(message)
  })
  return items.map(item => ({ ...item, messages: messagesByFeedback.get(item.id) ?? [], chatAvailable: !messagesError }))
}

export async function sendFeedbackMessage({ feedbackId, authorRole, message }) {
  const text = String(message ?? '').trim()
  if (!text) throw new Error('กรุณาพิมพ์ข้อความ')
  const { error } = await supabase.from('app_feedback_messages')
    .insert({ feedback_id: feedbackId, author_role: authorRole, message: text })
  if (error) {
    if (_feedbackChatTableMissing(error)) throw new Error('ยังไม่ได้ติดตั้งตารางสนทนา Feedback')
    throw error
  }
}

// รายชื่อ profile_id ของแอดมินทั้งหมด — ใช้ยิง push notification หาแอดมิน (เช่น มีคำขอทำบัตร QR ใหม่)
// ผ่านฟังก์ชัน get_admin_profile_ids() (SECURITY DEFINER คืนแค่ uuid ไม่รั่วข้อมูลอื่น)
export async function getAdminProfileIds() {
  const { data, error } = await supabase.rpc('get_admin_profile_ids')
  if (error) throw error
  return data ?? []
}

// ยิง push แจ้งกลุ่มเป้าหมาย (ของเสริม ไม่บล็อกการทำงานหลักถ้าพลาด — เช่น ยังไม่เคยกดอนุญาตแจ้งเตือน)
// reuse Edge Function 'send-push' เดิม
async function _notifyProfiles(profileIds, { title, body, url }) {
  if (!profileIds?.length) return
  await supabase.functions.invoke('send-push', { body: { title, body, url, profileIds } }).catch(() => {})
}

// ─── คำขอทำบัตร QR Code ใหม่ (qr_reissue_requests) — นักเรียนแจ้งความจำนงเอง แยกจาก
// qr_reissue_logs (ประวัติที่ครู/แอดมินบันทึกหลังทำเสร็จจริงแล้ว) — พอแอดมิน/ครูที่ได้รับสิทธิ์
// กดทำเสร็จ ระบบจะสร้างแถวใน qr_reissue_logs จริงให้ด้วย (ดู markQrReissueRequestPrinted) เพื่อให้
// ประวัติ/ใบเสร็จของสองระบบสอดคล้องกัน ไม่แยกกันเป็นข้อมูลคนละชุด
// สร้างคู่กับ app_feedback (category='qr_card_request') ด้วยเสมอ — เพื่อให้นักเรียนเห็นสถานะคำขอ
// ของตัวเองในแท็บ "ประวัติของฉัน" ของวิดเจ็ต Feedback ได้ (qr_reissue_requests เองไม่มีหน้าให้นักเรียน
// ดูย้อนหลัง) ผูกกันไว้ผ่าน feedback_id เพื่อให้ตอบกลับเข้าเธรดเดิมได้ตอนทำเสร็จ (ดู markQrReissueRequestPrinted)
export async function submitQrReissueRequest({ studentId, profileId, senderName }) {
  const { used, limit } = await getMyFeedbackQuota(profileId, 'student')
  if (used >= limit) {
    const error = new Error(`ส่งความคิดเห็นครบโควต้าของเดือนนี้ (${limit} ครั้ง/เดือน)`)
    error.code = 'FEEDBACK_LIMIT_REACHED'
    error.limit = limit
    throw error
  }

  const { error } = await supabase.rpc('submit_qr_reissue_request', {
    p_student_id: studentId,
    p_sender_name: senderName,
  })
  if (error) throw error
}

// คำขอที่ยังเปิดอยู่ = ยังไม่รับบัตรจริง นักเรียนจึงยังไม่ควรส่งคำขอซ้ำ
export async function getMyOpenQrReissueRequest(studentId) {
  const { data, error } = await supabase.from('qr_reissue_requests')
    .select('id, requested_at, printed_at, picked_up_at')
    .eq('student_id', studentId)
    .is('picked_up_at', null)
    .order('requested_at', { ascending: false })
    .limit(1)
    .maybeSingle()
  if (error) throw error
  return data ?? null
}

// แจ้งเตือนรับบัตรเฉพาะรายการที่พิมพ์แล้วและยังไม่ยืนยันรับจริง
export async function getMyPendingQrPickupNotice(studentId) {
  if (!studentId) return null
  const { data, error } = await supabase.from('qr_reissue_requests')
    .select('id, printed_at, picked_up_at')
    .eq('student_id', studentId)
    .not('printed_at', 'is', null)
    .is('picked_up_at', null)
    .order('printed_at', { ascending: false })
    .limit(1)
    .maybeSingle()
  if (error) throw error
  return data ?? null
}

export async function getQrReissueRequests({ limit = 200 } = {}) {
  const { data, error } = await supabase.from('qr_reissue_requests')
    .select('id, student_id, requested_at, printed_at, picked_up_at, fine_paid_at, reissue_log_id, feedback_id, students(id, student_code, full_name, main_room)')
    .order('requested_at', { ascending: false })
    .limit(limit)
  if (error) throw error
  return data ?? []
}

const QR_REQUEST_STATUS_FIELDS = ['picked_up_at', 'fine_paid_at']
export async function setQrReissueRequestStatus(id, field, value) {
  if (!QR_REQUEST_STATUS_FIELDS.includes(field)) throw new Error('ฟิลด์สถานะไม่ถูกต้อง')
  const { error } = await supabase.from('qr_reissue_requests').update({ [field]: value }).eq('id', id)
  if (error) throw error
}

// กด "ทำเสร็จแล้ว" — สร้างประวัติจริงใน qr_reissue_logs (ได้เลขที่ใบเสร็จ) แล้วผูกกลับมาที่คำขอนี้
export async function markQrReissueRequestPrinted({ requestId, studentId, teacherId, reason = 'ทำหาย', feedbackId, message }) {
  const log = await logQrReissue({ studentId, teacherId, reason, note: 'ออกจากคำขอที่นักเรียนแจ้งเอง' })
  const { error } = await supabase.from('qr_reissue_requests')
    .update({ printed_at: new Date().toISOString(), reissue_log_id: log.id })
    .eq('id', requestId)
  if (error) throw error
  // ตอบกลับเข้าเธรด Feedback เดิมของนักเรียน ให้เห็นในแท็บ "ประวัติของฉัน" ว่าทำเสร็จแล้ว (ของเสริม
  // ไม่บล็อกงานหลักถ้าพลาด — เช่น ยังไม่ได้ติดตั้งตารางแชท) — ข้อความแก้ไขได้จากหน้าตั้งค่า
  // (cfg.qrReissueDoneMessage) ผู้เรียกส่ง message มาได้ ไม่งั้น fallback เป็นข้อความเริ่มต้น
  if (feedbackId) {
    const doneMessage = message?.trim() || 'ทำบัตร QR Code ให้เรียบร้อยแล้วครับ มารับได้ที่ห้องปกครอง'
    await sendFeedbackMessage({ feedbackId, authorRole: 'admin', message: doneMessage }).catch(() => {})
    await supabase.from('app_feedback').update({ status: 'resolved' }).eq('id', feedbackId)
  }
  return log
}

export async function deleteQrReissueRequest(id) {
  const { error } = await supabase.from('qr_reissue_requests').delete().eq('id', id)
  if (error) throw error
}

// ─── มอบสิทธิ์ครูให้เข้าหน้า "พิมพ์ QR Code" + จัดการคำขอ ได้เหมือนแอดมิน (qr_reissue_managers) ──
// qr_reissue_managers.profile_id อ้างถึง profiles(id) ไม่ใช่ teachers(id) โดยตรง — PostgREST
// embed ข้ามแบบ teachers:profile_id(...) ในคำสั่งเดียวไม่ได้ (ไม่มี FK ตรงระหว่างสองตารางนี้)
// ต้อง query แยกแล้วต่อเองฝั่ง client
export async function getQrReissueManagers() {
  const { data, error } = await supabase.from('qr_reissue_managers').select('profile_id, created_at').order('created_at')
  if (error) throw error
  const rows = data ?? []
  if (!rows.length) return rows
  const { data: teacherRows } = await supabase.from('teachers')
    .select('id, full_name, teacher_code, profile_id')
    .in('profile_id', rows.map(r => r.profile_id))
  const teacherByProfile = new Map((teacherRows ?? []).map(t => [t.profile_id, t]))
  return rows.map(r => ({ ...r, teachers: teacherByProfile.get(r.profile_id) ?? null }))
}

export async function isQrReissueManager(profileId) {
  if (!profileId) return false
  const { data, error } = await supabase.from('qr_reissue_managers').select('profile_id').eq('profile_id', profileId).maybeSingle()
  if (error) return false
  return !!data
}

// ค้นครูด้วยรหัส/ชื่อ (เฉพาะที่มีบัญชีล็อกอินแล้ว มี profile_id) ใช้ตอนแอดมินมอบสิทธิ์จัดการ QR Code
export async function findTeacherForQrManagerGrant(query) {
  const q = String(query ?? '').trim()
  if (!q) return []
  const { data, error } = await supabase.from('teachers')
    .select('id, full_name, teacher_code, image_url, profile_id')
    .not('profile_id', 'is', null)
    .or(`teacher_code.ilike.%${q}%,full_name.ilike.%${q}%`)
    .limit(10)
  if (error) throw error
  return data ?? []
}

export async function grantQrReissueManager(profileId) {
  const { data: { user } } = await supabase.auth.getUser()
  const { error } = await supabase.from('qr_reissue_managers').insert({ profile_id: profileId, granted_by: user?.id ?? null })
  if (error) throw error
}

export async function revokeQrReissueManager(profileId) {
  const { error } = await supabase.from('qr_reissue_managers').delete().eq('profile_id', profileId)
  if (error) throw error
}

// แจ้งเตือนแอดมินทุกคน + ครูที่ได้รับสิทธิ์จัดการ QR Code ทั้งหมด (ของเสริม ไม่บล็อกงานหลักถ้าพลาด)
export async function notifyQrReissueManagers({ title, body, url }) {
  const [adminIds, managers] = await Promise.all([
    getAdminProfileIds().catch(() => []),
    supabase.from('qr_reissue_managers').select('profile_id').then(r => r.data ?? []).catch(() => []),
  ])
  const profileIds = [...new Set([...adminIds, ...managers.map(m => m.profile_id)])]
  await _notifyProfiles(profileIds, { title, body, url })
}

export async function getStudentByCode(studentCode) {
  const code = String(studentCode ?? '').trim()
  if (!code) return null
  const { data, error } = await supabase
    .from('students')
    .select('id, student_code, full_name, image_url, main_room, religion_room, house_color, sports_shirt_size')
    .eq('student_code', code)
    .maybeSingle()
  if (error) throw error
  return data ?? null
}

export async function addStudentToClass(classId, studentId) {
  const { error } = await supabase.rpc('restore_student_to_class', {
    p_class_id: classId,
    p_student_id: studentId,
  })
  if (error) throw error
}

export async function updateClassStudentActive(enrollmentId, isActive) {
  const { error } = await supabase
    .from('class_students')
    .update({ is_active: !!isActive })
    .eq('id', enrollmentId)
  if (error) throw error
}

export async function removeStudentFromClass(enrollmentId) {
  const { error } = await supabase.rpc('exclude_student_from_class', {
    p_enrollment_id: enrollmentId,
  })
  if (error) throw error
}

export async function saveAttendance(records) {
  const { error } = await supabase
    .from('attendances')
    .upsert(records, { onConflict: 'class_id,student_id,session_number' })
  if (error) throw error
}

export async function saveAttendanceCell(classId, studentId, sessionNumber, checkDate, status) {
  if (!status) {
    const { error } = await supabase.from('attendances').delete()
      .eq('class_id', classId).eq('student_id', studentId).eq('session_number', sessionNumber)
    if (error) throw error
  } else {
    const { error } = await supabase.from('attendances')
      .upsert({ class_id: classId, student_id: studentId, session_number: sessionNumber,
                 check_date: checkDate, status },
               { onConflict: 'class_id,student_id,session_number' })
    if (error) throw error
  }
}

export async function getClassAttendanceAll(classId) {
  return _fetchPaged('attendances', 'student_id, session_number, status', q => q.eq('class_id', classId))
}

export async function getAttendanceByDate(classId, date) {
  const { data, error } = await supabase
    .from('attendances')
    .select('student_id, status, session_number')
    .eq('class_id', classId)
    .eq('check_date', date)
  if (error) throw error
  return data ?? []
}

export async function getSchoolHolidays(academicYear, semester) {
  const { data } = await supabase
    .from('school_holidays')
    .select('holiday_date, description')
    .eq('academic_year', academicYear)
    .eq('semester', semester)
  return (data ?? []).map(h => h.holiday_date)
}

export async function upsertHoliday(payload) {
  const { error } = await supabase.from('school_holidays')
    .upsert(payload, { onConflict: 'holiday_date,academic_year,semester' })
  if (error) throw error
}

export async function deleteHoliday(id) {
  const { error } = await supabase.from('school_holidays').delete().eq('id', id)
  if (error) throw error
}

// ลบวันหยุดด้วยวันที่ตรงๆ (ไม่ต้องรู้ id) — ใช้ตอนครูติ๊กปลดวันหยุดที่ตัวเองกำหนดเองในหน้าเช็คชื่อ
export async function deleteHolidayByDate(academicYear, semester, holidayDate) {
  const { error } = await supabase.from('school_holidays')
    .delete()
    .eq('academic_year', academicYear).eq('semester', semester).eq('holiday_date', holidayDate)
  if (error) throw error
}

// ข้อมูลเช็คชื่อที่ดึงมาจากระบบดูแล (bookmarklet) รอครูนำไปใช้ในหน้าเช็คชื่อรายวิชา
// roomAliases ใช้รองรับห้องศาสนาที่ระบบดูแลเลือกได้ด้วยชื่อห้องสามัญ เช่น
// ม.4/11 Berlian ↔ อป.1/11 Berlian โดยยังจับคู่ปลายทางด้วย student_code อีกชั้นหนึ่ง
export async function getExternalAttendanceStaging(mainRoom, checkDate, roomAliases = []) {
  const roomKeys = [...new Set([mainRoom, ...(Array.isArray(roomAliases) ? roomAliases : [])].filter(Boolean))]
  if (!roomKeys.length) return []
  return _fetchAllRows(() => {
    let query = supabase
      .from('external_attendance_staging')
      .select('main_room, student_code, status, raw_name, imported_at')
      .eq('check_date', checkDate)
    query = roomKeys.length === 1 ? query.eq('main_room', roomKeys[0]) : query.in('main_room', roomKeys)
    return query.order('id')
  })
}

// เหมือน getExternalAttendanceStaging แต่ดึงทุกวันที่ที่มีของห้องนั้น (สำหรับนำเข้าทีเดียวหลายวัน)
export async function getExternalAttendanceStagingByRoom(mainRoom, roomAliases = []) {
  const roomKeys = [...new Set([mainRoom, ...(Array.isArray(roomAliases) ? roomAliases : [])].filter(Boolean))]
  if (!roomKeys.length) return []
  return _fetchAllRows(() => {
    let query = supabase
      .from('external_attendance_staging')
      .select('main_room, student_code, status, raw_name, check_date, imported_at')
    query = roomKeys.length === 1 ? query.eq('main_room', roomKeys[0]) : query.in('main_room', roomKeys)
    return query.order('id')
  })
}

// ส่งเช็คชื่อจากหน้าวิชาที่เปิดอยู่ออกไปรอให้บุ๊กมาร์กฝั่งระบบดูแลมาดึงไปติ๊กให้ (ทิศทางย้อนกลับ)
export async function exportAttendanceToStudentCare(mainRoom, checkDate, records) {
  // บันทึกทั้ง room หลักและ room alias ต่อรายคน ไม่กระจายข้อมูลของนักเรียนไปทุกห้อง
  // roomAliases ถูกคำนวณจาก students.main_room/religion_room ในหน้า attendance
  const rows = records.flatMap(r => {
    const roomKeys = [...new Set([mainRoom, ...(Array.isArray(r.roomAliases) ? r.roomAliases : [])].filter(Boolean))]
    return roomKeys.map(room => ({
      main_room: room, check_date: checkDate, student_code: r.studentCode,
      status: r.status, student_name: r.studentName ?? null, source_class_id: r.classId ?? null,
    }))
  })
  const { error } = await supabase
    .from('pp5_attendance_export')
    .upsert(rows, { onConflict: 'main_room,check_date,student_code' })
  if (error) throw error
}

// ส่งคะแนนรวม+เกรดของทั้งห้องออกไปรอให้บุ๊กมาร์ก gradeonline-bridge-push.js มาดึงไปกรอกใน
// หน้า azizstan.net/regist/GradeOnline/Evaluate — ล้างของเก่าของห้องนี้ก่อนเสมอแล้วค่อยใส่ชุดใหม่
// พร้อม share_code สุ่มใหม่ (หน้านั้นไม่มีตัวกรองห้อง/วันที่ให้ script อ่านเอง จึงต้องใช้โค้ดแทน)
export async function exportClassGradesToGradeOnline(classId, teacherId, subjectName, mainRoom, records) {
  const shareCode = Math.random().toString(36).slice(2, 8).toUpperCase()
  const { error: delErr } = await supabase.from('pp5_grade_export').delete().eq('class_id', classId)
  if (delErr) throw delErr
  if (records.length) {
    const rows = records.map(r => ({
      teacher_id: teacherId, class_id: classId, share_code: shareCode,
      subject_name: subjectName ?? null, main_room: mainRoom ?? null,
      student_code: r.studentCode, student_name: r.studentName ?? null,
      total: r.total, grade: r.grade,
    }))
    const { error } = await supabase.from('pp5_grade_export').insert(rows)
    if (error) throw error
  }
  return shareCode
}

export async function getSchoolHolidaysFull(academicYear, semester) {
  const { data, error } = await supabase
    .from('school_holidays')
    .select('id, holiday_date, description')
    .eq('academic_year', academicYear)
    .eq('semester', semester)
    .order('holiday_date')
  if (error) throw error
  return data ?? []
}

export async function upsertHomeroomTeacher(payload) {
  // Profile saves may add/remove the signed-in teacher's own rooms, but must
  // never replace another teacher's current assignment. The admin page uses
  // assignHomeroomTeacher() below when an intentional replacement is needed.
  const { teacher_id, main_room, category, academic_year, semester } = payload
  const { data: existing, error: lookupError } = await supabase
    .from('homeroom_teachers')
    .select('id, teacher_id, main_room, category, academic_year, semester')
    .eq('main_room', main_room)
    .eq('category', category)
    .eq('academic_year', academic_year)
    .eq('semester', semester)
    .limit(1)
  if (lookupError) throw lookupError

  const current = existing?.[0]
  if (current) {
    if (Number(current.teacher_id) !== Number(teacher_id)) {
      const error = new Error('ห้องนี้มีครูที่ปรึกษาอยู่แล้ว กรุณาให้แอดมินเป็นผู้เปลี่ยน')
      error.code = 'HOMEROOM_ALREADY_ASSIGNED'
      throw error
    }
    return current
  }

  const { data, error } = await supabase
    .from('homeroom_teachers')
    .insert({ teacher_id, main_room, category, academic_year, semester })
    .select('id, teacher_id, main_room, category, academic_year, semester')
    .single()
  if (error) throw error
  return data
}

export async function assignHomeroomTeacher(payload) {
  const { teacher_id, main_room, category, academic_year, semester } = payload
  const deleteQuery = supabase
    .from('homeroom_teachers')
    .delete()
    .eq('main_room', main_room)
    .eq('category', category)
    .eq('academic_year', academic_year)
    .eq('semester', semester)
  const { error: deleteError } = await deleteQuery
  if (deleteError) throw deleteError

  const { error } = await supabase
    .from('homeroom_teachers')
    .insert({ teacher_id, main_room, category, academic_year, semester })
  if (error) throw error
}

// Bulk import for the admin AI-assisted homeroom workflow. The unique room/
// category/term index lets Supabase apply the whole preview in one upsert
// statement instead of deleting and inserting each room one by one.
export async function upsertHomeroomTeachersBatch(rows) {
  const payload = (rows ?? []).map(row => ({
    teacher_id: row.teacher_id,
    main_room: row.main_room,
    category: row.category,
    academic_year: row.academic_year,
    semester: row.semester,
  }))
  if (!payload.length) return []
  const { data, error } = await supabase
    .from('homeroom_teachers')
    .upsert(payload, { onConflict: 'main_room,category,academic_year,semester' })
    .select('id, main_room, category, teacher_id, academic_year, semester')
  if (error) throw error
  return data ?? []
}

export async function deleteHomeroomTeacher(id) {
  const { error } = await supabase.from('homeroom_teachers').delete().eq('id', id)
  if (error) throw error
}

// ─── Score Column Config ──────────────────────────────────────────────────────
export async function getScoreColumnConfig() {
  const { data, error } = await supabase
    .from('score_column_config')
    .select('id, skill_group, assignment_type, allowed_columns, is_fixed')
    .order('skill_group')
  if (error) throw error
  return data ?? []
}

export async function upsertScoreColumnConfig(payload) {
  const { error } = await supabase
    .from('score_column_config')
    .upsert(payload, { onConflict: 'skill_group,assignment_type' })
  if (error) throw error
}

const _parseAllowedCols = rows => [...new Set(
  (rows ?? []).flatMap(r => {
    const v = r.allowed_columns
    if (!v) return []
    if (Array.isArray(v)) return v
    return v.split(',').map(s => s.trim()).filter(Boolean)
  })
)].sort()

async function _getSkillGroup(classId) {
  try {
    const { data } = await supabase
      .from('classes').select('skill_group').eq('id', classId).single()
    return normalizeSkillGroup(data?.skill_group)
  } catch { return null }
}

// ดักคำเพื่อระบุว่าชื่อคอลัมน์เป็นประเภทอะไร
export function detectAssignmentKind(name = '') {
  const n = name.toLowerCase()
  const midTermKeys  = ['กลางภาค','midterm','mid-term','สอบกลาง','ทดสอบกลาง']
  const finalKeys    = ['ปลายภาค','final','สอบปลาย','ทดสอบปลาย']
  const retakeKeys   = ['ปรับ','ซ่อม','retake','makeup','make-up','สอบปรับ']
  if (retakeKeys.some(k => n.includes(k)))  return 'สอบปรับ'
  if (midTermKeys.some(k => n.includes(k))) return 'กลางภาค'
  if (finalKeys.some(k => n.includes(k)))   return 'ปลายภาค'
  return 'ระหว่างเรียน'
}

// assignmentType (Thai): 'กลางภาค' | 'ปลายภาค' | 'ระหว่างเรียน' | null
// คืนค่า { cols: string[], isFixed: boolean }
// ถ้าไม่รู้ skill_group → คืนค่าว่าง ไม่ผสมกลุ่ม
export async function getSheetColumnOptions(classId, assignmentType = null) {
  const sg = await _getSkillGroup(classId)
  if (!sg) return { cols: [], isFixed: false }

  let q = supabase.from('score_column_config')
    .select('allowed_columns, is_fixed')
    .eq('skill_group', sg)
  if (assignmentType) q = q.eq('assignment_type', assignmentType)
  const { data, error } = await q
  if (error) console.warn('[sheetColOpts]', error.message, { sg, assignmentType })

  const cols    = _parseAllowedCols(data)
  const isFixed = (data ?? []).some(r => r.is_fixed)
  return { cols, isFixed }
}

// One class lookup + one config read for a single grid load; no settled cache.
export async function getSheetColumnOptionsForTypes(classId, assignmentTypes) {
  const sg = await _getSkillGroup(classId)
  let rows = []
  if (sg) {
    const { data, error } = await supabase.from('score_column_config')
      .select('assignment_type, allowed_columns, is_fixed')
      .eq('skill_group', sg).in('assignment_type', assignmentTypes)
    if (error) console.warn('[sheetColOpts]', error.message, { sg, assignmentTypes })
    rows = data ?? []
  }
  return assignmentTypes.map(type => {
    const selected = rows.filter(row => row.assignment_type === type)
    return { cols: _parseAllowedCols(selected), isFixed: selected.some(row => row.is_fixed) }
  })
}

// map assignment_type ใน class_score_columns ('midterm'/'final') → Thai ใน score_column_config
export function colTypeToThai(assignmentType) {
  if (assignmentType === 'final') return 'ปลายภาค'
  if (assignmentType === 'midterm') return 'กลางภาค'
  return 'ระหว่างเรียน'
}

// ─── Student Scores ───────────────────────────────────────────────────────────
// student_scores schema: id, assignment_id (=class_score_columns.id),
//   student_id, original_score, retake_score, final_score

export async function getStudentScores(classId, loadedColumns = null) {
  // loadedColumns must come from getScoreColumns(classId) in this same action.
  // join ผ่าน class_score_columns เพื่อกรองตาม classId
  let cols = loadedColumns
  if (cols === null) {
    const { data, error } = await supabase
      .from('class_score_columns').select('id').eq('class_id', classId)
    if (error) throw error
    cols = data
  }
  if (!cols?.length) return []
  const colIds = cols.map(c => c.id)
  const data = await _fetchAllRows(() => supabase
    .from('student_scores')
    .select('id, student_id, assignment_id, original_score, retake_score, final_score, score_history, score_formula, score_formula_refs')
    .in('assignment_id', colIds)
    .order('id'))
  // normalize: map assignment_id → score_column_id, original_score → score
  return (data ?? []).map(r => ({
    student_id:     r.student_id,
    score_column_id: r.assignment_id,
    score:           r.final_score ?? r.original_score,
    original_score:  r.original_score,
    retake_score:    r.retake_score,
    final_score:     r.final_score,
    score_history:   r.score_history ?? [],
    score_formula:   r.score_formula ?? null,
    score_formula_refs: r.score_formula_refs ?? [],
  }))
}

export async function saveStudentScoreFormula(studentId, columnId, formula, refs, result) {
  const { data: existing, error: readError } = await supabase.from('student_scores')
    .select('original_score, retake_score, score_history')
    .eq('student_id', studentId).eq('assignment_id', columnId).maybeSingle()
  if (readError) throw readError
  const { error } = await supabase.from('student_scores').upsert({
    student_id: studentId,
    assignment_id: columnId,
    original_score: existing?.original_score ?? result,
    retake_score: existing?.retake_score ?? null,
    final_score: result,
    score_history: existing?.score_history ?? [],
    score_formula: formula,
    score_formula_refs: refs ?? [],
  }, { onConflict: 'student_id,assignment_id' })
  if (error) throw error
  return { final: result, score_formula: formula, score_formula_refs: refs ?? [] }
}

export async function saveStudentScore(classId, studentId, columnId, score, opts = {}) {
  // opts.delta: true = score is +/- delta, false/undefined = absolute set
  // opts.currentHistory: existing history array (for delta mode)
  // opts.max: max_score ของคอลัมน์ (ถ้ามี) — ใช้ตัดคะแนนไม่ให้เกิน/ติดลบ
  const raw = String(score ?? '').trim()
  if (raw === '' || score === null) {
    const { error } = await supabase.from('student_scores').delete()
      .eq('student_id', studentId).eq('assignment_id', columnId)
    if (error) throw error
    return { final: null, history: [] }
  }

  const isDelta = opts.delta || /^[+-]/.test(raw)
  const numVal  = parseFloat(raw)
  if (isNaN(numVal)) return

  let history = Array.isArray(opts.currentHistory) ? [...opts.currentHistory] : []
  const entry  = { d: numVal, at: new Date().toISOString() }

  if (isDelta && history.length > 0) {
    history.push(entry)
  } else {
    // absolute set — reset history
    history = [entry]
  }

  const rawFinal = Math.round(history.reduce((s, e) => s + e.d, 0) * 1000) / 1000
  const max = typeof opts.max === 'number' && !isNaN(opts.max) ? opts.max : null
  let finalScore = rawFinal
  let clamped = false
  if (finalScore < 0) { finalScore = 0; clamped = true }
  if (max !== null && finalScore > max) { finalScore = max; clamped = true }

  const { error } = await supabase.from('student_scores')
    .upsert({ student_id: studentId, assignment_id: columnId,
              original_score: history[0]?.d ?? finalScore,
              final_score: finalScore,
              score_history: history, score_formula: null, score_formula_refs: [] },
             { onConflict: 'student_id,assignment_id' })
  if (error) throw error
  return { final: finalScore, history, clamped }
}

// ─── Prayer Records ───────────────────────────────────────────────────────────
export async function getPrayerRecords(teacherId, room, startDate, endDate) {
  // ค้นหาผ่าน student_id ของห้องศาสนานั้น เพื่อไม่ให้เกิดปัญหา main_room (ซึ่งเครื่องสแกนเก็บเป็นห้องสามัญ) ไม่ตรงกับห้องศาสนา (เช่น อป.1/1)
  const { data: students } = await supabase.from('students')
    .select('id').eq('religion_room', room).eq('is_active', true)
    .range(...STUDENT_QUERY_RANGE)
  if (!students?.length) return []
  const ids = students.map(s => s.id)

  return _fetchPaged(
    'prayer_records',
    'student_id, check_date, status',
    paged => {
      paged = paged.in('student_id', ids)
      if (startDate) paged = paged.gte('check_date', startDate)
      if (endDate)   paged = paged.lte('check_date', endDate)
      return paged.order('check_date')
    }
  )
}

export async function savePrayerRecords(records) {
  if (!records.length) return
  // Delete ก่อน แล้ว insert ใหม่ (ไม่ต้องพึ่ง unique constraint)
  for (const r of records) {
    const { error: deleteError } = await supabase.from('prayer_records').delete()
      .eq('teacher_id', r.teacher_id).eq('student_id', r.student_id)
      .eq('main_room', r.main_room).eq('check_date', r.check_date)
    if (deleteError) throw deleteError
  }
  const { error } = await supabase.from('prayer_records').insert(records)
  if (error) throw error
}

export async function savePrayerCell(teacherId, studentId, room, checkDate, status, weekNumber = null, scannedBy = null) {
  // ลบก่อนเสมอ (ไม่ต้องพึ่ง unique constraint)
  const { error: deleteError } = await supabase.from('prayer_records').delete()
    .eq('teacher_id', teacherId).eq('student_id', studentId)
    .eq('main_room', room).eq('check_date', checkDate)
  if (deleteError) throw deleteError

  if (status) {
    const payload = { teacher_id: teacherId, student_id: studentId, main_room: room,
                      check_date: checkDate, status, scanned_by: scannedBy }
    if (weekNumber !== null) payload.week_number = weekNumber
    const { error } = await supabase.from('prayer_records').insert(payload)
    if (error) throw error
  }
}

// ─── Score Columns ────────────────────────────────────────────────────────────
export async function getVocationalMoralScores(classId) {
  const { data, error } = await supabase.rpc('get_vocational_moral_scores', { p_class_id: classId })
  if (error) throw error
  return Object.fromEntries((data ?? []).map(row => [row.student_id, row]))
}

export async function getScoreColumns(classId) {
  const { data, error } = await supabase
    .from('class_score_columns')
    .select('id, assignment_name, assignment_type, sheet_column, max_score, column_type, formula, formula_refs, bonus_formula, bonus_formula_refs, sort_order, link_column_id, override_mode, auto_attendance_sync')
    .eq('class_id', classId)
    .order('sort_order', { ascending: true, nullsFirst: false })
    .order('id', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function updateColumnSortOrders(updates) {
  // updates = [{ id, sort_order }, ...]
  for (const u of updates) {
    const { error } = await supabase
      .from('class_score_columns')
      .update({ sort_order: u.sort_order })
      .eq('id', u.id)
    if (error) throw error
  }
}

export async function createScoreColumn(payload) {
  const { error } = await supabase.from('class_score_columns').insert(payload)
  if (error) throw error
}

export async function updateScoreColumn(id, payload) {
  const { error } = await supabase.from('class_score_columns').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteScoreColumn(id) {
  const { error } = await supabase.from('class_score_columns').delete().eq('id', id)
  if (error) throw error
}

// ─── Departments ──────────────────────────────────────────────────────────────
export async function getDepartments() {
  const { data, error } = await supabase
    .from('departments')
    .select('id, dept_code, dept_name, head_name, head_photo_url, head_sign_url, teacher_code, category')
    .order('dept_code')
  if (error) throw error
  return data ?? []
}

export async function createDepartment(payload) {
  const { error } = await supabase.from('departments').insert(payload)
  if (error) throw error
}

export async function updateDepartment(id, payload) {
  const { error } = await supabase.from('departments').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteDepartment(id) {
  const { error } = await supabase.from('departments').delete().eq('id', id)
  if (error) throw error
}

// ─── Executive Overview (ภาพรวมผู้บริหาร) ──────────────────────────────────
export async function getExecClassOverview() {
  const { data, error } = await supabase.from('exec_class_overview').select('*')
  if (error) throw error
  return data ?? []
}

// ─── Religion Groups (กลุ่มรายวิชาศาสนา) ────────────────────────────────────
export async function getReligionGroups() {
  const { data, error } = await supabase
    .from('religion_groups')
    .select('id, name, leader_id, created_at, teachers!leader_id(id, full_name, teacher_code, image_url)')
    .order('name')
  if (error) throw error
  return data ?? []
}

// หัวหน้ากลุ่มย่อยของครูผู้สอน — ใช้เลือกชื่อหัวหน้าที่พิมพ์ในเอกสาร ปพ.5 วิชาศาสนา
// ความสัมพันธ์ของรายวิชากับกลุ่มย่อยอยู่ที่ religion_group_members.teacher_id
export async function getReligionGroupLeaderForTeacher(teacherId) {
  if (!teacherId) return null

  const { data: memberships, error: memberErr } = await supabase
    .from('religion_group_members')
    .select('group_id')
    .eq('teacher_id', teacherId)
  if (memberErr) throw memberErr

  const groupIds = [...new Set((memberships ?? []).map(row => row.group_id).filter(Boolean))]
  const memberGroupsPromise = groupIds.length
    ? supabase
      .from('religion_groups')
      .select('id, name, leader_id, teachers!leader_id(id, full_name, teacher_code, image_url)')
      .in('id', groupIds)
    : Promise.resolve({ data: [], error: null })
  // หัวหน้ากลุ่มเองอาจไม่ได้ถูกเพิ่มเป็นสมาชิก จึงต้องรองรับกรณีนี้ด้วย
  const leaderGroupsPromise = supabase
    .from('religion_groups')
    .select('id, name, leader_id, teachers!leader_id(id, full_name, teacher_code, image_url)')
    .eq('leader_id', teacherId)

  const [{ data: memberGroups, error: memberGroupErr }, { data: leaderGroups, error: leaderGroupErr }] =
    await Promise.all([memberGroupsPromise, leaderGroupsPromise])
  if (memberGroupErr) throw memberGroupErr
  if (leaderGroupErr) throw leaderGroupErr

  const groups = [...(memberGroups ?? []), ...(leaderGroups ?? [])]
  return groups.find(group => group.teachers?.full_name)?.teachers ?? null
}

export async function createReligionGroup(payload) {
  const { error } = await supabase.from('religion_groups').insert(payload)
  if (error) throw error
}

export async function updateReligionGroup(id, payload) {
  const { error } = await supabase.from('religion_groups').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteReligionGroup(id) {
  const { error } = await supabase.from('religion_groups').delete().eq('id', id)
  if (error) throw error
}

// ─── Religion Group Members (สมาชิกกลุ่มย่อย) ──────────────────────────────
export async function getReligionGroupMembers(groupId) {
  const { data, error } = await supabase
    .from('religion_group_members')
    .select('id, teacher_id, teachers(id, full_name, teacher_code, image_url)')
    .eq('group_id', groupId)
  if (error) throw error
  return data ?? []
}

export async function getTeacherCourseDetailsForTerm(teacherId, academicYear, semester) {
  const { data: subjects, error: subjectError } = await supabase
    .from('master_subjects')
    .select('id, subject_code, subject_name, subject_group, credit, grade_level, learning_area')
    .eq('teacher_id', teacherId)
    .eq('academic_year', academicYear)
    .eq('semester', semester)
    .order('subject_code')
  if (subjectError) throw subjectError
  if (!subjects?.length) return []

  const { data: classes, error: classError } = await supabase
    .from('classes')
    .select('id, class_name, course_id, day1_date, day2_date, day3_date, day4_date, day5_date, day6_date')
    .in('course_id', subjects.map(subject => subject.id))
    .eq('academic_year', academicYear)
    .eq('semester', semester)
    .order('class_name')
  if (classError) throw classError

  const classesByCourse = new Map()
  for (const cls of classes ?? []) {
    if (!classesByCourse.has(cls.course_id)) classesByCourse.set(cls.course_id, [])
    classesByCourse.get(cls.course_id).push(cls)
  }
  return subjects.map(subject => ({ ...subject, classes: classesByCourse.get(subject.id) ?? [] }))
}

// แทนที่รายชื่อสมาชิกทั้งหมดของกลุ่มด้วยรายการ teacherIds ที่ส่งมา
export async function setReligionGroupMembers(groupId, teacherIds) {
  const { error: delErr } = await supabase.from('religion_group_members').delete().eq('group_id', groupId)
  if (delErr) throw delErr
  if (teacherIds.length) {
    const rows = teacherIds.map(teacherId => ({ group_id: groupId, teacher_id: teacherId }))
    const { error: insErr } = await supabase.from('religion_group_members').insert(rows)
    if (insErr) throw insErr
  }
}

// ─── คำขอย้ายกลุ่มวิชาสามัญ/ศาสนา (แอดมินตรวจสอบ) ──────────────────────────────
export async function notifySubjectGroupAdmins({ title, body, url }) {
  const adminIds = await getAdminProfileIds().catch(() => [])
  await _notifyProfiles(adminIds, { title, body, url })
}

// แจ้งเตือนผู้ส่ง Feedback ทันทีที่แอดมินตอบกลับ — ก่อนหน้านี้ผู้ส่งจะไม่รู้เลยว่ามีคำตอบ
// จนกว่าจะเปิดเข้าไปดูหน้า Feedback เอง เรียกจาก renderFeedbackAdmin (js/views.js)
export async function notifyFeedbackReply(profileId, { title, body, url }) {
  if (!profileId) return
  await _notifyProfiles([profileId], { title, body, url })
}

export async function getPendingSubjectGroupRequests() {
  const { data, error } = await supabase.from('subject_group_requests')
    .select('*, students(full_name, student_code, main_room)')
    .eq('status', 'pending')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function getAllSubjectGroupRequests() {
  const { data, error } = await supabase.from('subject_group_requests')
    .select('*, students(full_name, student_code, main_room)')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function getCandidateClassesForGroupRequest(requestId) {
  const { data, error } = await supabase.rpc('get_candidate_classes_for_group_request', {
    p_request_id: requestId,
  })
  if (error) throw error
  return data ?? []
}

export async function approveSubjectGroupRequest(requestId, classIds) {
  const { error } = await supabase.rpc('approve_subject_group_request', {
    p_request_id: requestId, p_class_ids: classIds,
  })
  if (error) throw error
}

export async function rejectSubjectGroupRequest(requestId, comment) {
  const { error } = await supabase.rpc('reject_subject_group_request', {
    p_request_id: requestId, p_comment: comment || null,
  })
  if (error) throw error
}

// ─── School Periods ───────────────────────────────────────────────────────────
export async function getPeriods() {
  const { data, error } = await supabase
    .from('school_periods')
    .select('id, period_no, start_time, end_time')
    .order('period_no')
  if (error) throw error
  return data ?? []
}

export async function upsertPeriod(payload) {
  const { error } = await supabase
    .from('school_periods')
    .upsert(payload, { onConflict: 'id' })
  if (error) throw error
}

export async function deletePeriod(id) {
  const { error } = await supabase.from('school_periods').delete().eq('id', id)
  if (error) throw error
}

// ─── Teacher: update own profile ─────────────────────────────────────────────
export async function updateMyProfile(teacherId, payload) {
  const { error } = await supabase
    .from('teachers').update(payload).eq('id', teacherId)
  if (error) throw error
}

// ─── Rooms & Students by room ─────────────────────────────────────────────────
export async function getRoomsByGrade(gradePrefix) {
  const { data, error } = await supabase
    .from('students').select('main_room')
    .like('main_room', `${gradePrefix}/%`)
    .eq('is_active', true)
    .order('main_room')
  if (error) throw error
  return [...new Set((data ?? []).map(s => s.main_room).filter(Boolean))].sort()
}

export async function getStudentsByRoom(room) {
  return _fetchAllStudents(
    'id, student_code, full_name, main_room, religion_room, gender, image_url, house_color, sports_shirt_size',
    q => q.eq('main_room', room).eq('is_active', true),
    'student_code'
  )
}

export async function getStudentsByReligionRoom(room) {
  return _fetchAllStudents(
    'id, student_code, full_name, main_room, religion_room, gender, image_url, house_color, sports_shirt_size',
    q => q.eq('religion_room', room),
    'student_code'
  )
}

export async function getReligionRoomsByGrade(gradePrefix) {
  const data = await _fetchAllStudents(
    'religion_room',
    q => q.not('religion_room', 'is', null),
    'religion_room'
  )
  const all = [...new Set((data ?? []).map(s => s.religion_room).filter(Boolean))].sort()
  if (!gradePrefix) return all
  // "PR 1" → match "PR1/..." หรือ "PR 1/..."
  const clean = gradePrefix.replace(/\s+/g, '')
  return all.filter(r =>
    r.startsWith(gradePrefix) ||
    r.replace(/\s+/g,'').startsWith(clean)
  )
}

// ─── Classes CRUD ─────────────────────────────────────────────────────────────
export async function updateClass(id, payload) {
  const normalizedPayload = Object.prototype.hasOwnProperty.call(payload, 'skill_group')
    ? { ...payload, skill_group: normalizeSkillGroup(payload.skill_group) }
    : payload
  const { error } = await supabase.from('classes').update(normalizedPayload).eq('id', id)
  if (error) throw error
}

export async function deleteClass(id) {
  const { error } = await supabase.from('classes').delete().eq('id', id)
  if (error) throw error
}

export async function createClass(payload, teacherId = null) {
  if (!payload?.course_id) {
    throw new Error('ต้องเลือกคอร์สวิชาก่อนสร้างห้องเรียน เพื่อเชื่อมข้อมูลรายวิชาให้ครบถ้วน')
  }
  const normalizedPayload = Object.prototype.hasOwnProperty.call(payload, 'skill_group')
    ? { ...payload, skill_group: normalizeSkillGroup(payload.skill_group) }
    : payload
  const cfg = await getSystemConfig().catch(() => ({}))
  const academicYear = Number(cfg.academicYear ?? cfg.academic_year)
  const semester = Number(cfg.semester)
  const termPayload = {
    ...normalizedPayload,
    ...(Number.isInteger(academicYear) && !Object.prototype.hasOwnProperty.call(normalizedPayload, 'academic_year') ? { academic_year: academicYear } : {}),
    ...([1, 2].includes(semester) && !Object.prototype.hasOwnProperty.call(normalizedPayload, 'semester') ? { semester } : {}),
  }
  const { data, error } = await supabase
    .from('classes').insert(termPayload).select('id').single()
  if (error) throw error
  // อัปเดตโควตา (ไม่ block ถ้า rpc ล้มเหลว)
  if (teacherId) {
    try {
      await supabase.rpc('increment_class_quota', { p_teacher_id: teacherId })
    } catch { /* ไม่ critical */ }
  }
  return data
}

export async function enrollStudents(classId, studentIds) {
  if (!studentIds.length) return
  const { error } = await supabase
    .from('class_students')
    .insert(studentIds.map(sid => ({ class_id: classId, student_id: sid })))
  if (error) throw error
}

// ─── Master Subjects CRUD ─────────────────────────────────────────────────────
export async function createSubject(payload, coTeacherIds = []) {
  const normalizedPayload = Object.prototype.hasOwnProperty.call(payload, 'skill_group')
    ? { ...payload, skill_group: normalizeSkillGroup(payload.skill_group) }
    : payload
  const cfg = await getSystemConfig().catch(() => ({}))
  const academicYear = Number(cfg.academicYear ?? cfg.academic_year)
  const semester = Number(cfg.semester)
  const termPayload = {
    ...normalizedPayload,
    ...(Number.isInteger(academicYear) && !Object.prototype.hasOwnProperty.call(normalizedPayload, 'academic_year') ? { academic_year: academicYear } : {}),
    ...([1, 2].includes(semester) && !Object.prototype.hasOwnProperty.call(normalizedPayload, 'semester') ? { semester } : {}),
  }
  const { data, error } = await supabase
    .from('master_subjects')
    .insert(termPayload)
    .select('id')
    .single()
  if (error) throw error

  if (data && coTeacherIds.length > 0) {
    const rows = coTeacherIds.map(tid => ({ subject_id: data.id, teacher_id: tid }))
    const { error: coErr } = await supabase.from('subject_co_teachers').insert(rows)
    if (coErr) throw coErr
  }
  return data
}

export async function updateSubjectAtomic(id, payload, coTeacherIds = null) {
  // One transaction: a failure must not leave the course or co-teachers half saved.
  // Omitted coTeacherIds preserves the list (e.g. the admin's course-only editor).
  const normalizedPayload = Object.prototype.hasOwnProperty.call(payload, 'skill_group')
    ? { ...payload, skill_group: normalizeSkillGroup(payload.skill_group) }
    : payload
  const { error } = await supabase.rpc('update_subject_atomic', {
    p_subject_id: id,
    p_payload: normalizedPayload,
    p_co_teacher_ids: coTeacherIds,
  })
  if (error) throw error
}

export async function updateSubject(id, payload, coTeacherIds = []) {
  const normalizedPayload = Object.prototype.hasOwnProperty.call(payload, 'skill_group')
    ? { ...payload, skill_group: normalizeSkillGroup(payload.skill_group) }
    : payload
  const { error } = await supabase
    .from('master_subjects').update(normalizedPayload).eq('id', id)
  if (error) throw error

  const { error: delErr } = await supabase
    .from('subject_co_teachers')
    .delete()
    .eq('subject_id', id)
  if (delErr) throw delErr

  if (coTeacherIds.length > 0) {
    const rows = coTeacherIds.map(tid => ({ subject_id: id, teacher_id: tid }))
    const { error: insErr } = await supabase.from('subject_co_teachers').insert(rows)
    if (insErr) throw insErr
  }
}

export async function getSubjectCoTeachers(subjectId) {
  const { data, error } = await supabase
    .from('subject_co_teachers')
    .select('teacher_id, teachers(id, full_name, teacher_code)')
    .eq('subject_id', subjectId)
  if (error) throw error
  return (data ?? []).map(x => x.teachers).filter(Boolean)
}

export async function deleteSubject(id) {
  const { error } = await supabase
    .from('master_subjects').delete().eq('id', id)
  if (error) throw error
}

// ─── Course PP5 Document Page 2 ───────────────────────────────────────────────
export async function getCourseDocPage2(subjectId) {
  const { data, error } = await supabase
    .from('course_doc_page2')
    .select('*')
    .eq('subject_id', subjectId)
    .maybeSingle()
  if (error) throw error
  return data
}

export async function saveCourseDocPage2(subjectId, payload) {
  const row = {
    subject_id: subjectId,
    ...payload,
    updated_at: new Date().toISOString(),
  }
  const { data, error } = await supabase
    .from('course_doc_page2')
    .upsert(row, { onConflict: 'subject_id' })
    .select()
    .single()
  if (error) throw error
  return data
}

// ─── Course Doc Lang Settings ─────────────────────────────────────────────────

export async function getCourseDocLangSettings() {
  const { data, error } = await supabase
    .from('course_doc_lang_settings')
    .select('*')
  if (error) throw error
  return data ?? []
}

export async function saveCourseDocLangSettings(langKey, settings, teacherId) {
  const { data, error } = await supabase
    .from('course_doc_lang_settings')
    .update({ settings, updated_by: teacherId, updated_at: new Date().toISOString() })
    .eq('lang_key', langKey)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function saveCourseDocLangEditors(langKey, editorTeacherIds) {
  const { data, error } = await supabase
    .from('course_doc_lang_settings')
    .update({ editor_teacher_ids: editorTeacherIds, updated_at: new Date().toISOString() })
    .eq('lang_key', langKey)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function findCurriculumStandards({ subjectName, subjectCode, gradeLevel, dept, topic }) {
  const filterText = value => String(value ?? '').trim().replace(/[(),]/g, ' ')
  let q = supabase
    .from('curriculum_standards')
    .select('*')
    .order('item_no')

  const grade = filterText(gradeLevel)
  const code = filterText(subjectCode)
  const name = filterText(subjectName)
  const deptName = filterText(dept)
  const searchTopic = filterText(topic)

  if (grade) q = q.or(`grade_level.is.null,grade_level.eq.${grade}`)
  if (code) q = q.or(`subject_code.is.null,subject_code.eq.${code}`)
  else if (name) q = q.ilike('subject_name', `%${name}%`)
  if (deptName) q = q.or(`dept.is.null,dept.eq.${deptName}`)
  if (searchTopic) {
    q = q.or(`strand.ilike.%${searchTopic}%,topic.ilike.%${searchTopic}%,standard_text.ilike.%${searchTopic}%,indicator_text.ilike.%${searchTopic}%,learning_outcome_text.ilike.%${searchTopic}%`)
  }

  const { data, error } = await q.limit(80)
  if (error) throw error
  return data ?? []
}

export async function getCurriculumStandards(filters = {}) {
  const clean = value => String(value ?? '').trim().replace(/[(),]/g, ' ')
  const keyword = clean(filters.q)
  const dept = clean(filters.dept)
  const gradeLevel = clean(filters.gradeLevel)
  const subjectCode = clean(filters.subjectCode)

  let q = supabase
    .from('curriculum_standards')
    .select('*')
    .order('subject_code', { ascending: true, nullsFirst: false })
    .order('grade_level', { ascending: true, nullsFirst: false })
    .order('item_no', { ascending: true, nullsFirst: false })

  if (dept) q = q.eq('dept', dept)
  if (gradeLevel) q = q.eq('grade_level', gradeLevel)
  if (subjectCode) q = q.ilike('subject_code', `%${subjectCode}%`)
  if (keyword) {
    q = q.or([
      `subject_name.ilike.%${keyword}%`,
      `subject_code.ilike.%${keyword}%`,
      `dept.ilike.%${keyword}%`,
      `grade_level.ilike.%${keyword}%`,
      `strand.ilike.%${keyword}%`,
      `topic.ilike.%${keyword}%`,
      `standard_code.ilike.%${keyword}%`,
      `standard_text.ilike.%${keyword}%`,
      `indicator_code.ilike.%${keyword}%`,
      `indicator_text.ilike.%${keyword}%`,
      `learning_outcome_text.ilike.%${keyword}%`,
    ].join(','))
  }

  const { data, error } = await q.limit(1000)
  if (error) throw error
  return data ?? []
}

export async function createCurriculumStandard(payload) {
  const { data, error } = await supabase
    .from('curriculum_standards')
    .insert(payload)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateCurriculumStandard(id, payload) {
  const { data, error } = await supabase
    .from('curriculum_standards')
    .update({ ...payload, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteCurriculumStandard(id) {
  const { error } = await supabase
    .from('curriculum_standards')
    .delete()
    .eq('id', id)
  if (error) throw error
}

export async function importCurriculumStandards(rows) {
  if (!Array.isArray(rows) || !rows.length) return 0
  let inserted = 0
  for (let i = 0; i < rows.length; i += 500) {
    const chunk = rows.slice(i, i + 500)
    const { error } = await supabase.from('curriculum_standards').insert(chunk)
    if (error) throw error
    inserted += chunk.length
  }
  return inserted
}

// ─── Academic Registry ────────────────────────────────────────────────────────
export async function getRegistry(semester, academicYear) {
  const { data, error } = await supabase
    .from('academic_registry')
    .select('*')
    .eq('semester', semester)
    .eq('academic_year', academicYear)
    .order('dept_code')
  if (error) throw error
  return data ?? []
}

// ─── Payment Requests ─────────────────────────────────────────────────────────

// ครูสร้างคำขอชำระเงิน
export async function createPaymentRequest(payload) {
  const { data, error } = await supabase
    .from('payment_requests')
    .insert(payload)
    .select('id')
    .single()
  if (error) throw error
  return data
}

// ดึงคำขอของครูคนนี้
export async function getMyPaymentRequests(teacherId) {
  const { data, error } = await supabase
    .from('payment_requests')
    .select('id, package_type, amount, room_count, status, slip_url, admin_note, created_at, master_subjects(subject_name)')
    .eq('teacher_id', teacherId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

// แอดมินดึงคำขอทั้งหมด (pending ก่อน)
export async function getAllPaymentRequests() {
  const { data, error } = await supabase
    .from('payment_requests')
    .select(`
      id, package_type, amount, status, slip_url, admin_note,
      room_count, created_at, reviewed_at, supporter_renewal_entitlement_id,
      donation_tier, donation_base_amount, discount_percent, discount_amount,
      teachers ( id, full_name, teacher_code, phone ),
      master_subjects ( subject_name )
    `)
    .order('status')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

// แอดมินอัปเดตสถานะ
export async function reviewPaymentRequest(id, status, adminNote = null) {
  const { error } = await supabase
    .from('payment_requests')
    .update({ status, admin_note: adminNote, reviewed_at: new Date().toISOString() })
    .eq('id', id)
  if (error) throw error
}

export async function getTeacherPackageAccess(teacherId) {
  if (!teacherId) return { hasSemester: false, paidRoomCount: 0, approvedRequests: [] }
  const { data, error } = await supabase
    .from('payment_requests')
    .select('id, package_type, room_count, status, created_at, reviewed_at')
    .eq('teacher_id', teacherId)
    .eq('status', 'approved')
  if (error) throw error

  const cfg = await getSystemConfig().catch(() => ({}))
  const semesterStartMs = Date.parse(String(cfg.semester_start ?? ''))
  const approvedRequests = (data ?? []).filter(request => {
    if (!Number.isFinite(semesterStartMs)) return true
    const approvedAtMs = Date.parse(String(request.reviewed_at ?? request.created_at ?? ''))
    return Number.isFinite(approvedAtMs) && approvedAtMs >= semesterStartMs
  })
  const hasSemester = approvedRequests.some(r =>
    ['semester', 'school_sponsored', 'donation'].includes(r.package_type)
  )
  const paidRoomCount = approvedRequests
    .filter(r => r.package_type === 'per_subject')
    .reduce((sum, r) => sum + (parseInt(r.room_count ?? 1) || 1), 0)

  return { hasSemester, paidRoomCount, approvedRequests }
}

// อัปเดตโควตาหลังอนุมัติ
export async function approveTeacherQuota(teacherId, packageType) {
  const isPaid = true
  const { error } = await supabase
    .from('teachers_quota')
    .upsert(
      { teacher_id: teacherId, is_paid: isPaid,
        package_type: packageType,
        paid_at: new Date().toISOString() },
      { onConflict: 'teacher_id' }
    )
  if (error) throw error
}

// อัปโหลดสลิป
export async function uploadPaymentSlip(file, requestId) {
  const ext  = file.name.split('.').pop()
  const path = `slips/${requestId}_${Date.now()}.${ext}`
  const { error } = await supabase.storage
    .from('payment-slips')
    .upload(path, file, { upsert: true })
  if (error) throw error
  const { data } = supabase.storage.from('payment-slips').getPublicUrl(path)
  return data.publicUrl
}

// ดึง URL สลิป (signed — ป้องกันคนอื่นเข้า)
export async function getSlipSignedUrl(path) {
  const { data, error } = await supabase.storage
    .from('payment-slips')
    .createSignedUrl(path, 3600)
  if (error) throw error
  return data.signedUrl
}

export async function getPaymentSlipViewUrl(slipUrl) {
  const raw = String(slipUrl ?? '').trim()
  if (!raw) return ''

  let path = raw
  try {
    const url = new URL(raw)
    const publicMarker = '/storage/v1/object/public/payment-slips/'
    const signedMarker = '/storage/v1/object/sign/payment-slips/'
    const marker = url.pathname.includes(publicMarker) ? publicMarker : signedMarker
    if (url.pathname.includes(marker)) {
      path = decodeURIComponent(url.pathname.split(marker)[1] ?? '')
    }
  } catch {}

  if (!path || /^https?:\/\//i.test(path)) return raw
  try {
    return await getSlipSignedUrl(path)
  } catch {
    return raw
  }
}

export async function getMyDonationRequests(teacherId) {
  if (!teacherId) return []
  const { data, error } = await supabase
    .from('payment_requests')
    .select('id, package_type, status, amount, admin_note, created_at, reviewed_at, supporter_renewal_entitlement_id, donation_tier, donation_base_amount, discount_percent, discount_amount')
    .eq('teacher_id', teacherId)
    .in('package_type', ['donation', 'school_sponsored'])
    .order('created_at', { ascending: false })
  if (error) throw error
  const cfg = await getSystemConfig().catch(() => ({}))
  const semesterStartMs = Date.parse(String(cfg.semester_start ?? ''))
  const academicYear = Number.parseInt(String(cfg.academicYear ?? ''), 10)
  const semester = Number.parseInt(String(cfg.semester ?? ''), 10)
  const requests = data ?? []
  const beforeTermRenewals = requests.filter(request => {
    const requestAtMs = Date.parse(String(request.reviewed_at ?? request.created_at ?? ''))
    return Number.isFinite(semesterStartMs)
      && Number.isFinite(requestAtMs)
      && requestAtMs < semesterStartMs
      && request.supporter_renewal_entitlement_id != null
  })

  // การต่ออายุของภาคใหม่อาจได้รับอนุมัติก่อนวันเปิดภาค จึงต้องยึดภาคเป้าหมาย
  // ใน entitlement แทนการทิ้งรายการเพียงเพราะ reviewed_at ยังอยู่ก่อน semester_start
  let currentTermEntitlementIds = new Set()
  if (beforeTermRenewals.length && Number.isInteger(academicYear) && [1, 2].includes(semester)) {
    const { data: entitlements, error: entitlementError } = await supabase
      .from('supporter_renewal_entitlements')
      .select('id')
      .eq('teacher_id', teacherId)
      .eq('target_academic_year', academicYear)
      .eq('target_semester', semester)
    if (entitlementError) throw entitlementError
    currentTermEntitlementIds = new Set((entitlements ?? []).map(row => Number(row.id)))
  }

  return requests.filter(request => {
    if (!Number.isFinite(semesterStartMs)) return true
    const requestAtMs = Date.parse(String(request.reviewed_at ?? request.created_at ?? ''))
    return (Number.isFinite(requestAtMs) && requestAtMs >= semesterStartMs)
      || currentTermEntitlementIds.has(Number(request.supporter_renewal_entitlement_id))
  })
}

// สิทธิ์ส่วนลดต่ออายุจากผู้สนับสนุนของภาคเรียนก่อนหน้า
export async function getMySupporterRenewalEntitlement(teacherId) {
  if (!teacherId) return null
  const cfg = await getSystemConfig().catch(() => ({}))
  const academicYear = parseInt(cfg.academicYear)
  const semester = parseInt(cfg.semester)
  if (!Number.isInteger(academicYear) || ![1, 2].includes(semester)) return null

  const { data, error } = await supabase
    .from('supporter_renewal_entitlements')
    .select('id, source_academic_year, source_semester, source_total_amount, source_tier, target_academic_year, target_semester, status')
    .eq('teacher_id', teacherId)
    .eq('target_academic_year', academicYear)
    .eq('target_semester', semester)
    .eq('status', 'available')
    .maybeSingle()
  if (error) throw error
  return data ?? null
}

export async function getSupporterRenewalQuote(tierAmount) {
  const { data, error } = await supabase.rpc('get_supporter_renewal_quote', {
    p_tier_amount: parseInt(tierAmount),
  })
  if (error) throw error
  return data
}

export async function createSupporterRenewalPaymentRequest(tierAmount) {
  const { data, error } = await supabase.rpc('create_supporter_renewal_payment_request', {
    p_tier_amount: parseInt(tierAmount),
  })
  if (error) throw error
  return data
}

// ─── Classrooms ──────────────────────────────────────────────────────────────

export async function getClassrooms() {
  const { data, error } = await supabase
    .from('classrooms')
    .select('id, building, room_number, name, is_teaching_room')
    .order('building').order('room_number')
  if (error) throw error
  return data ?? []
}

export async function createClassroom(payload) {
  const { data, error } = await supabase.from('classrooms').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function updateClassroom(id, payload) {
  const { error } = await supabase.from('classrooms').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteClassroom(id) {
  const { error } = await supabase.from('classrooms').delete().eq('id', id)
  if (error) throw error
}

export async function assignClassroom(classId, classroomId) {
  const { error } = await supabase
    .from('classes')
    .update({ classroom_id: classroomId })
    .eq('id', classId)
  if (error) throw error
}

// ─── Usage Tracking ──────────────────────────────────────────────────────────

export async function updateLastSeen(table) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return
  await supabase.from(table).update({ last_seen_at: new Date().toISOString() }).eq('profile_id', user.id)
}

export async function logLogin(userType) {
  await supabase.from('login_logs').insert({ user_type: userType })
}

export async function getUsageStats() {
  const now = new Date()
  const todayIso  = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString()
  const monthIso  = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()
  const [tTotal, sTotal, tToday, sToday, tMonth, sMonth] = await Promise.all([
    supabase.from('teachers').select('id', { count: 'exact', head: true }),
    supabase.from('students').select('id', { count: 'exact', head: true }).eq('is_active', true),
    supabase.from('login_logs').select('id', { count: 'exact', head: true }).eq('user_type','teacher').gte('logged_at', todayIso),
    supabase.from('login_logs').select('id', { count: 'exact', head: true }).eq('user_type','student').gte('logged_at', todayIso),
    supabase.from('login_logs').select('id', { count: 'exact', head: true }).eq('user_type','teacher').gte('logged_at', monthIso),
    supabase.from('login_logs').select('id', { count: 'exact', head: true }).eq('user_type','student').gte('logged_at', monthIso),
  ])
  return {
    teacherTotal: tTotal.count ?? 0,
    studentTotal: sTotal.count ?? 0,
    teacherToday: tToday.count ?? 0,
    studentToday: sToday.count ?? 0,
    teacherMonth: tMonth.count ?? 0,
    studentMonth: sMonth.count ?? 0,
  }
}

// query stats สำหรับหน้า login (ไม่ต้อง auth)
export async function getPublicLoginStats(userType) {
  const now = new Date()
  const todayIso = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString()
  const monthIso = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()
  const [today, month] = await Promise.all([
    supabase.from('login_logs').select('id', { count: 'exact', head: true }).eq('user_type', userType).gte('logged_at', todayIso),
    supabase.from('login_logs').select('id', { count: 'exact', head: true }).eq('user_type', userType).gte('logged_at', monthIso),
  ])
  return { today: today.count ?? 0, month: month.count ?? 0 }
}

// ─── Class-Schedule Links ─────────────────────────────────────────────────────

export async function getClassScheduleLinks(teacherId) {
  if (!teacherId) return []
  const subjects = await getMySubjects(teacherId)
  const subjectIds = (subjects ?? []).map(s => s.id)
  if (!subjectIds.length) return []
  const { data: clsData } = await supabase.from('classes').select('id').in('course_id', subjectIds)
  const classIds = (clsData ?? []).map(c => c.id)
  if (!classIds.length) return []
  const { data, error } = await supabase
    .from('class_schedule_links')
    .select('id, class_id, teacher_schedule_id')
    .in('class_id', classIds)
  if (error) throw error
  return data ?? []
}

export async function linkClassToSchedule(classId, scheduleId) {
  const { error } = await supabase
    .from('class_schedule_links')
    .upsert({ class_id: classId, teacher_schedule_id: scheduleId }, { onConflict: 'class_id,teacher_schedule_id' })
  if (error) throw error
}

export async function unlinkClassFromSchedule(classId, scheduleId) {
  const { error } = await supabase
    .from('class_schedule_links')
    .delete()
    .eq('class_id', classId)
    .eq('teacher_schedule_id', scheduleId)
  if (error) throw error
}

// ดึง day_of_week ของทุกคาบที่ผูกกับห้องเรียนนี้ (ใช้สร้าง DOW pattern สำหรับ _generateSessions)
export async function getClassSessionDOWs(classId) {
  // นับ "จำนวนคาบที่เช็คชื่อได้ต่อสัปดาห์" — คูณด้วย span_periods ตั้งใจ เพราะครูที่มีคาบ
  // ต่อเนื่องกันจริง (เช่น 2 คาบติดกัน) ต้องเช็คชื่อแยกทีละคาบ ไม่ใช่เช็คครั้งเดียวจบทั้งบล็อก
  const { data, error } = await supabase
    .from('class_schedule_links')
    .select('teacher_schedules(day_of_week, span_periods)')
    .eq('class_id', classId)
  if (error) throw error
  const dows = []
  for (const r of data ?? []) {
    const dow  = r.teacher_schedules?.day_of_week
    const span = r.teacher_schedules?.span_periods ?? 1
    if (dow !== null && dow !== undefined) {
      for (let i = 0; i < span; i++) dows.push(dow)
    }
  }
  return dows.sort((a, b) => a - b)
}

// ─── Teacher Schedules ────────────────────────────────────────────────────────
export async function getMySchedule(teacherId, academicYear, semester) {
  const { data, error } = await supabase
    .from('teacher_schedules')
    .select('id, day_of_week, period_no, span_periods, note, subject_id, subject_name, class_name, teacher_name, master_subjects(id, catalog_id, subject_name, subject_code, subject_group, grade_level, credit, dept, learning_area)')
    .eq('teacher_id', teacherId)
    .eq('academic_year', academicYear)
    .eq('semester', semester)
    .order('day_of_week').order('period_no')
  if (error) throw error
  return data ?? []
}

export async function getScheduleTeacherIds(academicYear, semester) {
  const { data, error } = await supabase
    .from('teacher_schedules')
    .select('teacher_id')
    .eq('academic_year', academicYear)
    .eq('semester', semester)
    .not('teacher_id', 'is', null)
    .range(0, 9999)
  if (error) throw error
  return [...new Set((data ?? []).map(r => r.teacher_id).filter(Boolean))]
}

export async function getScheduleEntriesForTerm(academicYear, semester) {
  return _fetchAllRows(() => supabase
    .from('teacher_schedules')
    .select('id, teacher_id, subject_id, subject_name, class_name, teacher_name, day_of_week, period_no, span_periods, note, academic_year, semester')
    .eq('academic_year', academicYear)
    .eq('semester', semester)
    .order('teacher_id').order('day_of_week').order('period_no'))
}

export async function getTeacherNameAliases(sourceSystem = 'school_schedule') {
  const { data, error } = await supabase
    .from('teacher_name_aliases')
    .select('id, teacher_id, source_name, normalized_name, source_system')
    .eq('source_system', sourceSystem)
    .order('id')
  if (error) throw error
  return data ?? []
}

export async function upsertTeacherNameAliases(rows) {
  if (!Array.isArray(rows) || rows.length === 0) return
  const { data: sessionData } = await supabase.auth.getSession()
  const createdBy = sessionData?.session?.user?.id ?? null
  const payload = rows.map(row => ({
    teacher_id: Number(row.teacher_id),
    source_name: String(row.source_name ?? '').trim(),
    normalized_name: String(row.normalized_name ?? '').trim(),
    source_system: String(row.source_system ?? 'school_schedule'),
    ...(createdBy ? { created_by: createdBy } : {}),
    updated_at: new Date().toISOString(),
  })).filter(row => row.teacher_id && row.source_name && row.normalized_name)
  if (!payload.length) return
  const { error } = await supabase
    .from('teacher_name_aliases')
    .upsert(payload, { onConflict: 'source_system,normalized_name' })
  if (error) throw error
}

function normalizeTeacherSchedulePayload(payload = {}) {
  const normalized = { ...payload }
  for (const field of ['subject_name', 'class_name', 'teacher_name', 'note']) {
    if (typeof normalized[field] === 'string') normalized[field] = normalized[field].trim() || null
  }
  return normalized
}

export async function upsertScheduleEntry(payload) {
  const { error } = await supabase
    .from('teacher_schedules')
    .upsert(normalizeTeacherSchedulePayload(payload), { onConflict: 'teacher_id,day_of_week,period_no,academic_year,semester' })
  if (error) throw error
}

export async function updateScheduleEntry(id, payload) {
  const { error } = await supabase.from('teacher_schedules')
    .update(normalizeTeacherSchedulePayload(payload)).eq('id', id)
  if (error) throw error
}

// บันทึกตารางหลายรายการในคำขอเดียว เพื่อให้การนำเข้าตารางสอนเป็นชุดเดียว
// และไม่เหลือข้อมูลเพียงบางกลุ่มเมื่อคำขอใดคำขอหนึ่งล้มเหลว
export async function upsertScheduleEntries(payloads) {
  if (!Array.isArray(payloads) || payloads.length === 0) return
  const normalizedPayloads = payloads.map(normalizeTeacherSchedulePayload)
  const { error } = await supabase
    .from('teacher_schedules')
    .upsert(normalizedPayloads, { onConflict: 'teacher_id,day_of_week,period_no,academic_year,semester' })
  if (error) throw error
}

export async function deleteScheduleEntry(id) {
  const { error } = await supabase.from('teacher_schedules').delete().eq('id', id)
  if (error) throw error
}

export async function deleteScheduleByTeacher(teacherId, academicYear, semester) {
  const { error } = await supabase.from('teacher_schedules')
    .delete()
    .eq('teacher_id', teacherId)
    .eq('academic_year', academicYear)
    .eq('semester', semester)
  if (error) throw error
}

export async function getTeacherRoomColors(teacherId) {
  const { data, error } = await supabase
    .from('teacher_room_colors')
    .select('room_key, class_name, color_hex')
    .eq('teacher_id', teacherId)
  if (error) throw error
  return data ?? []
}

export async function saveTeacherRoomColor({ teacher_id, room_key, class_name, color_hex }) {
  const { error } = await supabase
    .from('teacher_room_colors')
    .upsert({
      teacher_id,
      room_key,
      class_name,
      color_hex,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'teacher_id,room_key' })
  if (error) throw error
}

// ─── Friday Periods ───────────────────────────────────────────────────────────
export async function getPeriodsByType(dayType = 'regular') {
  const { data, error } = await supabase
    .from('school_periods')
    .select('id, period_no, start_time, end_time, day_type')
    .eq('day_type', dayType)
    .order('period_no')
  if (error) throw error
  return data ?? []
}

export async function getAllPeriods() {
  const { data, error } = await supabase
    .from('school_periods')
    .select('id, period_no, start_time, end_time, day_type')
    .order('day_type').order('period_no')
  if (error) throw error
  return data ?? []
}

// ─── Life Skill Columns (admin) ───────────────────────────────────────────────
export async function getLifeSkillColumns(academicYear, semester, category = null) {
  let q = supabase.from('life_skill_columns')
    .select('id, name, max_score, sheet_col, sort_order, category, academic_year, semester, show_to_students')
    .eq('academic_year', academicYear).eq('semester', semester)
    .order('sort_order').order('id')
  if (category) q = q.eq('category', category)
  const { data, error } = await q
  if (error) throw error
  return data ?? []
}

export async function createLifeSkillColumn(payload) {
  const { error } = await supabase.from('life_skill_columns').insert(payload)
  if (error) throw error
}

export async function updateLifeSkillColumn(id, payload) {
  const { error } = await supabase.from('life_skill_columns').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteLifeSkillColumn(id) {
  const { error } = await supabase.from('life_skill_columns').delete().eq('id', id)
  if (error) throw error
}

// ─── Life Skill Scores (teacher) ─────────────────────────────────────────────
export async function getLifeSkillScores(columnIds, studentIds = []) {
  if (!columnIds.length) return []
  return _fetchAllRows(() => {
    let q = supabase.from('life_skill_scores')
      .select('id, student_id, column_id, score')
      .in('column_id', columnIds)
    if (studentIds.length) q = q.in('student_id', studentIds)
    return q.order('id')
  })
}

export async function upsertLifeSkillScore(studentId, columnId, score, teacherId) {
  const { error } = await supabase.from('life_skill_scores')
    .upsert({ student_id: studentId, column_id: columnId,
              score: score ?? null, updated_by: teacherId, updated_at: new Date().toISOString() },
             { onConflict: 'student_id,column_id' })
  if (error) throw error
}

// ─── Reading Score Columns (admin) ───────────────────────────────────────────
export async function getReadingScoreColumns(academicYear, semester) {
  const { data, error } = await supabase.from('reading_score_columns')
    .select('id, name, max_score, sheet_col, sort_order, academic_year, semester')
    .eq('academic_year', academicYear).eq('semester', semester)
    .order('sort_order').order('id')
  if (error) throw error
  return data ?? []
}

export async function createReadingScoreColumn(payload) {
  const { error } = await supabase.from('reading_score_columns').insert(payload)
  if (error) throw error
}

export async function updateReadingScoreColumn(id, payload) {
  const { error } = await supabase.from('reading_score_columns').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteReadingScoreColumn(id) {
  const { error } = await supabase.from('reading_score_columns').delete().eq('id', id)
  if (error) throw error
}

// ─── Reading Scores (teacher) ─────────────────────────────────────────────────
export async function getReadingScores(columnIds, studentIds = null) {
  if (!columnIds.length) return []
  if (Array.isArray(studentIds) && !studentIds.length) return []
  return _fetchAllRows(() => {
    let q = supabase.from('reading_scores')
      .select('id, student_id, column_id, score')
      .in('column_id', columnIds)
    if (Array.isArray(studentIds)) q = q.in('student_id', studentIds)
    return q.order('id')
  })
}

export async function upsertReadingScore(studentId, columnId, score, teacherId) {
  const { error } = await supabase.from('reading_scores')
    .upsert({ student_id: studentId, column_id: columnId,
              score: score ?? null, updated_by: teacherId,
              updated_at: new Date().toISOString() },
             { onConflict: 'student_id,column_id' })
  if (error) throw error
}

// ─── Admin Score Overview ─────────────────────────────────────────────────────

async function _fetchStudentsById(ids) {
  if (!ids.length) return {}
  const { data } = await supabase.from('students')
    .select('id, student_code, full_name, main_room, religion_room, image_url')
    .in('id', ids)
    .range(...STUDENT_QUERY_RANGE)
  return Object.fromEntries((data ?? []).map(s => [s.id, s]))
}

export async function savePrayerCellAdmin(studentId, room, checkDate, status, weekNumber = null, scannedBy = null) {
  // ใช้ RPC SECURITY DEFINER — bypass RLS ทั้งหมด
  const { error } = await supabase.rpc('save_prayer_admin', {
    p_student_id:  studentId,
    p_room:        room,
    p_date:        checkDate,
    p_status:      status ?? null,
    p_week_number: weekNumber,
    p_scanned_by:  scannedBy,
  })
  if (error) throw error
}

export async function getPrayerRecordsByRoom(room, startDate = null, endDate = null) {
  // ค้นหาผ่าน student_id ของห้องนั้น — ไม่พึ่ง main_room ซึ่งครูอาจบันทึกต่างกัน
  const { data: students } = await supabase.from('students')
    .select('id').eq('religion_room', room).eq('is_active', true)
    .range(...STUDENT_QUERY_RANGE)
  if (!students?.length) return []
  const ids = students.map(s => s.id)
  return _fetchPaged(
    'prayer_records',
    'student_id, check_date, status',
    q => {
      q = q.in('student_id', ids)
      if (startDate) q = q.gte('check_date', startDate)
      if (endDate)   q = q.lte('check_date', endDate)
      return q.order('check_date')
    }
  )
}

export async function getAllLifeSkillScores(academicYear, semester) {
  const { data: cols } = await supabase.from('life_skill_columns')
    .select('id, name, max_score, sheet_col, category')
    .eq('academic_year', academicYear).eq('semester', semester)
    .order('sort_order')
  if (!cols?.length) return { columns: [], scores: [] }
  const raw = await _fetchAllRows(() => supabase.from('life_skill_scores')
    .select('id, student_id, column_id, score')
    .in('column_id', cols.map(c => c.id))
    .order('id'))
  const stuMap = await _fetchStudentsById([...new Set(raw.map(r => r.student_id))])
  const scores = raw.map(r => ({ ...r, students: stuMap[r.student_id] ?? null }))
  return { columns: cols ?? [], scores }
}

export async function getAllReadingScores(academicYear, semester) {
  const { data: cols, error: colsError } = await supabase.from('reading_score_columns')
    .select('id, name, max_score, sheet_col')
    .eq('academic_year', academicYear).eq('semester', semester)
    .order('sort_order')
  if (colsError) throw colsError
  if (!cols?.length) return { columns: [], scores: [] }
  const raw = await _fetchAllRows(() => supabase.from('reading_scores')
    .select('id, student_id, column_id, score')
    .in('column_id', cols.map(c => c.id))
    .order('id'))
  const stuMap = await _fetchStudentsById([...new Set(raw.map(r => r.student_id))])
  const scores = raw.map(r => ({ ...r, students: stuMap[r.student_id] ?? null }))
  return { columns: cols ?? [], scores }
}

export async function getAllPrayerRecords() {
  const data = await _fetchPaged(
    'prayer_records',
    'student_id, check_date, status',
    q => q.order('check_date')
  )
  const stuMap = await _fetchStudentsById([...new Set((data ?? []).map(r => r.student_id))])
  return (data ?? []).map(r => ({ ...r, students: stuMap[r.student_id] ?? null }))
}

// ─── Get all classes with enrolled students for reading eval fill ─────────────
export async function getAllClassesForFill() {
  const { data, error } = await supabase
    .from('classes')
    .select(`
      id, class_name, google_sheet_id,
      class_students ( students ( id, student_code ) )
    `)
    .not('google_sheet_id', 'is', null)
    .neq('google_sheet_id', '')
  if (error) throw error
  return (data ?? []).map(cls => ({
    ...cls,
    students: (cls.class_students ?? []).map(cs => cs.students).filter(Boolean),
  }))
}

async function _ensureClassScoreColumn(classId, name, maxScore, sheetColumn = '', type = 'ระหว่างเรียน') {
  const { data: existing, error: findErr } = await supabase
    .from('class_score_columns')
    .select('id, assignment_name, assignment_type, sheet_column, max_score')
    .eq('class_id', classId)
    .eq('assignment_name', name)
    .limit(1)
  if (findErr) throw findErr

  const payload = {
    assignment_name: name,
    assignment_type: type,
    sheet_column: sheetColumn || '',
    max_score: maxScore ?? 10,
  }

  if (existing?.length) {
    const id = existing[0].id
    if (!sheetColumn && existing[0].sheet_column) payload.sheet_column = existing[0].sheet_column
    const { error } = await supabase
      .from('class_score_columns')
      .update(payload)
      .eq('id', id)
    if (error) throw error
    return id
  }

  const { data, error } = await supabase
    .from('class_score_columns')
    .insert({ class_id: classId, ...payload })
    .select('id')
    .single()
  if (error) throw error
  return data.id
}

async function _upsertStudentScoreRows(rows) {
  const clean = rows.filter(r => r.assignment_id && r.student_id)
  for (let i = 0; i < clean.length; i += 500) {
    const chunk = clean.slice(i, i + 500)
    const { error } = await supabase
      .from('student_scores')
      .upsert(chunk, { onConflict: 'assignment_id,student_id' })
    if (error) throw error
  }
  return clean.length
}

async function _fetchPaged(table, selectColumns, configure = q => q) {
  const rows = []
  const pageSize = 1000
  for (let from = 0; from <= 99999; from += pageSize) {
    let q = supabase.from(table).select(selectColumns)
    q = configure(q)
    const { data, error } = await q.range(from, from + pageSize - 1)
    if (error) throw error
    rows.push(...(data ?? []))
    if (!data || data.length < pageSize) break
  }
  return rows
}

const _LIFE_SKILL_SHEET_COLUMNS = ['EH', 'EI', 'EJ']
const _RELIGION_REQUIRED_COLUMNS = [
  { name: 'คะแนนมาเรียน', sheetColumn: 'EH' },
  { name: 'คะแนนละหมาด', sheetColumn: 'EI' },
]

function _calcAttendanceScore(rows, totalSessions) {
  if (!rows.length) return null
  const attended = rows.filter(r => r.status === 'present' || r.status === 'late').length
  const denom = totalSessions ?? rows.length
  return Math.round((attended / denom) * 100) / 10
}

// ─── Auto Attendance Sync (คอลัมน์คะแนน custom ของครู นอกกลุ่มศาสนา) ──────────
// ต่างจาก fillPrayerScoresForReligionClass ตรงที่ (1) ใช้ได้กับคอลัมน์ที่ครูสร้างเอง
// ชื่ออะไรก็ได้ ไม่ผูกกับกลุ่มวิชา (2) เคารพคะแนนที่ครูเคยแก้ด้วยมือ — เช็คจาก
// score_history entry ล่าสุด: ถ้าไม่มี source:'auto' แปลว่าแก้มือ จะข้ามไม่ทับ
function _calcAttendanceScoreScaled(rows, totalSessions, maxScore) {
  if (!rows.length) return null
  const attended = rows.filter(r => r.status === 'present' || r.status === 'late').length
  const denom = totalSessions ?? rows.length
  if (denom <= 0) return null
  return Math.round((attended / denom) * (maxScore ?? 10) * 10) / 10
}

function _isManuallyEditedHistory(history) {
  return Array.isArray(history) && history.length > 0 &&
    history[history.length - 1]?.source !== 'auto'
}

export async function setColumnAutoAttendanceSync(columnId, enabled) {
  const { error } = await supabase
    .from('class_score_columns')
    .update({ auto_attendance_sync: !!enabled })
    .eq('id', columnId)
  if (error) throw error
}

// เรียกทุกครั้งที่เปิดหน้าบันทึกคะแนนของห้อง — sync เฉพาะคอลัมน์ที่ครูเปิดใช้งานไว้
// คืน { columns, scores, skipped } ให้ UI แจ้งผลได้ (skipped = จำนวนที่ข้ามเพราะแก้มือไว้)
export async function syncAutoAttendanceScoreColumns(classId, options = {}) {
  const { data: cols, error: colErr } = await supabase
    .from('class_score_columns')
    .select('id, max_score')
    .eq('class_id', classId)
    .eq('auto_attendance_sync', true)
  if (colErr) throw colErr
  if (!cols?.length) return { columns: 0, scores: 0, skipped: 0 }

  const { data: cls, error: clsErr } = await supabase
    .from('classes')
    .select('class_students ( student_id )')
    .eq('id', classId)
    .single()
  if (clsErr) throw clsErr
  const students = (cls?.class_students ?? []).map(r => r.student_id).filter(Boolean)
  if (!students.length) return { columns: cols.length, scores: 0, skipped: 0 }

  const attendanceRows = await _fetchPaged(
    'attendances',
    'student_id, session_number, status',
    q => q.eq('class_id', classId)
  )
  const attendanceMap = {}
  const _attSessionNums = new Set()
  for (const r of attendanceRows) {
    if (!attendanceMap[r.student_id]) attendanceMap[r.student_id] = []
    attendanceMap[r.student_id].push(r)
    if (r.session_number != null) _attSessionNums.add(r.session_number)
  }
  const _attTotalSessions = (options.attendanceScoreMode ?? 'recorded') === 'total'
    ? (_attSessionNums.size || undefined) : undefined

  const colIds = cols.map(c => c.id)
  const { data: existingScores, error: existErr } = await supabase
    .from('student_scores')
    .select('assignment_id, student_id, score_history')
    .in('assignment_id', colIds)
  if (existErr) throw existErr
  const existingMap = {}
  for (const r of existingScores ?? []) {
    existingMap[`${r.assignment_id}:${r.student_id}`] = r.score_history
  }

  const now = new Date().toISOString()
  const rows = []
  let skipped = 0
  for (const col of cols) {
    for (const studentId of students) {
      const key = `${col.id}:${studentId}`
      if (_isManuallyEditedHistory(existingMap[key])) { skipped++; continue }
      const score = _calcAttendanceScoreScaled(attendanceMap[studentId] ?? [], _attTotalSessions, col.max_score)
      if (score === null) continue
      rows.push({
        assignment_id: col.id,
        student_id: studentId,
        original_score: score,
        final_score: score,
        score_history: [{ d: score, at: now, source: 'auto' }],
      })
    }
  }
  const scoreCount = await _upsertStudentScoreRows(rows)
  return { columns: cols.length, scores: scoreCount, skipped }
}

export async function fillLifeSkillScoresForClass(classId, academicYear, semester) {
  const columns = (await getLifeSkillColumns(academicYear, semester, 'สามัญ')).slice(0, 3)
  if (!columns.length) return { classes: 0, columns: 0, scores: 0, columnNames: [] }

  const { data: cls, error } = await supabase
    .from('classes')
    .select('id, skill_group, academic_year, semester, source_class_id, class_students ( student_id )')
    .eq('id', classId)
    .single()
  if (error) throw error

  if (!isLifeSkillGroup(cls.skill_group) || cls.source_class_id
      || Number(cls.academic_year) !== Number(academicYear) || Number(cls.semester) !== Number(semester)) {
    return { classes: 0, columns: 0, scores: 0, columnNames: [] }
  }

  const students = (cls?.class_students ?? []).map(r => r.student_id).filter(Boolean)
  if (!students.length) return { classes: 0, columns: columns.length, scores: 0, columnNames: columns.map(c => c.name) }

  const colIds = columns.map(c => c.id)
  const scoreRows = await _fetchPaged(
    'life_skill_scores',
    'student_id, column_id, score',
    q => q.in('column_id', colIds).in('student_id', students)
  )
  const scoreMap = {}
  for (const row of scoreRows) {
    if (!scoreMap[row.student_id]) scoreMap[row.student_id] = {}
    scoreMap[row.student_id][row.column_id] = row.score
  }

  let scoreCount = 0
  for (const [idx, col] of columns.entries()) {
    const classColId = await _ensureClassScoreColumn(classId, col.name, col.max_score ?? 10, _LIFE_SKILL_SHEET_COLUMNS[idx] ?? '')
    const rows = students
      .map(studentId => ({
        assignment_id: classColId,
        student_id: studentId,
        original_score: scoreMap[studentId]?.[col.id] ?? null,
        final_score: scoreMap[studentId]?.[col.id] ?? null,
      }))
    scoreCount += await _upsertStudentScoreRows(rows)
  }

  return { classes: 1, columns: columns.length, scores: scoreCount, columnNames: columns.map(c => c.name) }
}

export async function fillLifeSkillScoresToClassScores(academicYear, semester) {
  const columns = (await getLifeSkillColumns(academicYear, semester, 'สามัญ')).slice(0, 3)
  if (!columns.length) return { classes: 0, columns: 0, scores: 0 }

  const { data: classes, error } = await supabase
    .from('classes')
    .select(`
      id, class_name, skill_group,
      class_students ( student_id )
    `)
    .in('skill_group', ['ชีวิต', 'ทักษะชีวิต'])
    .eq('academic_year', academicYear)
    .eq('semester', semester)
    .is('source_class_id', null)
    .range(0, 9999)
  if (error) throw error

  const colIds = columns.map(c => c.id)
  const scoreRows = await _fetchPaged(
    'life_skill_scores',
    'student_id, column_id, score',
    q => q.in('column_id', colIds)
  )
  const scoreMap = {}
  for (const row of scoreRows) {
    if (!scoreMap[row.student_id]) scoreMap[row.student_id] = {}
    scoreMap[row.student_id][row.column_id] = row.score
  }

  let scoreCount = 0
  let classCount = 0
  let ensuredColumns = 0
  for (const cls of classes ?? []) {
    const students = (cls.class_students ?? []).map(r => r.student_id).filter(Boolean)
    if (!students.length) continue
    classCount++
    for (const [idx, col] of columns.entries()) {
      const classColId = await _ensureClassScoreColumn(cls.id, col.name, col.max_score ?? 10, _LIFE_SKILL_SHEET_COLUMNS[idx] ?? '')
      ensuredColumns++
      const rows = students
        .map(studentId => ({
          assignment_id: classColId,
          student_id: studentId,
          original_score: scoreMap[studentId]?.[col.id] ?? null,
          final_score: scoreMap[studentId]?.[col.id] ?? null,
        }))
      scoreCount += await _upsertStudentScoreRows(rows)
    }
  }

  return { classes: classCount, columns: ensuredColumns, scores: scoreCount }
}

// เดิมฟังก์ชันนี้คำนวณ+เขียนทับ "คะแนนละหมาด" เองด้วย (สูตร JS คนละชุดกับ Postgres trigger
// `prayer_records_sync_score` → `_sync_prayer_score_for_student` → `_prayer_score_calc`) ทำให้
// ทุกครั้งที่เปิดหน้าสมุดคะแนนวิชาศาสนา จะไปแย่งเขียนทับค่าที่ trigger เพิ่งคำนวณสดถูกต้องไปแล้ว
// (เจอบั๊กจริง 2026-09-10: ค่าจาก trigger ถูกต้อง แต่พอรีเฟรชหน้าสมุดคะแนนกลับเห็นค่าเก่าที่ผิดอีก
// เพราะฟังก์ชันนี้รันซ้ำทุกครั้งที่เปิดหน้าและคำนวณเองใหม่จาก prayer_records ตรงๆ ด้วยลอจิกคนละชุด
// ที่จัดการแถวซ้ำ (นักเรียนย้ายห้องกลางเทอมมี prayer_records ของวันเดียวกันแต่ main_room ต่างกันได้)
// ไม่เหมือนกับที่ trigger ใช้ `distinct on (check_date) order by check_date, id desc`)
// ตอนนี้เหลือแค่สร้างคอลัมน์ให้มีไว้ก่อน (ตอนเปิดวิชาศาสนาใหม่ครั้งแรกในเทอม) ส่วนค่าคะแนนละหมาด
// ปล่อยให้ trigger เป็นเจ้าของแต่ผู้เดียว — ยังคำนวณ+เขียนคะแนนมาเรียนเหมือนเดิม (ไม่มี trigger คู่กัน)
export async function fillPrayerScoresForReligionClass(classId, options = {}) {
  const { data: cls, error } = await supabase
    .from('classes')
    .select(`
      id,
      master_subjects ( subject_group ),
      class_students ( student_id )
    `)
    .eq('id', classId)
    .single()
  if (error) throw error

  if (!['AGM', 'AGMVOC'].includes(cls?.master_subjects?.subject_group)) {
    return { classes: 0, columns: 0, scores: 0, columnNames: [] }
  }

  const students = (cls.class_students ?? []).map(r => r.student_id).filter(Boolean)
  await _ensureClassScoreColumn(classId, 'คะแนนละหมาด', 10, 'EI', 'ระหว่างเรียน')
  if (!students.length) return { classes: 0, columns: 2, scores: 0, columnNames: _RELIGION_REQUIRED_COLUMNS.map(c => c.name) }

  const attendanceRows = await _fetchPaged(
    'attendances',
    'student_id, session_number, status',
    q => q.eq('class_id', classId)
  )
  const attendanceMap = {}
  const _attSessionNums = new Set()
  for (const r of attendanceRows) {
    if (!attendanceMap[r.student_id]) attendanceMap[r.student_id] = []
    attendanceMap[r.student_id].push(r)
    if (r.session_number != null) _attSessionNums.add(r.session_number)
  }
  const _attTotalSessions = (options.attendanceScoreMode ?? 'recorded') === 'total'
    ? (_attSessionNums.size || undefined) : undefined

  const attColId = await _ensureClassScoreColumn(classId, 'คะแนนมาเรียน', 10, 'EH', 'ระหว่างเรียน')

  const attRows = students
    .map(studentId => {
      const score = _calcAttendanceScore(attendanceMap[studentId] ?? [], _attTotalSessions)
      return score === null ? null : {
        assignment_id: attColId,
        student_id: studentId,
        original_score: score,
        final_score: score,
      }
    })
    .filter(Boolean)

  const scoreCount = await _upsertStudentScoreRows(attRows)
  return { classes: 1, columns: 2, scores: scoreCount, columnNames: _RELIGION_REQUIRED_COLUMNS.map(c => c.name) }
}

// เหมือน fillPrayerScoresForReligionClass — เลิกคำนวณ+เขียนทับ "คะแนนละหมาด" เอง ปล่อยให้เป็นหน้าที่
// ของ Postgres trigger `prayer_records_sync_score` แต่ผู้เดียว (ดูคอมเมนต์ที่ฟังก์ชันนั้นสำหรับ
// รายละเอียดบั๊กที่เจอจริง) แค่ยังสร้างคอลัมน์ให้มีไว้ก่อนเหมือนเดิม
export async function fillPrayerScoresToReligionClassScores(options = {}) {
  const { data: classes, error } = await supabase
    .from('classes')
    .select(`
      id, class_name, skill_group,
      master_subjects ( subject_group ),
      class_students ( student_id )
    `)
    .range(0, 9999)
  if (error) throw error

  const religionClasses = (classes ?? []).filter(cls =>
    ['AGM', 'AGMVOC'].includes(cls.master_subjects?.subject_group)
  )
  const studentIds = [...new Set(religionClasses.flatMap(cls =>
    (cls.class_students ?? []).map(r => r.student_id).filter(Boolean)
  ))]
  if (!studentIds.length) return { classes: 0, columns: 0, scores: 0 }

  const classIds = religionClasses.map(c => c.id)
  const attendanceRows = await _fetchPaged(
    'attendances',
    'class_id, student_id, session_number, status',
    q => q.in('class_id', classIds)
  )
  const attendanceMap = {}
  const _classSessions = {}
  for (const r of attendanceRows) {
    const key = `${r.class_id}:${r.student_id}`
    if (!attendanceMap[key]) attendanceMap[key] = []
    attendanceMap[key].push(r)
    if (r.session_number != null) {
      if (!_classSessions[r.class_id]) _classSessions[r.class_id] = new Set()
      _classSessions[r.class_id].add(r.session_number)
    }
  }
  const _attScoreMode = options.attendanceScoreMode ?? 'recorded'

  let scoreCount = 0
  let classCount = 0
  let ensuredColumns = 0
  for (const cls of religionClasses) {
    const students = (cls.class_students ?? []).map(r => r.student_id).filter(Boolean)
    if (!students.length) continue
    classCount++

    const attColId = await _ensureClassScoreColumn(cls.id, 'คะแนนมาเรียน', 10, 'EH', 'ระหว่างเรียน')
    await _ensureClassScoreColumn(cls.id, 'คะแนนละหมาด', 10, 'EI', 'ระหว่างเรียน')
    ensuredColumns += 2

    const _ttl = _attScoreMode === 'total' ? (_classSessions[cls.id]?.size || undefined) : undefined
    const attRows = students
      .map(studentId => {
        const score = _calcAttendanceScore(attendanceMap[`${cls.id}:${studentId}`] ?? [], _ttl)
        return score === null ? null : {
          assignment_id: attColId,
          student_id: studentId,
          original_score: score,
          final_score: score,
        }
      })
      .filter(Boolean)

    scoreCount += await _upsertStudentScoreRows(attRows)
  }

  return { classes: classCount, columns: ensuredColumns, scores: scoreCount }
}

// ─── Exam Requests (Teacher) ──────────────────────────────────────────────────

export async function getTeacherExamRequests(teacherId) {
  const subjects = await getMySubjects(teacherId)
  const subjectIds = (subjects ?? []).map(s => s.id)
  if (!subjectIds.length) return []
  const { data: classRows } = await supabase.from('classes').select('id').in('course_id', subjectIds)
  const cids = (classRows ?? []).map(c => c.id)
  if (!cids.length) return []
  const { data, error } = await supabase
    .from('exam_requests')
    .select(`
      id, request_type, requested_date, requested_period_no,
      reason, status, teacher_comment, exam_attended, exam_score,
      students ( id, student_code, full_name, main_room, image_url, profile_id ),
      classes ( id, class_name, master_subjects ( subject_name, subject_code ) ),
      class_score_columns ( id, assignment_name, max_score )
    `)
    .in('class_id', cids)
    .order('requested_date', { ascending: false })
    .order('id', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function reviewExamRequest(id, { status, teacher_comment }) {
  const { error } = await supabase.from('exam_requests')
    .update({ status, teacher_comment })
    .eq('id', id)
  if (error) throw error
}

// ใช้ตอนคอลัมน์ "ปรับคะแนน" (override — เชื่อมกับคอลัมน์หลักไหนก็ได้ ไม่จำกัดแค่กลางภาค) มีค่าใหม่ — เรียกร่วมกันทั้งหน้ากรอกคะแนนกริด
// (teacher-views-grades.js: _applyOverrideIfNeeded) และหน้าตรวจคำร้องสอบซ่อม/แก้ (updateExamResult
// ด้านล่าง) กันตรรกะสองจุดเพี้ยนไปคนละทาง — รองรับ 2 โหมด:
//   'max' (ค่าเริ่มต้น) — เขียนทับคอลัมน์หลักเฉพาะตอนคะแนนใหม่สูงกว่าเท่านั้น (ตรรกะเดิม)
//   'add' — บวกเข้ากับ "คะแนนตั้งต้น" ของคอลัมน์หลัก (pre_override_base จำไว้ครั้งแรกที่ปรับ
//   เท่านั้น ไม่แตะซ้ำอีก) เพื่อไม่ให้บวกซ้ำสะสมทุกครั้งที่ครูแก้ค่าคอลัมน์ปรับใหม่
export async function applyScoreOverride({ studentId, mainColumnId, overrideValue, overrideMode, mainMaxScore }) {
  const { data: mainRow, error: readErr } = await supabase
    .from('student_scores')
    .select('original_score, final_score, pre_override_base')
    .eq('student_id', studentId).eq('assignment_id', mainColumnId)
    .maybeSingle()
  if (readErr) throw readErr
  const currentMain = mainRow?.final_score ?? mainRow?.original_score ?? null
  const value = Number(overrideValue)

  if (overrideMode === 'add') {
    const baseline = mainRow?.pre_override_base ?? currentMain ?? 0
    let newScore = Number(baseline) + value
    if (typeof mainMaxScore === 'number') newScore = Math.min(newScore, mainMaxScore)
    newScore = Math.max(newScore, 0)
    const history = [{ d: newScore, at: new Date().toISOString() }]
    const { error } = await supabase.from('student_scores').upsert({
      student_id: studentId, assignment_id: mainColumnId,
      original_score: newScore, final_score: newScore, score_history: history, pre_override_base: baseline,
    }, { onConflict: 'student_id,assignment_id' })
    if (error) throw error
    return { score: newScore, applied: true, history }
  }

  if (currentMain != null && Number(currentMain) >= value) return { score: currentMain, applied: false }
  const history = [{ d: value, at: new Date().toISOString() }]
  const { error } = await supabase.from('student_scores').upsert({
    student_id: studentId, assignment_id: mainColumnId,
    original_score: value, final_score: value, score_history: history,
  }, { onConflict: 'student_id,assignment_id' })
  if (error) throw error
  return { score: value, applied: true, history }
}

export async function updateExamResult(id, { exam_attended, exam_score, studentId, assignmentId }) {
  let linkedColumnId = null
  if (exam_attended && exam_score != null && assignmentId && studentId) {
    const { data: selectedColumn, error: columnError } = await supabase
      .from('class_score_columns')
      .select('id, column_type, link_column_id, override_mode')
      .eq('id', assignmentId)
      .maybeSingle()
    if (columnError) throw columnError

    const { error: scoreError } = await supabase.from('student_scores').upsert({
      student_id: studentId, assignment_id: assignmentId,
      original_score: exam_score, final_score: exam_score,
    }, { onConflict: 'student_id,assignment_id' })
    if (scoreError) throw scoreError

    // คอลัมน์ "ปรับคะแนน" เป็นคอลัมน์พักคะแนนที่เชื่อมกับคอลัมน์หลัก
    if (selectedColumn?.column_type === 'override' && selectedColumn.link_column_id) {
      const { data: linkedCol } = await supabase
        .from('class_score_columns').select('max_score').eq('id', selectedColumn.link_column_id).maybeSingle()
      const overrideResult = await applyScoreOverride({
        studentId, mainColumnId: selectedColumn.link_column_id,
        overrideValue: exam_score, overrideMode: selectedColumn.override_mode,
        mainMaxScore: linkedCol?.max_score,
      })
      if (overrideResult.applied) linkedColumnId = selectedColumn.link_column_id
    }
  }
  const { error } = await supabase.from('exam_requests')
    .update({
      exam_attended,
      exam_score: exam_attended ? (exam_score ?? null) : null,
      ...(exam_attended && assignmentId ? { assignment_id: assignmentId } : {}),
    })
    .eq('id', id)
  if (error) throw error
  return { assignmentId, linkedColumnId }
}

export async function getPendingExamRequestCount(teacherId) {
  const subjects = await getMySubjects(teacherId)
  const subjectIds = (subjects ?? []).map(s => s.id)
  if (!subjectIds.length) return 0
  const { data: classRows } = await supabase.from('classes').select('id').in('course_id', subjectIds)
  const cids = (classRows ?? []).map(c => c.id)
  if (!cids.length) return 0
  const { count } = await supabase.from('exam_requests')
    .select('*', { count: 'exact', head: true })
    .in('class_id', cids).eq('status', 'pending')
  return count ?? 0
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

// ─── Monitoring Data ──────────────────────────────────────────────────────────

export async function getPrayerMonitoringData(academicYear, semester) {
  const [records, students, { data: homerooms }] = await Promise.all([
    _fetchPaged('prayer_records', 'student_id, main_room, status, week_number, check_date',
      q => q.not('week_number', 'is', null).order('week_number').order('main_room')),
    _fetchAllStudents(
      'id, full_name, student_code, religion_room',
      q => q.not('religion_room', 'is', null).neq('religion_room', '')
    ),
    supabase.from('homeroom_teachers')
      .select('id, main_room, category, teacher_id, teachers(id, full_name, teacher_code)')
      .eq('academic_year', academicYear)
      .eq('semester', semester)
      .eq('category', 'ศาสนา')
      .order('main_room'),
  ])
  return { records: records ?? [], students, homerooms: homerooms ?? [] }
}

export async function getLifeSkillMonitoringData(academicYear, semester) {
  const [{ columns, scores }, students, { data: homerooms }] = await Promise.all([
    getAllLifeSkillScores(academicYear, semester),
    _fetchAllStudents('id, main_room', q => q.not('main_room','is',null).neq('main_room','')),
    supabase.from('homeroom_teachers')
      .select('id, main_room, category, teacher_id, teachers(id, full_name, teacher_code)')
      .eq('academic_year', academicYear)
      .eq('semester', semester)
      .eq('category', 'สามัญ')
      .order('main_room'),
  ])
  return { columns: columns ?? [], scores: scores ?? [], students, homerooms: homerooms ?? [] }
}

export async function getReadingMonitoringData(academicYear, semester) {
  const [{ columns, scores }, students, { data: homerooms }] = await Promise.all([
    getAllReadingScores(academicYear, semester),
    _fetchAllStudents('id, main_room', q => q.not('main_room','is',null).neq('main_room','')),
    supabase.from('homeroom_teachers')
      .select('id, main_room, category, teacher_id, teachers(id, full_name, teacher_code)')
      .eq('academic_year', academicYear)
      .eq('semester', semester)
      .eq('category', 'สามัญ')
      .order('main_room'),
  ])
  return { columns: columns ?? [], scores: scores ?? [], students, homerooms: homerooms ?? [] }
}

// ─── PP5 Document ─────────────────────────────────────────────────────────────
export async function getClassForDoc(classId) {
  const { data, error } = await supabase
    .from('classes')
    .select(`
      id, course_id, class_name, skill_group, head_student_id,
      day1_date, day2_date, day3_date, day4_date, day5_date, day6_date,
      master_subjects ( id, subject_code, subject_name, dept, grade_level, subject_group, credit, teacher_id, phone ),
      students:students!fk_head_student ( full_name, student_code )
    `)
    .eq('id', classId)
    .single()
  if (error) throw error
  return data
}

export async function getClassAttendanceAllFull(classId) {
  return _fetchPaged('attendances', 'student_id, session_number, check_date, status', q => q.eq('class_id', classId).order('session_number'))
}

export async function getReadingScoresForClass(studentIds, academicYear, semester) {
  if (!studentIds.length) return { columns: [], scores: [] }
  const { data: cols } = await supabase
    .from('reading_score_columns')
    .select('id, column_name, full_score')
    .eq('academic_year', academicYear)
    .eq('semester', semester)
  const colIds = (cols ?? []).map(c => c.id)
  if (!colIds.length) return { columns: cols ?? [], scores: [] }
  const scores = await _fetchAllRows(() => supabase
    .from('reading_scores')
    .select('id, student_id, column_id, score')
    .in('student_id', studentIds)
    .in('column_id', colIds)
    .order('id'))
  return { columns: cols ?? [], scores }
}

export async function getLifeSkillScoresForClass(studentIds, academicYear, semester) {
  if (!studentIds.length) return { columns: [], scores: [] }
  const { data: cols } = await supabase
    .from('life_skill_columns')
    .select('id, column_name, full_score')
    .eq('academic_year', academicYear)
    .eq('semester', semester)
  const colIds = (cols ?? []).map(c => c.id)
  if (!colIds.length) return { columns: cols ?? [], scores: [] }
  const scores = await _fetchAllRows(() => supabase
    .from('life_skill_scores')
    .select('id, student_id, column_id, score')
    .in('student_id', studentIds)
    .in('column_id', colIds)
    .order('id'))
  return { columns: cols ?? [], scores }
}

// ─── Supervisor / Role System ─────────────────────────────────────────────────

export async function getTeachersWithPositions() {
  const { data, error } = await supabase
    .from('teachers')
    .select('id, teacher_code, full_name, category, dept, image_url, phone, position, position_dept_id')
    .order('full_name')
  if (error) throw error
  return data ?? []
}

// บทบาทที่เก็บใน positions[] เท่านั้น ห้ามเขียนลงคอลัมน์ position (ติด check constraint)
const _ARRAY_ONLY_POSITIONS = ['religion_group_head', 'religion_subgroup_head', 'classroom_leaders_admin']

export async function updateTeacherPosition(id, position, removePosition = 'religion_group_head') {
  // ดึงตำแหน่งและ positions ปัจจุบันเพื่อความปลอดภัยในการอัปเดต multi-position
  const { data: teacher, error: fetchErr } = await supabase
    .from('teachers')
    .select('position, positions')
    .eq('id', id)
    .single()

  if (fetchErr) throw fetchErr

  let newPositions = teacher.positions || []
  let primaryPosition = teacher.position

  if (position) {
    if (_ARRAY_ONLY_POSITIONS.includes(position)) {
      if (!newPositions.includes(position)) {
        newPositions.push(position)
      }
    } else {
      // บทบาทอื่น ให้บันทึกเป็นตำแหน่งหลักและเพิ่มใน array
      primaryPosition = position
      if (!newPositions.includes(position)) {
        newPositions.push(position)
      }
    }
  } else {
    // ถอดบทบาท removePosition ออก (ดีฟอลต์ religion_group_head เพื่อ backward compat)
    newPositions = newPositions.filter(p => p !== removePosition)
    if (primaryPosition === removePosition) {
      primaryPosition = null
    }
  }
  newPositions = [...new Set(newPositions.filter(Boolean))]

  const { error } = await supabase
    .from('teachers')
    .update({
      position: primaryPosition || null,
      positions: newPositions,
    })
    .eq('id', id)
  if (error) throw error
}

// โหลดข้อมูล progress ทั้งหมดสำหรับ supervisor dashboard
export async function getSupervisorProgress(academicYear, semester, teacherIds = null) {
  const year = Number(academicYear)
  const term = Number(semester)
  if (!Number.isInteger(year) || year <= 0 || ![1, 2].includes(term)) {
    throw new Error('กรุณาเลือกปีการศึกษาและภาคเรียนให้ถูกต้อง')
  }
  const scopedTeacherIds = Array.isArray(teacherIds)
    ? [...new Set(teacherIds.map(Number).filter(id => Number.isInteger(id) && id > 0))]
    : null
  if (scopedTeacherIds && !scopedTeacherIds.length) return []

  // ─── Step 1: โหลดรายวิชาของภาคเรียนที่เลือก (teacher → subjects) ───────────
  let subjectsQuery = supabase
    .from('master_subjects')
    .select('id, teacher_id, subject_name, subject_code, subject_group, credit, grade_level')
    .eq('academic_year', year)
    .eq('semester', term)
    .limit(10000)
  if (scopedTeacherIds) subjectsQuery = subjectsQuery.in('teacher_id', scopedTeacherIds)
  const { data: msData, error: msError } = await subjectsQuery
  if (msError) throw msError

  const allMs = msData ?? []
  // index: ms.id → master_subject object
  const msById = {}
  for (const ms of allMs) msById[ms.id] = ms

  const msIds = allMs.map(ms => ms.id)

  // ─── Step 2: โหลด classes ด้วย course_id (เหมือน getMyClasses) ────────────
  // ทุก query ที่อาจเกิน 1000 แถวต้องผ่าน _fetchAllRows (PostgREST ตัดเงียบๆ ที่ 1000 แถว/request)
  const classesPromise = msIds.length > 0
    ? _fetchAllRows(() => supabase
        .from('classes')
        .select('id, class_name, course_id, day1_date, day2_date, day3_date, day4_date, day5_date, day6_date')
        .in('course_id', msIds)
        .eq('academic_year', year)
        .eq('semester', term)
        .order('class_name'))
    : Promise.resolve([])

  const classRows = await classesPromise
  const classIds = classRows.map(row => row.id)
  const hasTeacherScope = scopedTeacherIds !== null
  let teacherQuery = supabase.from('teachers')
      .select('id, full_name, category, dept, subject_group, image_url, phone, login_email, position, position_dept_id')
      .limit(10000)
  if (scopedTeacherIds) teacherQuery = teacherQuery.in('id', scopedTeacherIds)

  const attendancePromise = hasTeacherScope
    ? classIds.length
      ? _fetchAllRows(() => supabase
          .rpc('get_latest_class_attendances_for_classes', { p_class_ids: classIds })
          .order('class_id'))
      : Promise.resolve([])
    : _fetchAllRows(() => supabase.rpc('get_latest_class_attendances').order('class_id'))
  const scoreColumnsPromise = hasTeacherScope
    ? classIds.length
      ? _fetchAllRows(() => supabase.from('class_score_columns')
          .select('id, class_id, assignment_name, max_score')
          .in('class_id', classIds)
          .order('id'))
      : Promise.resolve([])
    : _fetchAllRows(() => supabase.from('class_score_columns')
      .select('id, class_id, assignment_name, max_score')
      .order('id'))
  const [teacherRes, attRows, scoreCols, schedRows] = await Promise.all([
    teacherQuery,
    attendancePromise,
    scoreColumnsPromise,
    _fetchAllRows(() => {
      let query = supabase.from('teacher_schedules')
        .select('teacher_id')
        .eq('academic_year', year)
        .eq('semester', term)
        .order('teacher_id')
      if (scopedTeacherIds) query = query.in('teacher_id', scopedTeacherIds)
      return query
    }),
  ])
  const scoreColumnIds = scoreCols.map(column => column.id)
  const scoreRows = hasTeacherScope
    ? scoreColumnIds.length
      ? await _fetchAllRows(() => supabase
          .rpc('get_filled_assignment_ids_for_classes', { p_class_ids: classIds })
          .order('assignment_id'))
      : []
    : await _fetchAllRows(() => supabase.rpc('get_filled_assignment_ids').order('assignment_id'))

  const teachers   = teacherRes.data  ?? []
  // แนบ master_subjects กลับเข้า class แต่ละ row โดยใช้ course_id
  const classes    = classRows.map(c => ({
    ...c,
    master_subjects: msById[c.course_id] || null
  }))

  // index: teacher_id → จำนวน schedule entries
  const schedCount = {}
  for (const s of schedRows) {
    schedCount[s.teacher_id] = (schedCount[s.teacher_id] ?? 0) + 1
  }

  // index: class_id → teacher_id
  const classTeacher = {}
  const classDates   = {}
  for (const c of classes) {
    const tid = c.master_subjects?.teacher_id
    if (tid) classTeacher[c.id] = tid
    classDates[c.id] = !!c.day1_date
  }

  // index: class_id → last check_date
  const attLast = {}
  const attClasses = new Set()
  for (const a of attRows) {
    const checkDate = a.last_check_date ?? a.check_date
    if (checkDate && (!attLast[a.class_id] || checkDate > attLast[a.class_id])) {
      attLast[a.class_id] = checkDate
      attClasses.add(a.class_id)
    }
  }

  // filled score column ids
  const filledCols = new Set(scoreRows.map(s => s.assignment_id))

  // index: class_id → score cols
  const colsByClass = {}
  for (const c of scoreCols) {
    if (!colsByClass[c.class_id]) colsByClass[c.class_id] = []
    colsByClass[c.class_id].push(c.id)
  }

  // คำนวณ metric ต่อครู
  const today = new Date()
  const teacherMetrics = teachers.map(t => {
    const myClasses = classes.filter(c => c.master_subjects?.teacher_id === t.id).map(c => {
      const cols = colsByClass[c.id] ?? []
      const scoreFilledCount = cols.filter(id => filledCols.has(id)).length
      const lastAttDate = attLast[c.id] ? new Date(attLast[c.id]) : null
      return {
        ...c,
        hasDate: classDates[c.id],
        attChecked: attClasses.has(c.id),
        lastAtt: attLast[c.id] ?? null,
        daysSinceAtt: lastAttDate ? Math.floor((today - lastAttDate) / 86400000) : null,
        scoreColCount: cols.length,
        scoreFilledCount,
        scorePct: cols.length ? Math.round(scoreFilledCount / cols.length * 100) : null,
      }
    })
    const n = myClasses.length

    // ลงทะเบียนแล้วหรือยัง
    const isRegistered = !!t.login_email

    // โปรไฟล์
    const profileScore = (t.image_url ? 1 : 0) + (t.phone ? 1 : 0)
    const profileStatus = profileScore === 2 ? 'ok' : profileScore === 1 ? 'warn' : 'none'

    // วันสอน: กี่ห้องที่ระบุวันสอน
    const datesOk = myClasses.filter(c => classDates[c.id]).length

    // เช็คชื่อ: ห้องที่มีบันทึก + วันล่าสุด
    let lastAtt = null
    let attCount = 0
    for (const c of myClasses) {
      if (attClasses.has(c.id)) {
        attCount++
        const d = new Date(attLast[c.id])
        if (!lastAtt || d > lastAtt) lastAtt = d
      }
    }
    const daysSinceAtt = lastAtt ? Math.floor((today - lastAtt) / 86400000) : 999
    const attStatus = n === 0 ? 'na'
      : attCount === n && daysSinceAtt <= 14 ? 'ok'
      : attCount > 0 ? 'warn' : 'none'

    // คะแนน
    let scoreColCount = 0, scoreFilledCount = 0
    for (const c of myClasses) {
      const cols = colsByClass[c.id] ?? []
      scoreColCount += cols.length
      scoreFilledCount += cols.filter(id => filledCols.has(id)).length
    }
    const scorePct = scoreColCount > 0 ? Math.round(scoreFilledCount / scoreColCount * 100) : null
    const scoreStatus = scorePct === null ? 'na'
      : scorePct >= 80 ? 'ok' : scorePct >= 40 ? 'warn' : 'none'

    // ตารางสอน
    const scheduleCount = schedCount[t.id] ?? 0
    const scheduleStatus = n === 0 ? 'na'
      : scheduleCount >= n ? 'ok'
      : scheduleCount > 0 ? 'warn' : 'none'

    return {
      ...t,
      isRegistered,
      classCount: n,
      datesOk,
      attCount,
      lastAtt,
      daysSinceAtt,
      attStatus,
      profileStatus,
      scorePct,
      scoreStatus,
      scheduleCount,
      scheduleStatus,
      myClasses,
    }
  })

  return teacherMetrics
}

export async function getSupervisorComments(teacherId) {
  const { data, error } = await supabase
    .from('supervisor_comments')
    .select('id, supervisor_id, metric, comment, created_at, round_id, teachers!supervisor_id(id, full_name, position), work_calendar_events(id, label, round_number, event_type, event_date)')
    .eq('teacher_id', teacherId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function getAllAnnouncementsForTeacher() {
  // เฉพาะประกาศจากแอดมิน/ผู้บริหาร (target_class_ids = null คือไม่ใช่ประกาศห้องเรียนของครู)
  const { data, error } = await supabase.from('announcements')
    .select('id, title, body, priority, is_active, created_at, creator_role, requires_ack, due_date, ann_type, event_date, event_periods, event_location, schedule_filter, file_url, like_count, view_count, teachers(id, full_name)')
    .is('target_class_ids', null)
    .order('priority', { ascending: false })
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function getTeacherBusyPeriodsOnDate(teacherId, eventDate, academicYear, semester) {
  // Returns array of period numbers the teacher has class on a given date
  const dow = new Date(eventDate + 'T00:00:00').getDay() // 0=Sun,1=Mon...6=Sat
  const { data } = await supabase.from('teacher_schedules')
    .select('period_no, span_periods')
    .eq('teacher_id', teacherId)
    .eq('day_of_week', dow)
    .eq('academic_year', academicYear)
    .eq('semester', semester)
  if (!data?.length) return []
  const busy = new Set()
  data.forEach(r => {
    for (let p = r.period_no; p < r.period_no + (r.span_periods ?? 1); p++) busy.add(p)
  })
  return [...busy]
}

export async function addSupervisorComment(supervisorId, teacherId, metric, comment) {
  const { error } = await supabase.from('supervisor_comments')
    .insert({ supervisor_id: supervisorId, teacher_id: teacherId, metric, comment })
  if (error) throw error
}

export async function deleteSupervisorComment(id) {
  const { error } = await supabase.from('supervisor_comments').delete().eq('id', id)
  if (error) throw error
}

export async function getAttendanceSummaryByClass(classIds) {
  if (!classIds.length) return []
  const { data } = await supabase
    .from('attendances')
    .select('class_id, session_number, check_date')
    .in('class_id', classIds)
  return data ?? []
}

export async function getScoreSummaryByClass(classIds) {
  if (!classIds.length) return { cols: [], scores: [] }
  const { data: cols } = await supabase
    .from('class_score_columns')
    .select('id, class_id, assignment_name, max_score, assignment_type')
    .in('class_id', classIds)
  const colIds = (cols ?? []).map(c => c.id)
  const { data: scores } = colIds.length
    ? await supabase.from('student_scores').select('assignment_id').in('assignment_id', colIds)
    : { data: [] }
  return { cols: cols ?? [], scores: scores ?? [] }
}

export async function getClassStudentsAndScores(classId) {
  const [stRes, colRes] = await Promise.all([
    supabase.from('students').select('id, student_code, full_name').eq('class_id', classId).order('student_code'),
    supabase.from('class_score_columns').select('id, assignment_name, max_score, assignment_type').eq('class_id', classId).order('id'),
  ])
  const students = stRes.data ?? []
  const cols     = colRes.data ?? []
  const colIds   = cols.map(c => c.id)
  const { data: scores } = colIds.length
    ? await supabase.from('student_scores').select('student_id, assignment_id, final_score').in('assignment_id', colIds)
    : { data: [] }
  return { students, cols, scores: scores ?? [] }
}

export async function getClassAttendanceFull(classId) {
  const { data } = await supabase
    .from('attendances')
    .select('student_id, session_number, check_date, status')
    .eq('class_id', classId)
    .order('session_number')
  return data ?? []
}

// อัปเดต dept ให้ครูที่ยังไม่ลงทะเบียน (สำหรับหัวหน้ากลุ่มสาระ)
export async function assignTeacherToDept(teacherId, dept) {
  const { error } = await supabase.from('teachers')
    .update({ dept })
    .eq('id', teacherId)
  if (error) throw error
}

// ── push notifications (Web Push) ──────────────────────────────────────────────

export async function savePushSubscription(profileId, subscription, userAgent = null) {
  const { error } = await supabase.from('push_subscriptions').upsert({
    profile_id: profileId,
    endpoint: subscription.endpoint,
    p256dh: subscription.keys?.p256dh ?? subscription.p256dh,
    auth: subscription.keys?.auth ?? subscription.auth,
    user_agent: userAgent ?? (typeof navigator !== 'undefined' ? navigator.userAgent : null),
    last_seen_at: new Date().toISOString(),
  }, { onConflict: 'endpoint' })
  if (error) throw error
}

export async function deletePushSubscriptionByEndpoint(endpoint) {
  const { error } = await supabase.from('push_subscriptions').delete().eq('endpoint', endpoint)
  if (error) throw error
}

// ── supervisor notifications ───────────────────────────────────────────────────

export async function addSupervisorCommentWithNotify(supervisorId, teacherId, metric, comment, notify, roundId = null) {
  const row = { supervisor_id: supervisorId, teacher_id: teacherId, metric, comment, notify_teacher: notify }
  if (roundId) row.round_id = roundId
  const { error } = await supabase.from('supervisor_comments').insert(row)
  if (error) throw error
}

export async function getUnreadNotifications(teacherId) {
  const { data } = await supabase
    .from('supervisor_comments')
    .select('id, metric, comment, created_at, supervisor_id, supervisor:supervisor_id(full_name, position)')
    .eq('teacher_id', teacherId)
    .eq('notify_teacher', true)
    .eq('is_read', false)
    .order('created_at', { ascending: false })
  return data ?? []
}

export async function markNotificationsRead(teacherId) {
  await supabase.from('supervisor_comments')
    .update({ is_read: true })
    .eq('teacher_id', teacherId)
    .eq('notify_teacher', true)
    .eq('is_read', false)
}

export async function getCommentPhrases(metric) {
  const q = supabase.from('supervisor_comment_phrases').select('*').order('sort_order')
  if (metric) q.eq('metric', metric)
  const { data } = await q
  return data ?? []
}
export async function addCommentPhrase(metric, phrase) {
  const { error } = await supabase.from('supervisor_comment_phrases').insert({ metric, phrase })
  if (error) throw error
}
export async function updateCommentPhrase(id, phrase) {
  const { error } = await supabase.from('supervisor_comment_phrases').update({ phrase }).eq('id', id)
  if (error) throw error
}
export async function deleteCommentPhrase(id) {
  const { error } = await supabase.from('supervisor_comment_phrases').delete().eq('id', id)
  if (error) throw error
}

// ─── Role Permissions ─────────────────────────────────────────────────────────

export async function getRolePermissions() {
  const { data, error } = await supabase.from('role_permissions').select('*').order('position')
  if (error) throw error
  // คืนเป็น { position: { feature: allowed } }
  const map = {}
  for (const row of data ?? []) {
    if (!map[row.position]) map[row.position] = {}
    map[row.position][row.feature] = row.allowed
  }
  return map
}

export async function saveRolePermission(position, feature, allowed) {
  const { error } = await supabase.from('role_permissions')
    .upsert({ position, feature, allowed, updated_at: new Date().toISOString() },
             { onConflict: 'position,feature' })
  if (error) throw error
}

// ดึง permissions สำหรับ position เดียวหรือหลาย positions (ใช้ใน teacher side)
export async function getTeacherPositionPermissions(positionOrPositions) {
  if (!positionOrPositions) return {}
  const positions = Array.isArray(positionOrPositions) ? positionOrPositions : [positionOrPositions]
  const validPositions = positions.filter(Boolean)
  if (!validPositions.length) return {}
  const { data, error } = await supabase.from('role_permissions')
    .select('feature, allowed').in('position', validPositions)
  if (error) return {}
  // merge: ถ้า position ไหนอนุญาต ก็ถือว่าได้สิทธิ์
  const merged = {}
  for (const r of (data ?? [])) {
    if (r.allowed) merged[r.feature] = true
    else if (!(r.feature in merged)) merged[r.feature] = false
  }
  return merged
}

// ─── Announcements ────────────────────────────────────────────────────────────

export async function getAllAnnouncements() {
  const { data, error } = await supabase.from('announcements')
    .select('*, teachers(id, full_name)')
    .order('priority', { ascending: false })
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function getActiveAnnouncements(forRole = null, viewerId = null) {
  // เฉพาะประกาศจากแอดมิน/ผู้บริหาร (ไม่ใช่ประกาศห้องเรียนของครู)
  let q = supabase.from('announcements')
    .select('id, title, body, priority, created_at, creator_role, requires_ack, due_date, ann_type, event_date, event_periods, event_location, file_url, attachment_urls, video_url, audience, target_teacher_ids, target_student_ids, teachers(id, full_name)')
    .eq('is_active', true)
    .is('target_class_ids', null)
  if (forRole === 'teacher') {
    q = q.in('audience', ['all', 'teacher'])
    if (viewerId != null) q = q.or(`target_teacher_ids.is.null,target_teacher_ids.cs.{${viewerId}}`)
  } else if (forRole === 'student') {
    q = q.in('audience', ['all', 'student', 'futsal_player'])
    if (viewerId != null) q = q.or(`target_student_ids.is.null,target_student_ids.cs.{${viewerId}}`)
  }
  const { data, error } = await q
    .order('priority', { ascending: false })
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function createAnnouncement({ title, body, isActive = true, priority = 0, teacherId = null, creatorRole = null, requiresAck = false, dueDate = null, annType = 'general', eventDate = null, eventPeriods = null, eventLocation = null, scheduleFilter = 'all', targetClassIds = null, fileUrl = null, videoUrl = null, deadlineAt = null, attachmentUrls = null, audience = 'all', targetTeacherIds = null, targetStudentIds = null }) {
  const { data, error } = await supabase.from('announcements')
    .insert({ title, body, is_active: isActive, priority,
              created_by_teacher_id: teacherId,
              creator_role: creatorRole,
              requires_ack: requiresAck,
              due_date: dueDate || null,
              ann_type: annType,
              event_date: eventDate || null,
              event_periods: eventPeriods || null,
              event_location: eventLocation || null,
              schedule_filter: scheduleFilter,
              target_class_ids: targetClassIds || null,
              file_url: fileUrl || null,
              video_url: videoUrl || null,
              attachment_urls: attachmentUrls || null,
              deadline_at: deadlineAt || null,
              audience,
              target_teacher_ids: targetTeacherIds?.length ? targetTeacherIds : null,
              target_student_ids: targetStudentIds?.length ? targetStudentIds : null,
              updated_at: new Date().toISOString() })
    .select().single()
  if (error) throw error
  return data
}

// รายชื่อ "ประเภทประกาศ" ที่เคยใช้จริงในระบบ — ใช้ประกอบ datalist ให้ครูเลือกซ้ำหรือพิมพ์ใหม่ได้อิสระ (ann_type เป็น text ธรรมดา ไม่ผูก enum)
export async function getAnnouncementTypeSuggestions() {
  const { data, error } = await supabase.from('announcements').select('ann_type').not('ann_type', 'is', null)
  if (error) throw error
  return [...new Set((data ?? []).map(r => r.ann_type).filter(Boolean))]
}

// ประกาศที่ครูสร้างเอง (สำหรับห้องเรียน)
export async function getTeacherOwnAnnouncements(teacherId) {
  const { data, error } = await supabase.from('announcements')
    .select('id, title, body, is_active, priority, ann_type, target_class_ids, file_url, attachment_urls, created_at, updated_at')
    .eq('created_by_teacher_id', teacherId)
    .not('target_class_ids', 'is', null)
    .order('priority', { ascending: false })
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

// ประกาศที่ targeting ห้องเรียนนี้ (สำหรับแสดงในห้อง)
export async function getClassAnnouncements(classId) {
  const { data, error } = await supabase.from('announcements')
    .select('id, title, body, priority, ann_type, file_url, attachment_urls, deadline_at, created_at, teachers:created_by_teacher_id(full_name)')
    .eq('is_active', true)
    .contains('target_class_ids', [classId])
    .order('priority', { ascending: false })
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function updateAnnouncement(id, { title, body, isActive, priority, requiresAck, dueDate, annType, eventDate, eventPeriods, eventLocation, scheduleFilter, targetClassIds, fileUrl, videoUrl, attachmentUrls, deadlineAt, audience, targetTeacherIds, targetStudentIds }) {
  const payload = { updated_at: new Date().toISOString() }
  if (title           !== undefined) payload.title            = title
  if (body            !== undefined) payload.body             = body
  if (isActive        !== undefined) payload.is_active        = isActive
  if (priority        !== undefined) payload.priority         = priority
  if (requiresAck     !== undefined) payload.requires_ack     = requiresAck
  if (dueDate         !== undefined) payload.due_date         = dueDate || null
  if (annType         !== undefined) payload.ann_type         = annType
  if (eventDate       !== undefined) payload.event_date       = eventDate || null
  if (eventPeriods    !== undefined) payload.event_periods    = eventPeriods || null
  if (eventLocation   !== undefined) payload.event_location   = eventLocation || null
  if (scheduleFilter  !== undefined) payload.schedule_filter  = scheduleFilter
  if (targetClassIds  !== undefined) payload.target_class_ids = targetClassIds || null
  if (fileUrl         !== undefined) payload.file_url         = fileUrl || null
  if (videoUrl        !== undefined) payload.video_url        = videoUrl || null
  if (attachmentUrls  !== undefined) payload.attachment_urls  = attachmentUrls || null
  if (deadlineAt      !== undefined) payload.deadline_at      = deadlineAt || null
  if (audience        !== undefined) payload.audience         = audience
  if (targetTeacherIds !== undefined) payload.target_teacher_ids = targetTeacherIds?.length ? targetTeacherIds : null
  if (targetStudentIds !== undefined) payload.target_student_ids = targetStudentIds?.length ? targetStudentIds : null
  const { data, error } = await supabase.from('announcements')
    .update(payload).eq('id', id).select().single()
  if (error) throw error
  return data
}

export async function deleteAnnouncement(id) {
  const { error } = await supabase.from('announcements').delete().eq('id', id)
  if (error) throw error
}

export async function getMyAnnouncements(teacherId) {
  const { data, error } = await supabase.from('announcements')
    .select('*, teachers(id, full_name)')
    .eq('created_by_teacher_id', teacherId)
    .order('priority', { ascending: false })
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function getMyAcks(teacherId) {
  const { data, error } = await supabase.from('announcement_acks')
    .select('announcement_id, acked_at')
    .eq('teacher_id', teacherId)
  if (error) throw error
  return data ?? []
}

export async function ackAnnouncement(announcementId, teacherId) {
  const { error } = await supabase.from('announcement_acks')
    .insert({ announcement_id: announcementId, teacher_id: teacherId })
  if (error) throw error
}

export async function ackAnnouncementsBulk(announcementIds, teacherId) {
  const ids = [...new Set((announcementIds ?? [])
    .map(Number)
    .filter(Number.isInteger))]
  if (!ids.length || !teacherId) return
  const { error } = await supabase.from('announcement_acks').upsert(
    ids.map(announcement_id => ({ announcement_id, teacher_id: teacherId })),
    { onConflict: 'announcement_id,teacher_id', ignoreDuplicates: true }
  )
  if (error) throw error
}

export async function removeAck(announcementId, teacherId) {
  const { error } = await supabase.from('announcement_acks')
    .delete()
    .eq('announcement_id', announcementId)
    .eq('teacher_id', teacherId)
  if (error) throw error
}

export async function incrementAnnouncementView(id) {
  try { await supabase.rpc('increment_announcement_view', { p_id: id }) } catch {}
}
export async function incrementAnnouncementLike(id, delta = 1) {
  try { await supabase.rpc('increment_announcement_like', { p_id: id, p_delta: delta }) } catch {}
}
export async function getAnnouncementComments(announcementId) {
  const { data, error } = await supabase.from('announcement_comments')
    .select('id, comment_text, created_at, teacher_id, teachers(full_name)')
    .eq('announcement_id', announcementId)
    .order('created_at', { ascending: true })
  if (error) throw error
  return data ?? []
}
export async function getAnnouncementCommentsBulk(announcementIds) {
  if (!announcementIds?.length) return []
  const { data, error } = await supabase.from('announcement_comments')
    .select('id, announcement_id, comment_text, created_at, teacher_id, teachers(full_name)')
    .in('announcement_id', announcementIds)
    .order('created_at', { ascending: true })
  if (error) throw error
  return data ?? []
}
export async function addAnnouncementComment(announcementId, teacherId, commentText) {
  const { data, error } = await supabase.from('announcement_comments')
    .insert({ announcement_id: announcementId, teacher_id: teacherId, comment_text: commentText })
    .select('id, comment_text, created_at, teacher_id, teachers(full_name)').single()
  if (error) throw error
  return data
}
export async function deleteAnnouncementComment(id) {
  const { error } = await supabase.from('announcement_comments').delete().eq('id', id)
  if (error) throw error
}

export async function getAckStats(announcementId) {
  const [{ data: acks, error: e1 }, { data: teachers, error: e2 }] = await Promise.all([
    supabase.from('announcement_acks')
      .select('teacher_id, acked_at, teachers(id, full_name)')
      .eq('announcement_id', announcementId),
    supabase.from('teachers')
      .select('id, full_name')
      .eq('is_active', true)
      .order('full_name'),
  ])
  if (e1) throw e1
  if (e2) throw e2
  const ackedIds = new Set((acks ?? []).map(a => a.teacher_id))
  const ackedMap = Object.fromEntries((acks ?? []).map(a => [a.teacher_id, a.acked_at]))
  return {
    acked:    (teachers ?? []).filter(t => ackedIds.has(t.id)).map(t => ({ ...t, acked_at: ackedMap[t.id] })),
    pending:  (teachers ?? []).filter(t => !ackedIds.has(t.id)),
  }
}

// ─── Auto-enroll ──────────────────────────────────────────────────────────────
export async function autoEnrollStudentsByRoom() {
  const { data, error } = await supabase.rpc('auto_enroll_students_by_room')
  if (error) throw error
  return data  // { ok: true, enrolled: N }
}

// ─── House Groups ─────────────────────────────────────────────────────────────
export async function getHouseGroups() {
  const { data, error } = await supabase
    .from('house_groups')
    .select('id, name, color_hex, gender, sort_order, teacher_id, teachers(id, full_name, teacher_code)')
    .order('gender').order('sort_order')
  if (error) throw error
  return data ?? []
}

export async function updateHouseGroupTeacher(id, teacherId) {
  const { error } = await supabase
    .from('house_groups')
    .update({ teacher_id: teacherId || null })
    .eq('id', id)
  if (error) throw error
}

// หน้า "จัดการสีนักเรียน" คือความจริงหลักของสีนักเรียน (house_color) — แต่ระบบ AZIZGAMES/กีฬาสี
// ทั้งหมดอ่านสีจาก team_color_id (FK ไปตาราง team_colors ของ event ปัจจุบัน) ไม่ใช่ house_color
// ถ้าไม่ sync กันตรงนี้ 2 ฟิลด์จะเพี้ยนออกจากกันได้ (เจอจริง 54 คน 2026-08-09) จึงต้องอัปเดตคู่กันเสมอ
export async function assignStudentsHouseColor(studentIds, colorName) {
  let teamColorId = null
  if (colorName) {
    const { data: activeEvent } = await supabase.from('events').select('id').eq('status', 'active').order('academic_year', { ascending: false }).limit(1).maybeSingle()
    if (activeEvent) {
      const { data: tc } = await supabase.from('team_colors').select('id').eq('event_id', activeEvent.id).eq('name', colorName).maybeSingle()
      teamColorId = tc?.id ?? null
    }
  }
  const updates = studentIds.map(id =>
    supabase.from('students').update({ house_color: colorName || null, team_color_id: teamColorId }).eq('id', id)
  )
  const results = await Promise.all(updates)
  const err = results.find(r => r.error)
  if (err) throw err.error
}

// ───── Work Calendar ─────

const WORK_CALENDAR_SELECT = `id, event_type, round_number, event_date, end_date, label, description,
  academic_year, semester, created_by_teacher_id, created_at, category, responsible_unit,
  week_number, is_holiday, holiday_note, source_revision, source_document_name, source_page, note, import_id,
  work_calendar_items(id, item_label, sort_order)`
const WORK_CALENDAR_SELECT_BASE = `id, event_type, round_number, event_date, end_date, label, description,
  academic_year, semester, created_by_teacher_id, created_at,
  work_calendar_items(id, item_label, sort_order)`

function _isWorkCalendarMetadataMissing(error) {
  return ['category', 'responsible_unit', 'week_number', 'is_holiday', 'source_revision', 'import_id']
    .some(column => isMissingColumn(error, column))
}

export async function getWorkCalendarEvents(academicYear, semester) {
  let { data, error } = await supabase
    .from('work_calendar_events')
    .select(WORK_CALENDAR_SELECT)
    .eq('academic_year', academicYear)
    .eq('semester', semester)
    .order('event_date', { ascending: true })
  if (error && _isWorkCalendarMetadataMissing(error)) {
    ;({ data, error } = await supabase
      .from('work_calendar_events')
      .select(WORK_CALENDAR_SELECT_BASE)
      .eq('academic_year', academicYear)
      .eq('semester', semester)
      .order('event_date', { ascending: true }))
  }
  if (error) throw error
  return data
}

export async function createWorkCalendarEvent({ eventType, roundNumber, eventDate, endDate, label, description, academicYear, semester, createdByTeacherId, category, responsibleUnit, weekNumber, isHoliday, holidayNote, sourceRevision, sourceDocumentName, sourcePage, note, importId }) {
  const payload = {
    event_type: eventType,
    round_number: roundNumber || null,
    event_date: eventDate,
    end_date: endDate || null,
    label,
    description: description || null,
    academic_year: academicYear,
    semester,
    created_by_teacher_id: createdByTeacherId,
    category: category || 'other',
    responsible_unit: responsibleUnit || null,
    week_number: weekNumber || null,
    is_holiday: Boolean(isHoliday),
    holiday_note: holidayNote || null,
    source_revision: sourceRevision || null,
    source_document_name: sourceDocumentName || null,
    source_page: sourcePage || null,
    note: note || null,
    import_id: importId || null,
  }
  let { data, error } = await supabase
    .from('work_calendar_events')
    .insert(payload)
    .select(WORK_CALENDAR_SELECT)
    .single()
  if (error && _isWorkCalendarMetadataMissing(error)) {
    const basePayload = { ...payload }
    ;['category', 'responsible_unit', 'week_number', 'is_holiday', 'holiday_note', 'source_revision', 'source_document_name', 'source_page', 'note', 'import_id']
      .forEach(key => delete basePayload[key])
    ;({ data, error } = await supabase
      .from('work_calendar_events')
      .insert(basePayload)
      .select(WORK_CALENDAR_SELECT_BASE)
      .single())
  }
  if (error) throw error
  return data
}

export async function updateWorkCalendarEvent(id, { eventType, roundNumber, eventDate, endDate, label, description, category, responsibleUnit, weekNumber, isHoliday, holidayNote, sourceRevision, sourceDocumentName, sourcePage, note }) {
  const payload = {
    event_type: eventType,
    round_number: roundNumber || null,
    event_date: eventDate,
    end_date: endDate || null,
    label,
    description: description || null,
    category: category || 'other',
    responsible_unit: responsibleUnit || null,
    week_number: weekNumber || null,
    is_holiday: Boolean(isHoliday),
    holiday_note: holidayNote || null,
    source_revision: sourceRevision || null,
    source_document_name: sourceDocumentName || null,
    source_page: sourcePage || null,
    note: note || null,
  }
  let { data, error } = await supabase
    .from('work_calendar_events')
    .update(payload)
    .eq('id', id)
    .select(WORK_CALENDAR_SELECT)
    .single()
  if (error && _isWorkCalendarMetadataMissing(error)) {
    const basePayload = { ...payload }
    ;['category', 'responsible_unit', 'week_number', 'is_holiday', 'holiday_note', 'source_revision', 'source_document_name', 'source_page', 'note']
      .forEach(key => delete basePayload[key])
    ;({ data, error } = await supabase
      .from('work_calendar_events')
      .update(basePayload)
      .eq('id', id)
      .select(WORK_CALENDAR_SELECT_BASE)
      .single())
  }
  if (error) throw error
  return data
}

export async function deleteWorkCalendarEvent(id) {
  const { error } = await supabase.from('work_calendar_events').delete().eq('id', id)
  if (error) throw error
}

export async function replaceWorkCalendarItems(eventId, items) {
  // items: [{item_label, sort_order}]
  const { error: delErr } = await supabase.from('work_calendar_items').delete().eq('event_id', eventId)
  if (delErr) throw delErr
  if (!items.length) return []
  const { data, error } = await supabase
    .from('work_calendar_items')
    .insert(items.map((it, i) => ({ event_id: eventId, item_label: it, sort_order: i })))
    .select()
  if (error) throw error
  return data
}

export async function importWorkCalendarEvents({ academicYear, semester, sourceTitle, sourceRevision, sourceDocumentName, rawPayload, events, createdByTeacherId }) {
  const { data, error } = await supabase.rpc('import_work_calendar_events', {
    p_academic_year: academicYear,
    p_semester: semester,
    p_source_title: sourceTitle || 'ปฏิทินปฏิบัติงาน',
    p_source_revision: sourceRevision || null,
    p_source_document_name: sourceDocumentName || null,
    p_raw_payload: rawPayload || {},
    p_created_by_teacher_id: createdByTeacherId || null,
    p_events: events || [],
  })
  if (!error) return data
  if (!isMissingFunction(error, 'import_work_calendar_events')) throw error

  // Compatibility fallback for a deployment where the UI was released before the migration.
  const existing = await getWorkCalendarEvents(academicYear, semester)
  let insertedCount = 0
  let skippedCount = 0
  for (const event of events || []) {
    const label = String(event.label || event.title || '').trim()
    if (existing.some(row => row.event_date === event.event_date && String(row.label || '').trim().toLowerCase() === label.toLowerCase())) {
      skippedCount += 1
      continue
    }
    await createWorkCalendarEvent({
      eventType: event.event_type || 'other',
      roundNumber: event.round_number,
      eventDate: event.event_date,
      endDate: event.end_date,
      label: event.label || event.title,
      description: event.description || event.details,
      academicYear,
      semester,
      createdByTeacherId,
      category: event.category,
      responsibleUnit: event.responsible_unit || event.responsible,
      weekNumber: event.week_number,
      isHoliday: event.is_holiday,
      holidayNote: event.holiday_note || event.holiday,
      sourceRevision,
      sourceDocumentName,
      sourcePage: event.source_page,
      note: event.note,
    })
    insertedCount += 1
  }
  return { import_id: null, inserted_count: insertedCount, skipped_count: skippedCount, compatibility_fallback: true }
}

export async function getClassByIdFull(classId) {
  const { data, error } = await supabase
    .from('classes')
    .select(`id, course_id, class_name, academic_year, semester, day1_date, day2_date, day3_date, day4_date, day5_date, day6_date, classroom_id, skill_group,
      master_subjects(id, subject_code, subject_name, dept, grade_level, subject_group, credit, teacher_id)`)
    .eq('id', classId)
    .single()
  if (error) throw error
  return data
}

// ─── Announcement RSVP ────────────────────────────────────────────────────────
export async function upsertAnnouncementRsvp(announcementId, teacherId, response) {
  const { error } = await supabase.from('announcement_rsvp')
    .upsert({ announcement_id: announcementId, teacher_id: teacherId, response, responded_at: new Date().toISOString() },
             { onConflict: 'announcement_id,teacher_id' })
  if (error) throw error
}

export async function getAnnouncementRsvps(announcementId) {
  const { data, error } = await supabase.from('announcement_rsvp')
    .select('teacher_id, response, responded_at, teachers(id, full_name, dept, category)')
    .eq('announcement_id', announcementId)
    .order('responded_at')
  if (error) throw error
  return data ?? []
}

export async function getMyRsvp(announcementId, teacherId) {
  const { data } = await supabase.from('announcement_rsvp')
    .select('response')
    .eq('announcement_id', announcementId)
    .eq('teacher_id', teacherId)
    .maybeSingle()
  return data?.response ?? null
}

export async function getAvailableTeachersForEvent(dayOfWeek, periods, academicYear, semester) {
  const { data: busy } = await supabase.from('teacher_schedules')
    .select('teacher_id')
    .eq('day_of_week', dayOfWeek)
    .in('period_no', periods)
    .eq('academic_year', academicYear)
    .eq('semester', semester)
  const busyIds = [...new Set((busy ?? []).map(r => r.teacher_id).filter(Boolean))]

  let q = supabase.from('teachers').select('id, full_name, dept, category').eq('is_active', true)
  if (busyIds.length) q = q.not('id', 'in', `(${busyIds.join(',')})`)
  const { data, error } = await q.order('full_name')
  if (error) throw error
  return data ?? []
}

export async function getMyRsvpsForTeacher(teacherId) {
  const { data } = await supabase.from('announcement_rsvp')
    .select('announcement_id, response')
    .eq('teacher_id', teacherId)
  return data ?? []
}

// ─── Tutorial System ──────────────────────────────────────────────────────────
export async function getTutorialCategories() {
  const { data, error } = await supabase.from('tutorial_categories')
    .select('id, name, icon, sort_order').order('sort_order').order('id')
  if (error) throw error
  return data ?? []
}
export async function createTutorialCategory(payload) {
  const { error } = await supabase.from('tutorial_categories').insert(payload)
  if (error) throw error
}
export async function updateTutorialCategory(id, payload) {
  const { error } = await supabase.from('tutorial_categories').update(payload).eq('id', id)
  if (error) throw error
}
export async function deleteTutorialCategory(id) {
  const { error } = await supabase.from('tutorial_categories').delete().eq('id', id)
  if (error) throw error
}

export async function getTutorialVideos(categoryId = null) {
  let q = supabase.from('tutorial_videos')
    .select('id, category_id, title, description, youtube_url, duration, sort_order, is_active, page_key, view_count, like_count')
    .order('sort_order').order('id')
  if (categoryId) q = q.eq('category_id', categoryId)
  const { data, error } = await q
  if (error) throw error
  return data ?? []
}

export async function getTutorialByPage(pageKey) {
  if (!pageKey) return []
  const { data, error } = await supabase.from('tutorial_videos')
    .select('id, title, description, youtube_url, duration')
    .eq('page_key', pageKey)
    .eq('is_active', true)
    .order('sort_order').order('id')
  if (error) return []
  return data ?? []
}
export async function createTutorialVideo(payload) {
  const { error } = await supabase.from('tutorial_videos').insert(payload)
  if (error) throw error
}
export async function updateTutorialVideo(id, payload) {
  const { error } = await supabase.from('tutorial_videos').update(payload).eq('id', id)
  if (error) throw error
}
export async function deleteTutorialVideo(id) {
  const { error } = await supabase.from('tutorial_videos').delete().eq('id', id)
  if (error) throw error
}

export async function incrementTutorialView(videoId) {
  try { await supabase.rpc('increment_tutorial_view', { p_id: videoId }) } catch {}
}
export async function incrementTutorialLike(videoId, delta = 1) {
  try { await supabase.rpc('increment_tutorial_like', { p_id: videoId, p_delta: delta }) } catch {}
}

// ─── Dashboard Analytics ──────────────────────────────────────────────────────

export async function getClassAttendanceSummary(classId) {
  const { data, error } = await supabase
    .from('attendances')
    .select('student_id, status, check_date')
    .eq('class_id', classId)
  if (error) throw error
  return data ?? []
}

export async function getClassScoreSummary(classId) {
  const { data: cols, error: e1 } = await supabase
    .from('class_score_columns')
    .select('id, assignment_name, assignment_type, max_score, sort_order')
    .eq('class_id', classId)
    .eq('column_type', 'regular')
    .order('sort_order')
  if (e1) throw e1
  if (!cols?.length) return { columns: [], scores: [] }

  const { data: scores, error: e2 } = await supabase
    .from('student_scores')
    .select('student_id, assignment_id, final_score')
    .in('assignment_id', cols.map(c => c.id))
  if (e2) throw e2
  return { columns: cols, scores: scores ?? [] }
}

// ─── Flashcards CRUD ──────────────────────────────────────────────────────────

export async function getFlashcardDecks(teacherId) {
  if (!teacherId) return []
  const { data, error } = await supabase
    .from('flashcard_decks')
    .select('id, title, description, created_at, updated_at')
    .eq('teacher_id', teacherId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function createFlashcardDeck(payload) {
  const { data, error } = await supabase
    .from('flashcard_decks')
    .insert(payload)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateFlashcardDeck(id, payload) {
  const { data, error } = await supabase
    .from('flashcard_decks')
    .update({ ...payload, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteFlashcardDeck(id) {
  const { error } = await supabase
    .from('flashcard_decks')
    .delete()
    .eq('id', id)
  if (error) throw error
}

export async function getFlashcards(deckId) {
  if (!deckId) return []
  const { data, error } = await supabase
    .from('flashcards')
    .select('id, deck_id, front_text, back_text, front_image_url, back_image_url, sort_order')
    .eq('deck_id', deckId)
    .order('sort_order')
  if (error) throw error
  return data ?? []
}

export async function saveFlashcards(deckId, cards) {
  const { error: delErr } = await supabase
    .from('flashcards')
    .delete()
    .eq('deck_id', deckId)
  if (delErr) throw delErr

  if (!cards || !cards.length) return []

  const payload = cards.map((c, i) => ({
    deck_id: deckId,
    front_text: c.front_text.trim(),
    back_text: c.back_text.trim(),
    front_image_url: c.front_image_url || null,
    back_image_url:  c.back_image_url  || null,
    sort_order: i,
  }))

  const { data, error: insErr } = await supabase
    .from('flashcards')
    .insert(payload)
    .select()
  if (insErr) throw insErr
  return data ?? []
}

// ─── Flashcard Image Storage ──────────────────────────────────────────────────

/**
 * Upload an image blob/file to the flashcard-images bucket.
 * @param {number} teacherId - The numeric teacher ID for path scoping.
 * @param {Blob}   blob      - The compressed image blob.
 * @param {string} side      - 'front' or 'back'
 * @returns {string} publicUrl
 */
export async function uploadFlashcardImage(teacherId, blob, side = 'front') {
  const ext  = blob.type === 'image/webp' ? 'webp' : 'jpg'
  const path = `teacher_${teacherId}/${Date.now()}_${side}.${ext}`
  const { error } = await supabase.storage
    .from('flashcard-images')
    .upload(path, blob, { upsert: true, contentType: blob.type })
  if (error) throw error
  const { data } = supabase.storage.from('flashcard-images').getPublicUrl(path)
  return data.publicUrl
}

/**
 * Delete a flashcard image from storage given its full public URL.
 * @param {string} publicUrl
 */
export async function deleteFlashcardImage(publicUrl) {
  if (!publicUrl) return
  try {
    const marker = '/storage/v1/object/public/flashcard-images/'
    const url = new URL(publicUrl)
    if (!url.pathname.includes(marker)) return
    const path = decodeURIComponent(url.pathname.split(marker)[1])
    await supabase.storage.from('flashcard-images').remove([path])
  } catch (e) {
    console.warn('deleteFlashcardImage error:', e)
  }
}

// ─── Leave Permissions System (ระบบขออนุญาตออกนอกห้องเรียน) ─────────────────

const DEFAULT_LEAVE_MAX_ACTIVE = 3
const LEAVE_MAX_ACTIVE_BY_CLASS_KEY = 'leaveMaxActiveByClass'
const LEAVE_DEFAULT_MAX_ACTIVE_KEY = 'leaveDefaultMaxActive'

const DEFAULT_LEAVE_MAX_PER_STUDENT_WEEK = 2
const LEAVE_MAX_PER_STUDENT_WEEK_BY_CLASS_KEY = 'leaveMaxPerStudentWeekByClass'
const LEAVE_DEFAULT_MAX_PER_STUDENT_WEEK_KEY = 'leaveDefaultMaxPerStudentWeek'

function _currentWeekRange(now = new Date()) {
  const start = new Date(now)
  start.setHours(0, 0, 0, 0)
  const day = start.getDay()
  const diffToMonday = (day + 6) % 7
  start.setDate(start.getDate() - diffToMonday)
  const end = new Date(start)
  end.setDate(start.getDate() + 7)
  return { start: start.toISOString(), end: end.toISOString() }
}

function _parseLeaveMaxMap(raw) {
  try {
    const parsed = JSON.parse(raw || '{}')
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

function _normalizeLeaveMaxActive(value, fallback = DEFAULT_LEAVE_MAX_ACTIVE) {
  const n = parseInt(value, 10)
  if (!Number.isFinite(n)) return fallback
  return Math.max(1, Math.min(30, n))
}

function _normalizeLeaveMaxPerStudentWeek(value, fallback = DEFAULT_LEAVE_MAX_PER_STUDENT_WEEK) {
  const n = parseInt(value, 10)
  if (!Number.isFinite(n)) return fallback
  return Math.max(1, Math.min(14, n))
}

export async function getLeaveMaxActiveForClass(classId) {
  try {
    const { data, error } = await supabase
      .from('class_leave_settings')
      .select('max_active')
      .eq('class_id', classId)
      .maybeSingle()
    if (!error && data?.max_active) return _normalizeLeaveMaxActive(data.max_active)
  } catch {}

  const cfg = await getSystemConfig().catch(() => ({}))
  const defaultMax = _normalizeLeaveMaxActive(cfg[LEAVE_DEFAULT_MAX_ACTIVE_KEY], DEFAULT_LEAVE_MAX_ACTIVE)
  const byClass = _parseLeaveMaxMap(cfg[LEAVE_MAX_ACTIVE_BY_CLASS_KEY])
  return _normalizeLeaveMaxActive(byClass[String(classId)], defaultMax)
}

export async function updateLeaveMaxActiveForClass(classId, maxActive) {
  const nextMax = _normalizeLeaveMaxActive(maxActive)
  const { error } = await supabase
    .from('class_leave_settings')
    .upsert({
      class_id: classId,
      max_active: nextMax,
      updated_at: new Date().toISOString()
    }, { onConflict: 'class_id' })
  if (error) throw error
  return nextMax
}

export async function getLeaveMaxPerStudentWeekForClass(classId) {
  try {
    const { data, error } = await supabase
      .from('class_leave_settings')
      .select('max_per_student_week')
      .eq('class_id', classId)
      .maybeSingle()
    if (!error && data?.max_per_student_week) return _normalizeLeaveMaxPerStudentWeek(data.max_per_student_week)
  } catch {}

  const cfg = await getSystemConfig().catch(() => ({}))
  const defaultMax = _normalizeLeaveMaxPerStudentWeek(cfg[LEAVE_DEFAULT_MAX_PER_STUDENT_WEEK_KEY], DEFAULT_LEAVE_MAX_PER_STUDENT_WEEK)
  const byClass = _parseLeaveMaxMap(cfg[LEAVE_MAX_PER_STUDENT_WEEK_BY_CLASS_KEY])
  return _normalizeLeaveMaxPerStudentWeek(byClass[String(classId)], defaultMax)
}

export async function updateLeaveMaxPerStudentWeekForClass(classId, maxPerWeek) {
  const nextMax = _normalizeLeaveMaxPerStudentWeek(maxPerWeek)
  const { error } = await supabase
    .from('class_leave_settings')
    .upsert({
      class_id: classId,
      max_per_student_week: nextMax,
      updated_at: new Date().toISOString()
    }, { onConflict: 'class_id' })
  if (error) throw error
  return nextMax
}

export async function getActiveLeavePermission(studentCodeOrId) {
  let query = supabase
    .from('student_leave_permissions')
    .select('*, students(id, student_code, full_name, image_url), teachers(id, full_name)')
    .eq('status', 'active')
  
  // ค้นหารหัสประจำตัวนักเรียน (student_code) ก่อนเป็นอันดับแรก
  const { data: stdData, error: stdErr } = await supabase
    .from('students')
    .select('id')
    .eq('student_code', String(studentCodeOrId))
    .maybeSingle()
  if (stdErr) throw stdErr

  if (stdData) {
    query = query.eq('student_id', stdData.id)
  } else {
    // หากไม่พบ ให้สำรองหาด้วยรหัสคีย์หลัก (student_id) ในกรณีที่เป็นตัวเลข
    if (typeof studentCodeOrId === 'number' || !isNaN(studentCodeOrId)) {
      query = query.eq('student_id', parseInt(studentCodeOrId))
    } else {
      return null
    }
  }

  const { data, error } = await query.order('created_at', { ascending: false }).limit(1).maybeSingle()
  if (error) throw error
  return data
}

function _leaveTimeToSeconds(timeValue) {
  const [h = 0, m = 0, s = 0] = String(timeValue || '00:00:00').split(':').map(Number)
  return (h * 3600) + (m * 60) + s
}

function _leaveTeacherHasAllScope(teacher, profile = null) {
  const positions = Array.isArray(teacher?.positions)
    ? teacher.positions
    : (teacher?.position ? [teacher.position] : [])
  return profile?.role === 'admin' ||
         profile?.is_also_admin ||
         teacher?.staff_type === 'แอดมิน' ||
         teacher?.position === 'admin' ||
         positions.includes('admin')
}

export async function getTeacherLeaveMonitorScope(teacher) {
  if (!teacher?.id) {
    return {
      mode: 'scoped',
      classIds: [],
      roomNames: [],
      label: 'ไม่พบข้อมูลครูผู้ใช้งาน'
    }
  }

  let profile = null
  if (teacher.profile_id) {
    const { data } = await supabase
      .from('profiles')
      .select('role, is_also_admin')
      .eq('id', teacher.profile_id)
      .maybeSingle()
    profile = data
  }

  if (_leaveTeacherHasAllScope(teacher, profile)) {
    return {
      mode: 'all',
      classIds: null,
      roomNames: null,
      label: 'แสดงข้อมูลทั้งหมดตามสิทธิ์แอดมิน/ผู้ดูแล'
    }
  }

  const cfg = await getSystemConfig().catch(() => ({}))
  const academicYear = parseInt(cfg.academicYear ?? 2568)
  const semester = parseInt(cfg.semester ?? 1)
  const [schedule, links, periods, classes] = await Promise.all([
    getMySchedule(teacher.id, academicYear, semester).catch(() => []),
    getClassScheduleLinks(teacher.id).catch(() => []),
    getPeriods().catch(() => []),
    getMyClasses(teacher.id).catch(() => [])
  ])

  const now = new Date()
  const todayDow = now.getDay()
  const nowSeconds = (now.getHours() * 3600) + (now.getMinutes() * 60) + now.getSeconds()
  const linksBySchedule = {}
  links.forEach(link => {
    if (!linksBySchedule[link.teacher_schedule_id]) linksBySchedule[link.teacher_schedule_id] = []
    linksBySchedule[link.teacher_schedule_id].push(link.class_id)
  })
  const classMap = Object.fromEntries((classes || []).map(cls => [cls.id, cls]))
  const periodMap = Object.fromEntries((periods || []).map(period => [period.period_no, period]))
  const todayEntries = (schedule || [])
    .filter(entry => entry.day_of_week === todayDow && (linksBySchedule[entry.id] || []).length)
    .map(entry => {
      const span = entry.span_periods || 1
      const startPeriod = periodMap[entry.period_no]
      const endPeriod = periodMap[(entry.period_no || 0) + span - 1] || startPeriod
      const startSeconds = _leaveTimeToSeconds(startPeriod?.start_time)
      const endSeconds = _leaveTimeToSeconds(endPeriod?.end_time)
      const linkedClasses = (linksBySchedule[entry.id] || [])
        .map(classId => classMap[classId])
        .filter(Boolean)
      return { ...entry, startSeconds, endSeconds, linkedClasses }
    })
    .filter(entry => entry.linkedClasses.length && entry.startSeconds < entry.endSeconds)
    .sort((a, b) => a.startSeconds - b.startSeconds)

  const currentEntries = todayEntries.filter(entry => nowSeconds >= entry.startSeconds && nowSeconds < entry.endSeconds)
  const nextStart = todayEntries.find(entry => entry.startSeconds > nowSeconds)?.startSeconds ?? null
  const nextEntries = nextStart === null ? [] : todayEntries.filter(entry => entry.startSeconds === nextStart)
  const scopedEntries = [
    ...currentEntries.map(entry => ({ ...entry, scopeType: 'current' })),
    ...nextEntries.map(entry => ({ ...entry, scopeType: 'next' }))
  ]

  const classIds = [...new Set(scopedEntries.flatMap(entry => entry.linkedClasses.map(cls => cls.id)).filter(Boolean))]
  const roomNames = [...new Set(scopedEntries.flatMap(entry => entry.linkedClasses.map(cls => cls.class_name)).filter(Boolean))]
  const entryLabels = scopedEntries.map(entry => {
    const typeLabel = entry.scopeType === 'current' ? 'คาบปัจจุบัน' : 'คาบถัดไป'
    const span = (entry.span_periods || 1) > 1 ? `-${entry.period_no + entry.span_periods - 1}` : ''
    const rooms = entry.linkedClasses.map(cls => cls.class_name).filter(Boolean).join(', ')
    return `${typeLabel} คาบ ${entry.period_no}${span}${rooms ? `: ${rooms}` : ''}`
  })

  return {
    mode: 'scoped',
    classIds,
    roomNames,
    label: entryLabels.length
      ? `แสดงเฉพาะ ${entryLabels.join(' / ')}`
      : 'ยังไม่มีคาบปัจจุบันหรือคาบถัดไปที่ผูกกับห้องเรียนของครูคนนี้'
  }
}

export async function getOutStudentsCount(classId) {
  const { count, error } = await supabase
    .from('student_leave_permissions')
    .select('*', { count: 'exact', head: true })
    .eq('class_id', classId)
    .eq('status', 'active')
  if (error) throw error
  return count ?? 0
}

export async function getPendingStudentRoomLeaveRequests(classIds) {
  const ids = [...new Set((classIds ?? []).map(Number).filter(Number.isFinite))]
  if (!ids.length) return []
  const { data, error } = await supabase
    .from('student_room_leave_requests')
    .select('id, student_id, class_id, created_at, expires_at, students(id, full_name, student_code, image_url), classes(id, class_name, master_subjects(subject_name))')
    .eq('status', 'pending')
    .gt('expires_at', new Date().toISOString())
    .in('class_id', ids)
    .order('created_at', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function reviewStudentRoomLeaveRequest(requestId, status, reason = null, durationMinutes = null, teacherId = null) {
  const { data, error } = await supabase.rpc('review_student_room_leave_request', {
    p_request_id: requestId,
    p_status: status,
    p_reason: reason,
    p_duration_minutes: durationMinutes,
    p_teacher_id: teacherId,
  })
  if (error) throw error
  return data
}

export async function getStudentLeaveCountThisWeek(studentId, classId) {
  const { start, end } = _currentWeekRange()
  const { count, error } = await supabase
    .from('student_leave_permissions')
    .select('*', { count: 'exact', head: true })
    .eq('student_id', studentId)
    .eq('class_id', classId)
    .gte('created_at', start)
    .lt('created_at', end)
  if (error) throw error
  return count ?? 0
}

export async function getTeacherByCode(teacherCode) {
  const code = String(teacherCode ?? '').trim()
  if (!code) return null
  const { data, error } = await supabase
    .from('teachers')
    .select('id, full_name, teacher_code, image_url')
    .eq('teacher_code', code)
    .maybeSingle()
  if (error) throw error
  return data ?? null
}

export async function getStudentLeaveCountThisWeekAllClasses(studentId) {
  const { start, end } = _currentWeekRange()
  const { count, error } = await supabase
    .from('student_leave_permissions')
    .select('*', { count: 'exact', head: true })
    .eq('student_id', studentId)
    .gte('created_at', start)
    .lt('created_at', end)
  if (error) throw error
  return count ?? 0
}

// ออกใบอนุญาตโดยครูที่ไม่ใช่ครูผู้สอนประจำคาบ (เช่น ครูเวร หรือครูท่านอื่นที่นักเรียนไปขอ)
// ไม่ผูกกับห้องเรียน/คาบใด ๆ จึงไม่นับรวมในโควต้าจำนวนคนออกพร้อมกันของห้องเรียน (leaveMaxActive)
// แต่ยังคงนับรวมในโควต้ารายสัปดาห์ของนักเรียนคนนั้น (ทุกคาบ/ทุกครูรวมกัน)
export async function createLeavePermissionByAnyTeacher(studentId, issuingTeacherId, reason, durationMinutes) {
  const cfg = await getSystemConfig().catch(() => ({}))
  const weeklyLimit = _normalizeLeaveMaxPerStudentWeek(cfg[LEAVE_DEFAULT_MAX_PER_STUDENT_WEEK_KEY], DEFAULT_LEAVE_MAX_PER_STUDENT_WEEK)
  const weeklyCount = await getStudentLeaveCountThisWeekAllClasses(studentId)
  if (weeklyCount >= weeklyLimit) {
    throw new Error(`นักเรียนคนนี้ขอออกนอกห้องครบ ${weeklyLimit} ครั้งในสัปดาห์นี้แล้ว`)
  }

  const { data, error } = await supabase
    .from('student_leave_permissions')
    .insert({
      student_id: studentId,
      class_id: null,
      teacher_id: issuingTeacherId,
      reason: reason,
      allowed_duration: durationMinutes,
      status: 'active'
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function createLeavePermission(studentId, classId, teacherId, reason, durationMinutes, maxActive = null) {
  const { data, error } = await supabase.rpc('create_student_room_leave_permission', {
    p_student_id: studentId,
    p_class_id: classId,
    p_teacher_id: teacherId,
    p_reason: reason,
    p_duration_minutes: durationMinutes,
  })
  if (error) throw error
  return data
}

export async function closeLeavePermission(permissionId, status = 'returned') {
  const { data, error } = await supabase
    .from('student_leave_permissions')
    .update({
      returned_at: new Date().toISOString(),
      status: status
    })
    .eq('id', permissionId)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getClassLeaveHistory(classId, options = {}) {
  let query = supabase
    .from('student_leave_permissions')
    .select('*, students(id, student_code, full_name)')
    .eq('class_id', classId)
    .order('created_at', { ascending: false })
  if (options.week === 'current') {
    const { start, end } = _currentWeekRange()
    query = query.gte('created_at', start).lt('created_at', end)
  }
  const { data, error } = await query
  if (error) throw error
  return data || []
}

function _dedupeActiveLeaveRows(rows) {
  const seenActive = new Set()
  return rows.filter(row => {
    if (row.status !== 'active') return true
    const key = `${row.class_id}:${row.student_id}`
    if (seenActive.has(key)) return false
    seenActive.add(key)
    return true
  })
}

export async function getActiveLeavePermissionsForClass(classId) {
  const { data, error } = await supabase
    .from('student_leave_permissions')
    .select('*, students(id, student_code, full_name, image_url)')
    .eq('class_id', classId)
    .eq('status', 'active')
  if (error) throw error
  return data || []
}

function _leaveDayRange(dateStr) {
  const m = String(dateStr || '').match(/^(\d{4})-(\d{2})-(\d{2})$/)
  const start = m
    ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 0, 0, 0, 0)
    : new Date()
  start.setHours(0, 0, 0, 0)
  const end = new Date(start)
  end.setDate(start.getDate() + 1)
  return { start: start.toISOString(), end: end.toISOString() }
}

function _leaveDaysRange(days = 14) {
  const n = Math.max(1, Math.min(90, parseInt(days, 10) || 14))
  const end = new Date()
  end.setHours(0, 0, 0, 0)
  end.setDate(end.getDate() + 1)
  const start = new Date(end)
  start.setDate(end.getDate() - n)
  return { start: start.toISOString(), end: end.toISOString() }
}

function _leaveCustomRange(startDate, endDate) {
  const startRange = _leaveDayRange(startDate)
  const endRange = _leaveDayRange(endDate || startDate)
  return { start: startRange.start, end: endRange.end }
}

export async function getLeavePermissionDashboard(options = {}) {
  const opts = typeof options === 'number' ? { limit: options } : (options || {})
  const limit = Number.isFinite(parseInt(opts.limit, 10)) ? Math.max(1, parseInt(opts.limit, 10)) : null
  const dayMode = Boolean(opts.date)
  const rangeMode = Boolean(opts.days || opts.startDate || opts.endDate)
  const { start: rangeStart, end: rangeEnd } = dayMode
    ? _leaveDayRange(opts.date)
    : opts.startDate || opts.endDate
      ? _leaveCustomRange(opts.startDate, opts.endDate)
      : opts.days
        ? _leaveDaysRange(opts.days)
        : _currentWeekRange()
  const todayStart = new Date()
  todayStart.setHours(0, 0, 0, 0)
  const returnStart = (dayMode || rangeMode) ? rangeStart : todayStart.toISOString()
  const returnEnd = (dayMode || rangeMode) ? rangeEnd : null
  const selectColumns = `
    id, student_id, class_id, teacher_id, reason, allowed_duration, created_at, returned_at, status,
    students(id, student_code, full_name, image_url, main_room),
    teachers(id, full_name),
    classes(id, class_name, master_subjects(subject_name))
  `

  if (opts.publicMode) {
    const { data, error } = await supabase.rpc('get_public_leave_monitor_rows', {
      p_start_at: rangeStart,
      p_end_at: rangeEnd,
      p_teacher_id: opts.teacherId ? Number(opts.teacherId) : null,
      p_limit: limit
    })
    if (error) throw error
    const rows = (data || []).map(row => ({
      id: row.id,
      student_id: row.student_id,
      class_id: row.class_id,
      teacher_id: row.teacher_id,
      reason: row.reason,
      allowed_duration: row.allowed_duration,
      created_at: row.created_at,
      returned_at: row.returned_at,
      status: row.status,
      students: {
        id: row.student_id,
        student_code: row.student_code,
        full_name: row.student_full_name,
        image_url: row.student_image_url,
        main_room: row.student_main_room
      },
      teachers: {
        id: row.teacher_id,
        full_name: row.teacher_full_name
      },
      classes: {
        id: row.class_id,
        class_name: row.class_name,
        master_subjects: {
          subject_name: row.subject_name
        }
      }
    }))
    return _buildLeavePermissionDashboardResult(rows, returnStart, returnEnd, dayMode || rangeMode)
  }

  const configure = q => {
    q = q
      .gte('created_at', rangeStart)
      .lt('created_at', rangeEnd)
      .order('created_at', { ascending: false })
    if (opts.teacherId) q = q.eq('teacher_id', opts.teacherId)
    return limit ? q.limit(limit) : q
  }
  const data = limit
    ? (await (async () => {
        const { data, error } = await configure(supabase.from('student_leave_permissions').select(selectColumns))
        if (error) throw error
        return data || []
      })())
    : await _fetchPaged('student_leave_permissions', selectColumns, configure)

  const rows = _dedupeActiveLeaveRows(data || [])
  return _buildLeavePermissionDashboardResult(rows, returnStart, returnEnd, dayMode || rangeMode)
}

function _buildLeavePermissionDashboardResult(rows, returnStart, returnEnd, boundedReturnRange = false) {
  const now = new Date()
  const isActiveOverdue = (r) => {
    if (r.status !== 'active') return false
    const start = new Date(r.created_at)
    const end = new Date(start.getTime() + Number(r.allowed_duration || 0) * 60 * 1000)
    return end.getTime() < now.getTime()
  }
  return {
    rows,
    summary: {
      active: rows.filter(r => r.status === 'active').length,
      overdue: rows.filter(r => r.status === 'overdue' || isActiveOverdue(r)).length,
      returnedToday: rows.filter(r => {
        if (r.status !== 'returned') return false
        const returnedAt = r.returned_at || ''
        if (returnedAt < returnStart) return false
        return boundedReturnRange && returnEnd ? returnedAt < returnEnd : true
      }).length,
      totalWeek: rows.length
    }
  }
}

// ─── QR REISSUE LOGS (ออก QR Code ใหม่กรณีทำหาย/ชำรุด) ─────────────────────
export async function logQrReissue({ studentId, teacherId, reason, note = null }) {
  const { data, error } = await supabase
    .from('qr_reissue_logs')
    .insert({ student_id: studentId, teacher_id: teacherId ?? null, reason, note })
    .select('*, students(student_code, full_name, main_room), teachers(full_name)')
    .single()
  if (error) throw error
  return data
}

export async function getQrReissueLogs(options = {}) {
  let query = supabase
    .from('qr_reissue_logs')
    .select('*, students(id, student_code, full_name, main_room), teachers(full_name)')
    .order('created_at', { ascending: false })
  if (options.studentId) query = query.eq('student_id', options.studentId)
  if (options.limit) query = query.limit(options.limit)
  const { data, error } = await query
  if (error) throw error
  return data
}

export async function deleteQrReissueLog(id) {
  const { error } = await supabase.from('qr_reissue_logs').delete().eq('id', id)
  if (error) throw error
}

export async function updateQrReissueLog(id, { reason, note = null }) {
  const { data, error } = await supabase
    .from('qr_reissue_logs')
    .update({ reason, note })
    .eq('id', id)
    .select('*, students(id, student_code, full_name, main_room), teachers(full_name)')
    .single()
  if (error) throw error
  return data
}

// ─── Class Assignments (งานที่มอบหมาย) ─────────────────────────────────────────
export async function getClassAssignments(classId) {
  const { data, error } = await supabase
    .from('class_assignments')
    .select('*, class_score_columns(id, assignment_name, max_score)')
    .eq('class_id', classId)
    .order('due_at', { ascending: true, nullsFirst: false })
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function createAssignment(payload) {
  const { data, error } = await supabase.from('class_assignments').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function updateAssignment(id, payload) {
  const { error } = await supabase.from('class_assignments').update({ ...payload, updated_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}

export async function deleteAssignment(id) {
  const { error } = await supabase.from('class_assignments').delete().eq('id', id)
  if (error) throw error
}

// บันทึกคะแนนงานที่มอบหมายเข้าคอลัมน์คะแนนที่ผูกไว้ ตามโหมด score_write_mode ของงานนั้น
// (เทียบเอาคะแนนสูงกว่า/ทับคะแนนเก่า/บวกเพิ่มจากคะแนนเดิม — หลักการเดียวกับควิซ)
export async function saveAssignmentGrade(assignmentId, studentId, score) {
  const { data: assignment, error: assignmentError } = await supabase
    .from('class_assignments')
    .select('class_id, score_column_id')
    .eq('id', assignmentId)
    .single()
  if (assignmentError) throw assignmentError
  if (!assignment?.score_column_id) throw new Error('งานนี้ยังไม่ได้ผูกกับคอลัมน์คะแนน')

  const { error } = await supabase.rpc('_apply_assignment_score', {
    p_assignment_id: assignmentId, p_student_id: studentId, p_score: score,
  })
  if (error) throw error

  // อ่านผลกลับเพื่อยืนยันว่า RPC เขียนลงสมุดคะแนนจริง ไม่แสดง success จากแค่ RPC ที่จบเฉยๆ
  const { data: saved, error: verifyError } = await supabase
    .from('student_scores')
    .select('original_score, retake_score, final_score, score_history')
    .eq('assignment_id', assignment.score_column_id)
    .eq('student_id', studentId)
    .maybeSingle()
  if (verifyError) throw verifyError
  if (!saved) throw new Error('ระบบรับคำสั่งแล้ว แต่ไม่พบคะแนนในสมุดคะแนน กรุณาตรวจสอบการตั้งค่างาน')
  return {
    classId: assignment.class_id,
    columnId: assignment.score_column_id,
    studentId,
    score: saved.final_score ?? saved.original_score,
    originalScore: saved.original_score,
    retakeScore: saved.retake_score,
    finalScore: saved.final_score,
    scoreHistory: saved.score_history ?? [],
  }
}

// คอมเมนต์/feedback ของครูกลับไปหานักเรียน — เขียนทับได้ (แก้ feedback เดิมได้)
export async function saveAssignmentFeedback(assignmentId, studentId, feedback) {
  const { error } = await supabase
    .from('assignment_submissions')
    .update({ teacher_feedback: feedback || null })
    .eq('assignment_id', assignmentId)
    .eq('student_id', studentId)
  if (error) throw error
}

// ตีกลับงานให้นักเรียนแก้ไข — บังคับใส่เหตุผล (เก็บใน teacher_feedback เดียวกับคอมเมนต์)
// ฝั่งนักเรียนจะเห็นสถานะ "ถูกตีกลับ" พร้อมเหตุผลนี้ จนกว่าจะส่งใหม่ (submitAssignment จะรีเซ็ตกลับเป็น submitted เอง)
export async function rejectAssignmentSubmission(assignmentId, studentId, reason) {
  const { error } = await supabase
    .from('assignment_submissions')
    .update({ status: 'rejected', teacher_feedback: reason })
    .eq('assignment_id', assignmentId)
    .eq('student_id', studentId)
  if (error) throw error
}

export async function getAssignmentSubmissions(assignmentId) {
  const { data, error } = await supabase
    .from('assignment_submissions')
    .select('*, students(id, student_code, full_name, image_url)')
    .eq('assignment_id', assignmentId)
    .order('submitted_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

// ดึงงานทั้งหมด + submission ของทุกคนในห้อง ครั้งเดียว — ใช้สรุปยอดส่งแล้ว/ยังไม่ส่งต่อวิชา
// แต่ละ submission จะมี hasScore แนบมาด้วย (เช็คจาก assignment_score_contributions จริง
// ไม่ใช่เดาจาก student_scores เฉยๆ เพราะคอลัมน์เดียวกันอาจมีคะแนนจากแหล่งอื่นปนอยู่)
export async function getClassAssignmentsWithSubmissions(classId) {
  const assignments = await getClassAssignments(classId)
  if (!assignments.length) return []
  const ids = assignments.map(a => a.id)
  const [{ data: subs, error }, { data: contributions, error: cErr }] = await Promise.all([
    supabase
      .from('assignment_submissions')
      .select('id, assignment_id, student_id, file_urls, note, teacher_feedback, submitted_at, reviewed_at, status')
      .in('assignment_id', ids),
    supabase
      .from('assignment_score_contributions')
      .select('assignment_id, student_id, contributed_score')
      .in('assignment_id', ids),
  ])
  if (error) throw error
  if (cErr) throw cErr
  const scoreByKey = new Map((contributions ?? []).map(c => [`${c.assignment_id}:${c.student_id}`, c.contributed_score]))
  return assignments.map(a => ({
    ...a,
    submissions: (subs ?? [])
      .filter(s => s.assignment_id === a.id)
      .map(s => {
        const key = `${s.assignment_id}:${s.student_id}`
        return { ...s, hasScore: scoreByKey.has(key), savedScore: scoreByKey.get(key) ?? null }
      }),
  }))
}

// mark ว่าครูเปิดดู/ตรวจงานชิ้นนี้แล้ว — ตั้งครั้งแรกเท่านั้น (ไม่ทับเวลาที่ตรวจครั้งแรกถ้าเปิดซ้ำ)
export async function markAssignmentSubmissionReviewed(assignmentId, studentId) {
  const { error } = await supabase
    .from('assignment_submissions')
    .update({ reviewed_at: new Date().toISOString() })
    .eq('assignment_id', assignmentId)
    .eq('student_id', studentId)
    .is('reviewed_at', null)
  if (error) throw error
}

// ─── กำหนดการสอน (Syllabus — ผูกกับรายวิชา) ────────────────────────────────────
export async function getCourseSyllabus(courseId, classId = null) {
  const { data, error } = await supabase
    .from('course_syllabus_items')
    .select('*')
    .eq('course_id', courseId)
    .order('week_start', { ascending: true })
  if (error) throw error
  const rows = data ?? []
  if (!classId) return rows
  const targetClassId = Number(classId)
  return rows.filter(item => {
    const rawClassId = item.source_json?.class_id
    const itemClassId = Number(rawClassId)
    const isScoped = rawClassId !== null && rawClassId !== undefined && rawClassId !== ''
      && Number.isInteger(itemClassId) && itemClassId > 0
    return !isScoped || itemClassId === targetClassId
  })
}

export async function createSyllabusItem(payload) {
  const { data, error } = await supabase.from('course_syllabus_items').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function updateSyllabusItem(id, payload) {
  const { error } = await supabase.from('course_syllabus_items').update({ ...payload, updated_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}

export async function deleteSyllabusItem(id) {
  const { error } = await supabase.from('course_syllabus_items').delete().eq('id', id)
  if (error) throw error
}

// ─── แผนการจัดการเรียนรู้ (Lesson Plans — ผูกกับรายวิชา) ───────────────────────
export async function getLessonPlans(courseId, classId = null) {
  const { data, error } = await supabase
    .from('lesson_plans')
    .select('*')
    .eq('course_id', courseId)
    .order('week_start', { ascending: true })
  if (error) throw error
  const rows = data ?? []
  if (!classId) return rows
  const targetClassId = Number(classId)
  return rows.filter(plan => {
    const rawClassId = plan.source_json?.class_id
    const planClassId = Number(rawClassId)
    const isScoped = rawClassId !== null && rawClassId !== undefined && rawClassId !== '' && Number.isInteger(planClassId) && planClassId > 0
    return !isScoped || planClassId === targetClassId
  })
}

export async function createLessonPlan(payload) {
  const { data, error } = await supabase.from('lesson_plans').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function updateLessonPlan(id, payload) {
  const { error } = await supabase.from('lesson_plans').update({ ...payload, updated_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}

export async function deleteLessonPlan(id) {
  const { error } = await supabase.from('lesson_plans').delete().eq('id', id)
  if (error) throw error
}

// ─── บันทึกหลังสอน + เซ็นชื่อ (ผูกกับห้องจริง+สัปดาห์จริงที่สอน) ───────────────
export async function getLessonPlanReflection(lessonPlanId, classId, weekNo) {
  const { data, error } = await supabase
    .from('lesson_plan_reflections')
    .select('*')
    .eq('lesson_plan_id', lessonPlanId)
    .eq('class_id', classId)
    .eq('week_no', weekNo)
    .maybeSingle()
  if (error) throw error
  return data ?? null
}

export async function getLessonPlanReflectionsForPlan(lessonPlanId) {
  const { data, error } = await supabase
    .from('lesson_plan_reflections')
    .select('*')
    .eq('lesson_plan_id', lessonPlanId)
    .order('week_no', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function getLessonPlanReflectionsForPlans(lessonPlanIds, weekNo = null) {
  const ids = [...new Set((lessonPlanIds ?? []).map(Number).filter(id => Number.isInteger(id) && id > 0))]
  if (!ids.length) return []
  let query = supabase
    .from('lesson_plan_reflections')
    .select('*')
    .in('lesson_plan_id', ids)
    .order('week_no', { ascending: true })
    .order('class_id', { ascending: true })
  if (weekNo !== null && weekNo !== undefined && weekNo !== '' && Number.isInteger(Number(weekNo))) query = query.eq('week_no', Number(weekNo))
  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function getLessonPlanArchives(courseId, academicYear = null, semester = null) {
  let query = supabase
    .from('lesson_plan_archives')
    .select('*')
    .eq('course_id', courseId)
    .order('week_no', { ascending: true })
  if (Number.isInteger(Number(academicYear))) query = query.eq('academic_year', Number(academicYear))
  if (Number.isInteger(Number(semester))) query = query.eq('semester', Number(semester))
  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function getLessonPlanDriveSettings(teacherId, academicYear, semester) {
  const { data, error } = await supabase
    .from('teacher_lesson_plan_drive_settings')
    .select('*')
    .eq('teacher_id', teacherId)
    .eq('academic_year', academicYear)
    .eq('semester', semester)
    .maybeSingle()
  if (error) throw error
  return data ?? null
}

export async function upsertLessonPlanDriveSettings(payload) {
  const { data, error } = await supabase
    .from('teacher_lesson_plan_drive_settings')
    .upsert({ ...payload, updated_at: new Date().toISOString() }, { onConflict: 'teacher_id,academic_year,semester' })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function upsertLessonPlanReflection(payload) {
  const { data, error } = await supabase
    .from('lesson_plan_reflections')
    .upsert({ ...payload, updated_at: new Date().toISOString() }, { onConflict: 'lesson_plan_id,class_id,week_no' })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteLessonPlanReflection(id) {
  const { error } = await supabase.from('lesson_plan_reflections').delete().eq('id', id)
  if (error) throw error
}
