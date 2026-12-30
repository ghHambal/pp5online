// API wrapper สำหรับระบบประเมินการสอนและร้องเรียนครูผู้สอน (tfb_* RPCs)
import { supabase } from './supabase.js'

export const TFB_TOPICS = {
  teaching_time: 'การเข้าสอนหรือใช้เวลาเรียน',
  teaching_grading: 'การสอนและการให้คะแนน',
  treatment: 'การปฏิบัติต่อนักเรียน',
  bullying: 'การกลั่นแกล้งหรือการคุกคาม',
  safety: 'ความปลอดภัย',
  other: 'เรื่องอื่น',
}

export const TFB_STATUSES = {
  received: 'รับเรื่องแล้ว',
  reviewing: 'กำลังตรวจสอบ',
  action_taken: 'ดำเนินการแล้ว',
  closed: 'ปิดเรื่อง',
}

export const TFB_PRIVACY_LABELS = {
  confidential: 'ปกปิดตัวตนต่อครูผู้ถูกร้องเรียน',
  anonymous: 'ไม่ระบุตัวตน',
}

export const TFB_MIGRATION_FILE = 'supabase/migrations/20261230101500_teacher_feedback_system.sql'

const _THAI_DIGIT_MAP = { '๐': '0', '๑': '1', '๒': '2', '๓': '3', '๔': '4', '๕': '5', '๖': '6', '๗': '7', '๘': '8', '๙': '9' }

export function parseTestStudentCodes(text) {
  const normalized = String(text ?? '').replace(/[๐-๙]/g, d => _THAI_DIGIT_MAP[d] ?? d)
  const seen = new Set()
  const codes = []
  for (const raw of normalized.split(/[\s,;]+/)) {
    const code = raw.trim()
    if (!code || seen.has(code)) continue
    seen.add(code)
    codes.push(code)
  }
  return codes
}

export function isTfbMissingRpcError(error) {
  const code = String(error?.code ?? '')
  const msg = String(error?.message ?? '')
  return code === '42883' || code === 'PGRST202'
    || /Could not find the function public\.tfb_/i.test(msg)
    || /function public\.tfb_.* does not exist/i.test(msg)
}

const _ERROR_MESSAGES = {
  TFB_FORBIDDEN: 'คุณไม่มีสิทธิ์เข้าถึงส่วนนี้',
  TFB_NOT_FOUND: 'ไม่พบข้อมูล หรือคุณไม่มีสิทธิ์เข้าถึงเรื่องนี้',
  TFB_NOT_STUDENT: 'เมนูนี้สำหรับบัญชีนักเรียนเท่านั้น',
  TFB_EVALUATION_CLOSED: 'ขณะนี้ปิดรับแบบประเมินการสอนอยู่',
  TFB_COMPLAINT_CLOSED: 'ขณะนี้ปิดรับเรื่องร้องเรียนอยู่',
  TFB_CLOSED: 'ระบบประเมินการสอนและร้องเรียนยังไม่เปิดให้ใช้งาน',
  TFB_CLASS_NOT_ENROLLED: 'ไม่พบรายวิชานี้ในภาคเรียนปัจจุบันของคุณ',
  TFB_INVALID_ANSWERS: 'รูปแบบคำตอบไม่ถูกต้อง',
  TFB_INVALID_SCORE: 'คะแนนประเมินต้องอยู่ระหว่าง 1 ถึง 5',
  TFB_COMMENT_TOO_LONG: 'ข้อเสนอแนะต้องไม่เกิน 1,000 ตัวอักษร',
  TFB_EMPTY_EVALUATION: 'กรุณาให้คะแนนอย่างน้อย 1 ข้อ หรือเขียนข้อเสนอแนะ',
  TFB_INVALID_TOPIC: 'กรุณาเลือกหัวข้อเรื่องที่ต้องการแจ้ง',
  TFB_INVALID_PRIVACY: 'รูปแบบความเป็นส่วนตัวไม่ถูกต้อง',
  TFB_INVALID_DETAIL: 'กรุณารายละเอียดระหว่าง 10 ถึง 3,000 ตัวอักษร',
  TFB_RATE_LIMIT: 'ส่งเรื่องได้ไม่เกิน 5 เรื่องต่อ 24 ชั่วโมง กรุณารอสักครู่แล้วลองใหม่',
  TFB_TARGET_REQUIRED: 'กรุณาระบุรายวิชาหรือครูผู้สอน',
  TFB_INVALID_STATUS: 'สถานะเรื่องร้องเรียนไม่ถูกต้อง',
  TFB_MESSAGE_TOO_LONG: 'ข้อความอัปเดตต้องไม่เกิน 2,000 ตัวอักษร',
  TFB_NOTHING_TO_UPDATE: 'กรุณาเปลี่ยนสถานะหรือพิมพ์ข้อความอัปเดตก่อนบันทึก',
  TFB_INVALID_MIN_RESPONSES: 'จำนวนผู้ตอบขั้นต่ำต้องอยู่ระหว่าง 1 ถึง 50 คน',
  TFB_TOO_MANY_TEST_STUDENTS: 'เพิ่มรหัสนักเรียนทดสอบได้สูงสุด 300 คน',
  TFB_INVALID_QUESTION: 'ข้อความคำถามต้องยาวระหว่าง 3 ถึง 300 ตัวอักษร',
  TFB_TEACHER_ACCOUNT_REQUIRED: 'ครูคนนี้ยังไม่มีบัญชีล็อกอิน จึงยังไม่สามารถมอบสิทธิ์ได้',
  TFB_PERMISSION_REQUIRED: 'กรุณาเลือกสิทธิ์อย่างน้อย 1 รายการ',
}

