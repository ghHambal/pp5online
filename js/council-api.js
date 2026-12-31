import { supabase } from './supabase.js'

// ─── Settings (reuse system_config เดิม, key prefix council_) ────────────────
const COUNCIL_CONFIG_KEYS = [
  'council_logo_url', 'council_theme_color', 'council_name',
  'council_theme_side_m', 'council_theme_side_w', // สีธีมตามฝ่าย (Phase 2 ตั้งค่า > ทั่วไป)
  'council_term_start_semester', 'council_term_start_year',
  'council_term_end_semester', 'council_term_end_year',
  'council_min_gpa', 'council_min_gpa_religious', // เกรดขั้นต่ำ สามัญ/ศาสนา แยกกัน (สเปคข้อ 8.2)
  'council_eligible_grade_levels', 'council_require_teacher_endorsement', 'council_require_peer_endorsement',
  'council_min_certificates', // จำนวนเกียรติบัตร/รางวัลขั้นต่ำที่ต้องแนบตอนสมัคร (default '5')
  'council_min_attendance_pct', // % เช็คชื่อขั้นต่ำ (จากกิจกรรมที่ counts_for_evaluation=true และเกิดขึ้นแล้ว) สำหรับประเมินความเป็นสมาชิกสภา — ว่าง = ไม่บังคับ
  'council_duty_asr_counts_for_evaluation', // ตั้งค่าให้เวรอัศรีนับ/ไม่นับในการประเมิน (ค่าเริ่มต้นไม่นับ)
  'council_apply_opens_at', 'council_apply_closes_at', // ช่วงเวลาเปิด-ปิดรับสมัคร
  'council_featured_phase', // '' (auto)/'apply'/'election'/'none' — จุดเด่นในหน้าหลักที่แอดมินเลือกเองได้ ไม่งั้นคำนวณจากวันที่
  'council_video_max_minutes', 'council_video_brief', // วิดีโอแนะนำตัว: จำนวนนาที + หัวข้อที่ต้องพูด (JSON array)
  'council_doc_plan_areas', 'council_doc_project_types', 'council_doc_school_strategies', 'council_doc_education_standards', // ตัวเลือกฟอร์มเอกสารโครงการ (JSON array) — ข้อมูลจากโรงเรียน แอดมินตั้งค่าเองในหน้าตั้งค่า
  'council_signer_advisor_name', 'council_signer_director_name', // ชื่อผู้ลงนามเอกสาร/เกียรติบัตร
  'council_election_thank_you_message',
  'council_visible_to_all', // 'true'/'false' — ปิดแล้วเห็นเฉพาะแอดมิน/ครูที่ is_also_admin
  'council_test_student_codes', // รหัสนักเรียนที่ให้ทดสอบได้แม้ council_visible_to_all ปิดอยู่ (คั่นด้วย , หรือขึ้นบรรทัดใหม่)
  'council_modules', // เปิด/ปิดโมดูลย่อยรายฟีเจอร์ (JSON) — สเปคข้อ 8.18.4
  'academicYear', // key กลางเดิมของระบบ (ไม่มี prefix council_) ใช้ผูกใบสมัครเข้าปีการศึกษาปัจจุบัน
]

export async function getCouncilConfig() {
  const { data, error } = await supabase.from('system_config').select('key,value').in('key', COUNCIL_CONFIG_KEYS)
  if (error) throw error
  return Object.fromEntries((data ?? []).map(r => [r.key, r.value]))
}

export async function updateCouncilConfig(updates) {
  const rows = Object.entries(updates).map(([key, value]) => ({ key, value }))
  const { error } = await supabase.from('system_config').upsert(rows, { onConflict: 'key' })
  if (error) throw error
}

// ─── วาระสภานักเรียน ────────────────────────────────────────────────────────
export async function getCouncilTerms() {
  const { data, error } = await supabase.from('council_terms')
    .select('*').order('duty_start_date', { ascending: false }).order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function createCouncilTerm(fields) {
  const { data, error } = await supabase.rpc('create_council_term', {
    p_term_label: fields.label,
    p_academic_year: Number(fields.academicYear),
    p_start_semester: Number(fields.startSemester),
    p_start_year: Number(fields.startYear),
    p_end_semester: Number(fields.endSemester),
    p_end_year: Number(fields.endYear),
    p_duty_start_date: fields.dutyStartDate || null,
    p_duty_end_date: fields.dutyEndDate || null,
  })
  if (error) throw error
  return data
}

export async function previewCouncilTermActivation(termId) {
  const { data, error } = await supabase.rpc('preview_council_term_activation', { p_term_id: termId })
  if (error) throw error
  return data
}

export async function activateCouncilTerm(termId) {
  const { data, error } = await supabase.rpc('activate_council_term', { p_term_id: termId })
  if (error) throw error
  return data
}

// ─── ระเบียบ/ประกาศสภานักเรียน — อ่านได้ทุกผู้ใช้ที่ล็อกอิน; แก้ผ่าน RPC เฉพาะผู้ดูแล ───
export async function getCouncilRegulationVersions() {
  const query = supabase.from('council_regulation_versions')
    .select('id, regulation_key, version_label, title, status, implementation_mode, source_document_url, effective_date, is_active, published_at, advisor_review_comment, student_affairs_review_comment, management_approval_comment, created_at, updated_at')
    .neq('status', 'archived')
    .order('created_at', { ascending: false })
  let { data, error } = await query
  if (error && ['42703', 'PGRST204'].includes(error.code)) {
    const fallback = await supabase.from('council_regulation_versions')
      .select('id, regulation_key, version_label, title, status, implementation_mode, source_document_url, effective_date, created_at, updated_at')
      .neq('status', 'archived').order('created_at', { ascending: false })
    data = fallback.data; error = fallback.error
  }
  if (error) throw error
  return data ?? []
}

export async function submitCouncilRegulationForAdvisor(versionId, reason = '') {
  const { data, error } = await supabase.rpc('submit_council_regulation_for_advisor', {
    p_version_id: versionId, p_reason: reason || null,
  })
  if (error) throw error
  return data
}

export async function reviewCouncilRegulationAsAdvisor(versionId, approve, comment = '') {
  const { data, error } = await supabase.rpc('review_council_regulation_as_advisor', {
    p_version_id: versionId, p_approve: !!approve, p_comment: comment || null,
  })
  if (error) throw error
  return data
}

export async function reviewCouncilRegulationAsStudentAffairs(versionId, approve, comment = '') {
  const { data, error } = await supabase.rpc('review_council_regulation_as_student_affairs', {
    p_version_id: versionId, p_approve: !!approve, p_comment: comment || null,
  })
  if (error) throw error
  return data
}

export async function approveCouncilRegulationAsManagement(versionId, comment = '') {
  const { data, error } = await supabase.rpc('approve_council_regulation_as_management', {
    p_version_id: versionId, p_comment: comment || null,
  })
  if (error) throw error
  return data
}

export async function publishCouncilRegulation(versionId, effectiveDate, comment = '') {
  const { data, error } = await supabase.rpc('publish_council_regulation', {
    p_version_id: versionId, p_effective_date: effectiveDate, p_comment: comment || null,
  })
  if (error) throw error
  return data
}

export async function getCouncilRegulationContent(versionId) {
  const [sectionsResult, clausesResult] = await Promise.all([
    supabase.from('council_regulation_sections').select('id, version_id, section_no, title, sort_order').eq('version_id', versionId).order('sort_order'),
    supabase.from('council_regulation_clauses').select('id, version_id, section_id, clause_no, title, body, keywords, sort_order, updated_at').eq('version_id', versionId).order('sort_order'),
  ])
  if (sectionsResult.error) throw sectionsResult.error
  if (clausesResult.error) throw clausesResult.error
  return { sections: sectionsResult.data ?? [], clauses: clausesResult.data ?? [] }
}

export async function updateCouncilRegulationClause({ clauseId, title, body, keywords }) {
  const { data, error } = await supabase.rpc('update_council_regulation_clause', {
    p_clause_id: clauseId,
    p_title: title,
    p_body: body,
    p_keywords: keywords ?? [],
  })
  if (error) throw error
  return data
}

export async function createCouncilRegulationClause({ versionId, sectionId, clauseNo, title, body, keywords }) {
  const { data, error } = await supabase.rpc('create_council_regulation_clause', {
    p_version_id: versionId,
    p_section_id: sectionId,
    p_clause_no: clauseNo,
    p_title: title,
    p_body: body,
    p_keywords: keywords ?? [],
  })
  if (error) throw error
  return data
}

// ─── ตำแหน่ง ────────────────────────────────────────────────────────────────
export async function getCouncilPositions() {
  const { data, error } = await supabase.from('council_positions')
    .select('*').eq('is_active', true).order('gender').order('sort_order')
  if (error) throw error
  return data ?? []
}

// ─── บทบาทส่วนกลางของสภา (เลขานุการ/เหรัญญิก) ──────────────────────────────
export async function getCouncilOfficerAssignments(termId) {
  if (!termId) return []
  const { data: positions, error: positionsError } = await supabase.from('council_positions')
    .select('id, gender, position_name').eq('is_active', true).in('position_name', ['เลขานุการ', 'เหรัญญิก'])
  if (positionsError) throw positionsError
  if (!positions?.length) return []
  const roleByPositionId = new Map(positions.map(position => [
    Number(position.id), position.position_name === 'เลขานุการ' ? 'secretary' : 'treasurer',
  ]))
  const positionById = new Map(positions.map(position => [Number(position.id), position]))
  const { data, error } = await supabase.from('council_members')
    .select('id, term_id, student_id, position_id')
    .eq('term_id', termId).eq('status', 'active').in('position_id', [...roleByPositionId.keys()])
  if (error) throw error
  return (data ?? []).map(member => ({
    membership_id: member.id,
    term_id: member.term_id,
    student_id: member.student_id,
    position_id: member.position_id,
    role_key: roleByPositionId.get(Number(member.position_id)),
    gender: positionById.get(Number(member.position_id))?.gender,
  }))
}

export async function assignCouncilOfficer({ termId, role, gender, studentId }) {
  const { error } = await supabase.rpc('assign_council_officer', {
    p_term_id: termId, p_role_key: role, p_gender: gender, p_student_id: studentId ?? null,
  })
  if (error) throw error
}

// ─── ตำแหน่ง — CRUD (หน้าตั้งค่า > ตำแหน่ง, สเปคข้อ 8.18.2) ─────────────────────
export async function createCouncilPosition({ gender, positionName, seatsCount, isElected, sortOrder }) {
  const { error } = await supabase.from('council_positions').insert({
    gender, position_name: positionName, seats_count: seatsCount || 1,
    is_elected: !!isElected, sort_order: sortOrder ?? 0,
  })
  if (error) throw error
}

export async function updateCouncilPosition(id, updates) {
  const { error } = await supabase.from('council_positions').update(updates).eq('id', id)
  if (error) throw error
}

// ลบแบบ soft delete (is_active=false) — ตรง convention เดียวกับ removeCriterion เดิม
// กันไม่ให้ประวัติสมาชิก/ใบสมัครเก่าที่อ้างตำแหน่งนี้ (FK) หายไปด้วย
export async function deleteCouncilPosition(id) {
  const { error } = await supabase.from('council_positions').update({ is_active: false }).eq('id', id)
  if (error) throw error
}

// ─── หัวข้อสัมภาษณ์ — CRUD (หน้าตั้งค่า > เกณฑ์และข้อความ, สเปคข้อ 6.3/8.18.3) ────────────
export async function getInterviewCriteria() {
  const { data, error } = await supabase.from('council_interview_criteria')
    .select('*').eq('is_active', true).order('sort_order')
  if (error) throw error
  return data ?? []
}

export async function addInterviewCriterion({ name, weight }) {
  const { error } = await supabase.from('council_interview_criteria').insert({ name, weight })
  if (error) throw error
}

export async function removeInterviewCriterion(id) {
  const { error } = await supabase.from('council_interview_criteria').update({ is_active: false }).eq('id', id)
  if (error) throw error
}

// ─── ข้อความสำเร็จรูปของครูที่ปรึกษาสามัญ — CRUD (หน้าตั้งค่า > เกณฑ์และข้อความ) ───────────
export async function addEndorsementPhrase({ phrase, sortOrder }) {
  const { error } = await supabase.from('council_endorsement_phrases').insert({ phrase, sort_order: sortOrder ?? 0 })
  if (error) throw error
}

export async function removeEndorsementPhrase(id) {
  const { error } = await supabase.from('council_endorsement_phrases').delete().eq('id', id)
  if (error) throw error
}

// ─── รายชื่อสภาปัจจุบัน (public roster) ───────────────────────────────────────
export async function getCouncilMembers(academicYear, termId) {
  let q = supabase.from('council_members')
    .select('id, term_id, position_id, student_id, academic_year, status, source, position_role, appointment_method, appointment_order_ref, appointment_reason, appointment_evidence_url, term_start_date, term_end_date, can_create_activities, can_manage_attendance, council_positions(gender, position_name, sort_order, is_elected), students(id, full_name, student_code, main_room, gender, is_active, image_url, photo_url)')
    .in('status', ['active', 'designate', 'ended'])
  if (termId) q = q.eq('term_id', termId)
  if (academicYear) q = q.eq('academic_year', academicYear)
  const { data, error } = await q
  if (error) throw error
  return data ?? []
}

// ─── สถานะการเลือกตั้ง ─────────────────────────────────────────────────────
export async function getCouncilElectionConfigs(academicYear, termId) {
  let q = supabase.from('council_election_config').select('*')
  if (termId) q = q.eq('term_id', termId)
  if (academicYear) q = q.eq('academic_year', academicYear)
  const { data, error } = await q.order('gender')
  if (error) throw error
  return data ?? []
}

// ─── ใบสมัคร/สมาชิกภาพของตัวเอง (นักเรียน) ────────────────────────────────────
export async function getMyCouncilApplications(studentId, termId) {
  let q = supabase.from('council_applications')
    .select(`id, student_id, position_id, status, motivation, photo_url, created_at,
      gpa_general, gpa_religious, intro_video_url, certificates,
      endorsing_teacher_id, endorsement_comment, endorsed_at,
      peer_endorsed_by_member_id, peer_endorsement_comment, peer_endorsed_at,
      requested_peer_endorser_id,
      teachers(full_name),
      council_members!council_applications_peer_endorsed_by_member_id_fkey(students(full_name)),
      requested_peer_endorser:council_members!council_applications_requested_peer_endorser_id_fkey(students(full_name)),
      council_positions(position_name, gender, is_elected)`)
    .eq('student_id', studentId).is('deleted_at', null)
  if (termId) q = q.eq('term_id', termId)
  const { data, error } = await q.order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function getMyCouncilMembership(studentId, termId) {
  let q = supabase.from('council_members')
    .select('id, term_id, position_id, status, source, position_role, term_start_date, term_end_date, can_create_activities, can_manage_attendance, council_positions(position_name, gender, is_elected)')
    .eq('student_id', studentId).in('status', ['active', 'designate'])
  if (termId) q = q.eq('term_id', termId)
  const { data, error } = await q
  if (error) throw error
  return data ?? []
}

// มอบ/ถอนสิทธิ์ "สร้างกิจกรรมเอง" — RPC เช็คสิทธิ์ผู้เรียกฝั่ง DB เอง (แอดมิน หรือประธานสภาเพศเดียวกับเป้าหมาย)
export async function setMemberCanCreateActivities(memberId, value) {
  const { error } = await supabase.rpc('set_council_member_can_create', { p_member_id: memberId, p_value: !!value })
  if (error) throw error
}

// มอบ/ถอนสิทธิ์จัดการเช็คชื่อรายวัน — RPC จำกัดการมอบสิทธิ์ตามเพศของประธานฝั่งเซิร์ฟเวอร์
export async function setMemberCanManageAttendance(memberId, value) {
  const { error } = await supabase.rpc('set_council_member_attendance_manager', {
    p_member_id: Number(memberId), p_value: !!value,
  })
  if (error) throw error
}

// ─── สมัครสภานักเรียน — wizard 5-6 ขั้น (สเปคข้อ 8.2 + เกียรติบัตร/รางวัลขั้นต่ำ 5 รายการ) ──
// ขั้นเลือก "พี่สภาที่ต้องการให้รับรอง" (requestedPeerEndorserId) เป็นขั้นที่ 6 แบบมีเงื่อนไข
// (โผล่เฉพาะตอน council_require_peer_endorsement เปิดอยู่) — ผู้สมัครเลือกได้ 2026-08-20
export async function submitCouncilApplication({ termId, studentId, positionId, motivation, photoUrl, gpaGeneral, gpaReligious, introVideoUrl, certificates, requestedPeerEndorserId }) {
  const { error } = await supabase.rpc('submit_council_application_for_term', {
    p_term_id: termId, p_student_id: studentId, p_position_id: positionId,
    p_motivation: motivation, p_photo_url: photoUrl,
    p_gpa_general: gpaGeneral, p_gpa_religious: gpaReligious, p_intro_video_url: introVideoUrl,
    p_certificates: certificates ?? [],
    p_requested_peer_endorser_id: requestedPeerEndorserId ?? null,
  })
  if (error) throw error
}

export async function deleteCouncilApplication(applicationId, reason) {
  const { error } = await supabase.rpc('soft_delete_council_application', {
    p_application_id: applicationId, p_reason: reason,
  })
  if (error) throw error
}

// ─── การยืนยัน (รับรอง) ใบสมัคร โดยครูที่ปรึกษาสามัญของห้องนั้นๆ ──────────────────
// ดึงใบสมัครที่ "รอ" ครูคนนี้ยืนยันทั้งหมด (กรองห้องฝั่ง client เพราะ RLS อนุญาตครูทุกคน
// อ่านได้กว้างกว่านี้อยู่แล้ว — ต้อง filter ที่ถูกต้องจริงในโค้ดฝั่งนี้)
export async function getPendingEndorsements(mainRooms) {
  if (!mainRooms?.length) return []
  const { data, error } = await supabase.from('council_applications')
    .select('id, position_id, motivation, photo_url, status, created_at, gpa_general, gpa_religious, intro_video_url, council_positions(position_name, gender), students(id, full_name, student_code, main_room, image_url, photo_url)')
    .eq('status', 'pending').is('endorsed_at', null).is('deleted_at', null)
    .order('created_at')
  if (error) throw error
  return (data ?? []).filter(a => mainRooms.includes(a.students?.main_room))
}

export async function getEndorsementPhrases() {
  const { data, error } = await supabase.from('council_endorsement_phrases').select('*').order('sort_order')
  if (error) throw error
  return data ?? []
}

export async function confirmApplicationEndorsement({ applicationId, teacherId, comment }) {
  const { error } = await supabase.from('council_applications')
    .update({ endorsing_teacher_id: teacherId, endorsement_comment: comment, endorsed_at: new Date().toISOString() })
    .eq('id', applicationId)
  if (error) throw error
}

export async function declineApplicationEndorsement({ applicationId, teacherId, comment }) {
  const { error } = await supabase.from('council_applications')
    .update({ endorsing_teacher_id: teacherId, endorsement_comment: comment, endorsed_at: new Date().toISOString(), status: 'rejected' })
    .eq('id', applicationId)
  if (error) throw error
}

// ─── รับรองจากสภานักเรียนปัจจุบัน — เพิ่มตามที่ผู้ใช้ขอ 2026-08-16 ─────────────────────
// 2026-08-20: ผู้สมัครเลือกได้เองว่าอยากให้ "พี่สภา" คนไหนรับรอง (requested_peer_endorser_id)
// คิวนี้เจาะจงเฉพาะคนที่ถูกเลือกเท่านั้น — ใบสมัครที่ไม่ได้ระบุใครไว้ (requested_peer_endorser_id
// เป็น null) จะไม่โผล่ในคิวของใครเลย (ยืนยันกับผู้ใช้แล้ว 2026-08-20 ว่าไม่ต้องมี pool กลางอีก
// ต่อไป — ใบสมัครแบบนี้ต้องให้เจ้าของใบสมัครกลับไปเลือกพี่สภาเองก่อน ถึงจะมีคนรับรองให้ได้)
export async function getPendingPeerEndorsements(gender, memberId) {
  const { data, error } = await supabase.from('council_applications')
    .select(`id, position_id, motivation, photo_url, status, created_at, requested_peer_endorser_id,
      council_positions!inner(position_name, gender),
      students(id, full_name, student_code, main_room, image_url, photo_url)`)
    .eq('status', 'pending').is('peer_endorsed_at', null).is('deleted_at', null)
    .eq('council_positions.gender', gender)
    .eq('requested_peer_endorser_id', memberId)
    .order('created_at')
  if (error) throw error
  return data ?? []
}

// ให้เจ้าของใบสมัคร (นักเรียน) เลือก/เปลี่ยนพี่สภาที่ต้องการให้รับรองได้เอง หลังส่งใบสมัครไปแล้ว
// — RLS (council_applications_self_update) อนุญาตเฉพาะตอนสถานะยัง 'pending' เท่านั้น, ฝั่ง UI
// จะซ่อนปุ่มนี้เพิ่มถ้ามีคนรับรองไปแล้ว (peer_endorsed_at ไม่ว่าง) กันข้อมูลไม่ตรงกัน
export async function updateRequestedPeerEndorser({ applicationId, memberId }) {
  const { error } = await supabase.from('council_applications')
    .update({ requested_peer_endorser_id: memberId })
    .eq('id', applicationId)
  if (error) throw error
}

// ต้องเป็นคนที่ถูกผู้สมัครระบุชื่อไว้เท่านั้นถึงจะรับรองได้ — ใบสมัครที่ไม่ได้ระบุใครไว้เลย
// (requested_peer_endorser_id เป็น null) ก็รับรองผ่านทางนี้ไม่ได้เช่นกัน (ไม่มี pool กลางแล้ว
// ตามที่ยืนยันกับผู้ใช้ 2026-08-20) — เจ้าของใบสมัครต้องกลับไปเลือกพี่สภาก่อนถึงจะมีคนรับรองได้
export async function submitPeerEndorsement({ applicationId, memberId, comment }) {
  const { data: app, error: fetchError } = await supabase.from('council_applications')
    .select('requested_peer_endorser_id').eq('id', applicationId).single()
  if (fetchError) throw fetchError
  if (String(app.requested_peer_endorser_id) !== String(memberId)) {
    throw new Error('ใบสมัครนี้ไม่ได้ระบุให้คุณเป็นผู้รับรอง')
  }
  const { error } = await supabase.from('council_applications')
    .update({ peer_endorsed_by_member_id: memberId, peer_endorsement_comment: comment, peer_endorsed_at: new Date().toISOString() })
    .eq('id', applicationId)
  if (error) throw error
}

// ─── จัดการใบสมัคร (แอดมิน) — ดูได้ทุกสถานะ (รวม "รอรับรอง" เพื่อติดตามภาพรวม) แต่นัดสัมภาษณ์/
// ให้คะแนนได้เฉพาะใบที่ครูที่ปรึกษาสามัญรับรองแล้วเท่านั้น (สเปคข้อ 8.4 — ฟิลเตอร์ 6 สถานะ) ──
export async function getCouncilApplicationsForAdmin(academicYear, termId) {
  let q = supabase.from('council_applications')
    .select(`id, term_id, position_id, status, motivation, photo_url, academic_year, created_at,
      gpa_general, gpa_religious, intro_video_url, certificates,
      endorsing_teacher_id, endorsement_comment, endorsed_at,
      peer_endorsed_by_member_id, peer_endorsement_comment, peer_endorsed_at,
      teachers(full_name),
      council_members!council_applications_peer_endorsed_by_member_id_fkey(students(full_name)),
      council_positions(id, position_name, gender, is_elected),
      students(id, full_name, student_code, main_room, image_url, photo_url, profile_id),
      council_interviews(id, scheduled_at, location, interviewer_teacher_id, result, score, scores, comment),
      council_candidates(id, election_config_id, ballot_number, status)`)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })
  if (academicYear) q = q.eq('academic_year', academicYear)
  if (termId) q = q.eq('term_id', termId)
  const { data, error } = await q
  if (error) throw error
  return data ?? []
}