export function formatTfbError(error) {
  if (!error) return 'เกิดข้อผิดพลาด กรุณาลองใหม่'
  if (isTfbMissingRpcError(error)) {
    return `ยังไม่พบฟังก์ชันระบบประเมินครู/ร้องเรียนในฐานข้อมูล กรุณา deploy migration ${TFB_MIGRATION_FILE} ก่อนใช้งาน`
  }
  const msg = String(error?.message ?? error)
  for (const [key, label] of Object.entries(_ERROR_MESSAGES)) {
    if (msg.includes(key)) return label
  }
  return msg || 'เกิดข้อผิดพลาด กรุณาลองใหม่'
}

async function _rpc(name, params = {}) {
  const { data, error } = await supabase.rpc(name, params)
  if (error) {
    const err = new Error(formatTfbError(error))
    err.cause = error
    err.code = error.code
    err.isMissingRpc = isTfbMissingRpcError(error)
    throw err
  }
  return data
}

// ── Access ────────────────────────────────────────────────────────────────────
export function getTfbMyAccess() {
  return _rpc('tfb_my_access')
}

export async function safeGetTfbMyAccess() {
  try {
    return await getTfbMyAccess()
  } catch {
    return null
  }
}

// ── Student ───────────────────────────────────────────────────────────────────
export function getTfbStudentHome() {
  return _rpc('tfb_student_home')
}

export function submitTfbEvaluation({ classId, answers, comment = null }) {
  return _rpc('tfb_submit_evaluation', {
    p_class_id: Number(classId),
    p_answers: answers ?? {},
    p_comment: comment ? String(comment).trim() : null,
  })
}

export function submitTfbComplaint({ classId = null, topic, detail, privacy = 'confidential', isUrgent = false }) {
  return _rpc('tfb_submit_complaint', {
    p_class_id: classId ? Number(classId) : null,
    p_topic: topic,
    p_detail: String(detail ?? ''),
    p_privacy: privacy,
    p_is_urgent: !!isUrgent,
  })
}

// ── Manager / Admin ───────────────────────────────────────────────────────────
export function getTfbEvaluationSummary({ academicYear = null, semester = null } = {}) {
  return _rpc('tfb_evaluation_summary', {
    p_academic_year: academicYear != null ? Number(academicYear) : null,
    p_semester: semester != null ? Number(semester) : null,
  })
}

export function getTfbEvaluationComments({ classId = null, teacherId = null, academicYear = null, semester = null } = {}) {
  return _rpc('tfb_evaluation_comments', {
    p_class_id: classId != null ? Number(classId) : null,
    p_teacher_id: teacherId != null ? Number(teacherId) : null,
    p_academic_year: academicYear != null ? Number(academicYear) : null,
    p_semester: semester != null ? Number(semester) : null,
  })
}

export function getTfbComplaintList({ status = null, search = null, limit = 300 } = {}) {
  return _rpc('tfb_complaint_list', {
    p_status: status || null,
    p_search: search || null,
    p_limit: Number(limit) || 300,
  })
}

export function getTfbComplaintDetail(id) {
  return _rpc('tfb_complaint_detail', { p_id: Number(id) })
}

export function updateTfbComplaint({ id, status = null, message = null, isInternal = false }) {
  return _rpc('tfb_complaint_update', {
    p_id: Number(id),
    p_status: status || null,
    p_message: message != null ? String(message) : null,
    p_is_internal: !!isInternal,
  })
}

// ── Admin-only ────────────────────────────────────────────────────────────────
export function getTfbAdminSettings() {
  return _rpc('tfb_admin_get_settings')
}

export function saveTfbAdminSettings({
  studentButtonVisible,
  evaluationEnabled,
  complaintEnabled,
  testStudentCodes,
  minReportResponses,
}) {
  return _rpc('tfb_admin_save_settings', {
    p_student_button_visible: !!studentButtonVisible,
    p_evaluation_enabled: !!evaluationEnabled,
    p_complaint_enabled: !!complaintEnabled,
    p_test_student_codes: Array.isArray(testStudentCodes) ? testStudentCodes : [],
    p_min_report_responses: Number(minReportResponses) || 5,
  })
}

export function saveTfbQuestion({ id = null, questionText, isActive = true, sortOrder = null }) {
  return _rpc('tfb_admin_save_question', {
    p_id: id != null ? Number(id) : null,
    p_question_text: String(questionText ?? ''),
    p_is_active: !!isActive,
    p_sort_order: sortOrder != null && sortOrder !== '' ? Number(sortOrder) : null,
  })
}

export function searchTfbTeachers(query) {
  return _rpc('tfb_admin_search_teachers', { p_query: String(query ?? '') })
}

export function grantTfbManager({ profileId, canViewEvaluations = true, canManageComplaints = true }) {
  return _rpc('tfb_admin_grant_manager', {
    p_profile_id: profileId,
    p_can_view_evaluations: !!canViewEvaluations,
    p_can_manage_complaints: !!canManageComplaints,
  })
}

export function revokeTfbManager(profileId) {
  return _rpc('tfb_admin_revoke_manager', { p_profile_id: profileId })
}