export async function scheduleCouncilInterview({ applicationId, existingInterviewId, scheduledAt, location, interviewerTeacherId }) {
  const { data, error } = await supabase.rpc('schedule_council_interview_atomic', {
    p_application_id: applicationId,
    p_scheduled_at: scheduledAt,
    p_location: location || null,
    p_interviewer_teacher_id: interviewerTeacherId ?? null,
    p_interview_id: existingInterviewId ?? null,
  })
  if (error) throw error
  return data
}

// ให้คะแนนรายหัวข้อ (สเปคข้อ 8.5) — result ตัดสินอัตโนมัติจาก score รวมเทียบครึ่งหนึ่งของ
// คะแนนเต็ม คำนวณแล้วส่งมาจาก UI (ไม่ตัดสินซ้ำในนี้ เพราะ UI ต้องโชว์ผลสดให้ผู้ใช้เห็นอยู่แล้ว)
export async function saveCouncilInterviewScore({ interviewId, applicationId, score, scores, result, comment }) {
  const { error } = await supabase.rpc('save_council_interview_score_atomic', {
    p_interview_id: interviewId,
    p_application_id: applicationId,
    p_score: score,
    p_scores: scores ?? {},
    p_result: result,
    p_comment: comment || null,
  })
  if (error) throw error
}

// ─── ตั้งเป็นผู้สมัครเลือกตั้ง (ประธานสภา) — เฉพาะตำแหน่งที่ is_elected=true และผ่านสัมภาษณ์ ──
export async function promoteToCandidate({ applicationId, studentId, electionConfigId, campaignStatement, photoUrl }) {
  const { data, error } = await supabase.rpc('promote_council_candidate_atomic', {
    p_application_id: applicationId,
    p_student_id: studentId,
    p_election_config_id: electionConfigId,
    p_campaign_statement: campaignStatement || null,
    p_photo_url: photoUrl || null,
  })
  if (error) throw error
  return data
}

// ─── แต่งตั้งตรง (ตำแหน่งที่ไม่ได้มาจากการเลือกตั้ง — ผ่านสัมภาษณ์แล้วแต่งตั้งได้เลย) ────
export async function appointMember({ applicationId, positionId, studentId, academicYear, appointedByTeacherId }) {
  const { error } = await supabase.rpc('appoint_council_member_atomic', {
    p_application_id: applicationId,
    p_position_id: positionId,
    p_student_id: studentId,
    p_academic_year: academicYear,
    p_appointed_by_teacher_id: appointedByTeacherId ?? null,
  })
  if (error) throw error
}

// ─── จัดการสภาวาระปัจจุบันโดยตรง (แอดมิน) — เพิ่ม/แก้ไข/ลบ นอกเหนือจากทางแต่งตั้ง/เลือกตั้ง/
// เสนอคณะทำงานปกติ — ใช้ตอนนำเข้าข้อมูลสภาจริงจากภายนอก (เช่น Google ชีท) หรือแก้ไขคลาดเคลื่อน ──
export async function searchStudentsForCouncil(query) {
  const q = (query ?? '').trim()
  if (q.length < 2) return []
  const { data, error } = await supabase.from('students')
    .select('id, full_name, student_code, main_room, gender, image_url, photo_url')
    .or(`full_name.ilike.%${q}%,student_code.ilike.%${q}%`)
    .limit(15)
  if (error) throw error
  return data ?? []
}

export async function addCouncilMemberManual({ termId, positionId, studentId, appointmentMethod, termStartDate, orderRef, reason, evidenceUrl, appointedByTeacherId }) {
  const { data, error } = await supabase.rpc('add_council_member_manual_atomic', {
    p_term_id: termId, p_position_id: positionId, p_student_id: studentId,
    p_appointment_method: appointmentMethod || 'direct', p_term_start_date: termStartDate || null,
    p_order_ref: orderRef || null, p_reason: reason || null, p_evidence_url: evidenceUrl || null,
    p_appointed_by_teacher_id: appointedByTeacherId ?? null,
  })
  if (error) throw error
  return data
}

export async function updateCouncilMember(memberId, { positionId, termStartDate, termEndDate }) {
  const { error } = await supabase.rpc('update_council_member_assignment_atomic', {
    p_member_id: memberId,
    p_position_id: positionId,
    p_term_start_date: termStartDate || null,
    p_term_end_date: termEndDate || null,
  })
  if (error) throw error
}

// soft-delete — เก็บประวัติไว้ (ตามที่ผู้ใช้ยืนยัน) แทนการลบแถวออกจริง
export async function removeCouncilMember(memberId) {
  const { error } = await supabase.from('council_members')
    .update({ status: 'removed', term_end_date: new Date().toISOString().slice(0, 10), updated_at: new Date().toISOString() })
    .eq('id', memberId)
  if (error) throw error
}

// ─── ตั้งค่าห้วงเวลาเลือกตั้ง (แอดมิน) ─────────────────────────────────────────
export async function ensureElectionConfig({ gender, academicYear, termId }) {
  const { data: existing, error: e0 } = await supabase.from('council_election_config')
    .select('*').eq('gender', gender).eq('term_id', termId).maybeSingle()
  if (e0) throw e0
  if (existing) return existing
  const { data, error } = await supabase.from('council_election_config')
    .insert({ gender, academic_year: academicYear, term_id: termId }).select().single()
  if (error) throw error
  return data
}

export async function updateElectionWindow({ electionConfigId, opensAt, closesAt }) {
  const { error } = await supabase.from('council_election_config')
    .update({ opens_at: opensAt, closes_at: closesAt }).eq('id', electionConfigId)
  if (error) throw error
}

export async function updateElectionCampaignSettings({ electionConfigId, opensAt, closesAt, campaignOpensAt, campaignEnabled, candidatesPublished }) {
  const { error } = await supabase.from('council_election_config').update({
    opens_at: opensAt || null, closes_at: closesAt || null,
    campaign_opens_at: campaignOpensAt || null,
    campaign_enabled: !!campaignEnabled,
    candidates_published: !!candidatesPublished,
  }).eq('id', electionConfigId)
  if (error) throw error
}

// ─── ผู้สมัครเลือกตั้ง (public) ────────────────────────────────────────────────
export async function getCandidatesForElection(electionConfigId) {
  const { data, error } = await supabase.from('council_candidates')
    .select(`id, ballot_number, status, campaign_statement, photo_url, student_id, application_id,
      slogan, vision, policies, experience, campaign_video_url,
      students(full_name, student_code, main_room, image_url, photo_url),
      council_applications(gpa_general, gpa_religious)`)
    .eq('election_config_id', electionConfigId).in('status', ['published', 'elected']).order('ballot_number')
  if (error) throw error
  return data ?? []
}

export async function getCandidatesForElectionAdmin(electionConfigId) {
  const { data, error } = await supabase.from('council_candidates')
    .select(`id, ballot_number, status, campaign_statement, photo_url, student_id, application_id,
      slogan, vision, policies, experience, campaign_video_url, published_at, withdrawn_at,
      students(full_name, student_code, main_room, image_url, photo_url),
      council_applications(gpa_general, gpa_religious)`)
    .eq('election_config_id', electionConfigId).order('ballot_number')
  if (error) throw error
  return data ?? []
}

export async function addDesignateCouncilCandidate({ electionConfigId, studentId }) {
  const { data, error } = await supabase.rpc('add_designate_council_candidate_atomic', {
    p_election_config_id: electionConfigId,
    p_student_id: studentId,
  })
  if (error) throw error
  return data
}

export async function updateCouncilCandidateAdmin({ candidateId, ballotNumber, status }) {
  const { data, error } = await supabase.rpc('update_council_candidate_admin', {
    p_candidate_id: candidateId, p_ballot_number: Number(ballotNumber), p_status: status,
  })
  if (error) throw error
  return data
}

// แก้ไขโปรไฟล์ผู้สมัคร (สโลแกน/วิสัยทัศน์/นโยบาย/ประสบการณ์) — เห็นเฉพาะแอดมิน/ครูที่
// ปรึกษาสภาจากหน้า "ว่าที่ประธาน" (สเปคไม่ได้ระบุหน้าจอแก้ไขแยกต่างหาก จึงผูกกับหน้าดูโปรไฟล์เดิม)
export async function updateCandidateProfile({ candidateId, slogan, vision, policies, experience }) {
  const { error } = await supabase.from('council_candidates')
    .update({ slogan, vision, policies, experience }).eq('id', candidateId)
  if (error) throw error
}

export async function getMyCouncilCampaign() {
  const { data, error } = await supabase.rpc('get_my_council_campaign')
  if (error) throw error
  return data ?? null
}

export async function saveMyCouncilCampaign({ slogan, vision, policies, experience, campaignVideoUrl, submit = false }) {
  const { data, error } = await supabase.rpc('save_my_council_campaign', {
    p_slogan: slogan, p_vision: vision, p_policies: policies, p_experience: experience,
    p_campaign_video_url: campaignVideoUrl || null, p_submit: submit,
  })
  if (error) throw error
  return data
}

export async function uploadCouncilCampaignVideo({ candidateId, file }) {
  if (!(file instanceof File) || !file.type.startsWith('video/')) throw new Error('กรุณาเลือกไฟล์วิดีโอ')
  if (file.size > 50 * 1024 * 1024) throw new Error('วิดีโอต้องมีขนาดไม่เกิน 50 MB')
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) throw authError || new Error('กรุณาเข้าสู่ระบบใหม่')
  const ext = file.type.includes('webm') ? 'webm' : file.type.includes('quicktime') ? 'mov' : file.type.includes('ogg') ? 'ogg' : 'mp4'
  const path = `${user.id}/${candidateId}/${crypto.randomUUID()}.${ext}`
  const { error } = await supabase.storage.from('council-campaign-videos').upload(path, file, {
    contentType: file.type, cacheControl: '3600', upsert: false,
  })
  if (error) throw error
  return supabase.storage.from('council-campaign-videos').getPublicUrl(path).data.publicUrl
}

export async function getCouncilCampaignReviews(electionConfigId) {
  const { data, error } = await supabase.rpc('get_council_campaign_reviews', { p_election_config_id: electionConfigId })
  if (error) throw error
  return data ?? []
}

export async function reviewCouncilCampaign({ candidateId, approve, comment = null }) {
  const { error } = await supabase.rpc('review_council_campaign', {
    p_candidate_id: candidateId, p_approve: approve, p_comment: comment,
  })
  if (error) throw error
}

// จำนวนผู้มีสิทธิ์เลือกตั้งฝ่ายนั้น (นักเรียนที่ active ทั้งหมดของเพศนั้น) — ใช้คำนวณ % ผู้ใช้สิทธิ์
// ในหน้าผลเลือกตั้ง (สเปคข้อ 8.13) — normalize เพศแบบเดียวกับที่อื่นในระบบ (ปนกัน ชาย/M, หญิง/W)
export async function getEligibleVoterCount(gender) {
  const values = gender === 'M' ? ['ชาย', 'M'] : ['หญิง', 'W']
  const { count, error } = await supabase.from('students')
    .select('id', { count: 'exact', head: true })
    .in('gender', values)
    .or('is_active.is.null,is_active.eq.true')
  if (error) throw error
  return count ?? 0
}

// ⚠️ การโหวตจริง (นักเรียนกรอกรหัส+ยืนยันตัวตนด้วยรูป+เลือกผู้สมัคร) ทำที่หน้า
// council-election.html (js/council-election-public.js) เท่านั้น ผ่าน RPC ฝั่ง server
// (get_public_council_election_bundle / cast_public_council_vote — ดู
// patch_council_election_public_vote.sql) — ไม่มีฟังก์ชันโหวตแบบ session-based ในไฟล์นี้
// โดยตั้งใจ เพราะจะเปิดช่องให้นักเรียนโหวตผ่านมือถือ/บัญชีตัวเองได้ ซึ่งขัดกับสเปคที่ต้อง
// โหวตที่จุดลงคะแนนซึ่งมีครูดูแลเท่านั้น (ตัดสินใจย้ำ 2026-08-15)

// ─── นับคะแนน+ประกาศผล (แอดมิน) ────────────────────────────────────────────────
export async function getVoteTally(electionConfigId) {
  const { data, error } = await supabase.from('council_votes').select('candidate_id').eq('election_config_id', electionConfigId)
  if (error) throw error
  const counts = {}
  ;(data ?? []).forEach(v => { if (v.candidate_id != null) counts[v.candidate_id] = (counts[v.candidate_id] ?? 0) + 1 })
  return counts
}

// เลือกผู้ชนะ (คะแนนสูงสุด) → ประกาศผล → แต่งตั้งเข้าตำแหน่งประธานสภา (council_members) อัตโนมัติ
export async function publishElectionResults({ electionConfigId }) {
  const { data, error } = await supabase.rpc('publish_council_election_results_atomic', {
    p_election_config_id: electionConfigId,
  })
  if (error) throw error
  return data
}

// ─── เสนอคณะทำงาน (ประธาน) → แต่งตั้ง (ครูที่ปรึกษาสภา) — สเปคข้อ 8.6 ───────────────────────
// ตำแหน่งที่ยังว่าง — ไม่นับตำแหน่งประธาน (มาจากการเลือกตั้งเท่านั้น ไม่ใช่การเสนอ)
export async function getOpenPositionsForNomination(gender, termId) {
  const [{ data: positions, error: e1 }, { data: members, error: e2 }] = await Promise.all([
    supabase.from('council_positions').select('*').eq('gender', gender).eq('is_active', true).eq('is_elected', false).order('sort_order'),
    supabase.from('council_members').select('position_id').eq('term_id', Number(termId)).eq('status', 'active'),
  ])
  if (e1) throw e1
  if (e2) throw e2
  const occupied = {}
  ;(members ?? []).forEach(m => { occupied[m.position_id] = (occupied[m.position_id] ?? 0) + 1 })
  return (positions ?? []).filter(p => (occupied[p.id] ?? 0) < p.seats_count)
}

// ผู้สมัครสถานะหลังสัมภาษณ์ (ตำแหน่งที่ไม่ใช่ประธาน) และสมาชิกสภาปัจจุบัน
// สอดคล้องกับ appPipelineStage() ที่นับ interviewed/candidate/appointed ว่าผ่านสัมภาษณ์แล้ว
export async function getNomineesForTeamProposal(gender, termId) {
  const [{ data: applications, error: applicationError }, { data: members, error: memberError }] = await Promise.all([
    supabase.from('council_applications')
    .select(`id, position_id, motivation, photo_url, student_id,
      students(id, full_name, student_code, main_room, image_url, photo_url),
      council_positions!inner(id, position_name, gender, is_elected),
      council_interviews(score, comment)`)
    // The application pipeline treats interviewed, candidate, and appointed as
    // post-interview states; keep team nomination eligibility aligned with it.
    .in('status', ['interviewed', 'candidate', 'appointed']).is('deleted_at', null)
    .eq('term_id', Number(termId))
    .eq('council_positions.gender', gender).eq('council_positions.is_elected', false),
    supabase.from('council_members')
      .select(`id, term_id, position_id, student_id, academic_year, position_role, appointment_method,
        students(id, full_name, student_code, main_room, image_url, photo_url),
        council_positions!inner(id, position_name, gender, is_elected)`)
      .eq('term_id', Number(termId)).eq('status', 'active')
      .eq('council_positions.gender', gender).eq('council_positions.is_elected', false).order('id'),
  ])
  if (applicationError) throw applicationError
  if (memberError) throw memberError

  // An advisor-appointed active member is eligible even when no application exists.
  // Prefer the roster record when the same student also has an interviewed application.
  const nominees = new Map()
  // Current active members are eligible for any department; dedupe legacy
  // duplicate active assignments by student so the same person appears once.
  ;(members ?? []).forEach(member => {
    if (!nominees.has(Number(member.student_id))) {
      nominees.set(Number(member.student_id), { ...member, nominee_key: `member:${member.id}`, nominee_source: 'member' })
    }
  })
  ;(applications ?? []).forEach(application => {
    const key = Number(application.student_id)
    if (!nominees.has(key)) nominees.set(key, { ...application, nominee_key: `application:${application.id}`, nominee_source: 'application' })
  })
  return [...nominees.values()]
}

export async function proposeNomination({ applicationId, positionId, proposedByStudentId }) {
  const { error } = await supabase.from('council_nominations').insert({
    application_id: applicationId, position_id: positionId, proposed_by_student_id: proposedByStudentId,
  })
  if (error) throw error
}

export async function getPendingNominations(gender) {
  const { data, error } = await supabase.from('council_nominations')
    .select(`id, application_id, position_id, status, comment, created_at,
      council_positions!inner(position_name, gender),
      council_applications(motivation, photo_url, students(full_name, student_code, main_room, image_url, photo_url))`)
    .eq('status', 'proposed').eq('council_positions.gender', gender).order('created_at')
  if (error) throw error
  return data ?? []
}

// อนุมัติ → แต่งตั้งเข้า council_members จริง (mirror pattern appointMember) / ไม่อนุมัติ → บันทึกเหตุผล
export async function decideNomination({ nominationId, approve, teacherId, comment }) {
  const { data: nom, error: e0 } = await supabase.from('council_nominations').select('*').eq('id', nominationId).single()
  if (e0) throw e0
  const { error } = await supabase.from('council_nominations')
    .update({ status: approve ? 'approved' : 'rejected', decided_by_teacher_id: teacherId, decided_at: new Date().toISOString(), comment })
    .eq('id', nominationId)
  if (error) throw error
  if (approve) {
    const { data: app, error: e1 } = await supabase.from('council_applications').select('student_id, academic_year').eq('id', nom.application_id).single()
    if (e1) throw e1
    const { error: e2 } = await supabase.from('council_members').insert({
      position_id: nom.position_id, student_id: app.student_id, academic_year: app.academic_year,
      source: 'appointed', status: 'active', term_start_date: new Date().toISOString().slice(0, 10),
    })
    if (e2) throw e2
    const { error: e3 } = await supabase.from('council_applications').update({ status: 'appointed' }).eq('id', nom.application_id)
    if (e3) throw e3
  }
}

// เสนอคณะทำงานครบทุกฝ่ายเป็นชุดเดียว; RPC ตรวจผู้สมัคร/จำนวนที่นั่งและบันทึกแบบ atomic
export async function submitCouncilTeamProposal({ termId, gender, teams }) {
  const p_teams = teams.flatMap(team => [
    { position_id: Number(team.positionId), ...team.headNominee, role: 'head' },
    ...(team.memberNominees ?? []).map(nominee => ({
      position_id: Number(team.positionId), ...nominee, role: 'member',
    })),
  ])
  const { data, error } = await supabase.rpc('propose_council_team', {
    p_term_id: Number(termId), p_gender: gender, p_teams,
  })
  if (error) throw error
  return data
}

export async function getCouncilTeamProposals(termId) {
  const { data, error } = await supabase.from('council_team_proposals')
    .select(`id, term_id, gender, status, comment, created_at, decided_at,
      proposed_by_student_id, council_team_proposal_members(id, position_id, position_role,
        council_positions(position_name, sort_order),
        students(full_name, student_code, main_room, image_url, photo_url))`)
    .eq('term_id', termId).order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function decideCouncilTeamProposal({ proposalId, approve, comment }) {
  const { error } = await supabase.rpc('decide_council_team_proposal', {
    p_proposal_id: Number(proposalId), p_approve: Boolean(approve), p_comment: comment || null,
  })
  if (error) throw error
}

// ─── กิจกรรมประจำปีของสภา — เขียนได้เฉพาะแอดมิน/ประธานสภา/ผู้รับผิดชอบกิจกรรมนั้นๆ (RLS คุมแล้ว) ──
export async function getCouncilActivities(academicYear, termId) {
  let q = supabase.from('council_activities').select('*, council_members!council_activities_owner_member_id_fkey(students(full_name))').order('activity_date', { ascending: false, nullsFirst: false })
  if (academicYear) q = q.eq('academic_year', academicYear)
  if (termId) q = q.eq('term_id', termId)
  const { data, error } = await q
  if (error) throw error
  return data ?? []
}

export async function createActivity({ title, detail, gender, activityDate, location, budget, ownerText, academicYear, termId, openToGeneral, ownerMemberId, countsForEvaluation }) {
  const { error } = await supabase.from('council_activities').insert({
    title, detail, gender: gender || null, activity_date: activityDate || null, location: location || null,
    budget: budget || null, owner_text: ownerText || null, academic_year: academicYear, term_id: termId,
    open_to_general: !!openToGeneral, owner_member_id: ownerMemberId || null,
    counts_for_evaluation: countsForEvaluation !== false,
  })
  if (error) throw error
}

export async function updateActivityDetails(activityId, { title, detail, activityDate, location }) {
  const { error } = await supabase.from('council_activities').update({
    title: title.trim(), detail: detail?.trim() || null,
    activity_date: activityDate || null, location: location?.trim() || null,
    updated_at: new Date().toISOString(),
  }).eq('id', activityId)
  if (error) throw error
}

export async function updateActivityStatus(activityId, status) {
  const { error } = await supabase.from('council_activities').update({ status, updated_at: new Date().toISOString() }).eq('id', activityId)
  if (error) throw error
}

// เปิดให้นักเรียนทั่วไปเข้าร่วม + มอบหมายผู้รับผิดชอบ (สมาชิกสภาคนใดก็ได้ ตั้งเงื่อนไขเกียรติบัตรของกิจกรรมนี้ได้)
export async function updateActivityOwnership(activityId, { openToGeneral, ownerMemberId }) {
  const { error } = await supabase.from('council_activities')
    .update({ open_to_general: !!openToGeneral, owner_member_id: ownerMemberId || null, updated_at: new Date().toISOString() })
    .eq('id', activityId)
  if (error) throw error
}

// สรุปกิจกรรม+เช็คชื่อของนักเรียนคนเดียว ใช้ทั้งคำนวณ % สำหรับหน้าสรุปของฉัน และหน้าจัดการ
// ของแอดมิน/ครูที่ปรึกษา — นับเฉพาะกิจกรรมที่เกิดขึ้นแล้วจริง (ongoing/completed) และ
// counts_for_evaluation=true เท่านั้นเป็นตัวหาร (planned ยังไม่เกิดขึ้น ไม่ควรตัดคะแนนล่วงหน้า)
export async function getMyActivityAttendanceSummary(studentId, gender, academicYear) {
  let q = supabase.from('council_activities')
    .select('id, title, activity_date, status, gender, counts_for_evaluation, open_to_general')
    .in('status', ['ongoing', 'completed'])
  if (academicYear) q = q.eq('academic_year', academicYear)
  if (gender) q = q.or(`gender.is.null,gender.eq.${gender}`)
  const [{ data: activities, error: e1 }, { data: myAttendance, error: e2 }] = await Promise.all([
    q.order('activity_date', { ascending: false }),
    supabase.from('council_activity_attendance').select('activity_id, checked_in_at').eq('student_id', studentId),
  ])
  if (e1) throw e1
  if (e2) throw e2
  return { activities: activities ?? [], myAttendance: myAttendance ?? [] }
}

// เซตของ student_id ที่เช็คชื่อแล้ว — ใช้ทำ checklist แบบเบา (ไม่ต้องละเอียดวันเวลา)
export async function getActivityAttendance(activityId) {
  const { data, error } = await supabase.from('council_activity_attendance').select('student_id').eq('activity_id', activityId)
  if (error) throw error
  return new Set((data ?? []).map(r => r.student_id))
}

export async function getCouncilActivityAttendanceForActivities(activityIds) {
  const ids = [...new Set((activityIds ?? []).map(Number).filter(Number.isFinite))]
  const byActivity = Object.fromEntries(ids.map(id => [id, new Set()]))
  if (!ids.length) return byActivity
  const pageSize = 1000
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await supabase.from('council_activity_attendance')
      .select('activity_id, student_id').in('activity_id', ids)
      .order('activity_id').order('student_id').range(from, from + pageSize - 1)
    if (error) throw error
    for (const row of data ?? []) byActivity[row.activity_id]?.add(row.student_id)
    if ((data?.length ?? 0) < pageSize) break
  }
  return byActivity
}

// รายละเอียดเต็มพร้อมชื่อ+เวลาเช็คชื่อ — ใช้คำนวณสิทธิ์เกียรติบัตร (ต้องรู้ "วันไหนบ้าง" ไม่ใช่แค่จำนวนครั้ง)
export async function getActivityAttendanceDetailed(activityId) {
  const { data, error } = await supabase.from('council_activity_attendance')
    .select('student_id, checked_in_at, students(full_name, student_code, main_room, image_url, photo_url)')
    .eq('activity_id', activityId).order('checked_in_at')
  if (error) throw error
  return data ?? []
}

// รองรับทั้งสมาชิกสภาและนักเรียนทั่วไป — resolve member_id ให้อัตโนมัติถ้านักเรียนคนนี้เป็นสมาชิกสภา active อยู่ด้วย
export async function checkInAttendance({ activityId, studentId }) {
  const { data: cm } = await supabase.from('council_members').select('id').eq('student_id', studentId).eq('status', 'active').maybeSingle()
  const { error } = await supabase.from('council_activity_attendance')
    .insert({ activity_id: activityId, student_id: studentId, member_id: cm?.id ?? null })
  if (error) throw error
}

// ยกเลิกเช็คอินที่กดผิด — ใช้ตอนสแกน/กรอกรหัสผิดคนแล้วอยากลบออกจากรายการ
export async function undoCheckInAttendance({ activityId, studentId }) {
  const { error } = await supabase.from('council_activity_attendance')
    .delete().eq('activity_id', activityId).eq('student_id', studentId)
  if (error) throw error
}

// ─── เกียรติบัตรกิจกรรม — เงื่อนไขต่อกิจกรรม/สถานะต่อนักเรียน ──────────────────────────────────
// เทมเพลต+การออกใบจริงย้ายไปอยู่ระบบกลางแล้ว (certificates-api.js) เหลือเฉพาะส่วนที่ยัง
// council-specific จริงๆ ไว้ที่นี่: เงื่อนไขรับสิทธิ์ต่อกิจกรรม + override การตัดสินใจรายคน
export async function getCertificateRule(activityId) {
  const { data, error } = await supabase.from('council_activity_certificate_rules').select('*').eq('activity_id', activityId).maybeSingle()
  if (error) throw error
  return data
}
export async function upsertCertificateRule({ activityId, templateId, minAttendanceCount, requiredDates, notes }) {
  const { error } = await supabase.from('council_activity_certificate_rules').upsert({
    activity_id: activityId, template_id: templateId || null,
    min_attendance_count: minAttendanceCount || null, required_dates: requiredDates ?? [],
    notes: notes || null, updated_at: new Date().toISOString(),
  }, { onConflict: 'activity_id' })
  if (error) throw error
}

export async function getActivityCertificateOverrides(activityId) {
  const { data, error } = await supabase.from('council_activity_certificates').select('*').eq('activity_id', activityId)
  if (error) throw error
  return data ?? []
}
export async function setCertificateOverride({ activityId, studentId, decision, comment, decidedByTeacherId, decidedByMemberId }) {
  const { error } = await supabase.from('council_activity_certificates').upsert({
    activity_id: activityId, student_id: studentId, override_decision: decision,
    comment: comment || null, decided_by_teacher_id: decidedByTeacherId || null, decided_by_member_id: decidedByMemberId || null,
    updated_at: new Date().toISOString(),
  }, { onConflict: 'activity_id,student_id' })
  if (error) throw error
}
// ─── รูทีนประจำสัปดาห์ของสมาชิกสภา — จัดการเองได้ (self-service checklist ส่วนตัว, สเปคข้อ 8.8) ──
export async function getMyRoutines(memberId) {
  const { data, error } = await supabase.from('council_routines')
    .select('*').eq('member_id', memberId).eq('is_active', true).order('day_of_week')
  if (error) throw error
  return data ?? []
}

export async function getRoutineLogsForWeek(routineIds, weekStart) {
  if (!routineIds?.length) return new Set()
  const { data, error } = await supabase.from('council_routine_logs')
    .select('routine_id').in('routine_id', routineIds).eq('week_start', weekStart)
  if (error) throw error
  return new Set((data ?? []).map(r => r.routine_id))
}

export async function addRoutine({ memberId, dayOfWeek, timeRange, task, location }) {
  const { error } = await supabase.from('council_routines').insert({
    member_id: memberId, day_of_week: dayOfWeek, time_range: timeRange, task, location,
  })
  if (error) throw error
}

export async function removeRoutine(id) {
  const { error } = await supabase.from('council_routines').update({ is_active: false }).eq('id', id)
  if (error) throw error
}

export async function toggleRoutineLog({ routineId, weekStart, done }) {
  if (done) {
    const { error } = await supabase.from('council_routine_logs').insert({ routine_id: routineId, week_start: weekStart })
    if (error) throw error
  } else {
    const { error } = await supabase.from('council_routine_logs').delete().eq('routine_id', routineId).eq('week_start', weekStart)
    if (error) throw error
  }
}

// ─── มอบหมายงาน (ประธาน) — สเปคข้อ 8.7 ─────────────────────────────────────────
export async function getMyAssignments(memberId) {
  const { data, error } = await supabase.from('council_assignments')
    .select('*').eq('member_id', memberId).order('due_date', { ascending: true, nullsFirst: false })
  if (error) throw error
  return data ?? []
}

// รายการงานที่มอบหมายทั้งหมดของสภาฝ่ายนั้น (สำหรับประธานดูภาพรวม+นับ "N จาก M งานเสร็จแล้ว")
export async function getAssignmentsForGender(gender) {
  const { data, error } = await supabase.from('council_assignments')
    .select(`id, task, due_date, status, created_at,
      council_members!inner(id, position_id, council_positions!inner(gender, position_name), students(full_name, student_code, main_room, image_url, photo_url))`)
    .eq('council_members.council_positions.gender', gender)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function createAssignment({ memberId, task, dueDate, assignedByStudentId }) {
  const { error } = await supabase.from('council_assignments').insert({
    member_id: memberId, task, due_date: dueDate || null, assigned_by_student_id: assignedByStudentId,
  })
  if (error) throw error
}

export async function updateAssignmentStatus(id, status) {
  const { error } = await supabase.from('council_assignments').update({ status }).eq('id', id)
  if (error) throw error
}

export async function deleteAssignment(id) {
  const { error } = await supabase.from('council_assignments').delete().eq('id', id)
  if (error) throw error
}

// ─── ประกาศสภานักเรียน — ทุกคนอ่านได้ (กรอง audience ฝั่ง client), โพสต์ได้เฉพาะแอดมิน/ประธาน ──
export async function getCouncilAnnouncements() {
  const { data, error } = await supabase.from('council_announcements')
    .select('*, teachers(full_name), students(full_name)')
    .order('pinned', { ascending: false }).order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function postAnnouncement({ type, audience, title, body, pinned, postedByTeacherId, postedByStudentId }) {
  const { error } = await supabase.from('council_announcements').insert({
    type, audience, title, body, pinned,
    posted_by_teacher_id: postedByTeacherId || null, posted_by_student_id: postedByStudentId || null,
  })
  if (error) throw error
}

export async function getMyAnnouncementAcks(studentId) {
  const { data, error } = await supabase.from('council_announcement_acks').select('announcement_id').eq('student_id', studentId)
  if (error) throw error
  return new Set((data ?? []).map(r => r.announcement_id))
}

export async function ackAnnouncement({ announcementId, studentId }) {
  const { error } = await supabase.from('council_announcement_acks').insert({ announcement_id: announcementId, student_id: studentId })
  if (error) throw error
}

// นับ "รับทราบแล้ว N จาก M คน" ต่อประกาศ (สเปคข้อ 8.10) — N มาจากฟังก์ชันนี้, M มาจาก
// getEligibleVoterCount (แยกตามเพศ) หรือ getTotalActiveStudentCount (audience='all')
export async function getAnnouncementAckCounts() {
  const { data, error } = await supabase.from('council_announcement_acks').select('announcement_id')
  if (error) throw error
  const counts = {}
  ;(data ?? []).forEach(r => { counts[r.announcement_id] = (counts[r.announcement_id] ?? 0) + 1 })
  return counts
}

export async function getTotalActiveStudentCount() {
  const { count, error } = await supabase.from('students')
    .select('id', { count: 'exact', head: true })
    .or('is_active.is.null,is_active.eq.true')
  if (error) throw error
  return count ?? 0
}

// ─── ประเมินผลปฏิบัติหน้าที่ + เกียรติบัตร — เขียนได้เฉพาะแอดมิน/ครู (ครูที่ปรึกษาสภาประเมิน) ──
export async function getEvaluationCriteria() {
  const { data, error } = await supabase.from('council_evaluation_criteria')
    .select('*').eq('is_active', true).order('sort_order')
  if (error) throw error
  return data ?? []
}

export async function addCriterion({ name, weight }) {
  const { error } = await supabase.from('council_evaluation_criteria').insert({ name, weight })
  if (error) throw error
}

export async function removeCriterion(id) {
  const { error } = await supabase.from('council_evaluation_criteria').update({ is_active: false }).eq('id', id)
  if (error) throw error
}

export async function getCouncilEvaluations(academicYear, termId) {
  let q = supabase.from('council_evaluations').select('*').eq('academic_year', academicYear)
  if (termId) q = q.eq('term_id', termId)
  const { data, error } = await q
  if (error) throw error
  return data ?? []
}

// ─── แบบใบรายชื่อที่บันทึกเป็นชื่อ — เรียกใช้ซ้ำได้ข้ามอุปกรณ์ ─────────────
export async function getCouncilRosterTemplates(templateScope) {
  const { data, error } = await supabase.from('council_roster_templates')
    .select('id, name, settings, updated_at').eq('template_scope', templateScope)
    .order('name', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function saveCouncilRosterTemplate({ templateScope, name, settings }) {
  const { data, error } = await supabase.from('council_roster_templates')
    .upsert({ template_scope: templateScope, name: String(name || '').trim(), settings, updated_at: new Date().toISOString() },
      { onConflict: 'owner_profile_id,template_scope,name' })
    .select('id, name, settings, updated_at').single()
  if (error) throw error
  return data
}

export async function deleteCouncilRosterTemplate(id) {
  const { error } = await supabase.from('council_roster_templates').delete().eq('id', id)
  if (error) throw error
}

// ─── บันทึกเวร/การปฏิบัติหน้าที่สภารายวัน (รายชื่อรับรองและสิทธิ์ตรวจใน RPC) ──
export async function getCouncilDailyDutyAttendance(termId, dutyDate, dutyType) {
  const { data, error } = await supabase.rpc('get_council_daily_duty_attendance', {
    p_term_id: Number(termId), p_duty_date: dutyDate, p_duty_type: dutyType,
  })
  if (error) throw error
  return data ?? []
}

export async function getCouncilDailyDutyCalendar(termId, startDate, endDate) {
  const rows = []
  const pageSize = 1000
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await supabase.rpc('get_council_daily_duty_calendar', {
      p_term_id: Number(termId), p_start_date: startDate, p_end_date: endDate,
    }).range(from, from + pageSize - 1)
    if (error) throw error
    rows.push(...(data ?? []))
    if ((data?.length ?? 0) < pageSize) break
  }
  return rows
}

export async function saveCouncilDailyDutyAttendance({ termId, dutyDate, dutyType, entries }) {
  const { data, error } = await supabase.rpc('save_council_daily_duty_attendance', {
    p_term_id: Number(termId), p_duty_date: dutyDate, p_duty_type: dutyType, p_entries: entries,
  })
  if (error) throw error
  return Number(data) || 0
}

export async function createCouncilDailyDutyQr({ termId, dutyDate, dutyType, membershipIds, durationSeconds = 90, previousToken = null }) {
  const { data, error } = await supabase.rpc('create_council_daily_duty_qr_with_duration', {
    p_term_id: Number(termId), p_duty_date: dutyDate, p_duty_type: dutyType,
    p_membership_ids: membershipIds.map(Number), p_duration_seconds: Number(durationSeconds),
    p_previous_token: previousToken,
  })
  if (error) throw error
  return Array.isArray(data) ? data[0] : data
}

export async function getCouncilDailyDutyQrScans(token) {
  const { data, error } = await supabase.rpc('get_council_daily_duty_qr_scans', { p_token: token })
  if (error) throw error
  return data ?? []
}

export async function createCouncilActivityQr({ activityId, membershipIds, durationSeconds = 90, previousToken = null }) {
  const { data, error } = await supabase.rpc('create_council_activity_qr_with_duration', {
    p_activity_id: Number(activityId), p_membership_ids: membershipIds.map(Number),
    p_duration_seconds: Number(durationSeconds), p_previous_token: previousToken,
  })
  if (error) throw error
  return Array.isArray(data) ? data[0] : data
}

export async function getCouncilActivityQrScans(token) {
  const { data, error } = await supabase.rpc('get_council_activity_qr_scans', { p_token: token })
  if (error) throw error
  return data ?? []
}

export async function getCouncilDailyDutySummary(termId) {
  const { data, error } = await supabase.rpc('get_council_daily_duty_summary', { p_term_id: Number(termId) })
  if (error) throw error
  return data ?? []
}

export async function getMyCouncilDailyDutyOverview(termId) {
  const { data, error } = await supabase.rpc('get_my_council_daily_duty_overview', { p_term_id: Number(termId) })
  if (error) {
    if (error.code === 'PGRST202' || error.code === '42883' || /get_my_council_daily_duty_overview/i.test(error.message || '')) {
      return { unavailable: true, membership_id: null, records: [] }
    }
    throw error
  }
  return {
    unavailable: false,
    membership_id: data?.membership_id ?? null,
    records: Array.isArray(data?.records) ? data.records : [],
  }
}

// ─── บัญชีออมเงินสภา (สิทธิ์อ่าน/บันทึกถูกตรวจใน RPC ฝั่งฐานข้อมูล) ───────────
export async function getCouncilSavingsOverview(termId) {
  const { data, error } = await supabase.rpc('get_council_savings_overview', { p_term_id: Number(termId) })
  if (error) throw error
  return data ?? {}
}

export async function recordCouncilSavingsDeposit({ termId, membershipId, amount, depositDate, paymentMethod, note }) {
  const { data, error } = await supabase.rpc('record_council_savings_deposit', {
    p_term_id: Number(termId), p_membership_id: Number(membershipId), p_amount: Number(amount),
    p_deposit_date: depositDate, p_payment_method: paymentMethod, p_note: note ?? '',
  })
  if (error) throw error
  return Number(data)
}

export async function reverseCouncilSavingsDeposit(transactionId, reason) {
  const { data, error } = await supabase.rpc('reverse_council_savings_deposit', {
    p_transaction_id: Number(transactionId), p_reason: reason,
  })
  if (error) throw error
  return Number(data)
}

export async function saveEvaluation({ memberId, academicYear, termId, scores, totalScore, maxScore, decision, comment, evaluatorTeacherId }) {
  const { error } = await supabase.from('council_evaluations').upsert({
    member_id: memberId, academic_year: academicYear, term_id: termId, scores, total_score: totalScore, max_score: maxScore,
    decision, comment, evaluator_teacher_id: evaluatorTeacherId, evaluated_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }, { onConflict: 'member_id,academic_year' })
  if (error) throw error
}

export async function issueCertificate({ evaluationId, certificateNo }) {
  const { error } = await supabase.from('council_evaluations')
    .update({ certificate_no: certificateNo, certificate_issued_at: new Date().toISOString() }).eq('id', evaluationId)
  if (error) throw error
}

// ─── เอกสารขออนุมัติโครงการ/กิจกรรม — ภายในแอดมิน/ครู/ประธานสภาเท่านั้น (ไม่ public) ─────────
// ตามแบบฟอร์มจริงของโรงเรียน (แบบเสนอโครงการ) + อนุมัติ 3 ระดับ: ครูที่ปรึกษาประจำฝ่าย
// (เฉพาะ origin='council') → หัวหน้าฝ่ายกิจการนักเรียน → ผู้อำนวยการ (2026-08-16)
export async function getCouncilDocuments(academicYear, termId) {
  let q = supabase.from('council_documents')
    .select('*, council_positions(position_name, gender)')
    .eq('academic_year', academicYear)
  if (termId) q = q.eq('term_id', termId)
  const { data, error } = await q.order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

const DOC_FIELD_MAP = {
  title: 'title', planArea: 'plan_area', projectType: 'project_type', schoolStrategy: 'school_strategy',
  educationStandard: 'education_standard', responsiblePersons: 'responsible_persons', rationale: 'rationale',
  objectives: 'objectives', goalsQuantitative: 'goals_quantitative', goalsQualitative: 'goals_qualitative',
  workSteps: 'work_steps', durationText: 'duration_text', locationText: 'location_text',
  budgetItems: 'budget_items', stakeholders: 'stakeholders', evaluationItems: 'evaluation_items',
  expectedResults: 'expected_results', positionId: 'position_id',
}

export async function createDocument(fields) {
  const payload = {}
  Object.entries(fields).forEach(([k, v]) => { if (DOC_FIELD_MAP[k]) payload[DOC_FIELD_MAP[k]] = v })
  payload.form_key = fields.formKey || 'FORM_09_1_PROJECT_PROPOSAL'
  payload.form_version = Number(fields.formVersion) || 1
  payload.origin = fields.origin
  payload.academic_year = fields.academicYear
  payload.term_id = fields.termId || null
  payload.created_by_student_id = fields.createdByStudentId || null
  payload.created_by_teacher_id = fields.createdByTeacherId || null
  const { data, error } = await supabase.from('council_documents').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function updateDocumentDraft(id, fields) {
  const payload = {}
  Object.entries(fields).forEach(([k, v]) => { if (DOC_FIELD_MAP[k]) payload[DOC_FIELD_MAP[k]] = v })
  payload.updated_at = new Date().toISOString()
  const { error } = await supabase.from('council_documents').update(payload).eq('id', id)
  if (error) throw error
}

// Approved documents are immutable. A new editable revision copies only the form data,
// never the approval trail or signatures from the previous approved record.
export async function createDocumentRevision(id, { createdByStudentId = null, createdByTeacherId = null } = {}) {
  const { data: source, error: sourceError } = await supabase.from('council_documents').select('*').eq('id', id).single()
  if (sourceError) throw sourceError
  const payload = {}
  Object.values(DOC_FIELD_MAP).forEach(column => { if (column !== 'position_id') payload[column] = source[column] })
  payload.position_id = source.position_id || null
  payload.form_key = source.form_key || 'FORM_09_1_PROJECT_PROPOSAL'
  payload.form_version = Number(source.form_version) || 1
  payload.document_revision = (Number(source.document_revision) || 1) + 1
  payload.origin = source.origin || 'council'
  payload.academic_year = source.academic_year
  payload.term_id = source.term_id || null
  payload.created_by_student_id = createdByStudentId || null
  payload.created_by_teacher_id = createdByTeacherId || null
  const { data, error } = await supabase.from('council_documents').insert(payload).select().single()
  if (error) throw error
  return data
}

// ส่งจากร่าง — ไปคิวครูที่ปรึกษาประจำฝ่ายก่อนถ้าสภาริเริ่มเอง (origin='council') หรือข้ามไปคิว
// หัวหน้าฝ่ายกิจการนักเรียนเลยถ้าครูที่ปรึกษาสภาริเริ่มเอง (origin='teacher') — ล้างประวัติ
// ตีกลับครั้งก่อนออกด้วย เพราะกำลังส่งรอบใหม่แล้ว
export async function submitDocument(id) {
  const { data: doc, error: e0 } = await supabase.from('council_documents').select('origin').eq('id', id).single()
  if (e0) throw e0
  const nextStatus = doc.origin === 'council' ? 'pending_advisor' : 'pending_dept_head'
  const { error } = await supabase.from('council_documents').update({
    status: nextStatus, updated_at: new Date().toISOString(),
    last_rejected_stage: null, last_rejected_by_teacher_id: null, last_rejected_at: null, last_rejection_comment: null,
  }).eq('id', id)
  if (error) throw error
}

// ไม่อนุมัติที่ขั้นไหนก็ตาม → กลับไปเป็นร่างเสมอ (ตามที่ผู้ใช้ตัดสินใจ ไม่มีสถานะ "ถูกปฏิเสธถาวร")
async function decideDocumentStage({ id, approve, teacherId, comment, stage, decidedCol, decidedAtCol, commentCol, signatureCol, signatureUrl, nextStatus }) {
  const now = new Date().toISOString()
  if (approve) {
    const payload = { status: nextStatus, updated_at: now, [decidedCol]: teacherId, [decidedAtCol]: now, [commentCol]: comment || null }
    if (signatureCol) payload[signatureCol] = signatureUrl || null
    const { error } = await supabase.from('council_documents').update(payload).eq('id', id)
    if (error) throw error
  } else {
    const { error } = await supabase.from('council_documents').update({
      status: 'draft', updated_at: now, last_rejected_stage: stage,
      last_rejected_by_teacher_id: teacherId, last_rejected_at: now, last_rejection_comment: comment,
    }).eq('id', id)
    if (error) throw error
  }
}

export async function decideAsAdvisor({ id, approve, teacherId, comment }) {
  return decideDocumentStage({
    id, approve, teacherId, comment, stage: 'advisor',
    decidedCol: 'advisor_decided_by_teacher_id', decidedAtCol: 'advisor_decided_at', commentCol: 'advisor_comment',
    nextStatus: 'pending_dept_head',
  })
}

export async function decideAsDeptHead({ id, approve, teacherId, comment, signatureUrl }) {
  return decideDocumentStage({
    id, approve, teacherId, comment, stage: 'dept_head',
    decidedCol: 'dept_head_decided_by_teacher_id', decidedAtCol: 'dept_head_decided_at', commentCol: 'dept_head_comment',
    signatureCol: 'dept_head_signature_url', signatureUrl, nextStatus: 'pending_director',
  })
}

export async function decideAsDirector({ id, approve, teacherId, comment, signatureUrl }) {
  return decideDocumentStage({
    id, approve, teacherId, comment, stage: 'director',
    decidedCol: 'director_decided_by_teacher_id', decidedAtCol: 'director_decided_at', commentCol: 'director_comment',
    signatureCol: 'director_signature_url', signatureUrl, nextStatus: 'approved',
  })
}

// ─── มอบสิทธิ์บทบาทครู (แอดมิน) — สเปคข้อ 8.19 + ตำแหน่งใหม่ 2 ตำแหน่งที่ผู้ใช้ขอเพิ่ม
// (หัวหน้าฝ่ายกิจการนักเรียน/ผู้อำนวยการ) — การ์เนราไลซ์เป็นฟังก์ชันเดียวรับ position value
// แทนคัดลอก 3 ชุด เขียนเฉพาะคอลัมน์ positions[] เสมอ ห้ามแตะคอลัมน์ position (เดี่ยว) เด็ดขาด
// เพราะมี check constraint teachers_position_check จำกัดค่าที่ยอมรับไว้ตายตัว (dept_head/
// registrar_*/academic_*) ไม่มีตำแหน่งสภาทั้ง 3 อยู่ในนั้น — เขียนผิดคอลัมน์จะชน constraint ทันที
export async function getTeachersByPosition(positionValue) {
  const { data, error } = await supabase.from('teachers')
    .select('id, full_name, teacher_code, image_url, signature_url, category')
    .contains('positions', [positionValue])
    .order('full_name')
  if (error) throw error
  return data ?? []
}

export async function addTeacherPosition(teacherId, positionValue) {
  const { data: t, error: e0 } = await supabase.from('teachers').select('positions').eq('id', teacherId).single()
  if (e0) throw e0
  const positions = Array.from(new Set([...(t.positions ?? []), positionValue]))
  const { error } = await supabase.from('teachers').update({ positions }).eq('id', teacherId)
  if (error) throw error
}

export async function removeTeacherPosition(teacherId, positionValue) {
  const { data: t, error: e0 } = await supabase.from('teachers').select('positions').eq('id', teacherId).single()
  if (e0) throw e0
  const positions = (t.positions ?? []).filter(p => p !== positionValue)
  const { error } = await supabase.from('teachers').update({ positions }).eq('id', teacherId)
  if (error) throw error
}

// ─── ฝ่ายที่ครูที่ปรึกษาสภาแต่ละคนรับผิดชอบ (many-to-many กับ council_positions) ──────────
export async function getAdvisorPositions(teacherId) {
  const { data, error } = await supabase.from('council_advisor_positions')
    .select('position_id').eq('teacher_id', teacherId)
  if (error) throw error
  return (data ?? []).map(r => r.position_id)
}

export async function setAdvisorPositions(teacherId, positionIds) {
  const { error: e1 } = await supabase.from('council_advisor_positions').delete().eq('teacher_id', teacherId)
  if (e1) throw e1
  if (positionIds.length) {
    const { error: e2 } = await supabase.from('council_advisor_positions')
      .insert(positionIds.map(positionId => ({ teacher_id: teacherId, position_id: positionId })))
    if (e2) throw e2
  }
}

// คืนรายชื่อครูที่ปรึกษาที่ดูแลตำแหน่งนี้ (ใช้ตอนหาคิวว่าใครต้องรับรองเอกสารของฝ่ายไหน)
export async function getAdvisorsForPosition(positionId) {
  const { data, error } = await supabase.from('council_advisor_positions')
    .select('teacher_id').eq('position_id', positionId)
  if (error) throw error
  return (data ?? []).map(r => r.teacher_id)
}

// ทั้งหมดในตารางเดียว (ไม่กรองรายครู) — ใช้ทำสรุป "ครูที่ปรึกษาคนไหนดูแลฝ่ายไหนบ้าง"
// ในหน้าภาพรวมผู้บริหาร กันเรียก getAdvisorPositions ทีละครู (N+1)
export async function getAllAdvisorPositions() {
  const { data, error } = await supabase.from('council_advisor_positions').select('teacher_id, position_id')
  if (error) throw error
  return data ?? []
}

// ─── ลายเซ็น/รูปประจำตัวของตัวเอง — ครูที่ปรึกษาสภา/หัวหน้าฝ่ายฯ/ผู้อำนวยการตั้งเองได้
// (แอดมินตั้งแทนให้ได้ด้วย ใช้ฟังก์ชันเดียวกันนี้เพราะ RLS teachers_admin ครอบคลุมอยู่แล้ว) ──
export async function updateMySignature(teacherId, signatureUrl) {
  const { error } = await supabase.from('teachers').update({ signature_url: signatureUrl }).eq('id', teacherId)
  if (error) throw error
}

export async function updateMyPhoto(teacherId, imageUrl) {
  const { error } = await supabase.from('teachers').update({ image_url: imageUrl }).eq('id', teacherId)
  if (error) throw error
}

// ─── กิจกรรม YLA — วงจรปฏิบัติจริง: กิจกรรม/ผู้เข้าร่วม/เช็กชื่อ/ประเมิน/ผล ───
const DEFAULT_YLA_CRITERIA = [
  ['ภาวะผู้นำและความคิดริเริ่ม', 20],
  ['การทำงานเป็นทีม', 20],
  ['การสื่อสาร', 20],
  ['การวางแผนและแก้ปัญหา', 20],
  ['ความรับผิดชอบและจริยธรรม', 20],
]

export async function getCouncilYlaEvents(academicYear, termId) {
  let q = supabase.from('council_yla_events')
    .select('id, term_id, academic_year, event_code, title, description, status, start_date, end_date, location, capacity, checkin_enabled, checkin_opens_at, checkin_closes_at, checkin_latitude, checkin_longitude, checkin_radius_meters, roster_title, roster_subtitle, roster_logo_url, roster_font_size, roster_font_family, roster_title_font_family, roster_title_weight, roster_row_height, roster_page_size, roster_columns, created_by_teacher_id, created_at, updated_at')
  if (academicYear) q = q.eq('academic_year', academicYear)
  if (termId) q = q.eq('term_id', termId)
  const { data, error } = await q.order('start_date', { ascending: false }).order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function createCouncilYlaEvent({ academicYear, termId, title, description, startDate, endDate, location, capacity, createdByTeacherId }) {
  const { data: event, error } = await supabase.from('council_yla_events').insert({
    academic_year: academicYear,
    term_id: termId,
    event_code: 'YLA',
    title,
    description: description || null,
    status: 'draft',
    start_date: startDate || null,
    end_date: endDate || null,
    location: location || null,
    capacity: capacity || null,
    created_by_teacher_id: createdByTeacherId || null,
  }).select().single()
  if (error) throw error

  const { error: criteriaError } = await supabase.from('council_yla_criteria').insert(
    DEFAULT_YLA_CRITERIA.map(([name, weight], sortOrder) => ({ event_id: event.id, name, weight, sort_order: sortOrder }))
  )
  if (criteriaError) throw criteriaError
  return event
}

export async function updateCouncilYlaEventStatus(eventId, status) {
  const { error } = await supabase.from('council_yla_events')
    .update({ status, updated_at: new Date().toISOString() }).eq('id', eventId)
  if (error) throw error
}

export async function updateCouncilYlaEventDetails(eventId, { title, description, startDate, endDate, location, capacity, checkinEnabled, checkinOpensAt, checkinClosesAt, checkinLatitude, checkinLongitude, checkinRadiusMeters }) {
  const { error } = await supabase.from('council_yla_events').update({
    title: title.trim(), description: description?.trim() || null,
    start_date: startDate || null, end_date: endDate || null,
    location: location?.trim() || null, capacity: capacity || null,
    checkin_enabled: !!checkinEnabled,
    checkin_opens_at: checkinOpensAt || null,
    checkin_closes_at: checkinClosesAt || null,
    checkin_latitude: checkinLatitude === '' || checkinLatitude == null ? null : Number(checkinLatitude),
    checkin_longitude: checkinLongitude === '' || checkinLongitude == null ? null : Number(checkinLongitude),
    checkin_radius_meters: Number(checkinRadiusMeters) || 100,
    updated_at: new Date().toISOString(),
  }).eq('id', eventId)
  if (error) throw error
}

export async function updateCouncilYlaRosterSettings(eventId, { rosterTitle, rosterSubtitle, rosterLogoUrl, rosterFontSize, rosterFontFamily, rosterTitleFontFamily, rosterTitleWeight, rosterRowHeight, rosterPageSize, rosterColumns }) {
  const fontFamilies = new Set(['tahoma', 'sarabun', 'noto_sans_thai', 'arial', 'th_sarabun_new'])
  const titleWeight = [400, 500, 600, 700, 800, 900].includes(Number(rosterTitleWeight)) ? Number(rosterTitleWeight) : 700
  const { error } = await supabase.from('council_yla_events').update({
    roster_title: rosterTitle?.trim() || null,
    roster_subtitle: rosterSubtitle?.trim() || null,
    roster_logo_url: rosterLogoUrl?.trim() || null,
    roster_font_size: Math.min(18, Math.max(1, Number(rosterFontSize) || 14)),
    roster_font_family: fontFamilies.has(rosterFontFamily) ? rosterFontFamily : 'tahoma',
    roster_title_font_family: fontFamilies.has(rosterTitleFontFamily) ? rosterTitleFontFamily : 'tahoma',
    roster_title_weight: titleWeight,
    roster_row_height: Math.min(90, Math.max(24, Number(rosterRowHeight) || 34)),
    roster_page_size: rosterPageSize === 'landscape' ? 'landscape' : 'portrait',
    roster_columns: Array.isArray(rosterColumns) ? rosterColumns : undefined,
    updated_at: new Date().toISOString(),
  }).eq('id', eventId)
  if (error) throw error
}

export async function uploadCouncilYlaRosterLogo(file) {
  if (!(file instanceof File) || !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
    throw new Error('เลือกไฟล์โลโก้ PNG, JPG หรือ WebP')
  }
  if (file.size > 3 * 1024 * 1024) throw new Error('ไฟล์โลโก้ต้องมีขนาดไม่เกิน 3 MB')
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) throw authError || new Error('กรุณาเข้าสู่ระบบใหม่')
  const ext = file.type === 'image/jpeg' ? 'jpg' : file.type === 'image/webp' ? 'webp' : 'png'
  const path = `roster-logos/${user.id}/${crypto.randomUUID()}.${ext}`
  const { error } = await supabase.storage.from('council-election-assets').upload(path, file, {
    contentType: file.type, cacheControl: '3600', upsert: false,
  })
  if (error) throw error
  return supabase.storage.from('council-election-assets').getPublicUrl(path).data.publicUrl
}

export async function removeCouncilYlaParticipant(participantId) {
  const { error } = await supabase.rpc('remove_council_yla_participant', {
    p_participant_id: participantId,
  })
  if (error) throw error
}

export async function getCouncilYlaEventDetail(eventId) {
  const [participants, attendance, criteria, scores, results] = await Promise.all([
    supabase.from('council_yla_participants')
      .select('id, event_id, student_id, application_id, status, registered_at, updated_at, students(id, full_name, student_code, main_room, gender, image_url, photo_url, profile_id)')
      .eq('event_id', eventId).order('registered_at'),
    supabase.from('council_yla_attendance')
      .select('id, event_id, student_id, session_label, attendance_state, checked_in_at, note, recorded_by_teacher_id, checkin_latitude, checkin_longitude, checkin_accuracy_m, checkin_source, updated_at')
      .eq('event_id', eventId).order('session_label').order('student_id'),
    supabase.from('council_yla_criteria')
      .select('id, event_id, name, weight, sort_order, is_active').eq('event_id', eventId).eq('is_active', true).order('sort_order'),
    supabase.from('council_yla_scores')
      .select('id, event_id, student_id, criterion_id, score, comment, scored_by_teacher_id, updated_at').eq('event_id', eventId),
    supabase.from('council_yla_results')
      .select('id, event_id, student_id, total_score, strengths, areas_to_develop, recommended_position, recommended_division, final_result, finalized_by_teacher_id, finalized_at, updated_at').eq('event_id', eventId),
  ])
  for (const result of [participants, attendance, criteria, scores, results]) if (result.error) throw result.error
  return {
    participants: participants.data ?? [],
    attendance: attendance.data ?? [],
    criteria: criteria.data ?? [],
    scores: scores.data ?? [],
    results: results.data ?? [],
  }
}

export async function addCouncilYlaParticipant({ eventId, studentId, applicationId }) {
  const { error } = await supabase.from('council_yla_participants').insert({
    event_id: eventId, student_id: studentId, application_id: applicationId || null, status: 'registered',
  })
  if (error) throw error
}

export async function addCouncilYlaParticipants({ eventId, participants }) {
  if (!participants?.length) return 0
  const rows = participants.map(({ studentId, applicationId }) => ({
    event_id: eventId, student_id: studentId, application_id: applicationId || null, status: 'registered',
  }))
  const { data, error } = await supabase.from('council_yla_participants')
    .upsert(rows, { onConflict: 'event_id,student_id', ignoreDuplicates: true }).select('id')
  if (error) throw error
  return data?.length ?? 0
}

export async function updateCouncilYlaParticipantStatus(participantId, status) {
  const { error } = await supabase.from('council_yla_participants')
    .update({ status, updated_at: new Date().toISOString() }).eq('id', participantId)
  if (error) throw error
}

export async function saveCouncilYlaAttendance({ eventId, studentId, sessionLabel, attendanceState, note, recordedByTeacherId }) {
  const { error } = await supabase.from('council_yla_attendance').upsert({
    event_id: eventId,
    student_id: studentId,
    session_label: sessionLabel || 'กิจกรรมหลัก',
    attendance_state: attendanceState,
    checked_in_at: attendanceState === 'present' || attendanceState === 'late' ? new Date().toISOString() : null,
    note: note || null,
    recorded_by_teacher_id: recordedByTeacherId || null,
    updated_at: new Date().toISOString(),
  }, { onConflict: 'event_id,student_id,session_label' })
  if (error) throw error
}

export async function checkInCouncilYlaEvent({ eventId, studentId, latitude, longitude, accuracy }) {
  const { error } = await supabase.from('council_yla_attendance').insert({
    event_id: Number(eventId),
    student_id: Number(studentId),
    session_label: 'เช็คอินกิจกรรม',
    attendance_state: 'present',
    checkin_latitude: Number(latitude),
    checkin_longitude: Number(longitude),
    checkin_accuracy_m: Number(accuracy),
    checkin_source: 'gps',
  })
  if (error) throw error
}

export async function saveCouncilYlaScores({ eventId, studentId, scores, scoredByTeacherId }) {
  const rows = Object.entries(scores).map(([criterionId, value]) => ({
    event_id: eventId,
    student_id: studentId,
    criterion_id: Number(criterionId),
    score: Number(value) || 0,
    scored_by_teacher_id: scoredByTeacherId || null,
    updated_at: new Date().toISOString(),
  }))
  if (!rows.length) return
  const { error } = await supabase.from('council_yla_scores').upsert(rows, { onConflict: 'event_id,student_id,criterion_id' })
  if (error) throw error
}

export async function saveCouncilYlaResult({ eventId, studentId, totalScore, strengths, areasToDevelop, recommendedPosition, recommendedDivision, finalResult, finalizedByTeacherId }) {
  const finalised = finalResult && finalResult !== 'pending'
  const { error } = await supabase.from('council_yla_results').upsert({
    event_id: eventId,
    student_id: studentId,
    total_score: totalScore == null || totalScore === '' ? null : Number(totalScore),
    strengths: strengths || null,
    areas_to_develop: areasToDevelop || null,
    recommended_position: recommendedPosition || null,
    recommended_division: recommendedDivision || null,
    final_result: finalResult || 'pending',
    finalized_by_teacher_id: finalised ? (finalizedByTeacherId || null) : null,
    finalized_at: finalised ? new Date().toISOString() : null,
    updated_at: new Date().toISOString(),
  }, { onConflict: 'event_id,student_id' })
  if (error) throw error
}
