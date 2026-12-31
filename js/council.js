import { supabase } from './supabase.js'
import { blockPullToRefresh } from './anti-pull-refresh.js'
import { showToast, getFriendlyErrorMessage } from './ui.js'
import { createAIPromptCopyGate } from './ai-prompt-gate.js'
import { getMyStudentProfile } from './student-api.js'
import { getMyTeacherProfile, getMyHomeroomRooms, getTeachers, getSystemConfig } from './api.js'
import { uploadCouncilApplicationPhoto, uploadCouncilTeacherSignature, uploadCouncilTeacherPhoto, uploadCouncilCertificate, uploadCertificateTemplateImage } from './storage.js'
import { openCouncilCheckinScanner } from './council-checkin-scanner.js'
import { openStudentAttendanceQrScanner } from './student-council-qr-scanner.js?v=10.22.1299'
import { CERT_PRESET_LABELS, defaultLayoutFor, openCertificatePrint as openCentralCertificatePrint } from './certificate-engine.js'
import { openCertificateLayoutEditor } from './certificate-editor.js'
import { openHtmlPrintOverlay } from './print-overlay.js'
import { renderCouncilRegulationView, wireCouncilRegulationEvents } from './council-regulation.js'
import { renderCouncilResourceCenter, wireCouncilResourceEvents } from './council-resource-center.js'
import {
  councilIcon,
  computeMandatoryAttendanceSummary,
  computeMySavingsSummary,
  renderMemberHubHome,
  renderMemberSavingsView,
  renderMemberSummaryDetailView,
} from './council-member-hub.js'
import {
  PREVIEW_ROLE_PRESETS,
  buildPreviewState,
  renderRolePreviewBanner,
  openRolePreviewPickerModal,
} from './council-role-preview.js'
import {
  STAFF_NAV_GROUPS,
  filterNavItemsByQuery,
  computeStaffActionQueues,
  renderStaffCommandCenter,
  renderStaffElectionHubTabs,
  renderStaffResourceHubTabs,
} from './council-staff-hub.js'
import {
  getCertificateTemplates, createCertificateTemplate, deleteCertificateTemplate, updateCertificateTemplateLayout,
  issueCertificate as issueCentralCertificate, getCertificatesBySource,
} from './certificates-api.js'
import QRCode from 'qrcode'
import {
  getCouncilConfig, updateCouncilConfig, getCouncilTerms, createCouncilTerm, previewCouncilTermActivation, activateCouncilTerm,
  getCouncilRosterTemplates, saveCouncilRosterTemplate, deleteCouncilRosterTemplate,
  getCouncilDailyDutyCalendar, saveCouncilDailyDutyAttendance,
  getMyCouncilDailyDutyOverview,
  createCouncilDailyDutyQr, getCouncilDailyDutyQrScans,
  createCouncilActivityQr, getCouncilActivityQrScans,
  getCouncilSavingsOverview, recordCouncilSavingsDeposit, reverseCouncilSavingsDeposit,
  getCouncilPositions, getCouncilMembers, getCouncilOfficerAssignments, assignCouncilOfficer,
  setMemberCanManageAttendance,
  createCouncilPosition, updateCouncilPosition, deleteCouncilPosition,
  getCouncilElectionConfigs, getMyCouncilApplications, getMyCouncilMembership,
  submitCouncilApplication, getPendingEndorsements, getEndorsementPhrases,
  addEndorsementPhrase, removeEndorsementPhrase,
  confirmApplicationEndorsement, declineApplicationEndorsement,
  getPendingPeerEndorsements, submitPeerEndorsement, updateRequestedPeerEndorser,
  getCouncilApplicationsForAdmin, scheduleCouncilInterview, saveCouncilInterviewScore,
  deleteCouncilApplication,
  promoteToCandidate, appointMember, ensureElectionConfig, updateElectionWindow, updateElectionCampaignSettings,
  getCandidatesForElection, getCandidatesForElectionAdmin, addDesignateCouncilCandidate, updateCouncilCandidateAdmin,
  publishElectionResults, updateCandidateProfile, getEligibleVoterCount, getVoteTally,
  getMyCouncilCampaign, saveMyCouncilCampaign, uploadCouncilCampaignVideo,
  getCouncilCampaignReviews, reviewCouncilCampaign,
  getCouncilActivities, createActivity, updateActivityDetails, updateActivityStatus, updateActivityOwnership,
  getActivityAttendance, getActivityAttendanceDetailed, getCouncilActivityAttendanceForActivities, checkInAttendance, undoCheckInAttendance,
  getCertificateRule, upsertCertificateRule,
  getActivityCertificateOverrides, setCertificateOverride,
  getCouncilAnnouncements, postAnnouncement, getMyAnnouncementAcks, ackAnnouncement,
  getAnnouncementAckCounts, getTotalActiveStudentCount,
  getOpenPositionsForNomination, getNomineesForTeamProposal, proposeNomination, getPendingNominations, decideNomination,
  submitCouncilTeamProposal, getCouncilTeamProposals, decideCouncilTeamProposal,
  getMyRoutines, getRoutineLogsForWeek, addRoutine, removeRoutine, toggleRoutineLog,
  getMyAssignments, getAssignmentsForGender, createAssignment, updateAssignmentStatus, deleteAssignment,
  getEvaluationCriteria, addCriterion, removeCriterion, getCouncilEvaluations, saveEvaluation, issueCertificate,
  getInterviewCriteria, addInterviewCriterion, removeInterviewCriterion,
  getCouncilYlaEvents, createCouncilYlaEvent, updateCouncilYlaEventStatus, updateCouncilYlaEventDetails, updateCouncilYlaRosterSettings, getCouncilYlaEventDetail, uploadCouncilYlaRosterLogo,
  addCouncilYlaParticipant, addCouncilYlaParticipants, updateCouncilYlaParticipantStatus, removeCouncilYlaParticipant, saveCouncilYlaAttendance, checkInCouncilYlaEvent,
  saveCouncilYlaScores, saveCouncilYlaResult,
  getCouncilDocuments, createDocument, updateDocumentDraft, createDocumentRevision, submitDocument,
  decideAsAdvisor, decideAsDeptHead, decideAsDirector,
  getTeachersByPosition, addTeacherPosition, removeTeacherPosition,
  getAdvisorPositions, setAdvisorPositions, getAllAdvisorPositions,
  updateMySignature, updateMyPhoto,
  searchStudentsForCouncil, addCouncilMemberManual, updateCouncilMember, removeCouncilMember,
  setMemberCanCreateActivities, getMyActivityAttendanceSummary,
} from './council-api.js'

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const content = document.getElementById('council-content')

const GENDER_LABEL = { M: 'ชาย', W: 'หญิง' }
const UNASSIGNED_POSITION_NAME = 'ยังไม่ระบุฝ่าย'

// ค่าจริงของ students.gender ปนกัน 'ชาย'/'หญิง'/'M' อยู่ (data inconsistency) — ต้อง
// normalize เป็น 'M'/'W' มาตรฐานของโมดูลนี้เองเสมอ ห้ามเทียบ === 'ชาย' หรือ === 'M' เฉยๆ
const normalizeGender = raw => {
  if (raw === 'ชาย' || raw === 'M') return 'M'
  if (raw === 'หญิง' || raw === 'W') return 'W'
  return null
}

// รูปนักเรียน — สี่เหลี่ยมขอบมนแนวตั้ง + border/shadow (ห้ามวงกลม) ตาม pattern เดิมของระบบ
// precedent: js/sports-portals.js:923
const studentPhoto = (s, size = 'w-10 h-12') =>
  (s?.image_url || s?.photo_url)
    ? `<img src="${esc(s.image_url || s.photo_url)}" class="${size} rounded-[10px] object-cover border border-[var(--line)] shadow-[0_1px_3px_rgba(0,0,0,0.25)] bg-[var(--bg-2)] flex-shrink-0">`
    : `<div class="${size} rounded-[10px] bg-[var(--primary-soft)] text-[var(--primary-70)] grid place-items-center font-bold flex-shrink-0 border border-[var(--line)]">${esc((s?.full_name || '?').charAt(0))}</div>`

const APPLICATION_STATUS_LABEL = {
  pending: 'รอดำเนินการ', interview_scheduled: 'นัดสัมภาษณ์แล้ว', interviewed: 'สัมภาษณ์แล้ว',
  candidate: 'ผู้สมัครเลือกตั้ง', appointed: 'ได้รับแต่งตั้ง', rejected: 'ไม่ผ่าน',
}

let ctx = null
const initialRouteParams = new URLSearchParams(window.location.search)
const initialRouteView = initialRouteParams.get('view')
const hasExplicitViewRoute = Boolean(initialRouteView)
let activeView = initialRouteView || 'overview'
let lastRenderedView = activeView

function setActiveView(view, { preserveDetail = false, pushHistory = true } = {}) {
  const changed = view !== activeView
  activeView = view
  const url = new URL(window.location.href)
  url.searchParams.set('view', view)
  if (!preserveDetail) {
    url.searchParams.delete('clause')
    url.searchParams.delete('version')
  }
  if (pushHistory && changed) {
    window.history.pushState({ view }, '', url)
  } else {
    window.history.replaceState({ view }, '', url)
  }
}
// ─── สมัครสภานักเรียน — wizard 5 ขั้น (สเปคข้อ 8.2 + เกียรติบัตร/รางวัลขั้นต่ำ 5 รายการ) ──
let showApplyForm = false // true = กำลังแสดง wizard (แทนปุ่มเปิดฟอร์ม)
let applyStep = 1 // 1 เลือกตำแหน่ง / 2 เกรด+แรงจูงใจ / 3 รูปถ่าย / 4 วิดีโอแนะนำตัว / 5 เกียรติบัตร/รางวัล / 6 เลือกพี่สภารับรอง (มีเงื่อนไข)
let applyData = { positionId: '', gpaGeneral: '', gpaReligious: '', motivation: '', videoUrl: '', peerEndorserId: '' }
let applyPhotoFile = null
let applyPhotoPreviewUrl = null // object URL สำหรับพรีวิวรูปก่อนอัปโหลดจริง
const MIN_APPLY_CERTIFICATES = 5 // ค่า fallback ก่อนโหลด ctx.cfg เสร็จ/ก่อนแอดมินตั้งค่าเอง — ค่าจริงที่ใช้บังคับดู minApplyCertificates()
function minApplyCertificates() {
  return Number(ctx?.cfg?.council_min_certificates) || MIN_APPLY_CERTIFICATES
}
const DEFAULT_COUNCIL_ELIGIBLE_GRADES = 'ม.3,ม.4,ม.5'
function getEligibleCouncilGradeLevels() {
  return String(ctx?.cfg?.council_eligible_grade_levels || DEFAULT_COUNCIL_ELIGIBLE_GRADES)
    .split(/[,\n]/).map(s => s.trim()).filter(Boolean)
}
function isStudentEligibleByGrade(student) {
  const grade = studentGradeLevel(student)
  return !!grade && getEligibleCouncilGradeLevels().includes(grade)
}
function councilEligibilityMessage(student) {
  const levels = getEligibleCouncilGradeLevels().join(', ')
  const grade = studentGradeLevel(student)
  return grade
    ? `ไม่สามารถสมัครสภานักเรียนได้ การรับสมัครครั้งนี้เปิดสำหรับระดับ ${levels} เท่านั้น ระดับชั้นปัจจุบันของคุณ: ${grade}`
    : 'ไม่สามารถสมัครสภานักเรียนได้ ไม่พบระดับชั้นจากห้องสามัญหรือห้องศาสนา กรุณาติดต่อผู้ดูแลระบบ'
}
function newBlankCertificateSlots(n) {
  return Array.from({ length: n }, () => ({ file: null, title: '', previewUrl: null, isPdf: false }))
}
let applyCertificates = newBlankCertificateSlots(MIN_APPLY_CERTIFICATES) // { file, title, previewUrl, isPdf } — ต้องมี ≥ minApplyCertificates() รายการที่มีไฟล์+ชื่อครบถึงจะสมัครได้ (บังคับ ตามที่ผู้ใช้ยืนยัน, จำนวนขั้นต่ำแอดมินตั้งค่าเองได้)
let showApplyConfirm = false // ป๊อบอัพสรุปยืนยันก่อน insert จริง
let applyDraftPrompt = null // ร่างที่กู้คืนได้จาก localStorage (ยังไม่ได้ตัดสินใจกู้คืน/เริ่มใหม่) — null = ไม่มีหรือตัดสินใจแล้ว

function resetApplyWizard() {
  showApplyForm = false
  applyStep = 1
  applyData = { positionId: '', gpaGeneral: '', gpaReligious: '', motivation: '', videoUrl: '', peerEndorserId: '' }
  applyPhotoFile = null
  if (applyPhotoPreviewUrl) URL.revokeObjectURL(applyPhotoPreviewUrl)
  applyPhotoPreviewUrl = null
  applyCertificates.forEach(c => { if (c.previewUrl) URL.revokeObjectURL(c.previewUrl) })
  applyCertificates = newBlankCertificateSlots(minApplyCertificates())
  showApplyConfirm = false
}

// ─── บันทึกร่างวิซาร์ดสมัครลง localStorage — กันข้อมูลหายตอนรีเฟรช/ปิดแท็บโดยไม่ตั้งใจ
// (เก็บได้แค่ข้อความ ไม่เก็บไฟล์รูป/เกียรติบัตรเพราะเบราว์เซอร์ persist File ข้ามหน้าไม่ได้) ──
function applyDraftKey() {
  return ctx?.student ? `council_apply_draft_${ctx.student.id}` : null
}
function saveApplyDraft() {
  const key = applyDraftKey()
  if (!key) return
  try {
    localStorage.setItem(key, JSON.stringify({
      step: applyStep, data: applyData,
      certTitles: applyCertificates.map(c => c.title),
      savedAt: Date.now(),
    }))
  } catch { /* localStorage เต็ม/ถูกปิด — ไม่ใช่ฟีเจอร์คอขาดบาดตาย ปล่อยผ่านเงียบๆ */ }
}
function loadApplyDraft() {
  const key = applyDraftKey()
  if (!key) return null
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}
function clearApplyDraft() {
  const key = applyDraftKey()
  if (key) localStorage.removeItem(key)
}

// "สมัคร" กับ "เลือกตั้ง" ไม่ใช่แท็บถาวรในเมนูหลัก (นั่นมีไว้สำหรับ "ดูภาพรวมสภานักเรียน"
// เท่านั้น) — ทั้งคู่เป็นปุ่มเข้าใช้งานบนหน้าภาพรวม กดแล้วเปิดเป็นโฟลว์เต็มจอที่มีแท็บย่อย
// ของตัวเอง แยกกันชัดเจนจากการเนวิเกตหลัก (ตัดสินใจแล้ว 2026-08-14)
let fullscreenFlow = null // null | 'apply' | 'election'
let flowSubtab = null

// สถานะที่โหลดแบบ lazy ตอนเปิดหน้าจอนั้นๆ ครั้งแรก (ไม่ต้องโหลดทุกอย่างตั้งแต่ init)
let adminApps = null // null = ยังไม่โหลด, [] = โหลดแล้วแต่ไม่มีข้อมูล
let adminAppDetailId = null // id ของใบสมัครที่กำลังเปิดดูแบบเต็ม (ป๊อบอัพ) — null = ปิดอยู่
let councilDeleteApplicationId = null
let myAppDetailId = null // id ของใบสมัครของตัวเองที่นักเรียนกำลังเปิดดูแบบเต็ม (ป๊อบอัพ) — null = ปิดอยู่
let appsFilter = 'all' // ฟิลเตอร์สถานะในหน้า "จัดการใบสมัคร" (สเปคข้อ 8.4)
let appsGenderTab = 'M' // แถบสลับชาย/หญิงในหน้า "จัดการใบสมัคร" — เพิ่มตามที่ผู้ใช้ขอ 2026-08-23
let appsGradeFilter = '' // '' = ทุกระดับชั้น
let appsPositionFilter = '' // '' = ทุกฝ่าย — ตั้งค่าแล้วจะสลับจากมุมมอง "จัดกลุ่มตามฝ่าย" เป็นรายการเรียบ
let appsAdvisorEndorseFilter = '' // '' | 'yes' | 'no'
let appsPeerEndorseFilter = '' // '' | 'yes' | 'no'
let interviewGenderTab = 'M'
let interviewFilter = 'all'
let interviewSearch = ''
let appointmentGenderTab = 'M'
let appointmentFilter = 'ready'
let appointmentSearch = ''
let ivTeachers = null // null = ยังไม่โหลด — รายชื่อครูสำหรับเลือกเป็นกรรมการสัมภาษณ์ (ใช้ร่วมกับหน้ามอบสิทธิ์ด้วย)
let councilAdvisors = null // null = ยังไม่โหลด — ทำเนียบครูที่ปรึกษาสภานักเรียน (หน้า "มอบสิทธิ์")
let execAdvisorPositions = null // null = ยังไม่โหลด — [{teacher_id, position_id}] ทั้งหมด ใช้จับคู่ครูที่ปรึกษากับฝ่ายที่ดูแลในหน้า "ภาพรวม" ผู้บริหาร
const candidatesByGender = {} // { M: [...], W: [...] }
let candidateProfileOpen = null // { gender, id } — การ์ดผู้สมัครที่กำลังเปิดดูโปรไฟล์เต็ม (สเปคข้อ 8.11)
let candidateEditMode = false // สลับเป็นฟอร์มแก้ไขโปรไฟล์ผู้สมัคร (เฉพาะแอดมิน/ครูที่ปรึกษาสภา)
const electionResults = {} // { M: { tally, eligible }, W: {...} } — ผลนับคะแนนหลังประกาศผล (สเปคข้อ 8.13)
let electionYear = null // ปีการศึกษาปัจจุบันที่ resolve แล้ว (จาก ctx.cfg.academicYear)
let councilTerms = []
let selectedCouncilTermId = null
const selectedCouncilTerm = () => councilTerms.find(t => String(t.id) === String(selectedCouncilTermId)) ?? null
const termIsEditable = () => ['active', 'upcoming'].includes(selectedCouncilTerm()?.status)
const adminCandidatesByGender = { M: null, W: null }
const campaignReviewsByGender = { M: null, W: null }
let candidateAdminGender = 'M'
let myCouncilCampaign = null
let campaignVideoBusy = false
let activities = null // null = ยังไม่โหลด
let councilSavingsSnapshot = null
let councilSavingsLoading = false
let councilSavingsTermId = null
let councilSavingsLoadError = false
let councilSavingsSearch = ''
let councilSavingsMemberSearch = ''
let councilSavingsSelectedMemberId = null
let councilSavingsBusy = false
let myDailyDutyOverview = null // { unavailable, membership_id, records } | null
let memberHubLoading = false
let memberHubLoadedTermId = null
let staffHubLoading = false
let staffHubLoadedTermId = null
let navSearchQuery = ''
const desktopExpandedGroups = new Set(['main', 'operations', 'mywork'])
let realCtx = null
let previewRoleKey = null
let previewBackup = null
let councilOfficerModalRole = null
const attendanceByActivity = {} // { [activityId]: Set<studentId> }
let ylaEvents = null
let ylaEventsLoading = false
let ylaSelectedEventId = null
let ylaDetail = null
let ylaDetailLoadingId = null
let ylaParticipantGenderTab = 'M'
let ylaAttendanceModalState = null
let ylaShowEventForm = false
let ylaEditingEventId = null
let ylaAdminAppsLoading = false
let certTemplates = null // null = ยังไม่โหลด — เทมเพลตเกียรติบัตร (ใช้ร่วมกันทุกกิจกรรม)
let certManageActivityId = null // id กิจกรรมที่กำลังเปิดแผงจัดการเกียรติบัตรอยู่ — null = ปิดอยู่
const certRuleByActivity = {} // { [activityId]: rule row | null }
const certOverridesByActivity = {} // { [activityId]: [{student_id, override_decision, comment, ...}] } — เฉพาะ decision override (ระบบกลางแยกออกไปแล้ว)
const certIssuedByActivity = {} // { [activityId]: { [studentId]: centralCertRow } } — ใบที่ออกจริงจากระบบกลาง (source_system='council_activity')
const certAttendanceDetailByActivity = {} // { [activityId]: [{student_id, checked_in_at, students:{...}}] }
let announcements = null // null = ยังไม่โหลด
let myAcks = null // Set<announcementId> — เฉพาะนักเรียนที่ล็อกอินอยู่
let annAckCounts = null // { [announcementId]: N } — สเปคข้อ 8.10 "รับทราบแล้ว N จาก M คน"
let annAudienceSizes = null // { all, M, W } — ตัวหาร M ตามขอบเขตผู้รับของแต่ละประกาศ
let annFilter = 'all'
let showAnnForm = false

// ─── หน้าตั้งค่า (Phase 2, สเปคข้อ 8.18) — เห็นเฉพาะ isAdmin/isCouncilAdvisor ────────────
let settingsTab = 'general'
let interviewCriteria = null // null = ยังไม่โหลด
let endorsementPhrasesAdmin = null // null = ยังไม่โหลด (แยกจาก ctx.endorsementPhrases ที่ใช้ในหน้ารับรอง)

const SETTINGS_TABS = [
  { id: 'general', label: 'ทั่วไป' },
  { id: 'positions', label: 'ตำแหน่ง' },
  { id: 'criteria', label: 'เกณฑ์และข้อความ' },
  { id: 'modules', label: 'โมดูล' },
]

const MODULE_LABELS = {
  candidates: 'ว่าที่ประธาน / ผลเลือกตั้ง', news: 'ประกาศ', interview: 'ตารางสัมภาษณ์',
  appoint: 'แต่งตั้งตรง', chairteam: 'เสนอคณะทำงาน', chairtasks: 'มอบหมายงาน',
  evaluate: 'ประเมินการปฏิบัติหน้าที่', certissue: 'ออกเกียรติบัตร', docs: 'เอกสารโครงการ',
  perms: 'มอบสิทธิ์ครู (ยังไม่สร้างหน้า)',
}

function getModulesConfig() {
  try { return { ...JSON.parse(ctx.cfg.council_modules || '{}') } } catch { return {} }
}

async function loadInterviewCriteria() {
  interviewCriteria = await getInterviewCriteria().catch(() => [])
  render()
}
async function loadEndorsementPhrasesAdmin() {
  endorsementPhrasesAdmin = await getEndorsementPhrases().catch(() => [])
  render()
}

const FLOW_DEFS = {
  apply: {
    title: '📝 สมัครสภานักเรียน',
    subtabs: [
      { id: 'new', label: 'สมัครตำแหน่งใหม่' },
      { id: 'mine', label: 'ใบสมัครของฉัน' },
    ],
  },
  election: {
    title: '🗳️ การเลือกตั้งประธานสภา',
    subtabs: [
      { id: 'status', label: 'สถานะการเลือกตั้ง' },
    ],
  },
}

async function init() {
  blockPullToRefresh()

  const { data: { session } } = await supabase.auth.getSession()
  if (!session) { window.location.replace('index.html'); return }

  const { data: profile } = await supabase.from('profiles').select('role, is_also_admin').eq('id', session.user.id).single()
  const role = profile?.role
  const isAdmin = role === 'admin' || profile?.is_also_admin === true

  // ปุ่ม "← กลับ ปพ.5 ออนไลน์" (มือถือ+เดสก์ท็อป) — พากลับพอร์ทัลของตัวเองตาม role
  const BACK_HREF = { student: 'student.html', teacher: 'teacher.html', admin: 'dashboard.html' }
  const backHref = BACK_HREF[role] || 'index.html'
  document.getElementById('council-back-btn-desktop').href = backHref
  document.getElementById('council-back-btn-mobile').href = backHref

  const [cfg, positions, terms] = await Promise.all([
    getCouncilConfig(), getCouncilPositions(), getCouncilTerms(),
  ])
  councilTerms = terms
  const requestedTermId = initialRouteParams.get('term')
  const defaultTerm = councilTerms.find(t => String(t.id) === requestedTermId)
    || councilTerms.find(t => t.status === 'active')
    || councilTerms.find(t => t.status === 'upcoming')
    || councilTerms[0]
  selectedCouncilTermId = defaultTerm?.id ?? null
  const electionYearForTerm = Number(defaultTerm?.academic_year || cfg.academicYear) || (new Date().getFullYear() + 543)
  const [members, elections, officers] = await Promise.all([
    getCouncilMembers(null, selectedCouncilTermId), getCouncilElectionConfigs(null, selectedCouncilTermId),
    getCouncilOfficerAssignments(selectedCouncilTermId).catch(() => []),
  ])
  applyBranding(cfg)

  // ดึงข้อมูลนักเรียนก่อน (ถ้า role เป็น student) เพราะต้องใช้ student_code เช็ครายชื่อทดสอบ
  let student = null, applications = [], membership = []
  if (role === 'student') {
    student = await getMyStudentProfile().catch(() => null)
    myCouncilCampaign = student ? await getMyCouncilCampaign().catch(() => null) : null
  }

  // ปิดการแสดงผลได้จากหน้าตั้งค่าแอดมิน — ปิดแล้วเข้าได้เฉพาะแอดมิน/ครูที่ได้รับมอบหมายเป็นแอดมิน
  // หรือนักเรียนที่รหัสอยู่ในรายชื่อทดสอบที่แอดมินตั้งไว้ (council_test_student_codes)
  const testCodes = (cfg.council_test_student_codes || '').split(/[\s,]+/).map(c => c.trim()).filter(Boolean)
  const isTestStudent = role === 'student' && !!student && testCodes.includes(student.student_code)
  if (cfg.council_visible_to_all === 'false' && !isAdmin && !isTestStudent) {
    setNavChromeVisible(false)
    content.innerHTML = `
      <div class="max-w-md mx-auto px-4 py-20 text-center text-[var(--muted-2)]">
        <p class="text-4xl mb-3">🔒</p>
        <p class="font-medium text-[var(--ink-2)]">ระบบสภานักเรียนปิดใช้งานชั่วคราว</p>
        <p class="text-xs mt-1">ติดต่อผู้ดูแลระบบ</p>
      </div>`
    return
  }

  if (role === 'student' && student) {
    ;[applications, membership] = await Promise.all([
      getMyCouncilApplications(student.id, selectedCouncilTermId).catch(() => []),
      getMyCouncilMembership(student.id, selectedCouncilTermId).catch(() => []),
    ])
  }

  // ครูที่ปรึกษาสามัญ — ดึงคิวใบสมัครของนักเรียนในห้องตัวเองที่ยังรอยืนยัน
  let teacher = null, homeroomMainRooms = [], pendingEndorsements = [], endorsementPhrases = [], advisorPositionIds = []
  if (role === 'teacher') {
    teacher = await getMyTeacherProfile(session.user.id).catch(() => null)
    if (teacher) {
      const isAssignedCouncilAdvisor = teacher.position === 'council_advisor' || (teacher.positions ?? []).includes('council_advisor')
      if (isAssignedCouncilAdvisor) advisorPositionIds = await getAdvisorPositions(teacher.id).catch(() => [])
      const homeroomRooms = await getMyHomeroomRooms(teacher.id).catch(() => [])
      homeroomMainRooms = homeroomRooms.filter(r => r.category === 'สามัญ').map(r => r.main_room)
      ;[pendingEndorsements, endorsementPhrases] = await Promise.all([
        getPendingEndorsements(homeroomMainRooms).catch(() => []),
        getEndorsementPhrases().catch(() => []),
      ])
    }
  }

  // ประธานสภา (chair) — นักเรียนที่ล็อกอินอยู่และมีสมาชิกภาพ active ในตำแหน่งที่ is_elected=true
  // ได้สิทธิ์จัดการกิจกรรม/ประกาศเท่าแอดมิน (RLS คุมไว้แล้ว ดู patch_council_phase3_activities_news.sql)
  const isChair = role === 'student' && membership.some(m => m.status === 'active' && m.council_positions?.is_elected)
  const attendanceManagerMembership = membership.find(m => m.status === 'active' && m.can_manage_attendance)
  const isAttendanceDelegate = role === 'student' && !!attendanceManagerMembership
  const isSavingsTreasurer = role === 'student' && membership.some(m =>
    m.status === 'active' && m.council_positions?.position_name === 'เหรัญญิก')
  // สิทธิ์สร้างกิจกรรม/การประชุมเองได้ทันที (ไม่ใช่แค่จัดการกิจกรรมที่มีอยู่แล้วผ่าน owner_member_id)
  // — ประธานสภาได้เสมอ + สมาชิกที่แอดมิน/ประธานมอบสิทธิ์ can_create_activities ไว้ล่วงหน้า
  // เพศของสภาที่ตัวเองเป็นประธานอยู่ — ใช้จำกัดขอบเขตตอนมอบสิทธิ์สร้างกิจกรรมให้สมาชิกคนอื่น
  // (ประธานสภาชาย มอบสิทธิ์ให้ได้เฉพาะสมาชิกสภาชายเท่านั้น ไม่ข้ามไปฝั่งหญิง)
  const chairGender = membership.find(m => m.status === 'active' && m.council_positions?.is_elected)?.council_positions?.gender ?? null

  // ครูที่ปรึกษาสภา — ตำแหน่ง (position) 'council_advisor' ที่แอดมินมอบให้จากหน้าตั้งค่าครูเดิม
  // (dashboard.html) เห็นเกือบทุกหน้าเหมือนแอดมิน ยกเว้นมอบสิทธิ์ — ต้องเช็คทั้ง teacher.position
  // (เดี่ยว) และ teacher.positions (array) เพราะข้อมูลจริงมีทั้งสองแบบปนกัน (ดู feedback_supervisor_position_rls_column)
  const isCouncilAdvisor = role === 'teacher' && !!teacher &&
    (teacher.position === 'council_advisor' || (teacher.positions ?? []).includes('council_advisor'))
  const canScanIbadatPrayer = hasIbadatPrayerScannerAccess({
    role, isAdmin, isCouncilAdvisor, advisorPositionIds, membership, positions,
  })
  // แอดมินและครูที่ปรึกษาสภาสร้างกิจกรรมได้เหมือนผู้ดูแล ส่วนสมาชิกนักเรียน
  // ต้องเป็นประธานหรือได้รับมอบสิทธิ์ can_create_activities ในสมาชิกภาพที่ active
  const canCreateActivities = isAdmin || isCouncilAdvisor || isChair ||
    membership.some(m => m.status === 'active' && m.can_create_activities)
  // หัวหน้าฝ่ายกิจการนักเรียน/ผู้อำนวยการ — ตำแหน่งใหม่ที่ผู้ใช้ขอเพิ่มสำหรับอนุมัติเอกสาร
  // โครงการ (2026-08-16) ตรวจแบบเดียวกับ isCouncilAdvisor ทุกจุด
  const isStudentAffairsHead = role === 'teacher' && !!teacher &&
    (teacher.position === 'student_affairs_head' || (teacher.positions ?? []).includes('student_affairs_head'))
  const isSchoolDirector = role === 'teacher' && !!teacher &&
    (teacher.position === 'school_director' || (teacher.positions ?? []).includes('school_director'))
  // ผู้บริหาร — บทบาทใหม่ทั้งระบบ (คนละอันกับ "regrade_executive" ที่ผูกกับระบบแก้ค้างเก่า
  // เท่านั้น) เห็นหน้า "ภาพรวม" (สรุปสภานักเรียนวาระปัจจุบัน+ใบสมัคร+รายนามครูที่ปรึกษา)
  // แบบอ่านอย่างเดียว ไม่มีสิทธิ์แก้ไข/อนุมัติอะไรในระบบสภาเลย ตรวจแบบเดียวกับตำแหน่งอื่นๆ
  const isExecutive = role === 'teacher' && !!teacher &&
    (teacher.position === 'executive' || (teacher.positions ?? []).includes('executive'))

  ctx = {
    role, isAdmin, isChair, isCouncilAdvisor, isSavingsTreasurer, isStudentAffairsHead, isSchoolDirector, isExecutive,
    canCreateActivities, chairGender, canScanIbadatPrayer, isAttendanceDelegate,
    attendanceManagerGender: chairGender ?? attendanceManagerMembership?.council_positions?.gender ?? null,
    student, applications, membership, positions, members, elections, officers, cfg,
    teacher, homeroomMainRooms, pendingEndorsements, endorsementPhrases, advisorPositionIds,
  }
  const memberCheckinButton = document.getElementById('council-member-checkin')
  const canMemberCheckIn = role === 'student' && !!student && membership.some(m => m.status === 'active')
  memberCheckinButton?.classList.toggle('hidden', !canMemberCheckIn)
  if (canMemberCheckIn) memberCheckinButton?.addEventListener('click', () => openCouncilHubQrScanner())
  realCtx = ctx
  const previewBtn = document.getElementById('council-role-preview-btn')
  if (previewBtn) {
    previewBtn.classList.toggle('hidden', !canUseRolePreview())
    previewBtn.addEventListener('click', () => openCouncilRolePreviewPicker())
  }
  electionYear = electionYearForTerm
  syncCouncilThemeSide()
  window.addEventListener('popstate', () => {
    const viewFromUrl = new URLSearchParams(window.location.search).get('view') || 'overview'
    if (viewFromUrl !== activeView) {
      activeView = viewFromUrl
      mobileSheetGroup = null
      render()
    }
  })
  if (role === 'teacher' && pendingEndorsements.length && !hasExplicitViewRoute) setActiveView('endorse', { pushHistory: false })
  render()
}

function isActiveCouncilMember() {
  return Boolean(ctx && ctx.role === 'student' && ctx.student && ctx.membership.some(m => m.status === 'active'))
}

function isRegularCouncilMember() {
  return Boolean(isActiveCouncilMember() && !ctx.isAdmin && !ctx.isCouncilAdvisor && !ctx.isChair)
}

function isCouncilStaffView() {
  return Boolean(ctx && (ctx.isAdmin || ctx.isCouncilAdvisor))
}

function currentTeamProposalsList() {
  return ['M', 'W'].flatMap(g => teamProposalsByGender[g] ?? [])
}

function currentCampaignReviewsList() {
  return ['M', 'W'].flatMap(g => campaignReviewsByGender[g] ?? [])
}

function currentStaffActionQueues() {
  return computeStaffActionQueues({
    ctx,
    adminApps: adminApps ?? [],
    docs: docs ?? [],
    teamProposals: currentTeamProposalsList(),
    campaignReviews: currentCampaignReviewsList(),
    pendingEndorsements: ctx?.pendingEndorsements ?? [],
    myAdvisorPositionIds: myAdvisorPositionIds ?? ctx?.advisorPositionIds ?? null,
  })
}

async function loadStaffHubData(force = false) {
  if (isRolePreviewActive() || !isCouncilStaffView() || staffHubLoading) return
  const termId = selectedCouncilTermId
  if (!force && staffHubLoadedTermId === termId) return
  staffHubLoading = true
  const reqTermId = termId
  const tasks = []

  if (adminApps === null || force) {
    tasks.push(getCouncilApplicationsForAdmin(electionYear, reqTermId)
      .then(rows => { if (String(selectedCouncilTermId) === String(reqTermId)) adminApps = rows })
      .catch(() => { if (adminApps === null) adminApps = [] }))
  }
  if (docs === null || force) {
    tasks.push(getCouncilDocuments(electionYear, reqTermId)
      .then(rows => { if (String(selectedCouncilTermId) === String(reqTermId)) docs = rows })
      .catch(() => { if (docs === null) docs = [] }))
  }
  if (ctx.isCouncilAdvisor && ctx.teacher && myAdvisorPositionIds === null) {
    tasks.push(getAdvisorPositions(ctx.teacher.id)
      .then(ids => { myAdvisorPositionIds = ids })
      .catch(() => { myAdvisorPositionIds = [] }))
  }
  if (activities === null || force) {
    tasks.push(getCouncilActivities(electionYear, reqTermId)
      .then(rows => { if (String(selectedCouncilTermId) === String(reqTermId)) activities = rows })
      .catch(() => { if (activities === null) activities = [] }))
  }
  if (reqTermId && (councilSavingsTermId !== reqTermId || !councilSavingsSnapshot || force)) {
    councilSavingsLoading = true
    tasks.push(getCouncilSavingsOverview(reqTermId)
      .then(snap => {
        if (String(selectedCouncilTermId) === String(reqTermId)) {
          councilSavingsSnapshot = snap
          councilSavingsTermId = reqTermId
          councilSavingsLoadError = false
        }
      })
      .catch(() => {
        if (String(selectedCouncilTermId) === String(reqTermId)) {
          councilSavingsTermId = reqTermId
          councilSavingsLoadError = true
        }
      })
      .finally(() => { councilSavingsLoading = false }))
  }
  if (reqTermId && (teamProposalsByGender.M === undefined || teamProposalsByGender.W === undefined || force)) {
    tasks.push(getCouncilTeamProposals(reqTermId)
      .then(teams => {
        if (String(selectedCouncilTermId) === String(reqTermId)) {
          teamProposalsByGender.M = (teams || []).filter(p => p.gender === 'M')
          teamProposalsByGender.W = (teams || []).filter(p => p.gender === 'W')
        }
      })
      .catch(() => {
        if (teamProposalsByGender.M === undefined) teamProposalsByGender.M = []
        if (teamProposalsByGender.W === undefined) teamProposalsByGender.W = []
      }))
  }
  for (const g of ['M', 'W']) {
    const election = electionOf(g)
    if (election && (campaignReviewsByGender[g] === null || force)) {
      tasks.push(getCouncilCampaignReviews(election.id)
        .then(rows => { campaignReviewsByGender[g] = rows ?? [] })
        .catch(() => { if (campaignReviewsByGender[g] === null) campaignReviewsByGender[g] = [] }))
    } else if (!election && campaignReviewsByGender[g] === null) {
      campaignReviewsByGender[g] = []
    }
  }

  try {
    await Promise.allSettled(tasks)
  } finally {
    staffHubLoading = false
    if (String(selectedCouncilTermId) === String(reqTermId)) staffHubLoadedTermId = reqTermId
    render()
  }
}

function canUseRolePreview() {
  return Boolean(realCtx && (realCtx.isAdmin || realCtx.isCouncilAdvisor))
}

function isRolePreviewActive() {
  return Boolean(previewRoleKey)
}

function openCouncilRolePreviewPicker() {
  if (!canUseRolePreview()) return
  openRolePreviewPickerModal({
    activeKey: previewRoleKey,
    onSelect: key => { if (key) enterRolePreview(key); else exitRolePreview() },
    esc,
  })
}

function enterRolePreview(presetKey) {
  if (!canUseRolePreview()) return
  const built = buildPreviewState(presetKey, realCtx, selectedCouncilTermId)
  if (!built) return
  if (!previewBackup) {
    previewBackup = {
      ctx: realCtx,
      announcements,
      myAcks,
      myRoutines,
      myRoutineLogDone,
      myAssignments,
      mySummaryData,
      myDailyDutyOverview,
      councilSavingsSnapshot,
      councilSavingsTermId,
      councilSavingsLoadError,
      evaluations,
      evalCriteria,
      activities,
      memberHubLoadedTermId,
      staffHubLoadedTermId,
      adminApps,
      docs,
      teamProposalsM: teamProposalsByGender.M,
      teamProposalsW: teamProposalsByGender.W,
      campaignReviewsM: campaignReviewsByGender.M,
      campaignReviewsW: campaignReviewsByGender.W,
      myAdvisorPositionIds,
      activeView,
    }
  }
  previewRoleKey = presetKey
  ctx = built.ctx
  announcements = built.data.announcements
  myAcks = built.data.myAcks
  myRoutines = built.data.myRoutines
  myRoutineLogDone = built.data.myRoutineLogDone
  myAssignments = built.data.myAssignments
  mySummaryData = built.data.mySummaryData
  myDailyDutyOverview = built.data.myDailyDutyOverview
  councilSavingsSnapshot = built.data.councilSavingsSnapshot
  councilSavingsTermId = selectedCouncilTermId
  councilSavingsLoadError = false
  evaluations = built.data.evaluations
  evalCriteria = built.data.evalCriteria
  activities = built.data.activities
  adminApps = built.data.adminApps ?? []
  docs = built.data.docs ?? []
  teamProposalsByGender.M = (built.data.teamProposals ?? []).filter(p => p.gender === 'M')
  teamProposalsByGender.W = (built.data.teamProposals ?? []).filter(p => p.gender === 'W')
  campaignReviewsByGender.M = built.data.campaignReviews ?? []
  campaignReviewsByGender.W = []
  myAdvisorPositionIds = built.ctx.advisorPositionIds ?? []
  memberHubLoadedTermId = selectedCouncilTermId
  staffHubLoadedTermId = selectedCouncilTermId
  navSearchQuery = ''
  mobileSheetGroup = null
  desktopNavOpenGroup = null
  document.getElementById('council-member-checkin')?.classList.toggle('hidden', !isActiveCouncilMember())
  syncCouncilThemeSide()
  setActiveView('overview', { pushHistory: false })
  render()
  const preset = PREVIEW_ROLE_PRESETS.find(p => p.key === presetKey)
  if (preset) showToast(`กำลังจำลองมุมมอง: ${preset.shortLabel}`, 'info')
}

function exitRolePreview() {
  if (!previewRoleKey) return
  const b = previewBackup
  previewRoleKey = null
  previewBackup = null
  ctx = b?.ctx || realCtx
  if (b) {
    announcements = b.announcements
    myAcks = b.myAcks
    myRoutines = b.myRoutines
    myRoutineLogDone = b.myRoutineLogDone
    myAssignments = b.myAssignments
    mySummaryData = b.mySummaryData
    myDailyDutyOverview = b.myDailyDutyOverview
    councilSavingsSnapshot = b.councilSavingsSnapshot
    councilSavingsTermId = b.councilSavingsTermId
    councilSavingsLoadError = b.councilSavingsLoadError
    evaluations = b.evaluations
    evalCriteria = b.evalCriteria
    activities = b.activities
    memberHubLoadedTermId = b.memberHubLoadedTermId
    staffHubLoadedTermId = b.staffHubLoadedTermId
    adminApps = b.adminApps
    docs = b.docs
    if (b.teamProposalsM === undefined) delete teamProposalsByGender.M; else teamProposalsByGender.M = b.teamProposalsM
    if (b.teamProposalsW === undefined) delete teamProposalsByGender.W; else teamProposalsByGender.W = b.teamProposalsW
    campaignReviewsByGender.M = b.campaignReviewsM
    campaignReviewsByGender.W = b.campaignReviewsW
    myAdvisorPositionIds = b.myAdvisorPositionIds
    setActiveView(b.activeView || 'overview', { pushHistory: false })
  }
  navSearchQuery = ''
  mobileSheetGroup = null
  desktopNavOpenGroup = null
  document.getElementById('council-member-checkin')?.classList.toggle('hidden', !isActiveCouncilMember())
  syncCouncilThemeSide()
  render()
  showToast('กลับสู่มุมมองจริงแล้ว', 'success')
}

function renderPreviewBanner() {
  const el = document.getElementById('council-preview-banner')
  if (!el) return
  if (!previewRoleKey) { el.innerHTML = ''; return }
  const preset = PREVIEW_ROLE_PRESETS.find(p => p.key === previewRoleKey)
  el.innerHTML = renderRolePreviewBanner({ preset, esc })
  el.querySelector('#btn-preview-switch-role')?.addEventListener('click', () => openCouncilRolePreviewPicker())
  el.querySelector('#btn-preview-exit')?.addEventListener('click', () => exitRolePreview())
}

function syncCouncilThemeSide() {
  if (ctx?.role === 'student') {
    const activeMember = ctx.membership?.find(m => m.status === 'active') || ctx.membership?.[0]
    const g = normalizeGender(activeMember?.council_positions?.gender || ctx.student?.gender)
    if (g === 'W') document.documentElement.dataset.side = 'W'
    else delete document.documentElement.dataset.side
  } else {
    delete document.documentElement.dataset.side
  }
  updateCouncilThemeColorMeta()
}

function updateCouncilThemeColorMeta() {
  const meta = document.getElementById('council-theme-color')
  if (!meta) return
  const dark = document.documentElement.hasAttribute('data-dark')
  const computed = getComputedStyle(document.documentElement)
  const color = (dark ? computed.getPropertyValue('--surface') : computed.getPropertyValue('--primary')).trim()
  if (color && !color.startsWith('var(')) meta.setAttribute('content', color)
}

function openCouncilHubQrScanner() {
  if (!ctx?.student) return
  if (isRolePreviewActive()) {
    showToast('โหมดจำลอง: จำลองการเปิดกล้องสแกน QR เช็คอิน (ไม่บันทึกลงฐานข้อมูลจริง)', 'info')
    return
  }
  openStudentAttendanceQrScanner(ctx.student, {
    returnLabel: 'เรียบร้อย · กลับฮับสภานักเรียน',
    onSuccess: () => {
      myDailyDutyOverview = null
      mySummaryData = null
      memberHubLoadedTermId = null
      if (isActiveCouncilMember()) loadMemberHubData(true)
    },
  })
}

async function loadMemberHubData(force = false) {
  if (isRolePreviewActive()) return
  if (!isActiveCouncilMember() || memberHubLoading) return
  const termId = selectedCouncilTermId
  if (!force && memberHubLoadedTermId === termId) return
  const member = ctx.membership.find(m => m.status === 'active') || ctx.membership[0]
  if (!member || !ctx.student) return

  memberHubLoading = true
  const reqTermId = termId
  const tasks = []

  if (announcements === null || force) {
    tasks.push(getCouncilAnnouncements().then(r => { announcements = r }).catch(() => { announcements = announcements ?? [] }))
  }
  if (myAcks === null || force) {
    tasks.push(getMyAnnouncementAcks(ctx.student.id).then(r => { myAcks = r }).catch(() => { myAcks = myAcks ?? new Set() }))
  }
  if (myRoutines === null || myAssignments === null || force) {
    tasks.push((async () => {
      const [routines, assignments] = await Promise.all([
        getMyRoutines(member.id).catch(() => []),
        getMyAssignments(member.id).catch(() => []),
      ])
      myRoutines = routines
      myAssignments = assignments
      myRoutineLogDone = await getRoutineLogsForWeek(routines.map(r => r.id), currentWeekStart()).catch(() => new Set())
    })())
  }
  if (mySummaryData === null || force) {
    tasks.push(getMyActivityAttendanceSummary(ctx.student.id, member.council_positions?.gender, electionYear)
      .then(r => { mySummaryData = r })
      .catch(() => { mySummaryData = mySummaryData ?? { activities: [], myAttendance: [] } }))
  }
  if (reqTermId && (councilSavingsTermId !== reqTermId || !councilSavingsSnapshot || force)) {
    councilSavingsLoading = true
    tasks.push(getCouncilSavingsOverview(reqTermId)
      .then(snap => {
        if (String(selectedCouncilTermId) === String(reqTermId)) {
          councilSavingsSnapshot = snap
          councilSavingsTermId = reqTermId
          councilSavingsLoadError = false
        }
      })
      .catch(() => {
        if (String(selectedCouncilTermId) === String(reqTermId)) {
          councilSavingsTermId = reqTermId
          councilSavingsLoadError = true
        }
      })
      .finally(() => { councilSavingsLoading = false }))
  }
  if (reqTermId && (myDailyDutyOverview === null || force)) {
    tasks.push(getMyCouncilDailyDutyOverview(reqTermId)
      .then(res => {
        if (String(selectedCouncilTermId) === String(reqTermId)) myDailyDutyOverview = res
      })
      .catch(() => {
        if (String(selectedCouncilTermId) === String(reqTermId)) {
          myDailyDutyOverview = { unavailable: true, membership_id: null, records: [] }
        }
      }))
  }
  if (evalCriteria === null || evaluations === null || force) {
    tasks.push(Promise.all([
      getEvaluationCriteria().catch(() => []),
      getCouncilEvaluations(electionYear, reqTermId).catch(() => []),
    ]).then(([crit, evalRows]) => {
      evalCriteria = crit
      evaluations = Object.fromEntries(evalRows.map(r => [r.member_id, r]))
    }))
  }
  if (ctx.cfg.council_require_peer_endorsement === 'true' && (peerEndorsements[member.id] === undefined || force)) {
    const gender = member.council_positions?.gender
    if (gender) {
      tasks.push(getPendingPeerEndorsements(gender, member.id)
        .then(list => { peerEndorsements[member.id] = list })
        .catch(() => { peerEndorsements[member.id] = [] }))
    }
  }

  try {
    await Promise.allSettled(tasks)
  } finally {
    memberHubLoading = false
    if (String(selectedCouncilTermId) === String(reqTermId)) memberHubLoadedTermId = reqTermId
    render()
  }
}

// โหลดใบสมัคร/สมาชิกภาพของตัวเองใหม่หลังส่งใบสมัครสำเร็จ — ไม่ต้องรีโหลดทั้งหน้า
async function refreshMyApplications() {
  if (!ctx?.student) return
  ctx.applications = await getMyCouncilApplications(ctx.student.id, selectedCouncilTermId).catch(() => ctx.applications)
}

// โหลดคิวใบสมัครที่รอครูที่ปรึกษายืนยันใหม่หลังกดรับรอง/ไม่รับรอง
async function refreshPendingEndorsements() {
  if (!ctx?.teacher) return
  ctx.pendingEndorsements = await getPendingEndorsements(ctx.homeroomMainRooms).catch(() => ctx.pendingEndorsements)
}

async function switchCouncilTerm(termId) {
  if (isRolePreviewActive()) exitRolePreview()
  const term = councilTerms.find(t => String(t.id) === String(termId))
  if (!term || String(term.id) === String(selectedCouncilTermId)) return
  selectedCouncilTermId = term.id
  councilSavingsSnapshot = null
  councilSavingsTermId = null
  councilSavingsLoadError = false
  councilSavingsMemberSearch = ''
  councilSavingsSelectedMemberId = null
  myDailyDutyOverview = null
  memberHubLoadedTermId = null
  mySummaryData = null
  myRoutines = null
  myAssignments = null
  evaluations = null
  const termDateRange = councilTermDateRange(term)
  const startMonth = termDateRange.start.slice(0, 7)
  const endMonth = termDateRange.end.slice(0, 7)
  if (dutyCalendarMonth < startMonth) dutyCalendarMonth = startMonth
  if (dutyCalendarMonth > endMonth) dutyCalendarMonth = endMonth
  electionYear = Number(term.academic_year)
  const [members, elections, applications, membership, officers] = await Promise.all([
    getCouncilMembers(null, term.id).catch(() => []),
    getCouncilElectionConfigs(null, term.id).catch(() => []),
    ctx.student ? getMyCouncilApplications(ctx.student.id, term.id).catch(() => []) : Promise.resolve([]),
    ctx.student ? getMyCouncilMembership(ctx.student.id, term.id).catch(() => []) : Promise.resolve([]),
    getCouncilOfficerAssignments(term.id).catch(() => []),
  ])
  ctx.members = members; ctx.elections = elections; ctx.officers = officers
  if (ctx.student) {
    ctx.applications = applications; ctx.membership = membership
    ctx.isSavingsTreasurer = membership.some(m => m.status === 'active' && m.council_positions?.position_name === 'เหรัญญิก')
    ctx.isChair = membership.some(m => m.status === 'active' && m.council_positions?.is_elected)
    const attendanceManagerMembership = membership.find(m => m.status === 'active' && m.can_manage_attendance)
    ctx.isAttendanceDelegate = ctx.role === 'student' && !!attendanceManagerMembership
    ctx.canCreateActivities = ctx.isChair || membership.some(m => m.status === 'active' && m.can_create_activities)
    ctx.chairGender = membership.find(m => m.status === 'active' && m.council_positions?.is_elected)?.council_positions?.gender ?? null
    ctx.attendanceManagerGender = ctx.chairGender ?? attendanceManagerMembership?.council_positions?.gender ?? null
    ctx.canScanIbadatPrayer = hasIbadatPrayerScannerAccess({
      role: ctx.role, isAdmin: ctx.isAdmin, isCouncilAdvisor: ctx.isCouncilAdvisor,
      advisorPositionIds: ctx.advisorPositionIds, membership, positions: ctx.positions,
    })
  }
  adminApps = null; activities = null; ylaEvents = null; docs = null
  staffHubLoadedTermId = null
  dutyCalendarRecords = null; dutyCalendarActivities = null; dutyCalendarActivityAttendance = {}; dutyCalendarLoading = false; dutySummaryByMember = {}
  delete teamProposalsByGender.M; delete teamProposalsByGender.W
  delete openPositionsByGender.M; delete openPositionsByGender.W
  delete nomineesByGender.M; delete nomineesByGender.W
  delete pendingNomsByGender.M; delete pendingNomsByGender.W
  adminCandidatesByGender.M = null; adminCandidatesByGender.W = null
  campaignReviewsByGender.M = null; campaignReviewsByGender.W = null
  delete candidatesByGender.M; delete candidatesByGender.W
  const url = new URL(window.location.href)
  url.searchParams.set('term', term.id)
  history.replaceState(null, '', url)
  syncCouncilThemeSide()
  render()
}

const TERM_STATUS_LABEL = { draft: 'ร่าง', upcoming: 'วาระใหม่', active: 'กำลังดำรงตำแหน่ง', closed: 'หมดวาระ' }
function renderCouncilTermBar() {
  const term = selectedCouncilTerm()
  if (!term) return ''
  // สมาชิกสภา/แอดมิน/ครูที่ปรึกษาบนหน้าหลักเห็นป้ายวาระใน Card ด้านบนอยู่แล้ว
  if ((isActiveCouncilMember() || isCouncilStaffView()) && activeView === 'overview') return ''
  if (isRegularCouncilMember() || isCouncilStaffView()) {
    return `<div class="mb-3 flex items-center justify-between gap-2 px-1">
      <div class="flex items-center gap-2 min-w-0">
        <span class="rounded-full px-2.5 py-0.5 text-[0.6875rem] font-bold border ${term.status === 'active' ? 'bg-[var(--ok-soft)] text-[var(--ok)] border-[var(--ok-soft-line)]' : term.status === 'upcoming' ? 'bg-[var(--gold-soft)] text-[var(--gold-ink)] border-[var(--gold-soft-line)]' : 'bg-[var(--surface-2)] text-[var(--muted)] border-[var(--line)]'}">${esc(TERM_STATUS_LABEL[term.status] || term.status)}</span>
        <span class="text-xs font-bold text-[var(--muted)] truncate">${esc(term.term_label)}</span>
      </div>
      ${councilTerms.length > 1 ? `<select id="council-term-switcher" aria-label="เลือกวาระสภานักเรียน" class="border border-[var(--line)] rounded-full px-2.5 py-1 text-xs bg-[var(--surface)] text-[var(--ink)]">
        ${councilTerms.map(t => `<option value="${t.id}" ${String(t.id) === String(term.id) ? 'selected' : ''}>${esc(t.term_label)}</option>`).join('')}
      </select>` : ''}
    </div>`
  }
  const tone = term.status === 'active' ? 'bg-[var(--ok-soft)] text-[var(--ok)] border-[var(--ok-soft-line)]'
    : term.status === 'upcoming' ? 'bg-[var(--gold-soft)] text-[var(--gold-ink)] border-[var(--gold-soft-line)]'
      : 'bg-[var(--surface-2)] text-[var(--muted)] border-[var(--line)]'
  return `<div class="mb-4 rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-3 flex flex-col sm:flex-row sm:items-center gap-2">
    <div class="min-w-0 flex-1"><p class="text-[0.6875rem] font-bold text-[var(--muted)]">วาระที่กำลังดู</p><p class="text-sm font-bold text-[var(--ink)] truncate">${esc(term.term_label)}</p></div>
    <span class="self-start sm:self-auto px-2.5 py-1 rounded-full border text-[0.6875rem] font-bold ${tone}">${esc(TERM_STATUS_LABEL[term.status] || term.status)}</span>
    <select id="council-term-switcher" class="border border-[var(--line)] rounded-xl px-3 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]">
      ${councilTerms.map(t => `<option value="${t.id}" ${String(t.id) === String(term.id) ? 'selected' : ''}>${esc(t.term_label)} — ${esc(TERM_STATUS_LABEL[t.status] || t.status)}</option>`).join('')}
    </select>
  </div>`
}

// ใช้ inline style แทนสลับคลาส 'hidden' ตรงๆ เพราะ #council-sidebar/#council-bottom-tabs
// มีคลาส responsive อยู่แล้ว (hidden md:flex / md:hidden) — สลับคลาส 'hidden' ตรงจะไปทับ
// พฤติกรรม breakpoint เดิม (เจอบั๊กจริง: sidebar โผล่ค้างบนมือถือ) ต้องคุมด้วย
// inline style.display เสมอ เพื่อไม่แตะคลาส responsive ที่มีอยู่แล้ว
function setNavChromeVisible(visible) {
  document.getElementById('council-sidebar').style.display = visible ? '' : 'none'
  document.getElementById('council-bottom-tabs').style.display = visible ? '' : 'none'
}

function applyBranding(cfg) {
  const name = cfg.council_name || 'ระบบสภานักเรียน'
  document.title = name
  document.getElementById('council-title').textContent = name
  document.getElementById('council-title-mobile').textContent = name
  if (cfg.council_logo_url) {
    const logo = document.getElementById('council-logo')
    logo.src = cfg.council_logo_url
    logo.classList.remove('hidden')
    document.getElementById('council-logo-fallback').classList.add('hidden')
  }
}

// ─── Navigation — ไซด์บาร์ (เดสก์ท็อป) + แท็บล่าง (มือถือ) ───────────────────────
// กลุ่มเมนู 6 กลุ่มตรงตามสเปคส่งมอบ (หัวข้อ 5) — แยกศูนย์เอกสาร/กิจกรรมออกมาให้กดจากมือถือได้ง่าย
// หน้าที่ยังไม่ได้สร้าง (เสนอคณะทำงาน/
// มอบหมายงาน/หน้าที่ของฉัน/ตั้งค่า/มอบสิทธิ์) จะยังไม่โผล่ในกลุ่มจนกว่าจะสร้างเสร็จ
const NAV_GROUPS = {
  main: { label: 'หน้าหลัก', icon: '🏠', svg: 'home' },
  council: { label: 'งานสภา', icon: '👥', svg: 'users' },
  resources: { label: 'เอกสาร/กิจกรรม', icon: '📚', svg: 'book' },
  election: { label: 'เลือกตั้ง', icon: '🗳️', svg: 'vote' },
  teacherWork: { label: 'งานครู', icon: '📋', svg: 'clipboard' },
  system: { label: 'ระบบ', icon: '⚙️', svg: 'settings' },
}

const MEMBER_NAV_GROUPS = {
  main: { label: 'หน้าหลัก', icon: '🏠', svg: 'home' },
  mywork: { label: 'งานของฉัน', icon: '🎫', svg: 'briefcase' },
  feed: { label: 'ข่าว/กิจกรรม', icon: '📣', svg: 'bell' },
  hub: { label: 'สภา/คลัง', icon: '🏛️', svg: 'compass' },
}

function hasIbadatPrayerScannerAccess({ role, isCouncilAdvisor, advisorPositionIds = [], membership = [], positions = [] }) {
  const ibadatPositionIds = new Set(positions
    .filter(position => position.is_active && position.position_name === 'ฝ่ายอีบาดัต')
    .map(position => Number(position.id)))
  const assignedAdvisor = isCouncilAdvisor && advisorPositionIds.some(id => ibadatPositionIds.has(Number(id)))
  const assignedHead = role === 'student' && membership.some(member =>
    member.status === 'active' && member.position_role === 'head' &&
    member.council_positions?.position_name === 'ฝ่ายอีบาดัต')
  return !!(assignedAdvisor || assignedHead)
}

function getMemberUnackedAnnouncementCount() {
  if (!ctx?.student || !Array.isArray(announcements) || !(myAcks instanceof Set)) return 0
  return announcements.filter(a =>
    a.type === 'ack' && !myAcks.has(a.id) && (
      a.audience === 'all' ||
      a.audience === normalizeGender(ctx.student.gender) ||
      (a.audience === 'candidates' && !!myCouncilCampaign)
    )
  ).length
}

function getNavItems() {
  const modules = getModulesConfig()
  const hiddenByModule = new Set()
  if (modules.candidates === false) { hiddenByModule.add('candidates'); hiddenByModule.add('result'); hiddenByModule.add('candidateAdmin') }
  if (modules.news === false) hiddenByModule.add('news')
  if (modules.evaluate === false) hiddenByModule.add('eval')
  if (modules.docs === false) hiddenByModule.add('docs')
  if (modules.interview === false) hiddenByModule.add('interview')
  if (modules.appoint === false) hiddenByModule.add('appoint')
  if (modules.chairteam === false) hiddenByModule.add('chairteam')
  if (modules.chairtasks === false) hiddenByModule.add('assignments')

  if (isCouncilStaffView()) {
    const q = currentStaffActionQueues().countsByView
    const staffItems = [
      { id: 'overview', icon: '🏠', svg: 'home', label: 'ศูนย์บัญชาการ', group: 'main' },
      // งานประจำ (ใช้ทุกวัน/ทุกสัปดาห์)
      ...(ctx.isAdmin || (ctx.isCouncilAdvisor && ctx.advisorPositionIds?.length)
        ? [{ id: 'dutyTracker', icon: '🗓️', svg: 'calendar', label: 'บันทึกเวรรายวัน', group: 'operations' }]
        : []),
      { id: 'activities', icon: '📅', svg: 'calendar', label: 'กิจกรรม/การเข้าร่วม', group: 'operations' },
      { id: 'savings', icon: '💰', svg: 'wallet', label: 'เงินออมสภา', group: 'operations' },
      { id: 'news', icon: '📣', svg: 'bell', label: 'ประกาศสภา', group: 'operations' },
      { id: 'docs', icon: '📄', svg: 'book', label: 'งานเอกสารโครงการ', badge: q.docs || undefined, group: 'operations' },
      { id: 'eval', icon: '🎖️', svg: 'award', label: 'ประเมิน/เกียรติบัตร', group: 'operations' },
      ...(ctx.canScanIbadatPrayer ? [{ id: 'ibadatScanner', icon: '🕌', svg: 'qrScan', label: 'ผู้สแกนละหมาด', group: 'operations' }] : []),
      // คัดเลือก & เลือกตั้ง (เรียงตามลำดับขั้นตอนจริง 1 -> 5)
      ...(ctx.role === 'teacher' && ctx.pendingEndorsements.length
        ? [{ id: 'endorse', icon: '✋', svg: 'clipboard', label: 'รับรองผู้สมัคร (ห้อง)', badge: ctx.pendingEndorsements.length, group: 'recruitment' }]
        : []),
      { id: 'apps', icon: '📋', svg: 'clipboard', label: '1. ใบสมัครสภา', badge: q.apps || undefined, group: 'recruitment' },
      { id: 'interview', icon: '🗓️', svg: 'calendar', label: '2. สัมภาษณ์', badge: q.interview || undefined, group: 'recruitment' },
      { id: 'yla', icon: '🌱', svg: 'calendar', label: '3. กิจกรรม YLA', group: 'recruitment' },
      { id: 'candidateAdmin', icon: '🗳️', svg: 'vote', label: '4. ศูนย์เลือกตั้งประธาน', badge: q.candidateAdmin || undefined, group: 'recruitment' },
      { id: 'appoint', icon: '✅', svg: 'clipboard', label: '5. แต่งตั้งสมาชิก', badge: q.appoint || undefined, group: 'recruitment' },
      { id: 'chairteam', icon: '👔', svg: 'users', label: 'ข้อเสนอคณะทำงาน', badge: q.chairteam || undefined, group: 'recruitment' },
      { id: 'roster', icon: '🏛️', svg: 'users', label: 'โครงสร้างสภาของเรา', group: 'recruitment' },
      // คลัง เอกสาร พิมพ์ & ตั้งค่า
      { id: 'printCenter', icon: '🖨️', svg: 'clipboard', label: 'ศูนย์พิมพ์ใบรายชื่อ', group: 'adminTools' },
      { id: 'regulation', icon: '📚', svg: 'book', label: 'คลังระเบียบ/แบบฟอร์ม', group: 'adminTools' },
      ...(ctx.isAdmin || ctx.isExecutive ? [{ id: 'dashboard', icon: '📊', svg: 'award', label: 'รายงานภาพรวมผู้บริหาร', group: 'adminTools' }] : []),
      { id: 'termAdmin', icon: '🗓️', svg: 'calendar', label: 'จัดการวาระ', group: 'adminTools' },
      { id: 'settings', icon: '⚙️', svg: 'settings', label: 'ตั้งค่าระบบ', group: 'adminTools' },
      ...(ctx.isAdmin ? [{ id: 'perms', icon: '🔑', svg: 'settings', label: 'มอบสิทธิ์ผู้ดูแล/ที่ปรึกษา', group: 'adminTools' }] : []),
      ...(ctx.isCouncilAdvisor || ctx.isStudentAffairsHead || ctx.isSchoolDirector
        ? [{ id: 'myCouncilProfile', icon: '✍️', svg: 'award', label: 'โปรไฟล์ลายเซ็นของฉัน', group: 'adminTools' }]
        : []),
    ]
    return staffItems.filter(it => !hiddenByModule.has(it.id))
  }

  const regularMember = isRegularCouncilMember()
  const isStudent = ctx.role === 'student' && !ctx.isAdmin
  const unackedCount = regularMember || isActiveCouncilMember() ? getMemberUnackedAnnouncementCount() : 0
  const pendingTaskCount = isActiveCouncilMember() && Array.isArray(myAssignments)
    ? myAssignments.filter(a => a.status !== 'done').length
    : 0

  // เมนูหลัก = ดูภาพรวมสภานักเรียนเท่านั้น ("สมัคร" ไม่อยู่ที่นี่ — เป็นปุ่มบนหน้าภาพรวมแทน)
  const items = [{ id: 'overview', icon: '🏠', svg: 'home', label: 'หน้าหลัก', group: 'main' }]
  // งานสภา — สาธารณะ/สมาชิกสภา
  items.push({ id: 'news', icon: '📣', svg: 'bell', label: 'ประกาศ', badge: unackedCount || undefined, group: regularMember ? 'feed' : 'council' })
  items.push({ id: 'roster', icon: '🏛️', svg: 'users', label: 'สภาของเรา', group: regularMember ? 'hub' : 'council' })
  if (ctx.canScanIbadatPrayer) items.push({ id: 'ibadatScanner', icon: '🕌', svg: 'qrScan', label: 'ผู้สแกนละหมาด', group: regularMember ? 'hub' : 'council' })
  if (ctx.isChair && ctx.chairGender === 'W') items.push({ id: 'prayerDuty', icon: '🗓️', svg: 'calendar', label: 'เวรสแกนละหมาด', group: 'council' })
  if (ctx.isAdmin || ctx.isChair || ctx.isAttendanceDelegate || (ctx.isCouncilAdvisor && ctx.advisorPositionIds?.length)) items.push({ id: 'dutyTracker', icon: '🗓️', svg: 'calendar', label: 'บันทึกเวรรายวัน', group: regularMember ? 'mywork' : 'council' })
  items.push({ id: 'activities', icon: '📅', svg: 'calendar', label: 'กิจกรรม/การเข้าร่วม', group: regularMember ? 'feed' : 'council' })
  if (ctx.isAdmin || ctx.isCouncilAdvisor || ctx.isSavingsTreasurer || ctx.membership.some(m => m.status === 'active')) {
    items.push({ id: 'savings', icon: '💰', svg: 'wallet', label: regularMember ? 'เงินออมของฉัน' : 'เงินออมสภา', group: regularMember ? 'mywork' : 'council' })
  }
  if (ctx.isChair || ctx.isAdmin || ctx.isCouncilAdvisor) items.push({ id: 'chairteam', icon: '👔', svg: 'users', label: 'เสนอคณะทำงาน', group: 'council' })
  if (ctx.isChair) items.push({ id: 'assignments', icon: '📌', svg: 'clipboard', label: 'มอบหมายงาน', group: 'council' })
  if (ctx.membership.length) items.push({ id: 'mysummary', icon: '📊', svg: 'award', label: regularMember ? 'สรุปและสถิติของฉัน' : 'สรุปของฉัน', group: regularMember ? 'mywork' : 'council' })
  if (ctx.membership.length) items.push({ id: 'myduty', icon: '🎫', svg: 'briefcase', label: 'หน้าที่/งานของฉัน', badge: pendingTaskCount || undefined, group: regularMember ? 'mywork' : 'council' })
  // รับรองจากสภานักเรียนปัจจุบัน — เห็นเฉพาะสมาชิกสภา active เมื่อเปิดใช้บังคับจากหน้าตั้งค่า
  if (ctx.membership.length && ctx.cfg.council_require_peer_endorsement === 'true') {
    items.push({ id: 'peerEndorse', icon: '✋', svg: 'clipboard', label: 'รับรองผู้สมัคร (สภา)', group: regularMember ? 'mywork' : 'council' })
  }
  // ศูนย์เอกสาร/กิจกรรม
  items.push({ id: 'regulation', icon: '📚', svg: 'book', label: 'ระเบียบ/ประกาศ', group: regularMember ? 'hub' : 'resources' })
  items.push({ id: 'forms', icon: '🗂️', svg: 'book', label: 'เอกสารและแบบฟอร์ม', group: regularMember ? 'hub' : 'resources' })
  items.push({ id: 'yla', icon: '🌱', svg: 'calendar', label: 'กิจกรรม YLA', group: regularMember ? 'feed' : 'resources' })
  items.push({ id: 'activityDocs', icon: '🧩', svg: 'book', label: 'โครงการและกิจกรรม', group: regularMember ? 'hub' : 'resources' })
  // เลือกตั้ง — สาธารณะ
  items.push({ id: 'candidates', icon: '🗳️', svg: 'vote', label: 'ว่าที่ประธาน', group: regularMember ? 'hub' : 'election' })
  if (ctx.role === 'student' && myCouncilCampaign) items.push({ id: 'myCampaign', icon: '📣', svg: 'bell', label: 'บอร์ดหาเสียงของฉัน', group: regularMember ? 'hub' : 'election' })
  items.push({ id: 'result', icon: '📊', svg: 'vote', label: 'ผลเลือกตั้ง', group: regularMember ? 'hub' : 'election' })
  // งานครู — ครูที่ปรึกษาสามัญ/ครูที่ปรึกษาสภา/แอดมิน
  if (ctx.role === 'teacher' && ctx.pendingEndorsements.length) {
    items.push({ id: 'endorse', icon: '✋', svg: 'clipboard', label: 'รับรองผู้สมัคร', badge: ctx.pendingEndorsements.length, group: 'teacherWork' })
  }
  const isTeacherStaff = ctx.isAdmin || ctx.isCouncilAdvisor
  if (isTeacherStaff) items.push({ id: 'apps', icon: '📋', svg: 'clipboard', label: 'ใบสมัคร', group: 'teacherWork' })
  if (isTeacherStaff) items.push({ id: 'interview', icon: '🗓️', svg: 'calendar', label: 'สัมภาษณ์', group: 'teacherWork' })
  if (isTeacherStaff) items.push({ id: 'appoint', icon: '✅', svg: 'clipboard', label: 'แต่งตั้งสมาชิก', group: 'teacherWork' })
  if (isTeacherStaff) items.push({ id: 'candidateAdmin', icon: '🗳️', svg: 'vote', label: 'จัดการผู้สมัครประธาน', group: 'teacherWork' })
  if (isTeacherStaff) items.push({ id: 'printCenter', icon: '🖨️', svg: 'clipboard', label: 'พิมพ์ใบรายชื่อ', group: 'teacherWork' })
  // สมาชิกสภาไม่ควรเห็นแท็บ "งานครู" — ย้ายประเมิน/เกียรติบัตรไปอยู่กลุ่มงานของตัวเอง
  if (isTeacherStaff || ctx.membership.length) {
    items.push({ id: 'eval', icon: '🎖️', svg: 'award', label: 'ประเมิน/เกียรติบัตร', group: isStudent ? (regularMember ? 'mywork' : 'council') : 'teacherWork' })
  }
  // เอกสารโครงการ — เห็นด้วยกันทั้งครูที่ปรึกษาสภา/ประธานสภา (ริเริ่ม+รับรอง) และหัวหน้าฝ่าย
  if (isTeacherStaff || ctx.isChair || ctx.isStudentAffairsHead || ctx.isSchoolDirector) {
    items.push({ id: 'docs', icon: '📄', svg: 'book', label: 'งานเอกสารโครงการ', group: isStudent ? 'council' : 'teacherWork' })
  }
  // ระบบ — ภาพรวมผู้บริหาร (สเปคข้อ 8.17) อ่านอย่างเดียว เห็นได้ทั้งแอดมินและผู้บริหาร
  if (ctx.isAdmin || ctx.isExecutive) items.push({ id: 'dashboard', icon: '📊', label: 'ภาพรวม', group: 'system' })
  // ตั้งค่า (Phase 2, สเปคข้อ 8.18)
  if (isTeacherStaff) items.push({ id: 'settings', icon: '⚙️', label: 'ตั้งค่า', group: 'system' })
  if (isTeacherStaff) items.push({ id: 'termAdmin', icon: '🗓️', label: 'จัดการวาระ', group: 'system' })
  // มอบสิทธิ์ — เห็นเฉพาะแอดมิน (ตามสเปคข้อ 4 "เกือบทุกหน้าเหมือนแอดมิน ยกเว้นมอบสิทธิ์")
  if (ctx.isAdmin) items.push({ id: 'perms', icon: '🔑', label: 'มอบสิทธิ์', group: 'system' })
  // โปรไฟล์ของฉัน (รูป+ลายเซ็น) — เห็นเฉพาะ 3 บทบาทที่ต้องลงนามเอกสาร
  if (ctx.isCouncilAdvisor || ctx.isStudentAffairsHead || ctx.isSchoolDirector) {
    items.push({ id: 'myCouncilProfile', icon: '✍️', label: 'โปรไฟล์ของฉัน', group: 'system' })
  }

  return items.filter(it => !hiddenByModule.has(it.id))
}

let mobileSheetGroup = null // null | group id — กลุ่มที่กำลังเปิด Bottom Sheet อยู่ (มือถือ)
let desktopNavOpenGroup = null

function activeNavGroupsMap() {
  if (isCouncilStaffView()) return STAFF_NAV_GROUPS
  return isRegularCouncilMember() ? MEMBER_NAV_GROUPS : NAV_GROUPS
}

function canonicalActiveNavId(view) {
  if (isCouncilStaffView()) {
    if (view === 'candidates' || view === 'result') return 'candidateAdmin'
    if (view === 'forms' || view === 'activityDocs') return 'regulation'
  }
  return view
}

function renderSidebarNavList(items) {
  const listEl = document.getElementById('council-sidebar-nav-list')
  if (!listEl) return
  const navGroups = activeNavGroupsMap()
  const groupOrder = Object.keys(navGroups)
  const navActiveId = canonicalActiveNavId(activeView)
  const activeGroup = items.find(item => item.id === navActiveId)?.group
  if (activeGroup) desktopExpandedGroups.add(activeGroup)

  const filteredItems = isCouncilStaffView() ? filterNavItemsByQuery(items, navSearchQuery) : items
  if (navSearchQuery.trim() && isCouncilStaffView()) {
    listEl.innerHTML = filteredItems.length
      ? filteredItems.map(it => `
        <button type="button" class="council-nav-link w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition
          ${it.id === navActiveId ? 'bg-[var(--hero-3)] text-white font-bold' : 'text-[var(--primary-45)] hover:bg-[var(--hero-3)] hover:text-white'}" data-view="${it.id}">
          ${councilIcon(it.svg || 'compass', 'w-4 h-4')}
          <span class="flex-1 min-w-0 text-left">
            <span class="block truncate">${esc(it.label)}</span>
            <span class="block text-[10px] opacity-70 truncate">${esc(navGroups[it.group]?.label || '')}</span>
          </span>
          ${it.badge ? `<span class="bg-[var(--gold)] text-white text-[0.625rem] rounded-full min-w-5 h-5 px-1 flex items-center justify-center font-bold tabular-nums">${it.badge}</span>` : ''}
        </button>`).join('')
      : `<p class="px-3 py-6 text-center text-xs text-[var(--primary-45)]">ไม่พบเมนูที่ตรงกับ “${esc(navSearchQuery.trim())}”</p>`
  } else {
    listEl.innerHTML = groupOrder.map(g => {
      const groupItems = items.filter(it => it.group === g)
      if (!groupItems.length) return ''
      const expanded = isCouncilStaffView()
        ? desktopExpandedGroups.has(g)
        : (desktopNavOpenGroup === null ? activeGroup === g : desktopNavOpenGroup === g)
      const groupBadge = groupItems.reduce((n, it) => n + (it.badge || 0), 0)
      return `
        <div class="pb-1">
          <button type="button" class="council-nav-group-toggle w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-left text-xs font-bold tracking-wide text-[var(--primary-45)] hover:bg-white/10 transition" data-group="${g}" aria-expanded="${expanded}">
            ${councilIcon(navGroups[g].svg || 'compass', 'w-4 h-4')}
            <span class="flex-1 truncate">${esc(navGroups[g].label)}</span>
            ${groupBadge > 0 ? `<span class="bg-[var(--gold)] text-white text-[10px] rounded-full min-w-5 h-5 px-1 flex items-center justify-center font-bold tabular-nums">${groupBadge}</span>` : `<span class="text-[10px] opacity-70">${groupItems.length}</span>`}
            <span class="text-[10px]">${expanded ? '⌄' : '›'}</span>
          </button>
          ${expanded ? groupItems.map(it => `
            <button type="button" class="council-nav-link w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition
              ${it.id === navActiveId ? 'bg-[var(--hero-3)] text-white font-bold' : 'text-[var(--primary-45)] hover:bg-[var(--hero-3)] hover:text-white'}" data-view="${it.id}">
              ${councilIcon(it.svg || 'compass', 'w-4 h-4')} <span class="truncate">${esc(it.label)}</span>
              ${it.badge ? `<span class="ml-auto bg-[var(--gold)] text-white text-[0.625rem] rounded-full min-w-5 h-5 px-1 flex items-center justify-center font-bold tabular-nums">${it.badge}</span>` : ''}
            </button>`).join('') : ''}
        </div>`
    }).join('')
  }

  listEl.querySelectorAll('.council-nav-link').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetView = btn.dataset.view
      const targetGroup = items.find(item => item.id === targetView)?.group
      if (targetGroup) {
        desktopNavOpenGroup = targetGroup
        desktopExpandedGroups.add(targetGroup)
      }
      setActiveView(targetView)
      render()
    })
  })
  listEl.querySelectorAll('.council-nav-group-toggle').forEach(btn => btn.addEventListener('click', () => {
    const g = btn.dataset.group
    if (isCouncilStaffView()) {
      if (desktopExpandedGroups.has(g)) desktopExpandedGroups.delete(g)
      else desktopExpandedGroups.add(g)
    } else {
      desktopNavOpenGroup = desktopNavOpenGroup === g ? '' : g
    }
    renderSidebarNavList(items)
  }))
}

function renderNav(items) {
  const navGroups = activeNavGroupsMap()
  const groupOrder = Object.keys(navGroups)
  const navActiveId = canonicalActiveNavId(activeView)
  const activeGroup = items.find(item => item.id === navActiveId)?.group
  if (desktopNavOpenGroup === null || !navGroups[desktopNavOpenGroup]) desktopNavOpenGroup = activeGroup || 'main'

  const sidebarNav = document.getElementById('council-sidebar-nav')
  const searchBox = isCouncilStaffView() ? `
    <div class="mb-2.5 px-1">
      <input id="council-nav-search" type="search" value="${esc(navSearchQuery)}" placeholder="ค้นหาเมนู เช่น เวร QR ออม…" aria-label="ค้นหาเมนูสภานักเรียน"
        class="w-full rounded-xl bg-white/10 border border-white/15 px-3 py-2 text-xs text-white placeholder:text-white/55 focus:outline-none focus:border-white/40" />
    </div>` : ''
  sidebarNav.innerHTML = `${searchBox}<div id="council-sidebar-nav-list" class="space-y-1"></div>`
  renderSidebarNavList(items)

  const searchInput = document.getElementById('council-nav-search')
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      navSearchQuery = e.target.value
      renderSidebarNavList(items)
    })
    searchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const first = filterNavItemsByQuery(items, navSearchQuery)[0]
        if (first) {
          navSearchQuery = ''
          setActiveView(first.id)
          render()
        }
      }
    })
  }

  // แถบล่างมือถือ — สมาชิกสภา/แอดมิน/ครูที่ปรึกษาใช้ 4 แท็บหลักชัดเจน
  const groupsWithItems = groupOrder
    .map(g => ({ id: g, ...navGroups[g], items: items.filter(it => it.group === g) }))
    .filter(g => g.items.length)
  const activeGroupId = (groupsWithItems.find(g => g.items.some(it => it.id === navActiveId)) || groupsWithItems[0])?.id
  document.getElementById('council-bottom-tabs').innerHTML = `<div class="flex overflow-x-auto">${groupsWithItems.map(g => {
    const on = g.id === activeGroupId
    const badge = g.items.reduce((n, it) => n + (it.badge || 0), 0)
    return `
    <button type="button" class="council-nav-group-btn relative flex-1 min-w-[68px] shrink-0 flex flex-col items-center justify-center py-2 gap-1 min-h-[52px] transition ${on ? 'text-[var(--primary)]' : 'text-[var(--muted)]'}" data-group="${g.id}" aria-current="${on ? 'page' : 'false'}">
      <span class="inline-flex items-center justify-center rounded-full px-3 py-0.5 ${on ? 'bg-[var(--primary-soft)]' : ''}">${councilIcon(g.svg || 'compass', 'w-5 h-5')}</span>
      <span class="text-[0.6875rem] leading-none ${on ? 'font-extrabold' : 'font-semibold'} truncate max-w-[82px]">${esc(g.label)}</span>
      ${badge ? `<span class="absolute top-1.5 right-[22%] bg-[var(--bad)] text-white text-[0.5625rem] rounded-full min-w-4 h-4 px-1 flex items-center justify-center font-extrabold tabular-nums">${badge > 99 ? '99+' : badge}</span>` : ''}
    </button>`
  }).join('')}</div>`

  document.querySelectorAll('.council-nav-group-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const g = groupsWithItems.find(x => x.id === btn.dataset.group)
      if (g.items.length === 1) { setActiveView(g.items[0].id); mobileSheetGroup = null; render() }
      else { mobileSheetGroup = mobileSheetGroup === g.id ? null : g.id; renderMobileSheet(items) }
    })
  })

  const activeItem = items.find(it => it.id === navActiveId)
  const pageTitle = activeItem?.label ?? 'หน้าหลัก'
  document.getElementById('council-view-title').textContent = pageTitle
  const mobileTitle = document.getElementById('council-title-mobile')
  if (mobileTitle) mobileTitle.textContent = pageTitle
  const mobileSubtitle = document.getElementById('council-subtitle-mobile')
  if (mobileSubtitle) mobileSubtitle.textContent = ctx?.cfg?.council_name || 'ระบบสภานักเรียน'
  renderMobileSheet(items)
}

// Bottom Sheet สำหรับเมนูย่อยบนมือถือ — มีหัวข้อกลุ่ม ปุ่มปิดขนาด 44px และเลื่อนได้บนจอเล็ก
function renderMobileSheet(items) {
  const el = document.getElementById('council-mobile-sheet')
  if (!el) return
  if (!mobileSheetGroup) { el.innerHTML = ''; return }
  const navGroups = activeNavGroupsMap()
  const groupMeta = navGroups[mobileSheetGroup] || { label: 'เมนู', svg: 'compass' }
  const groupItems = items.filter(it => it.group === mobileSheetGroup)
  el.innerHTML = `
    <div class="fixed inset-0 z-[70] bg-black/35 flex items-end" id="mobile-sheet-backdrop" role="dialog" aria-modal="true" aria-label="${esc(groupMeta.label)}">
      <div class="council-sheet-panel w-full max-h-[72dvh] rounded-t-3xl border-t border-[var(--line-soft)] bg-[var(--surface)] shadow-[0_-12px_32px_rgba(0,0,0,0.2)] flex flex-col" style="padding-bottom: calc(16px + env(safe-area-inset-bottom));">
        <div class="flex justify-center pt-2.5 pb-1"><span class="w-10 h-1 rounded-full bg-[var(--line)]"></span></div>
        <div class="flex items-center justify-between gap-2 px-5 pb-3 border-b border-[var(--line-soft)]">
          <div class="flex items-center gap-2 text-[var(--ink)]">
            <span class="text-[var(--primary)]">${councilIcon(groupMeta.svg || 'compass', 'w-5 h-5')}</span>
            <p class="text-base font-extrabold">${esc(groupMeta.label)}</p>
          </div>
          <button type="button" id="mobile-sheet-close" aria-label="ปิดเมนู" class="min-w-11 min-h-11 rounded-full flex items-center justify-center text-[var(--muted)] hover:bg-[var(--surface-2)]">
            ${councilIcon('x', 'w-5 h-5')}
          </button>
        </div>
        <div class="overflow-y-auto px-4 pt-3 space-y-2">
          ${groupItems.map(it => `
            <button type="button" class="mobile-sheet-item w-full text-left border ${it.id === activeView ? 'border-[var(--primary-soft-line)] bg-[var(--primary-soft)] text-[var(--primary)]' : 'border-[var(--line-soft)] bg-[var(--surface-2)] text-[var(--ink)]'}
              px-4 py-3.5 rounded-2xl text-sm font-bold flex items-center gap-3 min-h-[52px] transition hover:opacity-95" data-view="${it.id}">
              <span class="${it.id === activeView ? 'text-[var(--primary)]' : 'text-[var(--muted)]'}">${councilIcon(it.svg || 'compass', 'w-5 h-5')}</span>
              <span class="flex-1 truncate">${esc(it.label)}</span>
              ${it.badge ? `<span class="bg-[var(--bad)] text-white text-[0.6875rem] rounded-full min-w-6 h-6 px-1.5 flex items-center justify-center font-extrabold tabular-nums">${it.badge}</span>` : councilIcon('chevronRight', 'w-4 h-4 text-[var(--muted-2)]')}
            </button>`).join('')}
        </div>
      </div>
    </div>`
  const closeSheet = () => { mobileSheetGroup = null; renderMobileSheet(items) }
  document.getElementById('mobile-sheet-backdrop')?.addEventListener('click', e => {
    if (e.target.id === 'mobile-sheet-backdrop') closeSheet()
  })
  document.getElementById('mobile-sheet-close')?.addEventListener('click', closeSheet)
  document.querySelectorAll('.mobile-sheet-item').forEach(btn => {
    btn.addEventListener('click', () => { setActiveView(btn.dataset.view); mobileSheetGroup = null; render() })
  })
}

// ─── การ์ดสถานะสภาส่วนตัว — โผล่เฉพาะคนที่มีใบสมัคร/เป็นสมาชิกอยู่ ─────────────────
function renderPersonalCard() {
  const { applications, membership } = ctx
  if (!applications.length && !membership.length) return ''
  return `
    <div class="bg-gradient-to-br from-[var(--primary)] to-[var(--primary)] rounded-2xl p-5 text-white shadow-[0_4px_12px_rgba(23,32,42,0.07)]">
      <p class="text-sm font-bold mb-3">📋 สถานะของฉันในสภานักเรียน</p>
      <div class="space-y-2">
        ${membership.map(m => `
          <div class="bg-white/10 rounded-xl p-3">
            <p class="text-xs text-[var(--primary-soft-line)]">ตำแหน่งปัจจุบัน</p>
            <p class="font-bold">${esc(m.council_positions?.position_name ?? '—')} <span class="text-xs font-normal text-[var(--primary-soft-line)]">(สภา${esc(GENDER_LABEL[m.council_positions?.gender] ?? '')})</span></p>
          </div>`).join('')}
        ${applications.map(a => `
          <div class="bg-white/10 rounded-xl p-3 flex items-center justify-between gap-2">
            <div>
              <p class="text-xs text-[var(--primary-soft-line)]">ใบสมัคร — ${esc(a.council_positions?.position_name ?? '—')}</p>
              <p class="text-[0.6875rem] text-[var(--primary-45)]">${new Date(a.created_at).toLocaleDateString('th-TH', { dateStyle: 'medium' })}</p>
            </div>
            <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-white/20">${esc(APPLICATION_STATUS_LABEL[a.status] ?? a.status)}</span>
          </div>`).join('')}
      </div>
    </div>`
}

function cardShell(title, body, gotoView, linkLabel) {
  return `
    <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4">
      <div class="flex items-center justify-between mb-3">
        <p class="text-sm font-bold text-[var(--ink)]">${title}</p>
        ${gotoView ? `<button type="button" class="goto-view text-xs font-bold text-[var(--primary)] hover:underline" data-view="${gotoView}">${esc(linkLabel)} →</button>` : ''}
      </div>
      ${body}
    </div>`
}

// ข้อความพาดหัว/คำอธิบายฮีโร่ — ต่างกันตามบทบาท (สเปคข้อ 8.1) แยกจากป้ายสถานะการมองเห็นระบบ
// เดิมสองอย่างนี้ปนอยู่บรรทัดเดียวกัน แก้แยกออกจากกันตามที่ผู้ใช้ทักท้วง 2026-08-16
function homeHeroCopy() {
  if (ctx.isChair) return ['ยินดีต้อนรับประธานสภานักเรียน', 'ดูภาพรวมงานสภา เสนอทีมงาน มอบหมายงาน และประกาศข่าวสารได้จากที่นี่']
  if (ctx.membership.length) return ['ยินดีต้อนรับสมาชิกสภานักเรียน', 'ติดตามหน้าที่ ตารางงาน และผลการประเมินของคุณ']
  if (ctx.isCouncilAdvisor) return ['ครูที่ปรึกษาสภานักเรียน', 'ดูแลใบสมัคร ตารางสัมภาษณ์ การประเมิน และเอกสารต่างๆ ของสภา']
  if (ctx.isAdmin) return ['จัดการระบบสภานักเรียน', 'ภาพรวมทั้งระบบ ตั้งค่าตำแหน่ง เกณฑ์คุณสมบัติ และมอบสิทธิ์ผู้ดูแล']
  if (ctx.role === 'teacher' && ctx.pendingEndorsements.length) return ['รับรองผู้สมัครสภานักเรียน', 'ตรวจสอบและรับรองใบสมัครของนักเรียนในความดูแลของคุณ']
  return ['ระบบสภานักเรียน', 'ติดตามข่าวสาร กิจกรรม ผู้สมัคร และผลการเลือกตั้งของสภานักเรียน']
}

// ช่วงสำคัญที่ควรเน้นในหน้าหลัก ('apply' | 'election' | 'none') — แอดมินเลือกเองในหน้าตั้งค่า
// ได้ก่อนเสมอ (ใช้ได้กับกรณีที่ยังไม่ถึงช่วงเปิดรับสมัครจริงตามวันที่ แต่รู้ล่วงหน้าว่าใกล้
// ช่วงท้ายวาระแล้วอยากเริ่มประชาสัมพันธ์ก่อน) — ถ้าไม่ได้เลือกไว้ (ค่าว่าง) คำนวณจากวันที่:
// ช่วงรับสมัครเปิดอยู่จริง > มีการเลือกตั้งเปิดอยู่จริง > ไม่เน้นอะไรเป็นพิเศษ
function computeFeaturedPhase() {
  const manual = ctx.cfg.council_featured_phase
  if (manual) return manual
  const now = new Date()
  const opensAt = ctx.cfg.council_apply_opens_at ? new Date(ctx.cfg.council_apply_opens_at) : null
  const closesAt = ctx.cfg.council_apply_closes_at ? new Date(ctx.cfg.council_apply_closes_at) : null
  if (opensAt && closesAt && now >= opensAt && now <= closesAt) return 'apply'
  const electionOpen = ctx.elections.some(e => e.opens_at && e.closes_at && now >= new Date(e.opens_at) && now <= new Date(e.closes_at))
  if (electionOpen) return 'election'
  return 'none'
}

// แสดงว่าใครกำลังล็อกอินอยู่ในบทบาท/สถานะอะไร (ผู้ใช้ขอ 2026-08-16 หลังสับสนว่าทำไมครูที่มี
// profiles.is_also_admin=true ถึงเห็นเมนู/สิทธิ์เหมือนแอดมินทั้งที่ไม่ใช่ครูที่ปรึกษาสภา) —
// แยกกรณี role==='admin' จริง กับ is_also_admin (สิทธิ์แอดมินที่ได้รับมอบเพิ่มเติม) ให้ชัดเจน
function currentIdentityLabel() {
  if (ctx.isChair) return '👑 ประธานสภานักเรียน'
  if (ctx.membership.length) return '🎫 สมาชิกสภานักเรียน'
  if (ctx.isCouncilAdvisor) return '🏫 ครูที่ปรึกษาสภานักเรียน'
  if (ctx.role === 'admin') return '🛡️ ผู้ดูแลระบบ (แอดมิน)'
  if (ctx.isAdmin) return '🛡️ ผู้ดูแลระบบ (ได้รับสิทธิ์แอดมินเพิ่มเติมจากระบบหลัก ปพ.5 ออนไลน์)'
  if (ctx.role === 'teacher') return '👨‍🏫 ครู (ยังไม่ได้รับมอบหมายเป็นครูที่ปรึกษาสภานักเรียน)'
  if (ctx.role === 'student') return '🎓 นักเรียน'
  return 'ผู้เยี่ยมชม'
}

function renderHomeHero() {
  const cfg = ctx.cfg
  const termLabel = (cfg.council_term_start_semester && cfg.council_term_start_year)
    ? `ภาคเรียนที่ ${esc(cfg.council_term_start_semester)}/${esc(cfg.council_term_start_year)} – ภาคเรียนที่ ${esc(cfg.council_term_end_semester || cfg.council_term_start_semester)}/${esc(cfg.council_term_end_year || cfg.council_term_start_year)}`
    : null
  const visible = cfg.council_visible_to_all !== 'false'
  const [headline, sub] = homeHeroCopy()

  // แถบแจ้งสถานะการมองเห็นระบบ — แยกจากฮีโร่ เห็นเฉพาะแอดมิน/ครูที่ปรึกษาสภา (คนอื่นที่เข้าถึง
  // หน้านี้ได้แปลว่าผ่านเงื่อนไข test code อยู่แล้ว ไม่จำเป็นต้องเห็นสถานะภายในนี้)
  const visibilityAlert = (ctx.isAdmin || ctx.isCouncilAdvisor) ? `
    <div class="flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-xl mb-3
      ${visible ? 'bg-[var(--ok-soft)] text-[#106143] border border-[var(--ok-soft-line)]' : 'bg-[var(--gold-soft)] text-[var(--gold-ink)] border border-[var(--gold-soft-line)]'}">
      <span>${visible ? '✅' : '🔒'}</span>
      <span>${visible ? 'ระบบเปิดให้นักเรียนทุกคนเห็นเมนูแล้ว' : 'ระบบยังไม่เปิดให้ทุกคนเห็น — เห็นเฉพาะแอดมิน/ผู้ทดสอบเท่านั้น'}</span>
    </div>` : ''

  return `
    <p class="text-[0.6875rem] text-[var(--muted-2)] mb-2">กำลังใช้งานในฐานะ: <span class="font-bold text-[var(--ink-2)]">${esc(currentIdentityLabel())}</span></p>
    ${visibilityAlert}
    <div class="bg-gradient-to-br from-[var(--primary)] to-[var(--hero-3)] rounded-2xl p-5 sm:p-6 text-white shadow-[0_4px_12px_rgba(23,32,42,0.07)]">
      ${termLabel ? `<span class="inline-block text-xs font-bold px-3 py-1.5 rounded-full bg-white/15 border border-white/20 mb-3">🗓️ ห้วงปฏิบัติหน้าที่ · ${termLabel}</span>` : ''}
      <p class="text-lg sm:text-xl font-extrabold leading-snug [text-wrap:pretty]">${esc(headline)}</p>
      <p class="text-sm text-[var(--primary-soft-line)] mt-1.5 [text-wrap:pretty]">${esc(sub)}</p>
      ${ctx.isAdmin || ctx.isCouncilAdvisor || ctx.isChair ? `
      <div class="flex flex-wrap gap-2 mt-4">
        ${ctx.isAdmin || ctx.isCouncilAdvisor ? `<button type="button" class="goto-view px-4 py-2 rounded-[10px] bg-[var(--hero-btn)] text-[var(--hero-btn-fg)] text-sm font-bold hover:opacity-90" data-view="settings">⚙️ ตั้งค่าระบบ</button>` : ''}
        ${canUseRolePreview() && !isRolePreviewActive() ? `<button type="button" class="btn-open-role-preview px-4 py-2 rounded-[10px] bg-[var(--gold-soft)] border border-[var(--gold-soft-line)] text-[var(--gold-ink)] text-sm font-bold hover:opacity-90 inline-flex items-center gap-1.5">${councilIcon('users', 'w-4 h-4')} จำลองมุมมองหลายบทบาท</button>` : ''}
        <a href="council-election.html" target="_blank" class="px-4 py-2 rounded-[10px] bg-white/10 border border-white/25 text-white text-sm font-bold hover:bg-white/20">🗳️ หน้าลงคะแนน</a>
      </div>` : ''}
    </div>`
}

function renderHomeActivitySummary() {
  if (activities === null) { loadActivities(); return cardShell('📅 กิจกรรมประจำปี', '<p class="text-sm text-[var(--muted-2)] text-center py-8">⏳ กำลังโหลด...</p>') }
  const counts = {}
  activities.forEach(a => { counts[a.status] = (counts[a.status] ?? 0) + 1 })
  const tiles = `
    <div class="grid grid-cols-4 gap-2 mb-3">
      ${ACT_SUMMARY_TILES.map(([k, label, box, num]) => `
        <div class="rounded-[10px] border ${box} p-2 text-center">
          <p class="text-lg font-bold ${num}">${counts[k] ?? 0}</p>
          <p class="text-[0.625rem] text-[var(--muted)]">${label}</p>
        </div>`).join('')}
    </div>`
  const upcoming = [...activities].sort((a, b) => new Date(a.activity_date || 0) - new Date(b.activity_date || 0)).slice(0, 5)
  const list = upcoming.length ? `
    <div class="space-y-0.5">
      ${upcoming.map(a => {
        const [label, fg, bg] = ACT_STATUS_BADGE[a.status] ?? ['—', 'text-[var(--muted)]', 'bg-[var(--bg-2)]']
        return `
        <div class="flex items-center justify-between gap-2 py-1.5 border-b border-[var(--line-soft)] last:border-0">
          <div class="min-w-0">
            <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(a.title)}</p>
            <p class="text-[0.6875rem] text-[var(--muted-2)]">${a.activity_date ? new Date(a.activity_date).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'} ${a.owner_text ? '· ' + esc(a.owner_text) : ''}</p>
          </div>
          <span class="flex-shrink-0 text-[0.625rem] font-bold px-2 py-1 rounded-full ${bg} ${fg}">${label}</span>
        </div>`
      }).join('')}
    </div>` : `<p class="text-sm text-[var(--muted-2)] text-center py-6">ยังไม่มีกิจกรรม</p>`
  return cardShell('📅 กิจกรรมประจำปี', tiles + list, 'activities', 'ดูทั้งหมด')
}

function renderHomeCouncilPreview() {
  const chairs = ['M', 'W'].map(g => ctx.members.find(m => m.status === 'active' && m.council_positions?.gender === g && m.council_positions?.is_elected))
  const body = chairs.some(Boolean) ? `
    <div class="space-y-3">
      ${chairs.map((m, i) => {
        const g = i === 0 ? 'M' : 'W'
        if (!m) return `<div class="rounded-xl border border-dashed border-[var(--line)] p-3 text-center text-xs text-[var(--muted-2)]">ยังไม่มีประธานสภา${GENDER_LABEL[g]}</div>`
        const isW = g === 'W'
        return `
        <div class="flex items-center gap-3 rounded-xl border p-3 ${isW ? 'bg-[var(--pink-soft)] border-[var(--pink-soft-line)]' : 'bg-[var(--primary-soft)] border-[var(--primary-soft-line)]'}">
          ${studentPhoto(m.students, 'w-12 h-16')}
          <div class="min-w-0">
            <p class="text-[0.6875rem] font-bold ${isW ? 'text-[var(--pink)]' : 'text-[var(--primary)]'}">${esc(m.council_positions?.position_name ?? ('ประธานสภานักเรียนฝ่าย' + GENDER_LABEL[g]))}</p>
            <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(m.students?.full_name ?? '—')}</p>
            <p class="text-xs text-[var(--muted)]">${esc(m.students?.main_room ?? '')}</p>
          </div>
        </div>`
      }).join('')}
    </div>` : `<p class="text-sm text-[var(--muted-2)] text-center py-6">ยังไม่มีสภานักเรียนชุดปัจจุบัน</p>`
  return cardShell('🏛️ สภานักเรียนชุดปัจจุบัน', body, 'roster', 'ดูโครงสร้าง')
}

// พรีวิวสถิติการสมัครสภานักเรียนสำหรับแอดมิน/ผู้บริหาร — โชว์ตรงหน้าหลักทันที ไม่ต้องกดเข้าแท็บ
// "ระบบ" (ไอคอนเฟือง) > "ภาพรวม" ก่อนถึงจะเห็นแบบเดิม (ผู้ใช้ขอ 2026-08-29) ใช้ adminApps ชุด
// เดียวกับ renderExecDashboardView, โหลดผ่าน loadAdminApps() เดิม — render() หลังโหลดเสร็จจะ
// dispatch กลับมาหน้านี้เองเพราะ activeView ยังเป็น 'overview' อยู่ ไม่ต้องเขียน loader ใหม่
function renderHomeApplicationsPreview() {
  if (!ctx.isAdmin && !ctx.isExecutive) return ''
  if (adminApps === null) {
    loadAdminApps()
    return cardShell('📋 การสมัครสภานักเรียน', `<p class="text-xs text-[var(--muted-2)] text-center py-4">⏳ กำลังโหลด...</p>`)
  }
  const total = adminApps.length
  const homeroomEndorsedCount = adminApps.filter(a => a.endorsed_at).length
  const peerEndorsedCount = adminApps.filter(a => a.peer_endorsed_at || applicantIsCurrentMember(a)).length
  const candidateCount = adminApps.filter(a => a.status === 'candidate').length
  const statTile = (n, label, color) => `
    <div class="rounded-xl bg-[var(--surface-2)] p-3 text-center">
      <p class="text-xl font-extrabold" style="color:${color}">${esc(n)}</p>
      <p class="text-[0.6875rem] text-[var(--muted-2)] mt-0.5">${esc(label)}</p>
    </div>`
  const body = `
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
      ${statTile(total, 'สมัครแล้วทั้งหมด', 'var(--ink)')}
      ${statTile(homeroomEndorsedCount, 'ครูที่ปรึกษาสามัญรับรองแล้ว', 'var(--ok)')}
      ${peerEndorsementRequired()
        ? statTile(peerEndorsedCount, 'สภาปัจจุบันรับรองแล้ว', 'var(--ok)')
        : statTile('—', 'สภาปัจจุบันรับรอง (ปิดใช้งาน)', 'var(--muted-2)')}
      ${statTile(candidateCount, 'ว่าที่สภานักเรียน', 'var(--primary)')}
    </div>`
  return cardShell('📋 การสมัครสภานักเรียน', body, 'dashboard', 'ดูรายละเอียด')
}

function renderOverviewView() {
  if (isCouncilStaffView()) {
    if (staffHubLoadedTermId !== selectedCouncilTermId && !staffHubLoading) loadStaffHubData()
    const term = selectedCouncilTerm()
    const advisorIds = new Set((ctx.advisorPositionIds || []).map(Number))
    const advisorDepartmentNames = ctx.isCouncilAdvisor && !ctx.isAdmin
      ? [...new Set((ctx.positions || []).filter(p => advisorIds.has(Number(p.id))).map(p => p.position_name).filter(Boolean))]
      : []
    const termSwitcherHtml = councilTerms.length > 1
      ? `<select id="council-term-switcher" aria-label="เลือกวาระสภานักเรียน" class="flex-shrink-0 rounded-full bg-white/15 border border-white/25 px-3 py-1.5 text-xs font-bold text-white max-w-[160px] truncate [&>option]:text-[#1d1519]">
          ${councilTerms.map(t => `<option value="${t.id}" ${String(t.id) === String(selectedCouncilTermId) ? 'selected' : ''}>${esc(t.term_label)}</option>`).join('')}
        </select>`
      : ''
    return renderStaffCommandCenter({
      ctx,
      esc,
      studentPhoto,
      term,
      termSwitcherHtml,
      actionQueues: currentStaffActionQueues(),
      members: ctx.members ?? [],
      activities: activities ?? [],
      adminApps: adminApps ?? [],
      savingsSnapshot: councilSavingsSnapshot,
      advisorDepartmentNames,
      loading: staffHubLoading,
      canUsePreview: canUseRolePreview(),
      isPreviewActive: isRolePreviewActive(),
    })
  }
  if (isActiveCouncilMember()) {
    if (memberHubLoadedTermId !== selectedCouncilTermId && !memberHubLoading) loadMemberHubData()
    const member = ctx.membership.find(m => m.status === 'active') || ctx.membership[0]
    const term = selectedCouncilTerm()
    const { start: termStartDate } = councilTermDateRange(term)
    const countAsr = ctx.cfg?.council_duty_asr_counts_for_evaluation === 'true'
    const minAttendancePct = ctx.cfg?.council_min_attendance_pct ? Number(ctx.cfg.council_min_attendance_pct) : 80
    const myAttendanceIds = new Set((mySummaryData?.myAttendance ?? []).map(r => Number(r.activity_id)))
    const mandatorySummary = computeMandatoryAttendanceSummary({
      dailyDutyRows: myDailyDutyOverview?.records ?? [],
      activities: mySummaryData?.activities ?? [],
      myAttendanceIds,
      countAsr,
      minAttendancePct,
    })
    const savingsSummary = computeMySavingsSummary({
      snapshot: councilSavingsSnapshot,
      termStartDate,
    })
    const studentGender = normalizeGender(ctx.student?.gender)
    const visibleAnnouncements = (announcements ?? []).filter(a =>
      a.audience === 'all' || a.audience === studentGender || (a.audience === 'candidates' && !!myCouncilCampaign)
    )
    const unackedAnnouncements = visibleAnnouncements.filter(a => a.type === 'ack' && myAcks instanceof Set && !myAcks.has(a.id))
    const pendingAssignments = (myAssignments ?? []).filter(a => a.status !== 'done')
    const todayDow = new Date().getDay()
    const todayRoutines = (myRoutines ?? []).filter(r => r.day_of_week === todayDow)
    const upcomingActivities = [...(mySummaryData?.activities ?? [])].sort((a, b) => new Date(b.activity_date || 0) - new Date(a.activity_date || 0))
    const pendingPeerCount = ctx.cfg.council_require_peer_endorsement === 'true'
      ? (peerEndorsements[member?.id]?.length ?? 0)
      : 0
    const termSwitcherHtml = councilTerms.length > 1
      ? `<select id="council-term-switcher" aria-label="เลือกวาระสภานักเรียน" class="flex-shrink-0 rounded-full bg-white/15 border border-white/25 px-2.5 py-1.5 text-[0.6875rem] font-bold text-white max-w-[110px] truncate [&>option]:text-[#1d1519]">
          ${councilTerms.map(t => `<option value="${t.id}" ${String(t.id) === String(selectedCouncilTermId) ? 'selected' : ''}>${esc(t.term_label)}</option>`).join('')}
        </select>`
      : ''

    return renderMemberHubHome({
      ctx,
      esc,
      studentPhoto,
      termLabel: term?.term_label || '',
      termSwitcherHtml,
      mandatorySummary,
      dutyUnavailable: Boolean(myDailyDutyOverview?.unavailable),
      savingsSummary,
      savingsSnapshot: councilSavingsSnapshot,
      savingsLoading: memberHubLoading || councilSavingsLoading,
      unackedAnnouncements,
      recentAnnouncements: visibleAnnouncements,
      pendingAssignments,
      todayRoutines,
      allRoutines: myRoutines ?? [],
      routineLogDone: myRoutineLogDone ?? new Set(),
      upcomingActivities,
      myAttendanceIds,
      evaluation: member ? (evaluations?.[member.id] ?? null) : null,
      pendingPeerCount,
    })
  }
  const hero = renderHomeHero()
  const personal = renderPersonalCard()
  const entryCard = (flow, icon, label, sub) => `
    <button type="button" class="flow-entry-btn bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--primary-45)] p-4 text-center hover:border-[var(--primary-70)] hover:shadow-[0_4px_12px_rgba(23,32,42,0.07)] transition" data-flow="${flow}">
      <p class="text-2xl mb-1">${icon}</p>
      <p class="text-sm font-bold text-[var(--primary-dark)]">${esc(label)}</p>
      ${sub ? `<p class="text-[0.6875rem] text-[var(--muted-2)] mt-0.5">${esc(sub)}</p>` : ''}
    </button>`
  // เวอร์ชันเด่น — ใช้ตอนเป็นช่วงที่แอดมินเลือกเน้น (หรือคำนวณอัตโนมัติจากวันที่) เท่านั้น
  const featuredEntryCard = (flow, icon, label, sub) => `
    <button type="button" class="flow-entry-btn w-full bg-gradient-to-br from-[var(--primary)] to-[var(--hero-3)] rounded-2xl shadow-[0_4px_14px_rgba(23,32,42,0.15)] p-4 text-left text-white hover:opacity-95 transition flex items-center gap-3" data-flow="${flow}">
      <p class="text-3xl flex-shrink-0">${icon}</p>
      <div class="min-w-0 flex-1">
        <span class="inline-block text-[0.625rem] font-bold px-2 py-0.5 rounded-full bg-white/20 mb-1">🔥 ช่วงนี้</span>
        <p class="text-base font-extrabold [text-wrap:pretty]">${esc(label)}</p>
        ${sub ? `<p class="text-xs text-white/85 mt-0.5 [text-wrap:pretty]">${esc(sub)}</p>` : ''}
      </div>
      <span class="text-white/70 flex-shrink-0">→</span>
    </button>`
  const hasElection = ctx.elections.length > 0
  // ยังไม่มี council_election_config เลย — ซ่อนปุ่มไปเลยสำหรับคนทั่วไป ส่วนแอดมิน
  // ยังเห็นปุ่มไว้พาไปตั้งค่าเปิดใช้งานได้ แต่เปลี่ยนข้อความให้ตรงสถานะจริง ไม่ใช่กล่องว่าง
  const showElectionEntry = hasElection || ctx.isAdmin
  const showApplyEntry = ctx.role === 'student' && isStudentEligibleByGrade(ctx.student)
  const electionLabel = hasElection ? 'การเลือกตั้ง' : 'ตั้งค่าการเลือกตั้ง'
  const electionSub = hasElection ? '' : 'ยังไม่เปิดใช้งาน — แตะเพื่อตั้งค่า'

  // จุดเด่นหน้าหลัก (สเปคใหม่ผู้ใช้ขอ 2026-08-17) — สลับให้ปุ่ม "สมัครสภานักเรียน"/"การเลือกตั้ง"
  // อันไหนเด่นกว่าตามช่วงเวลาปัจจุบัน มีผลก็ต่อเมื่อโชว์ทั้งสองปุ่มพร้อมกันเท่านั้น (ถ้ามีปุ่มเดียว
  // ไม่มีอะไรให้เทียบ ใช้สไตล์ปกติเหมือนเดิม ไม่ต้องเปลี่ยนพฤติกรรมเดิมของกรณีนั้น)
  const featured = (showApplyEntry && showElectionEntry) ? computeFeaturedPhase() : 'none'

  let entryCards = ''
  if (showApplyEntry && showElectionEntry && featured !== 'none') {
    const applyBlock = featured === 'apply' ? featuredEntryCard('apply', '📝', 'สมัครสภานักเรียน', 'เปิดรับสมัครสภานักเรียนวาระใหม่') : entryCard('apply', '📝', 'สมัครสภานักเรียน')
    const electionBlock = featured === 'election' ? featuredEntryCard('election', '🗳️', electionLabel, electionSub || 'เปิดใช้งานอยู่ ณ ขณะนี้') : entryCard('election', '🗳️', electionLabel, electionSub)
    entryCards = `<div class="space-y-3">${featured === 'apply' ? applyBlock + electionBlock : electionBlock + applyBlock}</div>`
  } else if (showApplyEntry || showElectionEntry) {
    const cols = showApplyEntry && showElectionEntry ? 'grid-cols-2' : 'grid-cols-1'
    entryCards = `
    <div class="grid ${cols} gap-3">
      ${showApplyEntry ? entryCard('apply', '📝', 'สมัครสภานักเรียน') : ''}
      ${showElectionEntry ? entryCard('election', '🗳️', electionLabel, electionSub) : ''}
    </div>`
  }
  return `<div class="space-y-4">
    ${hero}
    ${personal}
    ${renderHomeApplicationsPreview()}
    ${entryCards}
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      ${renderHomeActivitySummary()}
      ${renderHomeCouncilPreview()}
    </div>
  </div>`
}

// ─── สมัครสภานักเรียน — เฉพาะนักเรียนที่เชื่อมบัญชีแล้ว ─────────────────────────────
function renderApplyView() {
  if (ctx.role !== 'student') return ''
  if (!ctx.student) {
    return `<div class="bg-[var(--gold-soft)] border border-[var(--gold-soft-line)] rounded-2xl p-4 text-center text-[var(--gold-ink)] text-sm">
      ⚠️ ยังไม่ได้เชื่อมบัญชีกับข้อมูลนักเรียน ติดต่อผู้ดูแลระบบเพื่อสมัครสภานักเรียน
    </div>`
  }

  const gender = normalizeGender(ctx.student.gender)
  const positionsForGender = ctx.positions.filter(p => p.gender === gender && !['เลขานุการ', 'เหรัญญิก'].includes(p.position_name))
  const appliedIds = new Set(ctx.applications.filter(a => a.status !== 'rejected').map(a => a.position_id))
  const openPositions = positionsForGender.filter(p => p.position_name !== UNASSIGNED_POSITION_NAME && !appliedIds.has(p.id))

  if (!gender) {
    return `<div class="bg-[var(--gold-soft)] border border-[var(--gold-soft-line)] rounded-2xl p-4 text-center text-[var(--gold-ink)] text-sm">
      ⚠️ ไม่พบข้อมูลเพศของนักเรียน ติดต่อผู้ดูแลระบบเพื่อสมัครสภานักเรียน
    </div>`
  }

  if (!isStudentEligibleByGrade(ctx.student)) {
    return `<div class="bg-[var(--gold-soft)] border border-[var(--gold-soft-line)] rounded-2xl p-4 text-center text-[var(--gold-ink)] text-sm">
      ⚠️ ${esc(councilEligibilityMessage(ctx.student))}
      <p class="mt-1 text-xs">${esc(ctx.student.main_room || ctx.student.religion_room || 'ไม่พบข้อมูลห้อง')}</p>
    </div>`
  }

  if (!showApplyForm) {
    return `
      <button id="btn-open-apply" type="button"
        class="w-full bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--primary-45)] p-4 text-left hover:border-[var(--primary-70)] transition flex items-center justify-between gap-3 ${openPositions.length ? '' : 'opacity-50 pointer-events-none'}">
        <div>
          <p class="text-sm font-bold text-[var(--primary-dark)]">📝 สมัครสภานักเรียน${GENDER_LABEL[gender]}</p>
          <p class="text-xs text-[var(--muted-2)] mt-0.5">${openPositions.length ? `เปิดรับ ${openPositions.length} ตำแหน่ง` : 'ไม่มีตำแหน่งเปิดรับ (สมัครครบแล้ว หรือยังไม่เปิดรับ)'}</p>
        </div>
        <span class="text-[var(--primary-70)]">→</span>
      </button>`
  }

  const stepBody = applyDraftPrompt ? renderApplyDraftPrompt()
    : applyStep === 1 ? renderApplyStep1(openPositions)
    : applyStep === 2 ? renderApplyStep2()
    : applyStep === 3 ? renderApplyStep3()
    : applyStep === 4 ? renderApplyStep4()
    : applyStep === 5 ? renderApplyStep5()
    : renderApplyStep6(gender)

  return `
    <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--primary-45)] p-4">
      <div class="flex items-center justify-between mb-1">
        <p class="text-sm font-bold text-[var(--primary-dark)]">📝 ใบสมัครสภานักเรียน${GENDER_LABEL[gender]}</p>
        <button type="button" id="btn-cancel-apply" class="text-xs text-[var(--muted)] hover:text-[var(--bad)]">ยกเลิก ✕</button>
      </div>
      ${applyDraftPrompt ? '' : renderApplyProgress()}
      ${stepBody}
    </div>
    ${showApplyConfirm ? renderApplyConfirmModal() : ''}`
}

function renderApplyDraftPrompt() {
  const stepLabel = applyStepLabels()[applyDraftPrompt.step - 1] ?? ''
  const savedDate = applyDraftPrompt.savedAt ? new Date(applyDraftPrompt.savedAt).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' }) : ''
  return `
    <div class="text-center py-4 space-y-3">
      <p class="text-3xl">📝</p>
      <p class="text-sm font-bold text-[var(--ink)]">พบข้อมูลที่กรอกค้างไว้</p>
      <p class="text-xs text-[var(--muted-2)]">กรอกถึงขั้นตอนที่ ${applyDraftPrompt.step}/${applyStepLabels().length} · ${esc(stepLabel)}${savedDate ? ` · บันทึกล่าสุด ${savedDate}` : ''}</p>
      <p class="text-[0.6875rem] text-[var(--gold-ink)] bg-[var(--gold-soft)] border border-[var(--gold-soft-line)] rounded-xl p-2.5 text-left">⚠️ รูปถ่าย/ไฟล์เกียรติบัตรที่เคยแนบไว้ต้องแนบใหม่อีกครั้ง (เบราว์เซอร์เก็บไฟล์ข้ามการปิดหน้าไม่ได้) ส่วนข้อความอื่นๆ กู้คืนให้ครบ</p>
      <div class="flex gap-2 pt-1">
        <button type="button" id="btn-apply-draft-discard" class="flex-1 py-2.5 rounded-xl border border-[var(--line)] text-sm text-[var(--ink-2)]">เริ่มใหม่</button>
        <button type="button" id="btn-apply-draft-resume" class="flex-1 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold">กู้คืนข้อมูล</button>
      </div>
    </div>`
}

const APPLY_STEP_LABELS_BASE = ['เลือกตำแหน่ง', 'เกรดเฉลี่ย & แรงจูงใจ', 'รูปถ่าย', 'วิดีโอแนะนำตัว', 'เกียรติบัตร/รางวัล']

// ขั้น "เลือกพี่สภาที่ต้องการให้รับรอง" โผล่เฉพาะตอนแอดมินเปิดใช้ council_require_peer_endorsement
function applyRequiresPeerEndorserStep() {
  return ctx.cfg.council_require_peer_endorsement === 'true'
}
function applyStepLabels() {
  return applyRequiresPeerEndorserStep() ? [...APPLY_STEP_LABELS_BASE, 'เลือกพี่สภารับรอง'] : APPLY_STEP_LABELS_BASE
}

function renderApplyProgress() {
  const labels = applyStepLabels()
  return `
    <div class="flex items-center gap-1.5 mb-3">
      ${labels.map((_, i) => `<div class="flex-1 h-1.5 rounded-full ${i + 1 <= applyStep ? 'bg-[var(--primary)]' : 'bg-[var(--line-soft)]'}"></div>`).join('')}
    </div>
    <p class="text-xs font-bold text-[var(--muted)] mb-3">ขั้นตอนที่ ${applyStep}/${labels.length} · ${labels[applyStep - 1]}</p>`
}

function renderApplyStep1(openPositions) {
  return `
    <form id="apply-step1-form" class="space-y-3">
      <div>
        <label class="block text-xs font-semibold text-[var(--muted)] mb-1.5">ตำแหน่งที่สมัคร <span class="text-[var(--bad)]">*</span></label>
        <select name="positionId" required class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]">
          <option value="">— เลือกตำแหน่ง —</option>
          ${openPositions.map(p => `<option value="${p.id}" ${applyData.positionId === String(p.id) ? 'selected' : ''}>${esc(p.position_name)}</option>`).join('')}
        </select>
        ${!openPositions.length ? '<p class="text-xs text-[var(--gold-ink)] mt-1.5">ไม่มีตำแหน่งเปิดรับในขณะนี้</p>' : ''}
      </div>
      <button type="submit" class="w-full py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold" ${!openPositions.length ? 'disabled' : ''}>ถัดไป →</button>
    </form>`
}

function renderApplyStep2() {
  const minGpa = ctx.cfg.council_min_gpa || '2.50'
  const minGpaRel = ctx.cfg.council_min_gpa_religious || '2.50'
  return `
    <form id="apply-step2-form" class="space-y-3">
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-[var(--muted)] mb-1.5">เกรดเฉลี่ยสามัญ <span class="text-[var(--bad)]">*</span></label>
          <input name="gpaGeneral" type="number" step="0.01" min="0" max="4" required value="${esc(applyData.gpaGeneral)}" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
          <p class="text-[0.6875rem] text-[var(--muted-2)] mt-1">ต้อง ≥ ${esc(minGpa)}</p>
        </div>
        <div>
          <label class="block text-xs font-semibold text-[var(--muted)] mb-1.5">เกรดเฉลี่ยศาสนา <span class="text-[var(--bad)]">*</span></label>
          <input name="gpaReligious" type="number" step="0.01" min="0" max="4" required value="${esc(applyData.gpaReligious)}" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
          <p class="text-[0.6875rem] text-[var(--muted-2)] mt-1">ต้อง ≥ ${esc(minGpaRel)}</p>
        </div>
      </div>
      <div>
        <label class="block text-xs font-semibold text-[var(--muted)] mb-1.5">แรงจูงใจ / นโยบาย <span class="text-[var(--bad)]">*</span></label>
        <textarea name="motivation" required rows="4" placeholder="เล่าเหตุผลที่อยากสมัคร หรือแนวทางที่จะทำถ้าได้รับเลือก (อย่างน้อย 10 ตัวอักษร)"
          class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(applyData.motivation)}</textarea>
      </div>
      <div class="flex gap-2">
        <button type="button" id="btn-apply-back" class="flex-1 py-2.5 rounded-xl border border-[var(--line)] text-sm text-[var(--ink-2)]">← ย้อนกลับ</button>
        <button type="submit" class="flex-1 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold">ถัดไป →</button>
      </div>
    </form>`
}

function renderApplyStep3() {
  return `
    <div class="space-y-3">
      <label class="block text-xs font-semibold text-[var(--muted)] mb-1.5">รูปถ่าย <span class="text-[var(--bad)]">*</span></label>
      ${applyPhotoPreviewUrl ? `<img src="${applyPhotoPreviewUrl}" class="w-24 h-32 rounded-[10px] object-cover border-2 border-white shadow-[0_3px_9px_rgba(23,32,42,.15),0_0_0_1px_var(--line)]" />` : ''}
      <input id="apply-photo" type="file" accept="image/*" class="w-full text-xs" />
      <p class="text-[0.6875rem] text-[var(--muted-2)]">ใช้รูปหน้าตรง ชัดเจน — ระบบจะย่อขนาดให้อัตโนมัติ</p>
      <div class="flex gap-2 pt-1">
        <button type="button" id="btn-apply-back" class="flex-1 py-2.5 rounded-xl border border-[var(--line)] text-sm text-[var(--ink-2)]">← ย้อนกลับ</button>
        <button type="button" id="btn-apply-step3-next" class="flex-1 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold">ถัดไป →</button>
      </div>
    </div>`
}

function renderApplyStep4() {
  const brief = (() => { try { return JSON.parse(ctx.cfg.council_video_brief || '[]') } catch { return [] } })()
  const maxMin = ctx.cfg.council_video_max_minutes || '3'
  return `
    <form id="apply-step4-form" class="space-y-3">
      <div>
        <label class="block text-xs font-semibold text-[var(--muted)] mb-1.5">ลิงก์วิดีโอแนะนำตัว <span class="text-[var(--bad)]">*</span></label>
        <input name="videoUrl" type="url" required placeholder="https://..." value="${esc(applyData.videoUrl)}" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
        <p class="text-[0.6875rem] text-[var(--muted-2)] mt-1">ความยาวไม่เกิน ${esc(maxMin)} นาที (ลิงก์ YouTube/Google Drive/TikTok ที่เปิดดูได้)</p>
      </div>
      ${brief.length ? `
        <div class="bg-[var(--primary-soft)] border border-[var(--primary-soft-line)] rounded-xl p-3">
          <p class="text-xs font-bold text-[var(--primary-dark)] mb-1.5">🎬 หัวข้อที่ควรพูดถึงในวิดีโอ</p>
          <ul class="text-xs text-[var(--ink-2)] space-y-1 list-disc list-inside">
            ${brief.map(b => `<li>${esc(b)}</li>`).join('')}
          </ul>
        </div>` : ''}
      <div class="flex gap-2 pt-1">
        <button type="button" id="btn-apply-back" class="flex-1 py-2.5 rounded-xl border border-[var(--line)] text-sm text-[var(--ink-2)]">← ย้อนกลับ</button>
        <button type="submit" class="flex-1 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold">ถัดไป →</button>
      </div>
    </form>`
}

function renderApplyStep5() {
  const validCount = applyCertificates.filter(c => c.file && c.title.trim()).length
  const minCerts = minApplyCertificates()
  const itemCard = (c, i) => `
    <div class="rounded-xl border border-[var(--line)] p-3 space-y-2" data-cert-idx="${i}">
      <div class="flex items-center justify-between">
        <p class="text-xs font-bold text-[var(--muted)]">รายการที่ ${i + 1}</p>
        ${applyCertificates.length > 1 ? `<button type="button" class="btn-remove-cert text-xs text-[var(--bad)]" data-idx="${i}">🗑️ ลบ</button>` : ''}
      </div>
      <input type="text" class="cert-title-input w-full border border-[var(--line)] rounded-xl px-3 py-2 text-sm bg-[var(--surface)] text-[var(--ink)]"
        placeholder="ชื่อรางวัล/กิจกรรม เช่น รางวัลชนะเลิศการแข่งขันโต้วาทีระดับจังหวัด" data-idx="${i}" value="${esc(c.title)}" />
      <div class="flex items-center gap-2">
        ${c.file ? (c.isPdf
          ? `<span class="w-10 h-10 rounded-lg bg-[var(--surface-2)] border border-[var(--line)] flex items-center justify-center text-lg flex-shrink-0">📄</span>`
          : `<img src="${c.previewUrl}" class="w-10 h-10 rounded-lg object-cover border border-[var(--line)] flex-shrink-0" />`) : ''}
        <input type="file" accept="image/*,.pdf,application/pdf" class="cert-file-input text-xs flex-1 min-w-0" data-idx="${i}" />
      </div>
    </div>`
  return `
    <div class="space-y-3">
      <div>
        <label class="block text-xs font-semibold text-[var(--muted)] mb-1">เกียรติบัตร/รางวัลจากการแข่งขันหรือกิจกรรมนอกโรงเรียน <span class="text-[var(--bad)]">*</span></label>
        <p class="text-[0.6875rem] ${validCount >= minCerts ? 'text-[var(--ok)]' : 'text-[var(--muted-2)]'}">แนบได้ทั้งรูปภาพและไฟล์ PDF — ต้องมีอย่างน้อย ${minCerts} รายการ (ตอนนี้ครบ ${validCount}/${minCerts})</p>
      </div>
      <div class="space-y-2.5">${applyCertificates.map(itemCard).join('')}</div>
      <button type="button" id="btn-add-cert" class="w-full py-2 rounded-xl border border-dashed border-[var(--line)] text-xs font-bold text-[var(--muted)] hover:bg-[var(--surface-2)]">＋ เพิ่มรายการ</button>
      <div class="flex gap-2 pt-1">
        <button type="button" id="btn-apply-back" class="flex-1 py-2.5 rounded-xl border border-[var(--line)] text-sm text-[var(--ink-2)]">← ย้อนกลับ</button>
        <button type="button" id="btn-apply-step5-next" class="flex-1 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold">${applyRequiresPeerEndorserStep() ? 'ถัดไป →' : 'ตรวจสอบและยืนยัน →'}</button>
      </div>
    </div>`
}

// ขั้นเลือก "พี่สภาที่ต้องการให้รับรอง" — โผล่เฉพาะตอนแอดมินเปิด council_require_peer_endorsement
// แสดงเฉพาะสมาชิกสภา active เพศเดียวกับตำแหน่งที่สมัคร (ไม่รวมตัวเอง กันเลือกตัวเองรับรองตัวเอง)
// เลือกได้คนเดียว — ใบสมัครจะไปเข้าคิวเฉพาะของคนที่ถูกเลือกเท่านั้น (ไม่ใช่ pool กลางเหมือนเดิม)
function renderApplyStep6(gender) {
  const candidates = (ctx.members || [])
    .filter(m => m.council_positions?.gender === gender && m.student_id !== ctx.student.id)
    .sort((a, b) => (a.council_positions?.sort_order ?? 0) - (b.council_positions?.sort_order ?? 0))

  if (!candidates.length) {
    return `
      <div class="space-y-3">
        <div class="bg-[var(--gold-soft)] border border-[var(--gold-soft-line)] rounded-xl p-3 text-xs text-[var(--gold-ink)]">
          ⚠️ ตอนนี้ยังไม่มีสมาชิกสภานักเรียน${GENDER_LABEL[gender]}ในระบบให้เลือกเป็นผู้รับรอง กรุณาติดต่อครูที่ปรึกษาสภาหรือผู้ดูแลระบบ
        </div>
        <div class="flex gap-2 pt-1">
          <button type="button" id="btn-apply-back" class="flex-1 py-2.5 rounded-xl border border-[var(--line)] text-sm text-[var(--ink-2)]">← ย้อนกลับ</button>
        </div>
      </div>`
  }

  const card = m => `
    <button type="button" class="btn-pick-peer-endorser w-full flex items-center gap-3 rounded-xl border p-3 text-left transition ${String(applyData.peerEndorserId) === String(m.id) ? 'border-[var(--primary)] bg-[var(--primary-soft)]' : 'border-[var(--line)] hover:border-[var(--primary-45)]'}" data-id="${m.id}">
      ${studentPhoto(m.students, 'w-11 h-14')}
      <div class="min-w-0 flex-1">
        <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(m.students?.full_name ?? '—')}</p>
        <p class="text-xs text-[var(--muted)] truncate">${esc(m.council_positions?.position_name ?? '—')} · ${esc(m.students?.main_room ?? '—')}</p>
      </div>
      ${String(applyData.peerEndorserId) === String(m.id) ? `<span class="text-[var(--primary)] text-lg flex-shrink-0">✓</span>` : ''}
    </button>`

  return `
    <div class="space-y-3">
      <p class="text-xs text-[var(--muted-2)]">เลือกสมาชิกสภานักเรียน${GENDER_LABEL[gender]}ที่ต้องการให้เป็นผู้รับรองใบสมัครของคุณ — ใบสมัครจะรอเฉพาะคนที่เลือกเท่านั้น</p>
      <div class="space-y-2 max-h-96 overflow-y-auto">${candidates.map(card).join('')}</div>
      <div class="flex gap-2 pt-1">
        <button type="button" id="btn-apply-back" class="flex-1 py-2.5 rounded-xl border border-[var(--line)] text-sm text-[var(--ink-2)]">← ย้อนกลับ</button>
        <button type="button" id="btn-apply-step6-next" class="flex-1 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold" ${applyData.peerEndorserId ? '' : 'disabled'}>ตรวจสอบและยืนยัน →</button>
      </div>
    </div>`
}

// ป๊อบอัพสรุปข้อมูลก่อนส่งจริง (สเปคข้อ 8.2 — insert เมื่อกด "ยืนยันการสมัคร" เท่านั้น)
function renderApplyConfirmModal() {
  const position = ctx.positions.find(p => p.id === Number(applyData.positionId))
  const s = ctx.student
  const peerEndorser = applyData.peerEndorserId ? (ctx.members || []).find(m => String(m.id) === String(applyData.peerEndorserId)) : null
  return `
    <div class="fixed inset-0 z-[80] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4" id="apply-confirm-backdrop">
      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_8px_28px_rgba(11,20,16,0.25)] max-w-md w-full max-h-[85vh] overflow-y-auto p-5">
        <p class="text-base font-bold text-[var(--ink)] mb-3">📋 ตรวจสอบก่อนส่งใบสมัคร</p>
        <div class="space-y-2.5 text-sm">
          <div class="flex items-center gap-3 pb-2.5 border-b border-[var(--line-soft)]">
            ${applyPhotoPreviewUrl ? `<img src="${applyPhotoPreviewUrl}" class="w-12 h-16 rounded-[10px] object-cover border-2 border-white shadow-[0_3px_9px_rgba(23,32,42,.15),0_0_0_1px_var(--line)] flex-shrink-0" />` : ''}
            <div class="min-w-0">
              <p class="font-bold text-[var(--ink)] truncate">${esc(s?.full_name ?? '—')}</p>
              <p class="text-xs text-[var(--muted-2)]">${esc(s?.student_code ?? '')} · ${esc(s?.main_room ?? '')}</p>
            </div>
          </div>
          <div class="flex justify-between gap-2"><span class="text-[var(--muted)] flex-shrink-0">ตำแหน่ง</span><span class="font-bold text-[var(--ink)] text-right">${esc(position?.position_name ?? '—')}</span></div>
          <div class="flex justify-between gap-2"><span class="text-[var(--muted)] flex-shrink-0">เกรดสามัญ</span><span class="font-bold text-[var(--ink)]">${esc(applyData.gpaGeneral)}</span></div>
          <div class="flex justify-between gap-2"><span class="text-[var(--muted)] flex-shrink-0">เกรดศาสนา</span><span class="font-bold text-[var(--ink)]">${esc(applyData.gpaReligious)}</span></div>
          <div class="flex justify-between gap-2"><span class="text-[var(--muted)] flex-shrink-0">รูปถ่าย</span><span class="font-bold ${applyPhotoFile ? 'text-[var(--ok)]' : 'text-[var(--bad)]'}">${applyPhotoFile ? '✅ แนบแล้ว' : '❌ ยังไม่ได้แนบ'}</span></div>
          <div class="flex justify-between gap-2"><span class="text-[var(--muted)] flex-shrink-0">วิดีโอ</span><span class="font-bold text-[var(--ink)] truncate">${esc(applyData.videoUrl)}</span></div>
          <div class="flex justify-between gap-2"><span class="text-[var(--muted)] flex-shrink-0">เกียรติบัตร/รางวัล</span><span class="font-bold text-[var(--ok)]">✅ ${applyCertificates.filter(c => c.file && c.title.trim()).length} รายการ</span></div>
          ${peerEndorser ? `<div class="flex justify-between gap-2"><span class="text-[var(--muted)] flex-shrink-0">พี่สภาที่ขอให้รับรอง</span><span class="font-bold text-[var(--ink)] text-right">${esc(peerEndorser.students?.full_name ?? '—')}</span></div>` : ''}
          <div>
            <p class="text-[var(--muted)] mb-1">แรงจูงใจ</p>
            <p class="text-[var(--ink-2)] bg-[var(--surface-2)] rounded-[10px] p-2.5">${esc(applyData.motivation)}</p>
          </div>
        </div>
        <div class="flex gap-2 pt-4 mt-3 border-t border-[var(--line-soft)]">
          <button type="button" id="btn-apply-edit" class="flex-1 py-2.5 rounded-xl border border-[var(--line)] text-sm text-[var(--ink-2)]">✏️ แก้ไข</button>
          <button type="button" id="btn-apply-confirm-submit" class="flex-1 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold">✅ ยืนยันการสมัคร</button>
        </div>
      </div>
    </div>`
}

// ─── ใบสมัครของฉัน — ประวัติ+สถานะใบสมัครทุกใบ + สมาชิกภาพปัจจุบัน (subtab ในโฟลว์สมัคร) ──
function renderMyApplicationsList() {
  if (!ctx.student) return ''
  if (!ctx.applications.length && !ctx.membership.length) {
    return `<p class="text-sm text-[var(--muted-2)] text-center py-16">ยังไม่เคยสมัครสภานักเรียน</p>`
  }
  return `
    <div class="space-y-2">
      ${ctx.membership.map(m => `
        <div class="bg-[var(--ok-soft)] border border-[var(--ok-soft-line)] rounded-xl p-3">
          <p class="text-xs text-[var(--ok)] font-bold">ตำแหน่งปัจจุบัน</p>
          <p class="text-sm font-bold text-[#0d4d36]">${esc(m.council_positions?.position_name ?? '—')} <span class="text-xs font-normal">(สภา${esc(GENDER_LABEL[m.council_positions?.gender] ?? '')})</span></p>
        </div>`).join('')}
      ${ctx.applications.map(a => `
        <div class="bg-[var(--surface)] rounded-xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-3 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <div class="min-w-0">
              <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(a.council_positions?.position_name ?? '—')}</p>
              <p class="text-xs text-[var(--muted-2)]">${new Date(a.created_at).toLocaleDateString('th-TH', { dateStyle: 'medium' })}</p>
            </div>
            <span class="flex-shrink-0 text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--bg-2)] text-[var(--ink-2)]">${esc(APPLICATION_STATUS_LABEL[a.status] ?? a.status)}</span>
          </div>
          <button type="button" class="btn-view-my-app-detail w-full text-xs font-bold py-1.5 rounded-[10px] border border-[var(--line)] text-[var(--ink-2)] hover:bg-[var(--surface-2)]" data-id="${a.id}">📄 ดูใบสมัคร</button>
        </div>`).join('')}
    </div>
    ${renderMyAppDetailModal()}`
}

// ─── สถานะการเลือกตั้ง — โหวตจริง (นักเรียน) + ตั้งช่วงเวลา/ประกาศผล+แต่งตั้ง (แอดมิน) ──────
function electionOf(gender) {
  return ctx.elections.find(e => e.gender === gender && e.academic_year === electionYear) || null
}

async function loadCandidates(gender, electionConfigId) {
  candidatesByGender[gender] = await getCandidatesForElection(electionConfigId).catch(() => [])
  render()
}

async function loadElectionResults(gender, electionConfigId) {
  const [tally, eligible] = await Promise.all([
    getVoteTally(electionConfigId).catch(() => ({})),
    getEligibleVoterCount(gender).catch(() => 0),
  ])
  electionResults[gender] = { tally, eligible }
  render()
}

function renderElectionView() {
  return `<div class="space-y-4">${['M', 'W'].map(renderElectionBlock).join('')}</div>`
}

function renderElectionBlock(gender) {
  const e = electionOf(gender)
  const myGender = ctx.student ? normalizeGender(ctx.student.gender) : null
  const isMine = ctx.role === 'student' && myGender === gender

  if (!e) {
    return `
      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4">
        <p class="text-sm font-bold text-[var(--ink-2)] mb-1">🗳️ สภา${GENDER_LABEL[gender]}</p>
        <p class="text-xs text-[var(--muted-2)]">ยังไม่เปิดการเลือกตั้ง</p>
        ${(ctx.isAdmin || ctx.isCouncilAdvisor) ? `<button type="button" class="btn-create-election mt-2 px-4 py-2 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-xs font-bold" data-gender="${gender}">เปิดใช้งานการเลือกตั้ง</button>` : ''}
      </div>`
  }

  const now = new Date()
  const opens = e.opens_at ? new Date(e.opens_at) : null
  const closes = e.closes_at ? new Date(e.closes_at) : null
  const isOpen = !!(opens && opens <= now && (!closes || closes > now))
  const isClosed = !!(closes && closes <= now)
  const published = !!e.results_published_at

  const status = published ? { label: '✅ ประกาศผลแล้ว', cls: 'bg-[var(--ok-soft-line)] text-[#106143]' }
    : isClosed ? { label: '🔒 ปิดโหวตแล้ว รอประกาศผล', cls: 'bg-[var(--gold-soft-line)] text-[var(--gold-ink)]' }
    : isOpen ? { label: '🗳️ กำลังเปิดโหวต', cls: 'bg-[var(--primary-soft-line)] text-[var(--primary-dark)]' }
    : { label: '⏳ ยังไม่เปิดโหวต', cls: 'bg-[var(--bg-2)] text-[var(--muted)]' }

  let body = ''
  if (published) {
    if (candidatesByGender[gender] === undefined) loadCandidates(gender, e.id)
    if (!electionResults[gender]) loadElectionResults(gender, e.id)
    const winner = ctx.members.find(m => m.council_positions?.gender === gender && m.council_positions?.is_elected)
    const winnerCard = winner ? `
      <div class="flex items-center gap-3 bg-[var(--ok-soft)] rounded-xl p-3 mt-2">
        ${studentPhoto(winner.students, 'w-12 h-16')}
        <div class="min-w-0">
          <p class="text-[0.6875rem] text-[var(--ok)] font-bold">ผู้ได้รับเลือกตั้ง</p>
          <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(winner.students?.full_name ?? '—')}</p>
        </div>
      </div>` : `<p class="text-xs text-[var(--muted-2)] mt-2">ประกาศผลแล้ว</p>`

    // คะแนนรายคนเป็นแถบ + สรุปผู้มีสิทธิ์/ใช้สิทธิ์ (สเปคข้อ 8.13)
    const results = electionResults[gender]
    const candidates = candidatesByGender[gender]
    let tallyBody = ''
    if (results && candidates?.length) {
      const totalVotes = Object.values(results.tally).reduce((a, b) => a + b, 0)
      const turnoutPct = results.eligible ? Math.round((totalVotes / results.eligible) * 100) : 0
      const sorted = candidates.slice().sort((a, b) => (results.tally[b.id] ?? 0) - (results.tally[a.id] ?? 0))
      tallyBody = `
        <div class="mt-3 space-y-2">
          ${sorted.map(c => {
            const v = results.tally[c.id] ?? 0
            const pct = totalVotes ? Math.round((v / totalVotes) * 100) : 0
            return `
              <div class="text-xs">
                <div class="flex justify-between mb-0.5"><span class="text-[var(--ink-2)] truncate">${esc(c.students?.full_name ?? '—')}</span><span class="font-bold text-[var(--ink)] flex-shrink-0">${v} คะแนน</span></div>
                <div class="h-2 rounded-full bg-[var(--bg-2)] overflow-hidden"><div class="h-full bg-[var(--primary)]" style="width:${pct}%"></div></div>
              </div>`
          }).join('')}
        </div>
        <p class="text-[0.6875rem] text-[var(--muted-2)] mt-2">👥 ผู้มีสิทธิ์ ${results.eligible} คน · ใช้สิทธิ์ ${totalVotes} คน (${turnoutPct}%)</p>`
    }
    body = winnerCard + tallyBody
  } else if (isOpen && isMine) {
    // ⚠️ โหวตต้องทำที่จุดลงคะแนนแยก (council-election.html) เท่านั้น — ห้ามโหวตผ่าน session
    // ที่ล็อกอินอยู่ในมือถือตัวเอง (ตัดสินใจย้ำ 2026-08-15) หน้านี้แจ้งสถานะอย่างเดียว
    body = `
      <div class="bg-[var(--primary-soft)] border border-[var(--primary-soft-line)] rounded-xl p-3 mt-2 text-center">
        <p class="text-xs font-bold text-[var(--primary-dark)]">🗳️ กำลังเปิดโหวต — ไปลงคะแนนที่จุดที่โรงเรียนจัดไว้</p>
        <p class="text-[0.6875rem] text-[var(--muted)] mt-1">โหวตผ่านมือถือ/บัญชีตัวเองไม่ได้ ต้องกรอกรหัสนักเรียนที่หน้าจอ ณ จุดลงคะแนนซึ่งมีครูดูแล</p>
      </div>`
  } else if (isClosed && !published) {
    body = `<p class="text-xs text-[var(--muted-2)] mt-2">รอผู้ดูแลระบบประกาศผล</p>`
  } else if (!isOpen && !isClosed) {
    body = `<p class="text-xs text-[var(--muted-2)] mt-2">${e.opens_at ? 'เปิดโหวต ' + new Date(e.opens_at).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' }) : ''}</p>`
  }

  let adminCtrl = ''
  if (ctx.isAdmin || ctx.isCouncilAdvisor) {
    adminCtrl = `
      <div class="mt-3 pt-3 border-t border-[var(--line-soft)] space-y-2">
        <form class="election-window-form flex flex-wrap gap-2 items-end" data-election-id="${e.id}">
          <label class="text-[0.6875rem] text-[var(--muted-2)]">เปิดโหวต<br><input type="datetime-local" name="opens_at" value="${e.opens_at ? e.opens_at.slice(0, 16) : ''}" class="border border-[var(--line)] rounded-[10px] px-2 py-1.5 text-xs"/></label>
          <label class="text-[0.6875rem] text-[var(--muted-2)]">ปิดโหวต<br><input type="datetime-local" name="closes_at" value="${e.closes_at ? e.closes_at.slice(0, 16) : ''}" class="border border-[var(--line)] rounded-[10px] px-2 py-1.5 text-xs"/></label>
          <button type="submit" class="px-3 py-1.5 rounded-[10px] border border-[var(--primary-45)] text-[var(--primary)] text-xs font-bold">บันทึกช่วงเวลา</button>
        </form>
        ${isClosed && !published ? `<button type="button" class="btn-publish-results px-3 py-1.5 rounded-[10px] bg-[var(--ok)] hover:bg-[#106143] text-white text-xs font-bold" data-election-id="${e.id}" data-gender="${gender}">📢 ประกาศผล+แต่งตั้ง</button>` : ''}
        <p class="text-[0.6875rem] text-[var(--muted-2)]">🔗 หน้าโหวต (เปิดที่จุดลงคะแนนเท่านั้น): <a href="council-election.html" target="_blank" class="text-[var(--primary)] underline">council-election.html</a></p>
      </div>`
  }

  return `
    <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4">
      <div class="flex items-center justify-between gap-2">
        <p class="text-sm font-bold text-[var(--ink-2)]">🗳️ สภา${GENDER_LABEL[gender]}</p>
        <span class="text-xs font-bold px-2.5 py-1 rounded-full ${status.cls}">${status.label}</span>
      </div>
      ${body}
      ${adminCtrl}
    </div>`
}

// ─── ผู้สมัครเลือกตั้ง (public browse) ──────────────────────────────────────────
// การ์ดผู้สมัคร — รูปใหญ่ 4:5 + เบอร์ผู้สมัครตัวโตมุมบนซ้าย + เกรด + สโลแกน (สเปคข้อ 8.11)
function renderCandidateCard(c, gender) {
  const photoUrl = c.photo_url || c.students?.image_url || c.students?.photo_url
  const gpaG = c.council_applications?.gpa_general
  const gpaR = c.council_applications?.gpa_religious
  return `
    <button type="button" class="candidate-card-btn text-left rounded-2xl overflow-hidden border border-[var(--line-soft)] bg-[var(--surface)] shadow-[0_4px_12px_rgba(23,32,42,0.07)] hover:border-[var(--primary-45)] transition" data-gender="${gender}" data-id="${c.id}">
      <div class="relative aspect-[4/5] bg-[var(--surface-2)]">
        ${photoUrl
          ? `<img src="${esc(photoUrl)}" class="w-full h-full object-cover" />`
          : `<div class="w-full h-full grid place-items-center text-4xl font-bold text-[var(--primary-70)]">${esc((c.students?.full_name || '?').charAt(0))}</div>`}
        <div class="absolute top-2 left-2 min-w-[2.25rem] h-9 px-1.5 rounded-full bg-[var(--surface)]/90 backdrop-blur text-[var(--primary-dark)] grid place-items-center font-extrabold text-base shadow-[0_2px_8px_rgba(0,0,0,0.2)]">${c.ballot_number}</div>
      </div>
      <div class="p-3">
        <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(c.students?.full_name ?? '—')}</p>
        <p class="text-xs text-[var(--muted)]">${esc(c.students?.main_room ?? '')}</p>
        ${(gpaG != null || gpaR != null) ? `<p class="text-[0.6875rem] text-[var(--muted-2)] mt-0.5">เกรดสามัญ ${esc(gpaG ?? '—')} · ศาสนา ${esc(gpaR ?? '—')}</p>` : ''}
        ${c.slogan ? `<p class="text-xs text-[var(--primary-dark)] font-semibold mt-1.5 line-clamp-2">"${esc(c.slogan)}"</p>` : ''}
      </div>
    </button>`
}

function renderCandidatesView() {
  const block = gender => {
    const e = electionOf(gender)
    const head = `<p class="text-xs font-bold text-[var(--muted-2)] mb-2">สภา${GENDER_LABEL[gender]}</p>`
    if (!e) return `<div>${head}<p class="text-xs text-[var(--muted-2)] text-center py-4">ยังไม่เปิดรับผู้สมัคร</p></div>`
    const list = candidatesByGender[gender]
    if (list === undefined) { loadCandidates(gender, e.id); return `<div>${head}<p class="text-xs text-[var(--muted-2)] text-center py-4">⏳ กำลังโหลด...</p></div>` }
    if (!list.length) return `<div>${head}<p class="text-xs text-[var(--muted-2)] text-center py-4">ยังไม่มีผู้สมัคร</p></div>`
    return `
      <div>
        ${head}
        <div class="grid grid-cols-2 gap-3">${list.map(c => renderCandidateCard(c, gender)).join('')}</div>
      </div>`
  }
  return `<div class="grid grid-cols-1 lg:grid-cols-2 gap-4">${block('M')}${block('W')}</div>${renderCandidateProfileModal()}`
}

// โปรไฟล์ผู้สมัครเต็มรูปแบบ — แตะการ์ดเปิดขึ้นมา (สเปคข้อ 8.11): สโลแกน/วิสัยทัศน์/นโยบาย/
// ประสบการณ์และผลงาน + ปุ่มแก้ไขสำหรับแอดมิน/ครูที่ปรึกษาสภาเท่านั้น (สเปคไม่ได้ระบุหน้าจอแก้ไข
// แยกต่างหาก จึงผูกฟอร์มแก้ไขไว้ในโมดัลเดียวกันนี้)
function renderCandidateProfileModal() {
  if (!candidateProfileOpen) return ''
  const { gender, id } = candidateProfileOpen
  const c = (candidatesByGender[gender] || []).find(x => x.id === id)
  if (!c) return ''
  const canEdit = ctx.isAdmin || ctx.isCouncilAdvisor
  const policies = Array.isArray(c.policies) ? c.policies : []
  const experience = Array.isArray(c.experience) ? c.experience : []
  const photoUrl = c.photo_url || c.students?.image_url || c.students?.photo_url
  const gpaG = c.council_applications?.gpa_general
  const gpaR = c.council_applications?.gpa_religious

  if (candidateEditMode) {
    return `
      <div class="fixed inset-0 z-[80] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4" id="candidate-modal-backdrop">
        <div class="bg-[var(--surface)] rounded-2xl shadow-[0_8px_28px_rgba(11,20,16,0.25)] max-w-md w-full max-h-[85vh] overflow-y-auto p-5">
          <p class="text-base font-bold text-[var(--ink)] mb-3">✏️ แก้ไขโปรไฟล์ผู้สมัคร — ${esc(c.students?.full_name ?? '')}</p>
          <form id="candidate-edit-form" class="space-y-2.5" data-candidate-id="${c.id}">
            <div>
              <label class="block text-xs font-semibold text-[var(--muted)] mb-1">สโลแกน</label>
              <input name="slogan" value="${esc(c.slogan ?? '')}" class="w-full border border-[var(--line)] rounded-xl px-3 py-2 text-sm bg-[var(--surface)] text-[var(--ink)]" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-[var(--muted)] mb-1">วิสัยทัศน์</label>
              <textarea name="vision" rows="2" class="w-full border border-[var(--line)] rounded-xl px-3 py-2 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(c.vision ?? '')}</textarea>
            </div>
            <div>
              <label class="block text-xs font-semibold text-[var(--muted)] mb-1">นโยบาย (บรรทัดละ 1 ข้อ)</label>
              <textarea name="policies" rows="4" class="w-full border border-[var(--line)] rounded-xl px-3 py-2 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(policies.join('\n'))}</textarea>
            </div>
            <div>
              <label class="block text-xs font-semibold text-[var(--muted)] mb-1">ประสบการณ์และผลงาน (บรรทัดละ 1 ข้อ)</label>
              <textarea name="experience" rows="4" class="w-full border border-[var(--line)] rounded-xl px-3 py-2 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(experience.join('\n'))}</textarea>
            </div>
            <div class="flex gap-2 pt-2">
              <button type="button" id="btn-candidate-cancel-edit" class="flex-1 py-2.5 rounded-xl border border-[var(--line)] text-sm text-[var(--ink-2)]">ยกเลิก</button>
              <button type="submit" class="flex-1 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold">บันทึก</button>
            </div>
          </form>
        </div>
      </div>`
  }

  return `
    <div class="fixed inset-0 z-[80] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4" id="candidate-modal-backdrop">
      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_8px_28px_rgba(11,20,16,0.25)] max-w-md w-full max-h-[85vh] overflow-y-auto">
        <div class="relative aspect-[4/5] bg-[var(--surface-2)]">
          ${photoUrl
            ? `<img src="${esc(photoUrl)}" class="w-full h-full object-cover" />`
            : `<div class="w-full h-full grid place-items-center text-5xl font-bold text-[var(--primary-70)]">${esc((c.students?.full_name || '?').charAt(0))}</div>`}
          <div class="absolute top-3 left-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur text-[var(--primary-dark)] grid place-items-center font-extrabold shadow-[0_2px_8px_rgba(0,0,0,0.2)]">${c.ballot_number}</div>
          <button type="button" id="btn-candidate-modal-close" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur grid place-items-center text-[var(--ink-2)]">✕</button>
        </div>
        <div class="p-5 space-y-3">
          <div>
            <p class="text-lg font-bold text-[var(--ink)]">${esc(c.students?.full_name ?? '—')}</p>
            <p class="text-xs text-[var(--muted)]">${esc(c.students?.main_room ?? '')}${(gpaG != null || gpaR != null) ? ` · เกรดสามัญ ${esc(gpaG ?? '—')} · ศาสนา ${esc(gpaR ?? '—')}` : ''}</p>
          </div>
          ${c.slogan ? `<p class="text-sm font-bold text-[var(--primary-dark)]">"${esc(c.slogan)}"</p>` : ''}
          ${c.vision ? `<div><p class="text-xs font-bold text-[var(--muted)] mb-1">วิสัยทัศน์</p><p class="text-sm text-[var(--ink-2)]">${esc(c.vision)}</p></div>` : ''}
          ${policies.length ? `<div><p class="text-xs font-bold text-[var(--muted)] mb-1">นโยบาย</p><ul class="text-sm text-[var(--ink-2)] list-disc list-inside space-y-0.5">${policies.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>` : ''}
          ${experience.length ? `<div><p class="text-xs font-bold text-[var(--muted)] mb-1">ประสบการณ์และผลงาน</p><ul class="text-sm text-[var(--ink-2)] list-disc list-inside space-y-0.5">${experience.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>` : ''}
          ${c.campaign_video_url ? `<div><p class="text-xs font-bold text-[var(--muted)] mb-1">วิดีโอหาเสียง</p><video class="w-full rounded-xl bg-black" controls playsinline preload="metadata" src="${esc(c.campaign_video_url)}"></video></div>` : ''}
          ${!c.slogan && !c.vision && !policies.length && !experience.length ? `<p class="text-xs text-[var(--muted-2)] text-center py-4">ยังไม่ได้กรอกข้อมูลโปรไฟล์เพิ่มเติม</p>` : ''}
          ${canEdit ? `<button type="button" id="btn-candidate-edit" class="w-full py-2.5 rounded-xl border border-[var(--primary-45)] text-[var(--primary)] text-sm font-bold mt-2">✏️ แก้ไขโปรไฟล์</button>` : ''}
        </div>
      </div>
    </div>`
}

const CAMPAIGN_REVIEW_LABEL = {
  draft: ['ร่าง', 'bg-[var(--bg-2)] text-[var(--muted)]'],
  submitted: ['ส่งตรวจแล้ว', 'bg-[var(--gold-soft-line)] text-[var(--gold-ink)]'],
  approved: ['อนุมัติและเผยแพร่แล้ว', 'bg-[var(--ok-soft-line)] text-[#106143]'],
  changes_requested: ['ขอให้แก้ไข', 'bg-[var(--bad-soft-line)] text-[#8a2f22]'],
}

function renderMyCampaignView() {
  const c = myCouncilCampaign
  if (!ctx.student || !c) return '<div class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-6 text-center text-sm text-[var(--muted)]">บัญชีนี้ยังไม่มีสิทธิ์จัดการบอร์ดหาเสียงของผู้สมัคร</div>'
  const [status, statusClass] = CAMPAIGN_REVIEW_LABEL[c.review_status] || CAMPAIGN_REVIEW_LABEL.draft
  const policies = Array.isArray(c.policies) ? c.policies : []
  const experience = Array.isArray(c.experience) ? c.experience : []
  const video = c.campaign_video_url ? `<video class="w-full rounded-xl bg-black max-h-80" controls playsinline preload="metadata" src="${esc(c.campaign_video_url)}"></video>` : ''
  return `<div class="max-w-3xl mx-auto space-y-4">
    <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-5">
      <div class="flex flex-wrap items-start justify-between gap-3"><div><p class="text-xs font-bold text-[var(--primary)]">บอร์ดหาเสียงของฉัน · หมายเลข ${esc(c.ballot_number)}</p><h2 class="text-xl font-bold text-[var(--ink)] mt-1">${esc(c.full_name)}</h2><p class="text-xs text-[var(--muted)] mt-1">แก้ไขร่างได้ตลอด ส่งให้ครูที่ปรึกษาสภาหรือแอดมินตรวจ ก่อนขึ้นแสดงบนบอร์ดสาธารณะ</p></div><span class="px-3 py-1.5 rounded-full text-xs font-bold ${statusClass}">${status}</span></div>
      ${c.review_comment ? `<p class="mt-3 p-3 rounded-xl bg-[var(--bad-soft-line)] text-sm text-[#8a2f22]">ข้อเสนอแนะ: ${esc(c.review_comment)}</p>` : ''}
      <form id="my-campaign-form" class="space-y-3 mt-4" data-candidate-id="${c.candidate_id}">
        <label class="block text-xs font-bold text-[var(--muted)]">สโลแกน (ไม่เกิน 160 ตัวอักษร)<input name="slogan" maxlength="160" value="${esc(c.slogan)}" class="mt-1 w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]" /></label>
        <label class="block text-xs font-bold text-[var(--muted)]">วิสัยทัศน์<textarea name="vision" maxlength="800" rows="3" class="mt-1 w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]">${esc(c.vision)}</textarea></label>
        <label class="block text-xs font-bold text-[var(--muted)]">นโยบาย (บรรทัดละ 1 ข้อ)<textarea name="policies" rows="5" class="mt-1 w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]">${esc(policies.join('\n'))}</textarea></label>
        <label class="block text-xs font-bold text-[var(--muted)]">ประสบการณ์และผลงาน (บรรทัดละ 1 ข้อ)<textarea name="experience" rows="4" class="mt-1 w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]">${esc(experience.join('\n'))}</textarea></label>
        <div class="rounded-xl border border-dashed border-[var(--primary-45)] p-3 space-y-2"><p class="text-xs font-bold text-[var(--ink-2)]">🎥 วิดีโอหาเสียงสั้น (ไม่เกิน 60 วินาที · 50 MB)</p><p class="text-[0.6875rem] text-[var(--muted)]">บนมือถือเลือก “ถ่ายวิดีโอ” เพื่ออัดคลิปใหม่ หรือเลือกไฟล์วิดีโอที่มีอยู่</p><input type="hidden" name="campaign_video_url" value="${esc(c.campaign_video_url || '')}"/><input type="file" id="campaign-video-file" accept="video/mp4,video/webm,video/quicktime,video/ogg" capture="environment" class="block w-full text-xs"/><p id="campaign-video-status" class="text-xs text-[var(--muted)]">${c.campaign_video_url ? 'มีวิดีโอที่เลือกไว้' : 'ยังไม่ได้เลือกวิดีโอ'} · ลิงก์วิดีโอจะขึ้นบอร์ดหลังอนุมัติ</p>${video}</div>
        <div class="flex flex-col sm:flex-row gap-2 pt-2"><button type="submit" data-submit="0" class="flex-1 py-2.5 rounded-xl border border-[var(--primary-45)] text-[var(--primary)] text-sm font-bold">บันทึกร่าง</button><button type="submit" data-submit="1" class="flex-1 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold">ส่งให้ครูตรวจและเผยแพร่</button></div>
      </form>
    </section>
  </div>`
}

// ─── จัดการใบสมัคร (แอดมิน) — รับรองแล้ว → นัดสัมภาษณ์ → ให้คะแนน → ตั้งผู้สมัคร/แต่งตั้ง ──
const PIPELINE_STATUS_BADGE = {
  pending: ['รอนัดสัมภาษณ์', 'bg-[var(--bg-2)] text-[var(--muted)]'],
  interview_scheduled: ['นัดสัมภาษณ์แล้ว รอให้คะแนน', 'bg-[var(--gold-soft-line)] text-[var(--gold-ink)]'],
  interviewed: ['ผ่านสัมภาษณ์', 'bg-[var(--ok-soft-line)] text-[#106143]'],
  candidate: ['ผู้สมัครเลือกตั้ง', 'bg-[var(--primary-soft-line)] text-[var(--primary-dark)]'],
  appointed: ['แต่งตั้งแล้ว', 'bg-[#e3f1ef] text-[var(--teal)]'],
  rejected: ['ไม่ผ่าน', 'bg-[var(--bad-soft-line)] text-[#8a2f22]'],
}

// ป้ายฝ่ายสีคงที่ (ชาย=เขียว หญิง=ชมพู) — ใช้เฮกซ์ตรงๆ ไม่ใช่ var(--primary) เพราะสเปคข้อ 8.4
// ระบุชัดว่า "ไม่เปลี่ยนตามธีมที่ดู" (ต่างจากส่วนอื่นในระบบที่ใช้ var() สลับตามธีม/โหมดมืด)
const GENDER_BADGE_FIXED = { M: 'bg-[#edf4f0] text-[#14563b]', W: 'bg-[#fdeef4] text-[#a3134f]' }

// สเปคข้อ 8.4 — ฟิลเตอร์นับจำนวน 6 หมวดตามลำดับ pipeline จริง (แยก "รอรับรอง" ออกจาก
// "รับรองแล้ว" ด้วย endorsed_at เพราะ status='pending' ใช้ร่วมกันทั้งสองช่วง)
const APPS_FILTERS = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'awaiting_endorsement', label: 'รอรับรอง' },
  { id: 'endorsed', label: 'รับรองแล้ว' },
  { id: 'scheduled', label: 'นัดแล้ว' },
  { id: 'interviewed', label: 'ผ่านสัมภาษณ์' },
  { id: 'rejected', label: 'ไม่ผ่าน' },
]

// รับรองจากสภานักเรียนปัจจุบัน (เพศเดียวกัน) — เพิ่มตามที่ผู้ใช้ขอ 2026-08-16 เปิด/ปิดบังคับได้
// จากหน้าตั้งค่า (council_require_peer_endorsement) ผู้สมัครที่เป็นสมาชิกสภาปัจจุบันอยู่แล้ว
// (ลงสมัครตำแหน่งใหม่) ข้ามขั้นตอนนี้ไปเลยตามที่ผู้ใช้ยืนยัน
function peerEndorsementRequired() {
  return ctx.cfg.council_require_peer_endorsement === 'true'
}
function applicantIsCurrentMember(a) {
  const studentId = a.students?.id ?? a.student_id
  return !!studentId && ctx.members.some(m => m.student_id === studentId)
}
function peerEndorsementSatisfied(a) {
  if (!peerEndorsementRequired()) return true
  if (applicantIsCurrentMember(a)) return true
  return !!a.peer_endorsed_at
}
function endorsementStatusNote(a) {
  const notes = []
  if (!a.endorsed_at) notes.push('รอครูที่ปรึกษาสามัญรับรอง')
  if (!peerEndorsementSatisfied(a)) notes.push('รอสมาชิกสภาปัจจุบัน (เพศเดียวกัน) รับรอง')
  return notes.join(' และ')
}

// ระดับชั้นจาก main_room (เช่น "ม.5/4 Kristal" → "ม.5", "ปวช.2/1" → "ปวช.2") — ไม่มีคอลัมน์แยกเก็บ
// ระดับชั้นในตาราง students จึงต้องตัดจากรูปแบบห้องที่ใช้ทั่วทั้งระบบ ใช้ religion_room เป็น fallback
// เผื่อนักเรียนสายศาสนาไม่มี main_room
function studentGradeLevel(student) {
  const room = student?.main_room || student?.religion_room || ''
  return room.match(/^(ม\.\d+|ปวช\.\d+)/)?.[1] ?? null
}

function appPipelineStage(a) {
  if (a.status === 'rejected') return 'rejected'
  if (a.status === 'pending') return (a.endorsed_at && peerEndorsementSatisfied(a)) ? 'endorsed' : 'awaiting_endorsement'
  if (a.status === 'interview_scheduled') return 'scheduled'
  return 'interviewed' // interviewed / candidate / appointed — ผ่านสัมภาษณ์ไปแล้วทั้งหมด
}

async function loadAdminApps() {
  if (isRolePreviewActive()) return
  adminApps = await getCouncilApplicationsForAdmin(electionYear, selectedCouncilTermId).catch(() => [])
  render()
}
async function loadIvTeachers() {
  ivTeachers = await getTeachers().catch(() => [])
  render()
}

// ─── กิจกรรม YLA — แยกจากสารบัญเอกสาร เพื่อให้บันทึกการดำเนินงานจริงได้ ──────────
const YLA_STATUS_LABEL = { draft: 'ร่าง', planned: 'วางแผนแล้ว', active: 'กำลังดำเนินการ', completed: 'เสร็จสิ้น', cancelled: 'ยกเลิก' }
const YLA_ATTENDANCE_LABEL = { present: 'มา', late: 'มาสาย', excused_leave: 'ลาโดยมีเหตุผล', unexcused_absence: 'ขาด' }
const YLA_RESULT_LABEL = { pending: 'รอสรุป', pass: 'ผ่าน', fail: 'ไม่ผ่าน', withdrawn: 'ถอนตัว' }
const YLA_DAILY_STATUS = [
  ['present', 'มา', 'bg-emerald-500 text-white'],
  ['late', 'สาย', 'bg-amber-400 text-white'],
  ['unexcused_absence', 'ขาด', 'bg-red-500 text-white'],
  ['excused_leave', 'ลา', 'bg-blue-500 text-white'],
]

function ylaAttendanceParticipantDivision(participant) {
  const member = (ctx.members ?? []).find(row => Number(row.student_id) === Number(participant.student_id))
  return member?.council_positions?.position_name || member?.council_positions?.division_name || 'ผู้เข้าร่วม'
}

function renderYlaAttendanceModal() {
  const state = ylaAttendanceModalState
  if (!state) return
  const participants = (ylaDetail?.participants ?? []).filter(row => row.status !== 'removed')
  const divisions = [...new Set(participants.map(ylaAttendanceParticipantDivision))].sort((a, b) => a.localeCompare(b, 'th'))
  const rows = participants.map((participant, index) => {
    const student = participant.students ?? {}
    const status = state.statuses[participant.student_id] || ''
    const controls = YLA_DAILY_STATUS.map(([key, label, color]) => `<button type="button" class="yla-day-status rounded-lg border px-3 py-2 text-xs font-bold transition ${status === key ? `${color} border-transparent` : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--primary-45)]'}" data-student-id="${participant.student_id}" data-status="${key}" aria-pressed="${status === key}">${label}</button>`).join('')
    return `<article class="yla-day-row flex flex-wrap items-center gap-3 border-t border-[var(--line-soft)] py-3" data-name="${esc(`${student.full_name ?? ''} ${student.student_code ?? ''} ${student.main_room ?? ''} ${ylaAttendanceParticipantDivision(participant)}`.toLocaleLowerCase())}" data-gender="${normalizeGender(student.gender) ?? 'U'}" data-division="${esc(ylaAttendanceParticipantDivision(participant))}"><span class="w-6 text-right text-xs text-[var(--muted)]">${index + 1}</span>${studentPhoto(student, 'w-10 h-12 sm:w-12 sm:h-14')}<div class="min-w-[150px] flex-1"><b class="block text-sm text-[var(--ink)]">${esc(student.full_name ?? '—')}</b><small class="text-[10px] text-[var(--muted)]">${esc(student.student_code ?? '')} · ${esc(student.main_room ?? 'ไม่ระบุห้อง')} · ${esc(ylaAttendanceParticipantDivision(participant))}</small></div><div class="flex flex-wrap gap-1.5">${controls}</div><input data-note-student-id="${participant.student_id}" maxlength="500" value="${esc(state.notes[participant.student_id] ?? '')}" placeholder="หมายเหตุ (ถ้ามี)" class="w-full xl:w-52 border border-[var(--line)] rounded-lg px-3 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"></article>`
  }).join('')
  const genderTabs = [['all', 'ทั้งหมด'], ['M', 'ชาย'], ['W', 'หญิง'], ['U', 'ไม่ระบุเพศ']].map(([key, label]) => `<button type="button" class="yla-attendance-gender rounded-lg px-3 py-2 text-xs font-bold ${state.gender === key ? 'bg-[var(--primary)] text-white' : 'border border-[var(--line)] text-[var(--ink-2)]'}" data-gender="${key}">${label}</button>`).join('')
  const divisionOptions = divisions.map(name => `<option value="${esc(name)}" ${state.division === name ? 'selected' : ''}>${esc(name)}</option>`).join('')
  const modal = document.createElement('div')
  modal.id = 'yla-attendance-modal'
  modal.className = 'fixed inset-0 z-[220] flex flex-col bg-[var(--surface)] text-[var(--ink)]'
  modal.setAttribute('role', 'dialog')
  modal.setAttribute('aria-modal', 'true')
  modal.innerHTML = `<header class="flex items-center gap-3 border-b border-[var(--line-soft)] px-3 sm:px-6 py-3 shrink-0"><button type="button" data-yla-attendance-close class="rounded-xl border border-[var(--line)] px-3 py-2 text-sm font-bold">← กลับ</button><div class="min-w-0 flex-1"><h2 class="font-bold text-sm sm:text-base">เช็คชื่อกิจกรรม · ${esc(state.event.title)}</h2><p class="text-[10px] sm:text-xs text-[var(--muted)]">${esc(ylaDateRange(state.event))} · ${participants.length} ผู้เข้าร่วม</p></div><button type="button" data-yla-attendance-close aria-label="ปิด" class="rounded-xl border border-[var(--line)] px-3 py-2 text-lg">×</button></header><div class="flex-1 overflow-y-auto p-3 sm:p-5"><div class="mx-auto max-w-6xl space-y-3"><section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--bg-2)] p-3 sm:p-4"><div class="flex flex-wrap items-end gap-3"><label class="flex-1 min-w-[220px] text-xs font-bold text-[var(--muted)]">ช่วง/ชื่อการเช็คชื่อ<input data-yla-session value="${esc(state.session)}" maxlength="120" placeholder="เช่น กิจกรรมหลัก หรือ ฐานที่ 1" class="mt-1 w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]"></label><button type="button" data-yla-scan class="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white">📷 สแกน QR</button><button type="button" data-yla-fill="present" class="rounded-xl border border-[var(--line)] px-3 py-2.5 text-xs font-bold">มาทุกคน</button><button type="button" data-yla-fill="unexcused_absence" class="rounded-xl border border-[var(--line)] px-3 py-2.5 text-xs font-bold">ขาดทุกคน</button></div><div class="mt-3 flex flex-wrap items-center gap-2">${genderTabs}<select data-yla-division class="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-bold text-[var(--ink)]"><option value="all">ทุกฝ่าย</option>${divisionOptions}</select><input data-yla-search value="${esc(state.search || '')}" placeholder="ค้นหาชื่อ รหัส ห้อง หรือฝ่าย" class="min-w-[220px] flex-1 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs"></div></section><section class="rounded-2xl border border-[var(--line-soft)] px-3 sm:px-4">${rows || '<p class="py-8 text-center text-sm text-[var(--muted)]">กิจกรรมนี้ยังไม่มีผู้เข้าร่วม</p>'}</section></div></div><footer class="shrink-0 border-t border-[var(--line-soft)] bg-[var(--surface)] p-3 sm:px-6 sm:py-4"><div class="mx-auto flex max-w-6xl items-center gap-3"><span data-yla-attendance-count class="text-xs text-[var(--muted)]">ยังไม่ได้เลือกสถานะ</span><button type="button" data-yla-attendance-save class="ml-auto rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-bold text-white disabled:opacity-50">💾 บันทึกการเช็คชื่อ</button></div></footer>`
  document.getElementById('yla-attendance-modal')?.remove()
  document.body.appendChild(modal)
  const collectNotes = () => modal.querySelectorAll('[data-note-student-id]').forEach(input => { state.notes[input.dataset.noteStudentId] = input.value })
  const filterRows = () => {
    const q = modal.querySelector('[data-yla-search]').value.trim().toLocaleLowerCase()
    modal.querySelectorAll('.yla-day-row').forEach(row => {
      row.hidden = !((state.gender === 'all' || row.dataset.gender === state.gender) && (state.division === 'all' || row.dataset.division === state.division) && (!q || row.dataset.name.includes(q)))
    })
  }
  const updateCount = () => {
    const selected = Object.values(state.statuses).filter(Boolean).length
    modal.querySelector('[data-yla-attendance-count]').textContent = `เลือกสถานะแล้ว ${selected}/${participants.length} คน`
    modal.querySelector('[data-yla-attendance-save]').disabled = selected === 0
  }
  modal.querySelectorAll('.yla-attendance-gender').forEach(button => button.addEventListener('click', () => { collectNotes(); state.gender = button.dataset.gender; renderYlaAttendanceModal() }))
  modal.querySelector('[data-yla-division]').addEventListener('change', event => { collectNotes(); state.division = event.target.value; renderYlaAttendanceModal() })
  modal.querySelector('[data-yla-session]').addEventListener('change', event => {
    collectNotes()
    state.session = event.target.value.trim() || 'กิจกรรมหลัก'
    const records = (ylaDetail?.attendance ?? []).filter(row => row.session_label === state.session)
    state.statuses = Object.fromEntries(records.map(row => [row.student_id, row.attendance_state]))
    state.notes = Object.fromEntries(records.map(row => [row.student_id, row.note || '']))
    renderYlaAttendanceModal()
  })
  modal.querySelector('[data-yla-search]').addEventListener('input', event => { state.search = event.target.value; filterRows() })
  modal.querySelectorAll('.yla-day-status').forEach(button => button.addEventListener('click', () => {
    collectNotes(); state.statuses[button.dataset.studentId] = button.dataset.status; renderYlaAttendanceModal()
  }))
  modal.querySelectorAll('[data-yla-fill]').forEach(button => button.addEventListener('click', () => {
    collectNotes()
    modal.querySelectorAll('.yla-day-row:not([hidden])').forEach(row => { state.statuses[row.querySelector('.yla-day-status').dataset.studentId] = button.dataset.ylaFill })
    renderYlaAttendanceModal()
  }))
  modal.querySelectorAll('[data-yla-attendance-close]').forEach(button => button.addEventListener('click', closeYlaAttendanceModal))
  modal.querySelector('[data-yla-scan]').addEventListener('click', () => {
    collectNotes()
    state.session = modal.querySelector('[data-yla-session]').value.trim() || 'กิจกรรมหลัก'
    const scannerMembers = participants.filter(participant => participant.status === 'registered').map(participant => ({ id: participant.id, student_id: participant.student_id, students: participant.students }))
    openCouncilCheckinScanner({ mode: 'duty', activityTitle: `${state.event.title} · ${state.session}`, members: scannerMembers, initialStatus: 'present', faceScan: { purpose: 'council_yla_attendance', contextKind: 'council_yla_event', contextKey: state.event.id }, onDutyScanned: async ({ member, status }) => {
      const attendanceState = { present: 'present', late: 'late', absent: 'unexcused_absence', excused: 'excused_leave' }[status] || 'present'
      await saveCouncilYlaAttendance({ eventId: Number(state.event.id), studentId: Number(member.student_id), sessionLabel: state.session, attendanceState, note: state.notes[member.student_id] || '', recordedByTeacherId: ctx.teacher?.id })
      state.statuses[member.student_id] = attendanceState
    }, onClose: renderYlaAttendanceModal })
  })
  modal.querySelector('[data-yla-attendance-save]').addEventListener('click', async event => {
    collectNotes()
    state.session = modal.querySelector('[data-yla-session]').value.trim() || 'กิจกรรมหลัก'
    const button = event.currentTarget
    const selected = participants.filter(row => state.statuses[row.student_id])
    if (!selected.length) return
    button.disabled = true
    try {
      for (const participant of selected) await saveCouncilYlaAttendance({ eventId: Number(state.event.id), studentId: Number(participant.student_id), sessionLabel: state.session, attendanceState: state.statuses[participant.student_id], note: state.notes[participant.student_id] || '', recordedByTeacherId: ctx.teacher?.id })
      ylaDetail = await getCouncilYlaEventDetail(Number(state.event.id))
      showToast(`บันทึกเช็คชื่อแล้ว ${selected.length} คน`, 'success')
      closeYlaAttendanceModal()
      render()
    } catch (err) { showToast('บันทึกเช็คชื่อไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error'); button.disabled = false }
  })
  updateCount()
  filterRows()
}

function closeYlaAttendanceModal() {
  document.getElementById('yla-attendance-modal')?.remove()
  ylaAttendanceModalState = null
}

function openYlaAttendanceModal(event) {
  if (!isYlaManager() || !ylaDetail?.participants?.length) return
  const session = ylaDetail.attendance?.[0]?.session_label || 'กิจกรรมหลัก'
  const records = (ylaDetail.attendance ?? []).filter(row => row.session_label === session)
  ylaAttendanceModalState = {
    event, session, gender: 'all', division: 'all', search: '', statuses: Object.fromEntries(records.map(row => [row.student_id, row.attendance_state])),
    notes: Object.fromEntries(records.map(row => [row.student_id, row.note || ''])),
  }
  renderYlaAttendanceModal()
}

function isYlaManager() {
  return !!(ctx?.isAdmin || ctx?.isCouncilAdvisor || ctx?.isStudentAffairsHead)
}

function ylaDateLabel(date) {
  if (!date) return 'ยังไม่กำหนด'
  return new Date(`${date}T00:00:00`).toLocaleDateString('th-TH', { dateStyle: 'medium' })
}

function ylaDateRange(event) {
  if (!event?.start_date && !event?.end_date) return 'ยังไม่กำหนดช่วงเวลา'
  return `${ylaDateLabel(event.start_date)}${event.end_date ? ` – ${ylaDateLabel(event.end_date)}` : ''}`
}

function ylaDateTimeLocalValue(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
}

function ylaDateTimeLocalToIso(value) {
  if (!value) return null
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

async function loadYlaEvents() {
  if (ylaEventsLoading) return
  ylaEventsLoading = true
  try {
    ylaEvents = await getCouncilYlaEvents(electionYear, selectedCouncilTermId).catch(() => [])
  } finally {
    ylaEventsLoading = false
  }
  if (ylaSelectedEventId == null && ylaEvents.length) ylaSelectedEventId = ylaEvents[0].id
  if (ylaSelectedEventId != null && !ylaEvents.some(e => e.id === ylaSelectedEventId)) {
    ylaSelectedEventId = ylaEvents[0]?.id ?? null
    ylaDetail = null
  }
  render()
}

async function loadYlaAdminApps() {
  ylaAdminAppsLoading = true
  adminApps = await getCouncilApplicationsForAdmin(electionYear).catch(() => [])
  ylaAdminAppsLoading = false
  render()
}

async function loadYlaDetail(eventId) {
  ylaDetailLoadingId = eventId
  ylaDetail = await getCouncilYlaEventDetail(eventId).catch(() => ({ participants: [], attendance: [], criteria: [], scores: [], results: [], error: true }))
  ylaDetailLoadingId = null
  render()
}

function ylaAttendanceFor(detail, studentId) {
  return (detail?.attendance ?? [])
    .filter(row => Number(row.student_id) === Number(studentId))
    .sort((a, b) => String(b.updated_at ?? '').localeCompare(String(a.updated_at ?? '')))[0]
}

function ylaResultFor(detail, studentId) {
  return (detail?.results ?? []).find(row => Number(row.student_id) === Number(studentId))
}

function ylaScoreFor(detail, studentId, criterionId) {
  return (detail?.scores ?? []).find(row => Number(row.student_id) === Number(studentId) && Number(row.criterion_id) === Number(criterionId))
}

function ylaTotalFor(detail, studentId) {
  return (detail?.scores ?? [])
    .filter(row => Number(row.student_id) === Number(studentId))
    .reduce((sum, row) => sum + Number(row.score || 0), 0)
}

function ylaCandidateStudents(detail, event) {
  const existingIds = new Set((detail?.participants ?? []).map(row => Number(row.student_id)))
  const termId = event?.term_id ?? selectedCouncilTermId
  const byStudentId = new Map()
  for (const app of adminApps ?? []) {
    const student = app.students
    if (student?.id && !existingIds.has(Number(student.id)) && app.status !== 'rejected') {
      byStudentId.set(Number(student.id), { student, applicationId: app.id })
    }
  }
  for (const member of ctx.members ?? []) {
    const student = member.students
    if (member.status === 'active' && Number(member.term_id) === Number(termId) && student?.id && !existingIds.has(Number(student.id)) && !byStudentId.has(Number(student.id))) {
      byStudentId.set(Number(student.id), { student, applicationId: null })
    }
  }
  return [...byStudentId.values()].sort((a, b) => String(a.student.full_name ?? '').localeCompare(String(b.student.full_name ?? ''), 'th'))
}

function ylaCurrentTermMembers(event, detail) {
  const existingIds = new Set((detail?.participants ?? []).map(row => Number(row.student_id)))
  const termId = event?.term_id ?? selectedCouncilTermId
  return (ctx.members ?? []).filter(member => member.status === 'active' && Number(member.term_id) === Number(termId) && member.students?.id && !existingIds.has(Number(member.students.id)))
}

function ylaRosterLogoChoices(selectedUrl = '') {
  const choices = [
    { label: 'ตราสภานักเรียนที่ตั้งค่าไว้', url: ctx.cfg?.council_logo_url || '' },
    { label: 'โลโก้ ปพ.5', url: '/pp5-form-logo.png' },
    { label: 'ไอคอนระบบสภานักเรียน', url: '/council-election-icon-512.png' },
  ].filter((choice, index, all) => choice.url && all.findIndex(item => item.url === choice.url) === index)
  const custom = selectedUrl && !choices.some(choice => choice.url === selectedUrl)
  return `<option value="">ไม่แสดงโลโก้</option>${choices.map(choice => `<option value="${esc(choice.url)}" ${choice.url === selectedUrl ? 'selected' : ''}>${esc(choice.label)}</option>`).join('')}${custom ? `<option value="${esc(selectedUrl)}" selected>โลโก้ที่กำหนดเอง/อัปโหลดไว้</option>` : ''}`
}

function bindYlaLogoPicker(root, { urlInput, choiceSelect, fileInput, onChange }) {
  choiceSelect?.addEventListener('change', () => {
    const target = root.querySelector(urlInput)
    if (target) target.value = choiceSelect.value
    onChange?.()
  })
  fileInput?.addEventListener('change', async () => {
    const file = fileInput.files?.[0]
    if (!file) return
    const target = root.querySelector(urlInput)
    fileInput.disabled = true
    try {
      const url = await uploadCouncilYlaRosterLogo(file)
      if (target) target.value = url
      if (choiceSelect) {
        choiceSelect.insertAdjacentHTML('beforeend', `<option value="${esc(url)}" selected>โลโก้ที่อัปโหลด</option>`)
        choiceSelect.value = url
      }
      showToast('อัปโหลดโลโก้แล้ว ✅', 'success')
      onChange?.()
    } catch (err) {
      showToast('อัปโหลดโลโก้ไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
    } finally {
      fileInput.value = ''
      fileInput.disabled = false
    }
  })
}

function renderYlaParticipantManager({ event, detail }) {
  const candidates = ylaCandidateStudents(detail, event)
  const currentTermMembers = ylaCurrentTermMembers(event, detail)
  const attendanceSession = ylaAttendanceFor(detail, detail?.participants?.[0]?.student_id)?.session_label || 'กิจกรรมหลัก'
  const criteria = detail?.criteria ?? []
  const participants = (detail?.participants ?? []).map(participant => {
    const student = participant.students ?? {}
    const attendance = ylaAttendanceFor(detail, participant.student_id)
    const result = ylaResultFor(detail, participant.student_id)
    const total = ylaTotalFor(detail, participant.student_id)
    const scoreForm = criteria.map(criterion => {
      const row = ylaScoreFor(detail, participant.student_id, criterion.id)
      return `<div class="flex items-center gap-2"><span class="flex-1 text-xs text-[var(--ink-2)]">${esc(criterion.name)} <span class="text-[var(--muted-2)]">(เต็ม ${criterion.weight})</span></span><input type="number" min="0" max="${Number(criterion.weight)}" step="0.5" name="criterion_${criterion.id}" value="${row?.score ?? ''}" class="yla-score-input w-20 border border-[var(--line)] rounded-[10px] px-2 py-1.5 text-xs text-center bg-[var(--surface)] text-[var(--ink)]" data-weight="${Number(criterion.weight)}"></div>`
    }).join('')
    const detailHtml = `<article class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 space-y-3">
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-3">
        <form class="yla-attendance-form rounded-xl border border-[var(--line-soft)] p-3 space-y-2" data-student-id="${participant.student_id}" data-event-id="${event.id}"><p class="text-xs font-bold text-[var(--primary)]">📝 การเข้าร่วม</p><input name="session_label" value="${esc(attendance?.session_label ?? attendanceSession)}" placeholder="ชื่อช่วง/ฐานกิจกรรม" class="w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]" required><select name="attendance_state" class="w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]">${Object.entries(YLA_ATTENDANCE_LABEL).map(([value, label]) => `<option value="${value}" ${attendance?.attendance_state === value ? 'selected' : ''}>${label}</option>`).join('')}</select><textarea name="note" rows="2" placeholder="หมายเหตุ" class="w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(attendance?.note ?? '')}</textarea><button type="submit" class="w-full py-2 rounded-[10px] bg-[var(--primary)] text-white text-xs font-bold">บันทึกการเข้าร่วม</button></form>
        <form class="yla-score-form rounded-xl border border-[var(--line-soft)] p-3 space-y-2" data-student-id="${participant.student_id}" data-event-id="${event.id}"><p class="text-xs font-bold text-[var(--primary)]">📊 ประเมินศักยภาพ</p>${scoreForm || '<p class="text-xs text-[var(--muted)]">ยังไม่มีเกณฑ์ประเมิน</p>'}<p class="text-xs font-bold border-t border-[var(--line-soft)] pt-2">รวม <span class="yla-score-total text-[var(--primary)]">${total}</span> / ${criteria.reduce((sum, c) => sum + Number(c.weight), 0)}</p><button type="submit" class="w-full py-2 rounded-[10px] bg-[var(--primary)] text-white text-xs font-bold">บันทึกคะแนน</button></form>
        <form class="yla-result-form rounded-xl border border-[var(--line-soft)] p-3 space-y-2" data-student-id="${participant.student_id}" data-event-id="${event.id}"><p class="text-xs font-bold text-[var(--primary)]">✅ สรุปผลและข้อเสนอ</p><select name="final_result" class="w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]">${Object.entries(YLA_RESULT_LABEL).map(([value, label]) => `<option value="${value}" ${result?.final_result === value || (!result && value === 'pending') ? 'selected' : ''}>${label}</option>`).join('')}</select><input name="recommended_position" value="${esc(result?.recommended_position ?? '')}" placeholder="ตำแหน่งที่เหมาะสม" class="w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"><input name="recommended_division" value="${esc(result?.recommended_division ?? '')}" placeholder="ฝ่ายที่เหมาะสม" class="w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"><textarea name="strengths" rows="2" placeholder="จุดเด่น" class="w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(result?.strengths ?? '')}</textarea><textarea name="areas_to_develop" rows="2" placeholder="สิ่งที่ควรพัฒนา" class="w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(result?.areas_to_develop ?? '')}</textarea><button type="submit" class="w-full py-2 rounded-[10px] bg-[var(--ok)] text-white text-xs font-bold">บันทึกผลสรุป</button></form>
      </div>
      <div class="flex flex-wrap justify-end gap-2">${isYlaManager() ? `<button type="button" class="yla-remove-participant-btn text-xs font-bold px-3 py-1.5 rounded-[10px] border border-[var(--bad-soft)] bg-[var(--bad-soft)] text-[var(--bad)]" data-participant-id="${participant.id}" data-student-name="${esc(student.full_name ?? 'สมาชิกคนนี้')}">ลบออกจากกิจกรรม</button>` : ''}<button type="button" class="yla-participant-status-btn text-xs font-bold px-3 py-1.5 rounded-[10px] border border-[var(--line)] text-[var(--muted)]" data-participant-id="${participant.id}" data-status="${participant.status === 'completed' ? 'registered' : 'completed'}">${participant.status === 'completed' ? '↩️ เปิดสถานะผู้เข้าร่วม' : 'ทำเครื่องหมายว่าจบกิจกรรม'}</button></div>
    </article>`
    return { participant, student, detailHtml, gender: normalizeGender(student.gender) ?? 'U' }
  })
  const genderLabels = { M: 'ชาย', W: 'หญิง', U: 'ไม่ระบุเพศ' }
  const groups = ['M', 'W', 'U'].map(gender => ({
    gender,
    label: genderLabels[gender],
    rows: participants.filter(item => item.gender === gender),
  })).filter(group => group.rows.length)
  if (!groups.some(group => group.gender === ylaParticipantGenderTab)) ylaParticipantGenderTab = groups[0]?.gender ?? 'M'
  const participantTables = groups.map(group => `<div data-yla-gender-panel="${group.gender}" ${group.gender === ylaParticipantGenderTab ? '' : 'hidden'}>
    <div class="overflow-x-auto rounded-xl border border-[var(--line-soft)] bg-[var(--surface)]"><table class="w-full text-sm"><thead class="bg-[var(--bg-2)] text-left text-xs text-[var(--muted)]"><tr><th class="px-3 py-2">รายชื่อ</th><th class="px-3 py-2 whitespace-nowrap">เลขประจำตัว</th><th class="px-3 py-2 whitespace-nowrap">ชั้น/ห้อง</th><th class="px-3 py-2 whitespace-nowrap">สถานะ</th><th class="px-3 py-2"></th></tr></thead><tbody>${group.rows.map(({ participant, student, detailHtml }) => `<tr class="yla-participant-row cursor-pointer border-t border-[var(--line-soft)] hover:bg-[var(--bg-2)]" data-participant-id="${participant.id}" title="คลิกเพื่อดูรายละเอียด"><td class="px-3 py-2"><button type="button" class="yla-participant-expand flex items-center gap-2 text-left font-bold text-[var(--ink)]" data-participant-id="${participant.id}" aria-expanded="false">${studentPhoto(student)}<span>${esc(student.full_name ?? '—')}</span></button></td><td class="px-3 py-2 text-[var(--ink-2)]">${esc(student.student_code ?? '—')}</td><td class="px-3 py-2 text-[var(--ink-2)]">${esc(student.main_room ?? '—')}</td><td class="px-3 py-2"><span class="text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--primary-soft)] text-[var(--primary)]">${esc(participant.status === 'completed' ? 'จบกิจกรรม' : 'ผู้เข้าร่วม')}</span></td><td class="px-3 py-2 text-right"><button type="button" class="yla-participant-expand text-[var(--primary)] font-bold" data-participant-id="${participant.id}" aria-expanded="false" aria-label="ดูรายละเอียด ${esc(student.full_name ?? '')}">⌄</button></td></tr><tr class="yla-participant-detail-row hidden border-t border-[var(--line-soft)]" data-detail-id="${participant.id}" hidden><td colspan="5" class="p-3">${detailHtml}</td></tr>`).join('')}</tbody></table></div>
  </div>`).join('')
  const genderTabs = groups.map(group => `<button type="button" class="yla-gender-tab px-4 py-2 rounded-xl text-sm font-bold ${group.gender === ylaParticipantGenderTab ? 'bg-[var(--primary)] text-white' : 'border border-[var(--line)] text-[var(--ink-2)]'}" data-yla-gender-tab="${group.gender}" aria-selected="${group.gender === ylaParticipantGenderTab}">${group.label} (${group.rows.length})</button>`).join('')
  const rosterLogo = event.roster_logo_url || ctx.cfg.council_logo_url || ''
  const rosterTitle = event.roster_title || `รายชื่อผู้เข้าร่วมกิจกรรม ${event.title}`
  const rosterSubtitle = event.roster_subtitle || [ylaDateRange(event), event.location].filter(Boolean).join(' · ')
  return `<section class="space-y-3"><div class="flex flex-wrap items-center justify-between gap-2"><div><h2 class="text-base font-bold text-[var(--ink)]">ผู้เข้าร่วมและการติดตาม</h2><p class="text-xs text-[var(--muted)]">เลือกแถบเพศ แล้วแตะแถวรายชื่อเพื่อเปิดรายละเอียด</p></div><span class="text-xs text-[var(--muted)]">${detail?.participants?.length ?? 0} คน</span></div>${isYlaManager() ? `<form id="yla-roster-settings-form" data-event-id="${event.id}" class="rounded-2xl border border-[var(--line-soft)] bg-[var(--bg-2)] p-4 space-y-3"><div><h3 class="text-sm font-bold text-[var(--ink)]">ตั้งค่าใบลงทะเบียนของกิจกรรมนี้</h3><p class="text-xs text-[var(--muted)] mt-1">ตั้งหัวใบรายชื่อและขนาดตัวอักษรแยกสำหรับแต่ละกิจกรรม</p></div><input name="roster_title" value="${esc(rosterTitle)}" placeholder="หัวเรื่อง เช่น รายชื่อสภานักเรียนชายที่เข้าร่วมกิจกรรม..." class="w-full border border-[var(--line)] rounded-[10px] px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]"><input name="roster_subtitle" value="${esc(rosterSubtitle)}" placeholder="บรรทัดวันที่ สถานที่ หรือข้อมูลเพิ่มเติม" class="w-full border border-[var(--line)] rounded-[10px] px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]"><div class="grid grid-cols-1 sm:grid-cols-2 gap-2"><label class="text-xs font-bold text-[var(--muted)]">เลือกโลโก้จากระบบ<select name="roster_logo_choice" class="mt-1 w-full border border-[var(--line)] rounded-[10px] px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]">${ylaRosterLogoChoices(rosterLogo)}</select></label><label class="text-xs font-bold text-[var(--muted)]">อัปโหลดโลโก้ของกิจกรรม<input name="roster_logo_file" type="file" accept="image/png,image/jpeg,image/webp" class="mt-1 block w-full text-xs text-[var(--ink)] file:mr-2 file:rounded-lg file:border-0 file:bg-[var(--primary-soft)] file:px-3 file:py-2 file:font-bold"></label><label class="text-xs font-bold text-[var(--muted)] sm:col-span-2">หรือใส่ URL โลโก้<input name="roster_logo_url" type="url" value="${esc(rosterLogo)}" placeholder="เว้นว่างเพื่อใช้โลโก้ระบบที่เลือก" class="mt-1 w-full border border-[var(--line)] rounded-[10px] px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]"></label></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-2"><label class="text-xs font-bold text-[var(--muted)]">ฟอนต์ในใบรายชื่อ<select name="roster_font_family" class="mt-1 w-full border border-[var(--line)] rounded-[10px] px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]">${Object.entries(YLA_ROSTER_FONTS).map(([key, font]) => `<option value="${key}" ${(event.roster_font_family || 'tahoma') === key ? 'selected' : ''}>${font.label}</option>`).join('')}</select></label><label class="text-xs font-bold text-[var(--muted)]">ฟอนต์ชื่อกิจกรรม<select name="roster_title_font_family" class="mt-1 w-full border border-[var(--line)] rounded-[10px] px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]">${Object.entries(YLA_ROSTER_FONTS).map(([key, font]) => `<option value="${key}" ${(event.roster_title_font_family || 'tahoma') === key ? 'selected' : ''}>${font.label}</option>`).join('')}</select></label><label class="text-xs font-bold text-[var(--muted)]">ความหนาชื่อกิจกรรม<select name="roster_title_weight" class="mt-1 w-full border border-[var(--line)] rounded-[10px] px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]">${YLA_ROSTER_TITLE_WEIGHTS.map(([weight, label]) => `<option value="${weight}" ${Number(event.roster_title_weight || 700) === weight ? 'selected' : ''}>${label}</option>`).join('')}</select></label><label class="text-xs font-bold text-[var(--muted)]">ขนาดตัวอักษร (pt)<input name="roster_font_size" type="number" min="1" max="18" value="${Number(event.roster_font_size) || 14}" class="mt-1 w-full border border-[var(--line)] rounded-[10px] px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]"></label><button type="submit" class="self-end px-4 py-2.5 rounded-[10px] bg-[var(--primary)] text-white text-xs font-bold">บันทึกหัวใบรายชื่อ</button></div></form>` : ''}<div class="flex flex-wrap gap-2"><button type="button" id="yla-print-roster" class="px-4 py-2.5 rounded-xl border border-[var(--primary-45)] text-[var(--primary)] text-sm font-bold">🖨️ พิมพ์ใบลงทะเบียนกิจกรรม</button>${isYlaManager() ? `<button type="button" id="yla-add-all-council-members" data-event-id="${event.id}" class="px-4 py-2.5 rounded-xl bg-[var(--primary)] text-white text-sm font-bold">＋ เพิ่มสมาชิกสภาวาระนี้ทั้งหมด${currentTermMembers.length ? ` (${currentTermMembers.length} คนที่โหลด)` : ''}</button>` : ''}</div><form id="yla-add-participant-form" class="rounded-2xl border border-dashed border-[var(--primary-45)] bg-[var(--primary-soft)] p-4 flex flex-col sm:flex-row gap-2" data-event-id="${event.id}"><select name="student_id" class="flex-1 border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]" required><option value="">เลือกนักเรียนหรือสมาชิกสภาวาระนี้เพื่อเพิ่ม</option>${candidates.map(({ student }) => `<option value="${student.id}">${esc(student.full_name)} · ${esc(student.student_code ?? '')} · ${esc(student.main_room ?? '')}</option>`).join('')}</select><button type="submit" class="px-4 py-2 rounded-[10px] bg-[var(--primary)] text-white text-xs font-bold" ${candidates.length ? '' : 'disabled'}>เพิ่มผู้เข้าร่วม</button></form>${candidates.length ? '' : '<p class="text-xs text-[var(--muted)]">ไม่มีรายชื่อที่เพิ่มได้ หรือเพิ่มไปแล้วทั้งหมด</p>'}${participants.length ? `<div class="space-y-3"><div class="flex flex-wrap gap-2" role="tablist" aria-label="เลือกเพศผู้เข้าร่วม">${genderTabs}</div>${participantTables}</div>` : '<div class="rounded-2xl border border-[var(--line)] p-8 text-center text-sm text-[var(--muted)]">ยังไม่มีผู้เข้าร่วม กดเพิ่มรายชื่อด้านบน</div>'}</section>`
}

function renderYlaStudentProgress({ event, detail }) {
  const participants = detail?.participants ?? []
  if (!participants.length) return `<div class="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--muted)]">กิจกรรมนี้ยังไม่มีข้อมูลการเข้าร่วมของคุณ</div>`
  return `<div class="space-y-3">${participants.map(participant => {
    const student = participant.students ?? {}
    const attendance = ylaAttendanceFor(detail, participant.student_id)
    const checkin = (detail?.attendance ?? []).find(row => Number(row.student_id) === Number(participant.student_id) && row.checkin_source === 'gps' && row.session_label === 'เช็คอินกิจกรรม')
    const result = ylaResultFor(detail, participant.student_id)
    const total = ylaTotalFor(detail, participant.student_id)
    const configured = event.checkin_enabled && event.checkin_opens_at && event.checkin_closes_at && event.checkin_latitude != null && event.checkin_longitude != null
    const windowOpen = configured && Date.now() >= new Date(event.checkin_opens_at).getTime() && Date.now() <= new Date(event.checkin_closes_at).getTime() && ['planned', 'active'].includes(event.status)
    const checkinPanel = checkin
      ? `<div class="rounded-xl border border-[var(--ok)] bg-[var(--ok-soft)] p-3 text-sm"><p class="font-bold text-[var(--ok)]">✅ เช็คอินแล้ว — บันทึกการเข้าร่วมเป็น “มา” อัตโนมัติ</p><p class="mt-1 text-xs text-[var(--ink-2)]">${esc(new Date(checkin.checked_in_at).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' }))}</p></div>`
      : `<div class="rounded-xl border border-[var(--line-soft)] bg-[var(--bg-2)] p-3 space-y-2"><div><p class="text-sm font-bold text-[var(--ink)]">📍 เช็คอินเข้าร่วมกิจกรรม</p><p class="text-xs text-[var(--muted)] mt-1">เมื่อเช็คอินผ่าน ระบบจะบันทึกสถานะ “มา” ให้อัตโนมัติ ต้องอยู่ในพื้นที่และช่วงเวลาที่กำหนด</p></div>${configured ? `<p class="text-xs ${windowOpen ? 'text-[var(--ok)]' : 'text-[var(--muted)]'}">เวลาเช็คอิน: ${esc(new Date(event.checkin_opens_at).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' }))} – ${esc(new Date(event.checkin_closes_at).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' }))} · รัศมี ${Number(event.checkin_radius_meters)} ม.</p>` : '<p class="text-xs text-[var(--muted)]">ผู้ดูแลยังไม่ได้ตั้งค่าพิกัดและเวลาเช็คอิน</p>'}<button type="button" class="yla-student-checkin-btn px-4 py-2 rounded-[10px] bg-[var(--primary)] text-white text-sm font-bold disabled:opacity-50" data-event-id="${event.id}" data-student-id="${participant.student_id}" ${windowOpen && participant.status === 'registered' ? '' : 'disabled'}>${windowOpen ? '📍 เช็คอินตอนนี้' : 'ยังไม่อยู่ในช่วงเวลาเช็คอิน'}</button></div>`
    return `<article class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 space-y-3"><div class="flex items-center gap-3">${studentPhoto(student)}<div class="flex-1"><p class="text-sm font-bold text-[var(--ink)]">${esc(student.full_name ?? 'ข้อมูลของฉัน')}</p><p class="text-xs text-[var(--muted)]">สถานะ: ${esc(participant.status === 'completed' ? 'จบกิจกรรม' : 'กำลังเข้าร่วม')}</p></div></div>${checkinPanel}<div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs"><div class="rounded-xl bg-[var(--bg-2)] p-3"><p class="text-[var(--muted)]">การเข้าร่วมล่าสุด</p><p class="font-bold text-[var(--ink)] mt-1">${attendance ? `${esc(YLA_ATTENDANCE_LABEL[attendance.attendance_state] ?? attendance.attendance_state)} · ${esc(attendance.session_label)}` : 'ยังไม่บันทึก'}</p></div><div class="rounded-xl bg-[var(--bg-2)] p-3"><p class="text-[var(--muted)]">คะแนนสะสม</p><p class="font-bold text-[var(--primary)] mt-1">${total} / ${(detail?.criteria ?? []).reduce((sum, c) => sum + Number(c.weight), 0)}</p></div><div class="rounded-xl bg-[var(--bg-2)] p-3"><p class="text-[var(--muted)]">ผลสรุป</p><p class="font-bold text-[var(--ink)] mt-1">${esc(YLA_RESULT_LABEL[result?.final_result] ?? 'รอสรุป')}</p></div></div>${result?.strengths || result?.areas_to_develop ? `<div class="border-t border-[var(--line-soft)] pt-3 text-xs leading-6"><p><strong>จุดเด่น:</strong> ${esc(result?.strengths ?? 'ยังไม่มีข้อมูล')}</p><p><strong>สิ่งที่ควรพัฒนา:</strong> ${esc(result?.areas_to_develop ?? 'ยังไม่มีข้อมูล')}</p></div>` : '<p class="text-xs text-[var(--muted)]">ผลประเมินและข้อเสนอจะแสดงเมื่อผู้ดูแลบันทึกผลแล้ว</p>'}</article>`
  }).join('')}</div>`
}

function renderYlaView() {
  if (ylaEvents === null) { loadYlaEvents(); return '<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลดกิจกรรม YLA...</p>' }
  if (isYlaManager() && adminApps === null && !ylaAdminAppsLoading) loadYlaAdminApps()
  const event = ylaEvents.find(row => Number(row.id) === Number(ylaSelectedEventId))
  if (event && ylaDetail === null && ylaDetailLoadingId === null) { loadYlaDetail(event.id); return '<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลดผู้เข้าร่วมและผลประเมิน...</p>' }
  const statusBadge = status => status === 'active' ? 'bg-[var(--ok-soft)] text-[var(--ok)]' : status === 'completed' ? 'bg-[var(--primary-soft)] text-[var(--primary)]' : status === 'cancelled' ? 'bg-[var(--bad-soft)] text-[var(--bad)]' : 'bg-[var(--bg-2)] text-[var(--muted)]'
  const eventCards = ylaEvents.length ? ylaEvents.map(row => `<button type="button" class="yla-event-select text-left rounded-2xl border p-4 space-y-2 ${Number(row.id) === Number(ylaSelectedEventId) ? 'border-[var(--primary)] bg-[var(--primary-soft)]' : 'border-[var(--line-soft)] bg-[var(--surface)]'}" data-event-id="${row.id}"><div class="flex items-start gap-2"><span class="flex-1 text-sm font-bold text-[var(--ink)]">${esc(row.title)}</span><span class="text-[0.6875rem] font-bold rounded-full px-2 py-1 ${statusBadge(row.status)}">${esc(YLA_STATUS_LABEL[row.status] ?? row.status)}</span></div><p class="text-xs text-[var(--muted)]">${esc(ylaDateRange(row))}${row.location ? ` · ${esc(row.location)}` : ''}</p></button>`).join('') : '<div class="rounded-2xl border border-dashed border-[var(--line)] p-8 text-center text-sm text-[var(--muted)]">ยังไม่มีกิจกรรม YLA ในปีการศึกษานี้</div>'
  const eventForm = ylaShowEventForm ? `<form id="yla-event-form" class="rounded-2xl border border-[var(--primary-45)] bg-[var(--primary-soft)] p-4 space-y-3"><div class="flex items-center justify-between"><h2 class="font-bold text-[var(--ink)]">สร้างกิจกรรม YLA</h2><button type="button" id="yla-event-cancel" class="text-xs font-bold text-[var(--muted)]">ยกเลิก</button></div><input name="title" required placeholder="ชื่อกิจกรรม เช่น YLA รุ่นที่ 1" class="w-full border border-[var(--line)] rounded-[10px] px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]"><textarea name="description" rows="2" placeholder="วัตถุประสงค์หรือรายละเอียดกิจกรรม" class="w-full border border-[var(--line)] rounded-[10px] px-3 py-2.5 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]"></textarea><div class="grid grid-cols-2 gap-2"><input type="date" name="start_date" class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"><input type="date" name="end_date" class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"></div><div class="grid grid-cols-2 gap-2"><input name="location" placeholder="สถานที่" class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"><input type="number" min="1" name="capacity" placeholder="จำนวนรับ (ไม่บังคับ)" class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"></div><button type="submit" class="w-full py-2.5 rounded-[10px] bg-[var(--primary)] text-white text-sm font-bold">สร้างกิจกรรมและเกณฑ์ประเมินเริ่มต้น</button></form>` : ''
  const ylaEditForm = event && isYlaManager() && Number(ylaEditingEventId) === Number(event.id) ? `<form id="yla-event-edit-form" data-event-id="${event.id}" class="rounded-xl border border-[var(--primary-45)] bg-[var(--primary-soft)] p-4 space-y-3"><div class="flex items-center justify-between"><h3 class="text-sm font-bold text-[var(--ink)]">แก้ไขรายละเอียดกิจกรรม YLA</h3><button type="button" id="yla-event-edit-cancel" class="text-xs font-bold text-[var(--muted)]">ปิด</button></div><input name="title" required value="${esc(event.title)}" placeholder="ชื่อกิจกรรม" class="w-full border border-[var(--line)] rounded-[10px] px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]"><textarea name="description" rows="2" placeholder="รายละเอียด" class="w-full border border-[var(--line)] rounded-[10px] px-3 py-2.5 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(event.description || '')}</textarea><div class="grid grid-cols-2 gap-2"><input type="date" name="start_date" value="${esc(event.start_date || '')}" class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"><input type="date" name="end_date" value="${esc(event.end_date || '')}" class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"></div><div class="grid grid-cols-2 gap-2"><input name="location" value="${esc(event.location || '')}" placeholder="สถานที่" class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"><input type="number" min="1" name="capacity" value="${esc(event.capacity || '')}" placeholder="จำนวนรับ (ไม่บังคับ)" class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"></div><div class="rounded-xl border border-[var(--line-soft)] bg-[var(--surface)] p-3 space-y-3"><div class="flex flex-wrap items-center justify-between gap-2"><div><p class="text-sm font-bold text-[var(--ink)]">ตั้งค่าเช็คอิน GPS</p><p class="text-xs text-[var(--muted)]">เช็คอินจะบันทึกการเข้าร่วมเป็น “มา” โดยอัตโนมัติ เมื่ออยู่ในช่วงเวลาและรัศมีนี้</p></div><input type="hidden" name="checkin_enabled" value="${event.checkin_enabled ? 'true' : 'false'}"><button type="button" id="yla-checkin-enable" class="px-3 py-2 rounded-lg text-xs font-bold ${event.checkin_enabled ? 'bg-[var(--ok-soft)] text-[var(--ok)]' : 'border border-[var(--line)] text-[var(--muted)]'}">${event.checkin_enabled ? 'ปิดรับเช็คอิน' : 'เปิดรับเช็คอิน'}</button></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-2"><label class="text-xs font-bold text-[var(--muted)]">เริ่มเช็คอิน<input type="datetime-local" name="checkin_opens_at" value="${esc(ylaDateTimeLocalValue(event.checkin_opens_at))}" class="mt-1 w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"></label><label class="text-xs font-bold text-[var(--muted)]">ปิดเช็คอิน<input type="datetime-local" name="checkin_closes_at" value="${esc(ylaDateTimeLocalValue(event.checkin_closes_at))}" class="mt-1 w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"></label></div><div class="grid grid-cols-1 sm:grid-cols-3 gap-2"><label class="text-xs font-bold text-[var(--muted)]">ละติจูด<input type="number" step="any" name="checkin_latitude" value="${esc(event.checkin_latitude ?? '')}" placeholder="เช่น 6.69" class="mt-1 w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"></label><label class="text-xs font-bold text-[var(--muted)]">ลองจิจูด<input type="number" step="any" name="checkin_longitude" value="${esc(event.checkin_longitude ?? '')}" placeholder="เช่น 101.13" class="mt-1 w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"></label><label class="text-xs font-bold text-[var(--muted)]">รัศมี (เมตร)<input type="number" min="10" max="1000" name="checkin_radius_meters" value="${Number(event.checkin_radius_meters) || 100}" class="mt-1 w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"></label></div><button type="button" id="yla-set-checkin-location" class="px-3 py-2 rounded-lg border border-[var(--primary-45)] text-[var(--primary)] text-xs font-bold">📍 ใช้ตำแหน่งปัจจุบันของผู้ดูแล</button><p class="text-[11px] text-[var(--muted)]">กำหนดเวลาและจุดศูนย์กลาง แล้วบันทึกกิจกรรมก่อนเปิดให้เช็คอิน</p></div><button type="submit" class="w-full py-2.5 rounded-[10px] bg-[var(--primary)] text-white text-sm font-bold">บันทึกรายละเอียดกิจกรรม</button></form>` : ''
  const detailBlock = event ? `<section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-5 space-y-4"><div class="flex flex-wrap items-start justify-between gap-3"><div><p class="text-xs font-bold text-[var(--primary)]">🌱 YLA · ปีการศึกษา ${electionYear}</p><h2 class="text-xl font-bold text-[var(--ink)] mt-1">${esc(event.title)}</h2><p class="text-sm text-[var(--muted)] mt-1">${esc(event.description ?? 'กิจกรรมพัฒนาภาวะผู้นำและทักษะการทำงานของนักเรียน')}</p><p class="text-xs text-[var(--muted)] mt-2">${esc(ylaDateRange(event))}${event.location ? ` · ${esc(event.location)}` : ''}</p></div><div class="flex flex-wrap gap-2 items-center"><span class="text-xs font-bold rounded-full px-3 py-1.5 ${statusBadge(event.status)}">${esc(YLA_STATUS_LABEL[event.status] ?? event.status)}</span>${isYlaManager() ? '<button type="button" id="yla-event-edit-open" class="text-xs font-bold px-3 py-1.5 rounded-[10px] border border-[var(--primary-45)] text-[var(--primary)]">✏️ แก้ไขกิจกรรม</button>' : ''}${isYlaManager() && ylaDetail?.participants?.length ? '<button type="button" id="yla-event-attendance-open" class="text-xs font-bold px-3 py-1.5 rounded-[10px] bg-[var(--primary)] text-white">✅ เช็คชื่อกิจกรรม</button>' : ''}<button type="button" id="yla-print-event" class="text-xs font-bold px-3 py-1.5 rounded-[10px] border border-[var(--line)] text-[var(--ink-2)]">🖨️ พิมพ์สรุป</button></div></div>${isYlaManager() ? `<form id="yla-event-status-form" class="flex flex-wrap gap-2 items-center border-t border-[var(--line-soft)] pt-3" data-event-id="${event.id}"><span class="text-xs text-[var(--muted)]">สถานะกิจกรรม</span><select name="status" class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]">${Object.entries(YLA_STATUS_LABEL).map(([value, label]) => `<option value="${value}" ${event.status === value ? 'selected' : ''}>${label}</option>`).join('')}</select><button type="submit" class="px-3 py-2 rounded-[10px] bg-[var(--primary)] text-white text-xs font-bold">บันทึกสถานะ</button></form>` : ''}${ylaEditForm}${ylaDetailLoadingId === event.id ? '<p class="text-sm text-[var(--muted)] text-center py-8">กำลังโหลด...</p>' : ylaDetail?.error ? '<p class="text-sm text-[var(--bad)] text-center py-8">โหลดข้อมูล YLA ไม่สำเร็จ</p>' : isYlaManager() ? renderYlaParticipantManager({ event, detail: ylaDetail }) : renderYlaStudentProgress({ event, detail: ylaDetail })}</section>` : '<div class="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--muted)]">เลือกกิจกรรมเพื่อดูรายละเอียดและติดตามผล</div>'
  return `<div class="space-y-4"><section class="bg-[var(--surface)] border border-[var(--line-soft)] rounded-2xl p-5"><div class="flex flex-wrap items-start justify-between gap-3"><div><p class="text-xs font-bold text-[var(--primary)]">🌱 กิจกรรม YLA · Youth Leadership For Azizstan</p><h1 class="text-xl font-bold text-[var(--ink)] mt-1">ติดตามกิจกรรมและพัฒนาการรายบุคคล</h1><p class="text-sm text-[var(--muted)] mt-2 leading-6">นักเรียนดูสถานะ การเข้าร่วม คะแนน และผลสรุปของตนเองได้ ส่วนผู้ดูแลจัดกิจกรรม เพิ่มผู้เข้าร่วม เช็กชื่อ และบันทึกผลได้ในหน้าเดียว</p></div>${isYlaManager() ? '<button type="button" id="yla-event-open" class="px-4 py-2.5 rounded-xl bg-[var(--primary)] text-white text-sm font-bold">＋ สร้างกิจกรรม YLA</button>' : ''}</div><div class="flex flex-wrap gap-2 mt-4 text-xs"><a href="https://docs.google.com/document/d/1lX7v3BkGBID-xRBDB0MFDDqPvT5YAVmaF540MUGY7RI/edit?tab=t.gq6dk28nkqg8" target="_blank" rel="noopener" class="px-3 py-2 rounded-[10px] border border-[var(--line)] font-bold text-[var(--primary)]">🔗 เปิดชุดเอกสาร YLA ต้นฉบับ</a><span class="px-3 py-2 rounded-[10px] bg-[var(--bg-2)] text-[var(--muted)]">เก็บข้อมูลตามกิจกรรม ไม่ปะปนกับสารบัญเอกสาร</span></div></section>${eventForm}<section class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">${eventCards}</section>${detailBlock}<details class="mt-2"><summary class="cursor-pointer text-sm font-bold text-[var(--primary)]">📚 ดูสารบัญเอกสาร YLA YLA-00 ถึง YLA-10</summary><div class="mt-4">${renderCouncilResourceCenter({ kind: 'yla', esc })}</div></details></div>`
}

function wireYlaEvents() {
  document.getElementById('yla-event-attendance-open')?.addEventListener('click', () => {
    const selected = eventForPrint()
    if (selected) openYlaAttendanceModal(selected)
  })
  document.querySelectorAll('.yla-gender-tab').forEach(tab => tab.addEventListener('click', () => {
    const activeGender = tab.dataset.ylaGenderTab
    ylaParticipantGenderTab = activeGender
    document.querySelectorAll('.yla-gender-tab').forEach(item => {
      const active = item.dataset.ylaGenderTab === activeGender
      item.setAttribute('aria-selected', String(active))
      item.className = `yla-gender-tab px-4 py-2 rounded-xl text-sm font-bold ${active ? 'bg-[var(--primary)] text-white' : 'border border-[var(--line)] text-[var(--ink-2)]'}`
    })
    document.querySelectorAll('[data-yla-gender-panel]').forEach(panel => {
      panel.hidden = panel.dataset.ylaGenderPanel !== activeGender
    })
  }))
  const toggleParticipantDetail = id => {
    const detailRow = document.querySelector(`.yla-participant-detail-row[data-detail-id="${id}"]`)
    if (!detailRow) return
    const expanded = !detailRow.hidden
    detailRow.hidden = expanded
    detailRow.classList.toggle('hidden', expanded)
    document.querySelectorAll(`.yla-participant-expand[data-participant-id="${id}"]`).forEach(item => {
      item.setAttribute('aria-expanded', String(!expanded))
      if (item.textContent.trim() === '⌄' || item.textContent.trim() === '⌃') item.textContent = expanded ? '⌄' : '⌃'
    })
  }
  document.querySelectorAll('.yla-participant-expand').forEach(button => button.addEventListener('click', () => toggleParticipantDetail(button.dataset.participantId)))
  document.querySelectorAll('.yla-participant-row').forEach(row => row.addEventListener('click', event => {
    if (event.target.closest('button, a, input, select, textarea, label')) return
    toggleParticipantDetail(row.dataset.participantId)
  }))
  document.querySelectorAll('.yla-event-select').forEach(button => button.addEventListener('click', () => {
    ylaSelectedEventId = Number(button.dataset.eventId)
    ylaDetail = null
    render()
  }))
  document.getElementById('yla-event-open')?.addEventListener('click', () => { ylaShowEventForm = true; render() })
  document.getElementById('yla-event-cancel')?.addEventListener('click', () => { ylaShowEventForm = false; render() })
  document.getElementById('yla-event-edit-open')?.addEventListener('click', () => { ylaEditingEventId = ylaSelectedEventId; render() })
  document.getElementById('yla-event-edit-cancel')?.addEventListener('click', () => { ylaEditingEventId = null; render() })
  document.getElementById('yla-checkin-enable')?.addEventListener('click', event => {
    const form = document.getElementById('yla-event-edit-form')
    const input = form?.elements.namedItem('checkin_enabled')
    if (!input) return
    const enabled = input.value !== 'true'
    input.value = String(enabled)
    event.currentTarget.textContent = enabled ? 'ปิดรับเช็คอิน' : 'เปิดรับเช็คอิน'
    event.currentTarget.className = `px-3 py-2 rounded-lg text-xs font-bold ${enabled ? 'bg-[var(--ok-soft)] text-[var(--ok)]' : 'border border-[var(--line)] text-[var(--muted)]'}`
  })
  document.getElementById('yla-set-checkin-location')?.addEventListener('click', event => {
    const button = event.currentTarget
    if (!navigator.geolocation) return showToast('อุปกรณ์นี้ไม่รองรับการระบุตำแหน่ง', 'error')
    button.disabled = true; button.textContent = 'กำลังอ่านตำแหน่ง...'
    navigator.geolocation.getCurrentPosition(position => {
      const form = document.getElementById('yla-event-edit-form')
      form.elements.namedItem('checkin_latitude').value = position.coords.latitude.toFixed(7)
      form.elements.namedItem('checkin_longitude').value = position.coords.longitude.toFixed(7)
      button.disabled = false; button.textContent = '📍 ใช้ตำแหน่งปัจจุบันของผู้ดูแล'
      showToast(`บันทึกพิกัดในแบบฟอร์มแล้ว (คลาดเคลื่อน ±${Math.round(position.coords.accuracy)} ม.)`, 'success')
    }, error => {
      button.disabled = false; button.textContent = '📍 ใช้ตำแหน่งปัจจุบันของผู้ดูแล'
      showToast(error.code === 1 ? 'อนุญาตการเข้าถึงตำแหน่งในเบราว์เซอร์ก่อน' : 'อ่านตำแหน่งไม่สำเร็จ กรุณาลองใหม่หรือกรอกพิกัดเอง', 'error')
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 })
  })
  document.querySelectorAll('.yla-student-checkin-btn').forEach(button => button.addEventListener('click', async () => {
    if (!navigator.geolocation) return showToast('อุปกรณ์นี้ไม่รองรับ GPS', 'error')
    button.disabled = true; button.textContent = 'กำลังตรวจตำแหน่ง...'
    navigator.geolocation.getCurrentPosition(async position => {
      try {
        await checkInCouncilYlaEvent({ eventId: button.dataset.eventId, studentId: button.dataset.studentId, latitude: position.coords.latitude, longitude: position.coords.longitude, accuracy: position.coords.accuracy })
        showToast('เช็คอินสำเร็จ ระบบบันทึกการเข้าร่วมเป็น “มา” แล้ว ✅', 'success')
        await loadYlaDetail(Number(button.dataset.eventId))
      } catch (error) {
        showToast(getFriendlyErrorMessage(error) || 'เช็คอินไม่สำเร็จ กรุณาตรวจสอบเวลาและตำแหน่ง', 'error')
        button.disabled = false; button.textContent = '📍 ลองเช็คอินอีกครั้ง'
      }
    }, error => {
      showToast(error.code === 1 ? 'อนุญาตการเข้าถึงตำแหน่งในเบราว์เซอร์ก่อน' : 'อ่านตำแหน่ง GPS ไม่สำเร็จ กรุณาเปิดตำแหน่งแล้วลองอีกครั้ง', 'error')
      button.disabled = false; button.textContent = '📍 ลองเช็คอินอีกครั้ง'
    }, { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 })
  }))
  document.getElementById('yla-event-edit-form')?.addEventListener('submit', async event => {
    event.preventDefault()
    const form = event.currentTarget
    const btn = form.querySelector('button[type="submit"]')
    btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
    try {
      await updateCouncilYlaEventDetails(Number(form.dataset.eventId), {
        title: form.title.value, description: form.description.value,
        startDate: form.start_date.value, endDate: form.end_date.value,
        location: form.location.value, capacity: form.capacity.value ? Number(form.capacity.value) : null,
        checkinEnabled: form.elements.namedItem('checkin_enabled').value === 'true',
        checkinOpensAt: ylaDateTimeLocalToIso(form.elements.namedItem('checkin_opens_at').value),
        checkinClosesAt: ylaDateTimeLocalToIso(form.elements.namedItem('checkin_closes_at').value),
        checkinLatitude: form.elements.namedItem('checkin_latitude').value,
        checkinLongitude: form.elements.namedItem('checkin_longitude').value,
        checkinRadiusMeters: form.elements.namedItem('checkin_radius_meters').value,
      })
      ylaEditingEventId = null; ylaEvents = null
      showToast('บันทึกรายละเอียดกิจกรรม YLA แล้ว ✅', 'success')
      render()
    } catch (err) {
      showToast('บันทึกกิจกรรม YLA ไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
      btn.disabled = false; btn.textContent = 'บันทึกรายละเอียดกิจกรรม'
    }
  })
  document.getElementById('yla-event-form')?.addEventListener('submit', async event => {
    event.preventDefault()
    const form = event.currentTarget
    const btn = form.querySelector('button[type="submit"]')
    btn.disabled = true; btn.textContent = 'กำลังสร้าง...'
    try {
      const created = await createCouncilYlaEvent({
        academicYear: electionYear, termId: selectedCouncilTermId, title: form.title.value.trim(), description: form.description.value.trim(),
        startDate: form.start_date.value || null, endDate: form.end_date.value || null,
        location: form.location.value.trim(), capacity: form.capacity.value ? Number(form.capacity.value) : null,
        createdByTeacherId: ctx.teacher?.id,
      })
      let addedCount = 0
      let participantSyncError = null
      try {
        const currentTermMembers = await getCouncilMembers(null, Number(created.term_id))
        const uniqueStudentIds = [...new Set(currentTermMembers
          .filter(member => member.status === 'active' && member.student_id)
          .map(member => Number(member.student_id)))]
        addedCount = await addCouncilYlaParticipants({ eventId: Number(created.id), participants: uniqueStudentIds.map(studentId => ({ studentId })) })
      } catch (err) { participantSyncError = err }
      showToast(participantSyncError
        ? 'สร้างกิจกรรมแล้ว แต่เพิ่มรายชื่อสภาอัตโนมัติไม่สำเร็จ: ' + getFriendlyErrorMessage(participantSyncError)
        : `สร้างกิจกรรม YLA แล้ว พร้อมเพิ่มสมาชิกสภาปัจจุบัน ${addedCount} คนอัตโนมัติ ✅`, participantSyncError ? 'warning' : 'success')
      ylaShowEventForm = false; ylaEvents = null; ylaSelectedEventId = created.id; ylaDetail = null; render()
    } catch (err) {
      showToast('สร้างกิจกรรมไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
      btn.disabled = false; btn.textContent = 'สร้างกิจกรรมและเกณฑ์ประเมินเริ่มต้น'
    }
  })
  document.getElementById('yla-event-status-form')?.addEventListener('submit', async event => {
    event.preventDefault()
    const form = event.currentTarget
    const btn = form.querySelector('button[type="submit"]')
    btn.disabled = true
    try {
      await updateCouncilYlaEventStatus(Number(form.dataset.eventId), form.status.value)
      showToast('บันทึกสถานะกิจกรรมแล้ว', 'success')
      ylaEvents = null; render()
    } catch (err) { showToast('บันทึกสถานะไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error'); btn.disabled = false }
  })
  document.getElementById('yla-roster-settings-form')?.addEventListener('submit', async event => {
    event.preventDefault()
    const form = event.currentTarget
    const btn = form.querySelector('button[type="submit"]')
    btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
    try {
      await updateCouncilYlaRosterSettings(Number(form.dataset.eventId), {
        rosterTitle: form.roster_title.value,
        rosterSubtitle: form.roster_subtitle.value,
        rosterLogoUrl: form.roster_logo_url.value,
        rosterFontSize: form.roster_font_size.value,
        rosterFontFamily: form.roster_font_family.value,
        rosterTitleFontFamily: form.roster_title_font_family.value,
        rosterTitleWeight: form.roster_title_weight.value,
        rosterRowHeight: eventForPrint()?.roster_row_height,
        rosterPageSize: eventForPrint()?.roster_page_size,
      })
      showToast('บันทึกการตั้งค่าใบรายชื่อแล้ว ✅', 'success')
      ylaEvents = null; render()
    } catch (err) { showToast('บันทึกการตั้งค่าไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error'); btn.disabled = false; btn.textContent = 'บันทึกหัวใบรายชื่อ' }
  })
  const rosterSettingsForm = document.getElementById('yla-roster-settings-form')
  if (rosterSettingsForm) bindYlaLogoPicker(rosterSettingsForm, {
    urlInput: '[name="roster_logo_url"]',
    choiceSelect: rosterSettingsForm.querySelector('[name="roster_logo_choice"]'),
    fileInput: rosterSettingsForm.querySelector('[name="roster_logo_file"]'),
  })
  document.querySelectorAll('.yla-remove-participant-btn').forEach(button => button.addEventListener('click', async () => {
    const studentName = button.dataset.studentName || 'สมาชิกคนนี้'
    if (!confirm(`นำ ${studentName} ออกจากกิจกรรมนี้ และลบข้อมูลเช็กชื่อ คะแนน และผลสรุปของเขาในกิจกรรมนี้ด้วยหรือไม่?`)) return
    button.disabled = true; button.textContent = 'กำลังลบ...'
    try {
      await removeCouncilYlaParticipant(Number(button.dataset.participantId))
      showToast('นำสมาชิกออกจากกิจกรรมแล้ว', 'success'); ylaDetail = null; render()
    } catch (err) { showToast('นำสมาชิกออกไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error'); button.disabled = false; button.textContent = 'ลบออกจากกิจกรรม' }
  }))
  document.getElementById('yla-add-all-council-members')?.addEventListener('click', async buttonEvent => {
    const button = buttonEvent.currentTarget
    const selected = ylaEvents?.find(row => Number(row.id) === Number(button.dataset.eventId))
    if (!selected?.term_id) { showToast('ไม่พบวาระของกิจกรรมนี้ กรุณาโหลดหน้าใหม่', 'error'); return }
    button.disabled = true; button.textContent = 'กำลังตรวจสอบรายชื่อ...'
    try {
      const [freshMembers, freshDetail] = await Promise.all([
        getCouncilMembers(null, Number(selected.term_id)),
        getCouncilYlaEventDetail(Number(selected.id)),
      ])
      const existingIds = new Set((freshDetail.participants ?? []).map(participant => Number(participant.student_id)))
      const uniqueMembers = new Map()
      for (const member of freshMembers) {
        const studentId = Number(member.student_id ?? member.students?.id)
        if (member.status === 'active' && studentId && member.students?.id && !existingIds.has(studentId)) {
          uniqueMembers.set(studentId, { studentId })
        }
      }
      const members = [...uniqueMembers.values()]
      if (!members.length) {
        ylaDetail = freshDetail
        showToast(`สมาชิกวาระนี้อยู่ในกิจกรรมครบแล้ว (${existingIds.size} คน)`, 'warning')
        render()
        return
      }
      if (!confirm(`เพิ่มสมาชิกสภาสถานะปฏิบัติหน้าที่ในวาระนี้ ${members.length} คนเข้ากิจกรรมหรือไม่?`)) return
      button.textContent = 'กำลังเพิ่มรายชื่อ...'
      const count = await addCouncilYlaParticipants({ eventId: Number(selected.id), participants: members })
      showToast(`เพิ่มสมาชิกสภาเข้ากิจกรรมแล้ว ${count} คน ✅`, 'success'); ylaDetail = null; render()
    } catch (err) { showToast('เพิ่มสมาชิกสภาไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error') }
    finally {
      if (button.isConnected) {
        button.disabled = false
        button.textContent = '＋ เพิ่มสมาชิกสภาวาระนี้ทั้งหมด'
      }
    }
  })
  document.getElementById('yla-add-participant-form')?.addEventListener('submit', async event => {
    event.preventDefault()
    const form = event.currentTarget
    const btn = form.querySelector('button[type="submit"]')
    const studentId = Number(form.student_id.value)
    const candidate = ylaCandidateStudents(ylaDetail, eventForPrint()).find(row => Number(row.student.id) === studentId)
    if (!studentId || !candidate) { showToast('กรุณาเลือกรายชื่อผู้เข้าร่วม', 'warning'); return }
    btn.disabled = true
    try {
      await addCouncilYlaParticipant({ eventId: Number(form.dataset.eventId), studentId, applicationId: candidate.applicationId })
      showToast('เพิ่มผู้เข้าร่วมแล้ว ✅', 'success'); ylaDetail = null; render()
    } catch (err) { showToast('เพิ่มผู้เข้าร่วมไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error'); btn.disabled = false }
  })
  document.querySelectorAll('.yla-participant-status-btn').forEach(button => button.addEventListener('click', async () => {
    button.disabled = true
    try { await updateCouncilYlaParticipantStatus(Number(button.dataset.participantId), button.dataset.status); ylaDetail = null; render() }
    catch (err) { showToast('เปลี่ยนสถานะไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error'); button.disabled = false }
  }))
  document.querySelectorAll('.yla-attendance-form').forEach(form => form.addEventListener('submit', async event => {
    event.preventDefault(); const btn = form.querySelector('button[type="submit"]'); btn.disabled = true
    try {
      await saveCouncilYlaAttendance({ eventId: Number(form.dataset.eventId), studentId: Number(form.dataset.studentId), sessionLabel: form.session_label.value.trim(), attendanceState: form.attendance_state.value, note: form.note.value.trim(), recordedByTeacherId: ctx.teacher?.id })
      showToast('บันทึกการเข้าร่วมแล้ว', 'success'); ylaDetail = null; render()
    } catch (err) { showToast('บันทึกการเข้าร่วมไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error'); btn.disabled = false }
  }))
  document.querySelectorAll('.yla-score-form').forEach(form => {
    const totalEl = form.querySelector('.yla-score-total')
    const recalc = () => { if (totalEl) totalEl.textContent = [...form.querySelectorAll('.yla-score-input')].reduce((sum, input) => sum + (Number(input.value) || 0), 0) }
    form.querySelectorAll('.yla-score-input').forEach(input => input.addEventListener('input', recalc))
    form.addEventListener('submit', async event => {
      event.preventDefault(); const btn = form.querySelector('button[type="submit"]'); btn.disabled = true
      const scores = {}; form.querySelectorAll('.yla-score-input').forEach(input => { scores[input.name.replace('criterion_', '')] = input.value })
      try { await saveCouncilYlaScores({ eventId: Number(form.dataset.eventId), studentId: Number(form.dataset.studentId), scores, scoredByTeacherId: ctx.teacher?.id }); showToast('บันทึกคะแนนแล้ว', 'success'); ylaDetail = null; render() }
      catch (err) { showToast('บันทึกคะแนนไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error'); btn.disabled = false }
    })
  })
  document.querySelectorAll('.yla-result-form').forEach(form => form.addEventListener('submit', async event => {
    event.preventDefault(); const btn = form.querySelector('button[type="submit"]'); btn.disabled = true
    try {
      await saveCouncilYlaResult({ eventId: Number(form.dataset.eventId), studentId: Number(form.dataset.studentId), totalScore: ylaTotalFor(ylaDetail, Number(form.dataset.studentId)), strengths: form.strengths.value.trim(), areasToDevelop: form.areas_to_develop.value.trim(), recommendedPosition: form.recommended_position.value.trim(), recommendedDivision: form.recommended_division.value.trim(), finalResult: form.final_result.value, finalizedByTeacherId: ctx.teacher?.id })
      showToast('บันทึกผลสรุปแล้ว ✅', 'success'); ylaDetail = null; render()
    } catch (err) { showToast('บันทึกผลสรุปไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error'); btn.disabled = false }
  }))
  document.getElementById('yla-print-event')?.addEventListener('click', () => {
    if (!ylaDetail || !eventForPrint()) return
    const selected = eventForPrint()
    const rows = (ylaDetail.participants ?? []).map((participant, index) => { const student = participant.students ?? {}; const result = ylaResultFor(ylaDetail, participant.student_id); return `<tr><td>${index + 1}</td><td>${esc(student.full_name ?? '')}</td><td>${esc(student.student_code ?? '')}</td><td>${esc(student.main_room ?? '')}</td><td>${ylaTotalFor(ylaDetail, participant.student_id)}</td><td>${esc(YLA_RESULT_LABEL[result?.final_result] ?? 'รอสรุป')}</td></tr>` }).join('')
    openHtmlPrintOverlay(`<!doctype html><html lang="th"><head><meta charset="utf-8"><title>${esc(selected.title)}</title><style>body{font-family:Arial,sans-serif;color:#17202a;padding:30px}h1{font-size:22px}table{width:100%;border-collapse:collapse;margin-top:18px}th,td{border:1px solid #ccc;padding:7px;text-align:left;font-size:12px}th{background:#f3f4f6}</style></head><body><h1>สรุปกิจกรรม YLA: ${esc(selected.title)}</h1><p>ปีการศึกษา ${electionYear} · ${esc(ylaDateRange(selected))}</p><table><thead><tr><th>ลำดับ</th><th>ชื่อ</th><th>รหัส</th><th>ห้อง</th><th>คะแนน</th><th>ผล</th></tr></thead><tbody>${rows}</tbody></table></body></html>`)
  })
  document.getElementById('yla-print-roster')?.addEventListener('click', () => {
    const selected = eventForPrint()
    if (!ylaDetail || !selected) return
    printYlaAttendanceRoster(selected, ylaDetail)
  })
}

function eventForPrint() {
  return ylaEvents?.find(row => Number(row.id) === Number(ylaSelectedEventId))
}

const YLA_ROSTER_FONTS = {
  tahoma: { label: 'Tahoma (ค่าเริ่มต้น)', css: 'Tahoma, "Noto Sans Thai", sans-serif' },
  sarabun: { label: 'Sarabun', css: 'Sarabun, "Noto Sans Thai", Tahoma, sans-serif' },
  noto_sans_thai: { label: 'Noto Sans Thai', css: '"Noto Sans Thai", Tahoma, sans-serif' },
  arial: { label: 'Arial', css: 'Arial, Tahoma, sans-serif' },
  th_sarabun_new: { label: 'TH Sarabun New', css: '"TH Sarabun New", "Noto Sans Thai", sans-serif' },
}
const YLA_ROSTER_TITLE_WEIGHTS = [[400, 'ปกติ'], [500, 'ปานกลาง'], [600, 'กึ่งหนา'], [700, 'หนา'], [800, 'หนามาก'], [900, 'หนาที่สุด']]

function printYlaAttendanceRoster(event, detail, { persistSettings = true, settingsKey = '' } = {}) {
  const defaultColumns = [
    { key: 'row_no', label: 'ลำดับ', align: 'center' }, { key: 'student_code', label: 'เลขประจำตัว', align: 'center' },
    { key: 'full_name', label: 'ชื่อ–สกุล', align: 'left' }, { key: 'main_room', label: 'ชั้น/ห้อง', align: 'center' },
    { key: 'signature', label: 'ลงชื่อ', align: 'center' }, { key: 'time', label: 'เวลา', align: 'center' }, { key: 'note', label: 'หมายเหตุ', align: 'left' },
  ]
  const allowedKeys = new Set(['row_no', 'student_code', 'full_name', 'main_room', 'signature', 'time', 'note', 'blank'])
  let columns = Array.isArray(event.roster_columns) && event.roster_columns.length
    ? event.roster_columns.filter(column => allowedKeys.has(column?.key)).map(column => ({ key: column.key, label: String(column.label || '').slice(0, 60), align: ['left', 'center', 'right'].includes(column.align) ? column.align : (['full_name', 'note'].includes(column.key) ? 'left' : 'center'), width: Math.min(80, Math.max(5, Number(column.width) || 0)) }))
    : defaultColumns.map(column => ({ ...column }))
  if (!columns.length) columns = defaultColumns.map(column => ({ ...column }))
  columns.forEach(column => { if (!column.width) column.width = Math.round(100 / columns.length * 10) / 10 })
  let fontSize = Math.min(18, Math.max(1, Number(event.roster_font_size) || 14))
  let fontFamily = YLA_ROSTER_FONTS[event.roster_font_family] ? event.roster_font_family : 'tahoma'
  let titleFontFamily = YLA_ROSTER_FONTS[event.roster_title_font_family] ? event.roster_title_font_family : fontFamily
  let titleWeight = YLA_ROSTER_TITLE_WEIGHTS.some(([weight]) => weight === Number(event.roster_title_weight)) ? Number(event.roster_title_weight) : 700
  let rowHeight = Math.min(90, Math.max(24, Number(event.roster_row_height) || 34))
  let pageSize = event.roster_page_size === 'landscape' ? 'landscape' : 'portrait'
  let title = event.roster_title || `รายชื่อผู้เข้าร่วมกิจกรรม ${event.title}`
  let subtitle = event.roster_subtitle || [ylaDateRange(event), event.location].filter(Boolean).join(' · ')
  let logo = event.roster_logo_url || ctx.cfg.council_logo_url || ''
  let rosterGender = ['M', 'W'].includes(event.roster_gender) ? event.roster_gender : 'all'
  const originalMembers = [...(detail.participants ?? [])]
  const originalMemberOrder = new Map(originalMembers.map((member, index) => [member, index]))
  let members = [...originalMembers]
  let rosterSortOrder = ['name_asc', 'name_desc', 'code_asc', 'code_desc', 'room_name', 'original'].includes(event.roster_sort_order) ? event.roster_sort_order : 'name_asc'
  const sortRosterMembers = order => {
    rosterSortOrder = order
    const byName = (a, b) => String(a.students?.full_name || '').localeCompare(String(b.students?.full_name || ''), 'th')
    const byCode = (a, b) => String(a.students?.student_code || '').localeCompare(String(b.students?.student_code || ''), 'th', { numeric: true })
    const byRoom = (a, b) => String(a.students?.main_room || '').localeCompare(String(b.students?.main_room || ''), 'th', { numeric: true }) || byName(a, b)
    members.sort(order === 'name_desc' ? (a, b) => byName(b, a) : order === 'code_asc' ? byCode : order === 'code_desc' ? (a, b) => byCode(b, a) : order === 'room_name' ? byRoom : order === 'original' ? (a, b) => (originalMemberOrder.get(a) ?? 0) - (originalMemberOrder.get(b) ?? 0) : byName)
  }
  sortRosterMembers(rosterSortOrder)
  const keyLabels = { row_no: 'ลำดับ', student_code: 'รหัสนักเรียน', full_name: 'ชื่อ–สกุล', main_room: 'ชั้น/ห้อง', signature: 'ลงชื่อ', time: 'เวลา', note: 'หมายเหตุ', blank: 'ช่องว่าง' }
  const overlay = document.createElement('div')
  overlay.id = 'yla-roster-preview-overlay'
  overlay.style.cssText = 'position:fixed;inset:0;z-index:10050;background:#e5e7eb;display:flex;flex-direction:column;font-family:Sarabun,Tahoma,sans-serif;color:#17202a'
  overlay.innerHTML = `<header style="flex-shrink:0;background:#fff;border-bottom:1px solid #d1d5db;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px"><strong style="font-size:16px">🖨️ ตัวอย่างและปรับแต่งใบลงทะเบียน</strong><div style="display:flex;gap:8px">${persistSettings ? '<button type="button" data-action="save" style="border:1px solid #2563eb;background:#eff6ff;color:#1d4ed8;border-radius:9px;padding:8px 12px;font-weight:700">บันทึกแบบนี้ให้กิจกรรม</button>' : '<button type="button" data-action="save" style="border:1px solid #2563eb;background:#eff6ff;color:#1d4ed8;border-radius:9px;padding:8px 12px;font-weight:700">บันทึกค่าตั้งต้น</button>'}<button type="button" data-action="print" style="border:0;background:#047857;color:#fff;border-radius:9px;padding:8px 14px;font-weight:700">พิมพ์ / PDF</button><button type="button" data-action="close" style="border:1px solid #9ca3af;background:#fff;border-radius:9px;padding:8px 12px">ปิด</button></div></header><div class="yla-editor-layout" style="display:grid;grid-template-columns:minmax(280px,360px) minmax(0,1fr);gap:12px;padding:12px;min-height:0;flex:1"><aside style="overflow:auto;background:#fff;border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:12px"><label style="font-size:12px;font-weight:700">หัวเรื่อง<input data-field="title" value="${esc(title)}" style="display:block;width:100%;box-sizing:border-box;margin-top:5px;padding:9px;border:1px solid #cbd5e1;border-radius:8px;font:inherit"></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><label style="font-size:12px;font-weight:700">ฟอนต์รายชื่อ<select data-field="font-family" style="display:block;width:100%;box-sizing:border-box;margin-top:5px;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font:inherit">${Object.entries(YLA_ROSTER_FONTS).map(([key, font]) => `<option value="${key}" ${fontFamily === key ? 'selected' : ''}>${font.label}</option>`).join('')}</select></label><label style="font-size:12px;font-weight:700">ฟอนต์ชื่อกิจกรรม<select data-field="title-font-family" style="display:block;width:100%;box-sizing:border-box;margin-top:5px;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font:inherit">${Object.entries(YLA_ROSTER_FONTS).map(([key, font]) => `<option value="${key}" ${titleFontFamily === key ? 'selected' : ''}>${font.label}</option>`).join('')}</select></label><label style="font-size:12px;font-weight:700">ความหนาชื่อกิจกรรม<select data-field="title-weight" style="display:block;width:100%;box-sizing:border-box;margin-top:5px;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font:inherit">${YLA_ROSTER_TITLE_WEIGHTS.map(([weight, label]) => `<option value="${weight}" ${titleWeight === weight ? 'selected' : ''}>${label}</option>`).join('')}</select></label></div><label style="font-size:12px;font-weight:700">บรรทัดรายละเอียด<textarea data-field="subtitle" rows="2" style="display:block;width:100%;box-sizing:border-box;margin-top:5px;padding:9px;border:1px solid #cbd5e1;border-radius:8px;font:inherit">${esc(subtitle)}</textarea></label><label style="font-size:12px;font-weight:700">แสดงรายชื่อ<select data-roster-gender style="display:block;width:100%;box-sizing:border-box;margin-top:5px;padding:9px;border:1px solid #cbd5e1;border-radius:8px;font:inherit"><option value="all">ทั้งหมด</option><option value="M">ชาย</option><option value="W">หญิง</option></select></label><label style="font-size:12px;font-weight:700">เรียงรายชื่อตาม<select data-roster-sort style="display:block;width:100%;box-sizing:border-box;margin-top:5px;padding:9px;border:1px solid #cbd5e1;border-radius:8px;font:inherit"><option value="name_asc" ${rosterSortOrder === 'name_asc' ? 'selected' : ''}>ชื่อ ก–ฮ</option><option value="name_desc" ${rosterSortOrder === 'name_desc' ? 'selected' : ''}>ชื่อ ฮ–ก</option><option value="code_asc" ${rosterSortOrder === 'code_asc' ? 'selected' : ''}>เลขประจำตัว น้อยไปมาก</option><option value="code_desc" ${rosterSortOrder === 'code_desc' ? 'selected' : ''}>เลขประจำตัว มากไปน้อย</option><option value="room_name" ${rosterSortOrder === 'room_name' ? 'selected' : ''}>ห้อง แล้วเรียงตามชื่อ</option><option value="original" ${rosterSortOrder === 'original' ? 'selected' : ''}>ลำดับเดิมตามวาระ/กิจกรรม</option></select></label><label style="font-size:12px;font-weight:700">เลือกโลโก้จากระบบ<select data-logo-choice style="display:block;width:100%;box-sizing:border-box;margin-top:5px;padding:9px;border:1px solid #cbd5e1;border-radius:8px;font:inherit">${ylaRosterLogoChoices(logo)}</select></label><label style="font-size:12px;font-weight:700">อัปโหลดโลโก้ของกิจกรรม<input data-logo-upload type="file" accept="image/png,image/jpeg,image/webp" style="display:block;width:100%;box-sizing:border-box;margin-top:5px;font:inherit"></label><label style="font-size:12px;font-weight:700">หรือใส่ URL โลโก้<input data-field="logo" value="${esc(logo)}" placeholder="เว้นว่างเพื่อใช้โลโก้ระบบที่เลือก" style="display:block;width:100%;box-sizing:border-box;margin-top:5px;padding:9px;border:1px solid #cbd5e1;border-radius:8px;font:inherit"></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><label style="font-size:12px;font-weight:700">ขนาดฟอนต์ (pt)<input data-field="font-size" type="number" min="1" max="18" value="${fontSize}" style="display:block;width:100%;box-sizing:border-box;margin-top:5px;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font:inherit"></label><label style="font-size:12px;font-weight:700">ความสูงแถว (px)<input data-field="row-height" type="number" min="24" max="90" value="${rowHeight}" style="display:block;width:100%;box-sizing:border-box;margin-top:5px;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font:inherit"></label><label style="grid-column:1/-1;font-size:12px;font-weight:700">กระดาษ<select data-field="page-size" style="display:block;width:100%;box-sizing:border-box;margin-top:5px;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font:inherit"><option value="portrait" ${pageSize === 'landscape' ? '' : 'selected'}>A4 แนวตั้ง</option><option value="landscape" ${pageSize === 'landscape' ? 'selected' : ''}>A4 แนวนอน</option></select></label></div><div><div style="display:flex;justify-content:space-between;align-items:center;gap:6px"><strong style="font-size:13px">คอลัมน์ในใบรายชื่อ</strong><button type="button" data-action="add-column" style="border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;border-radius:8px;padding:6px 9px;font-weight:700">＋ เพิ่มคอลัมน์</button></div><div data-columns-list style="display:flex;flex-direction:column;gap:8px;margin-top:9px"></div></div><p style="font-size:11px;color:#64748b;line-height:1.5;margin:0">เลือกได้ว่าจะใส่ข้อมูลนักเรียนหรือเว้นเป็นช่องให้เขียนเอง การปรับในหน้านี้แสดงผลทันทีในตัวอย่างด้านขวา</p></aside><iframe title="ตัวอย่างใบลงทะเบียน" style="min-width:0;width:100%;height:100%;border:0;border-radius:12px;background:#fff"></iframe></div><style>@media(max-width:760px){#yla-roster-preview-overlay .yla-editor-layout{grid-template-columns:1fr!important;grid-template-rows:minmax(280px,42vh) minmax(320px,1fr)!important;overflow:auto}#yla-roster-preview-overlay iframe{min-height:360px}#yla-roster-preview-overlay header{align-items:flex-start;flex-wrap:wrap}#yla-roster-preview-overlay header strong{width:100%}}</style>`
  document.body.appendChild(overlay)
  const columnsList = overlay.querySelector('[data-columns-list]')
  const iframe = overlay.querySelector('iframe')
  const templateScope = 'roster'
  const templatePanel = document.createElement('section')
  templatePanel.style.cssText = 'border:1px solid #c7d2fe;background:#f8faff;border-radius:10px;padding:10px;display:flex;flex-direction:column;gap:7px'
  templatePanel.innerHTML = '<strong style="font-size:13px">💾 แบบใบรายชื่อที่บันทึกไว้</strong><input data-template-name maxlength="80" placeholder="ตั้งชื่อ เช่น เวรเข้าแถวรายเดือน" style="width:100%;box-sizing:border-box;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font:inherit"><select data-template-select style="width:100%;box-sizing:border-box;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font:inherit"><option value="">เลือกแบบที่เคยบันทึก</option></select><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" data-action="save-template" style="border:0;background:#4f46e5;color:#fff;border-radius:8px;padding:7px 9px;font-weight:700">บันทึกเป็นแบบใหม่/อัปเดต</button><button type="button" data-action="load-template" style="border:1px solid #a5b4fc;background:#fff;color:#3730a3;border-radius:8px;padding:7px 9px;font-weight:700">เรียกใช้</button><button type="button" data-action="delete-template" style="border:1px solid #fecaca;background:#fff;color:#b91c1c;border-radius:8px;padding:7px 9px;font-weight:700">ลบแบบที่เลือก</button></div><small style="font-size:11px;color:#64748b">บันทึกไว้ในบัญชีของคุณ เรียกใช้ได้ทุกครั้งที่เปิดหน้าจัดใบรายชื่อนี้</small>'
  overlay.querySelector('aside')?.prepend(templatePanel)
  let savedTemplates = []
  const refreshTemplateOptions = selectedId => {
    const select = templatePanel.querySelector('[data-template-select]')
    select.innerHTML = '<option value="">เลือกแบบที่เคยบันทึก</option>' + savedTemplates.map(row => `<option value="${row.id}" ${String(row.id) === String(selectedId) ? 'selected' : ''}>${esc(row.name)}</option>`).join('')
  }
  getCouncilRosterTemplates(templateScope).then(rows => { savedTemplates = rows; refreshTemplateOptions() }).catch(err => showToast('โหลดแบบใบรายชื่อที่บันทึกไว้ไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error'))
  const removeMemberFromRoster = index => {
    if (!Number.isInteger(index) || index < 0 || index >= members.length) return false
    members.splice(index, 1)
    renderPreview()
    return true
  }
  const renderColumns = () => {
    columnsList.innerHTML = columns.map((column, index) => `<div style="border:1px solid #e2e8f0;border-radius:9px;padding:8px;display:grid;grid-template-columns:minmax(0,1fr) 92px;gap:6px"><input data-column-label="${index}" value="${esc(column.label)}" aria-label="ชื่อคอลัมน์" style="min-width:0;padding:7px;border:1px solid #cbd5e1;border-radius:7px;font:inherit"><select data-column-key="${index}" aria-label="ข้อมูลคอลัมน์" style="min-width:0;padding:6px;border:1px solid #cbd5e1;border-radius:7px;font:inherit">${Object.entries(keyLabels).map(([key, label]) => `<option value="${key}" ${column.key === key ? 'selected' : ''}>${label}</option>`).join('')}</select><label style="font-size:11px;font-weight:700;color:#475569">ความกว้าง (%)<input data-column-width="${index}" type="number" min="5" max="80" step="1" value="${column.width}" aria-label="ความกว้างคอลัมน์เป็นเปอร์เซ็นต์" style="display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:6px;border:1px solid #cbd5e1;border-radius:7px;font:inherit"></label><label style="font-size:11px;font-weight:700;color:#475569">จัดแนวคอลัมน์<select data-column-align="${index}" aria-label="จัดแนวคอลัมน์" style="display:block;width:100%;margin-top:4px;padding:6px;border:1px solid #cbd5e1;border-radius:7px;font:inherit"><option value="left" ${column.align === 'left' ? 'selected' : ''}>ชิดซ้าย</option><option value="center" ${column.align === 'center' ? 'selected' : ''}>กึ่งกลาง</option><option value="right" ${column.align === 'right' ? 'selected' : ''}>ชิดขวา</option></select></label><div style="grid-column:1/-1;display:flex;justify-content:flex-end;gap:5px"><button type="button" data-move-column="${index}" data-dir="-1" ${index === 0 ? 'disabled' : ''} aria-label="เลื่อนคอลัมน์ขึ้น" style="border:1px solid #cbd5e1;border-radius:6px;padding:4px 8px">↑</button><button type="button" data-move-column="${index}" data-dir="1" ${index === columns.length - 1 ? 'disabled' : ''} aria-label="เลื่อนคอลัมน์ลง" style="border:1px solid #cbd5e1;border-radius:6px;padding:4px 8px">↓</button><button type="button" data-remove-column="${index}" ${columns.length === 1 ? 'disabled title="ต้องมีอย่างน้อยหนึ่งคอลัมน์"' : ''} aria-label="ลบคอลัมน์" style="border:1px solid #fecaca;background:#fef2f2;color:#b91c1c;border-radius:6px;padding:4px 8px">ลบ</button></div></div>`).join('')
  }
  const currentSettings = () => {
    fontSize = Math.min(18, Math.max(1, Number(overlay.querySelector('[data-field="font-size"]').value) || 14))
    rowHeight = Math.min(90, Math.max(24, Number(overlay.querySelector('[data-field="row-height"]').value) || 34))
    pageSize = overlay.querySelector('[data-field="page-size"]').value === 'landscape' ? 'landscape' : 'portrait'
    fontFamily = YLA_ROSTER_FONTS[overlay.querySelector('[data-field="font-family"]').value] ? overlay.querySelector('[data-field="font-family"]').value : 'tahoma'
    titleFontFamily = YLA_ROSTER_FONTS[overlay.querySelector('[data-field="title-font-family"]').value] ? overlay.querySelector('[data-field="title-font-family"]').value : fontFamily
    titleWeight = YLA_ROSTER_TITLE_WEIGHTS.some(([weight]) => weight === Number(overlay.querySelector('[data-field="title-weight"]').value)) ? Number(overlay.querySelector('[data-field="title-weight"]').value) : 700
    title = overlay.querySelector('[data-field="title"]').value
    subtitle = overlay.querySelector('[data-field="subtitle"]').value
    logo = overlay.querySelector('[data-field="logo"]').value.trim()
  }
  const collectSettings = () => ({ roster_title: title, roster_subtitle: subtitle, roster_logo_url: logo, roster_font_size: fontSize, roster_font_family: fontFamily, roster_title_font_family: titleFontFamily, roster_title_weight: titleWeight, roster_row_height: rowHeight, roster_page_size: pageSize, roster_columns: columns.map(column => ({ ...column })), roster_sort_order: rosterSortOrder, roster_gender: rosterGender })
  const applyTemplateSettings = settings => {
    if (!settings || typeof settings !== 'object') throw new Error('รูปแบบที่บันทึกไม่ถูกต้อง')
    const keys = { title: 'roster_title', subtitle: 'roster_subtitle', logo: 'roster_logo_url', 'font-size': 'roster_font_size', 'font-family': 'roster_font_family', 'title-font-family': 'roster_title_font_family', 'title-weight': 'roster_title_weight', 'row-height': 'roster_row_height', 'page-size': 'roster_page_size' }
    for (const [field, key] of Object.entries(keys)) {
      const input = overlay.querySelector(`[data-field="${field}"]`)
      if (input && settings[key] != null) input.value = settings[key]
    }
    const nextColumns = Array.isArray(settings.roster_columns) ? settings.roster_columns.filter(column => allowedKeys.has(column?.key)).map(column => ({ key: column.key, label: String(column.label || '').slice(0, 60), align: ['left', 'center', 'right'].includes(column.align) ? column.align : 'center', width: Math.min(80, Math.max(5, Number(column.width) || 0)) })) : []
    if (nextColumns.length) columns = nextColumns
    rosterSortOrder = ['name_asc', 'name_desc', 'code_asc', 'code_desc', 'room_name', 'original'].includes(settings.roster_sort_order) ? settings.roster_sort_order : 'name_asc'
    rosterGender = ['M', 'W'].includes(settings.roster_gender) ? settings.roster_gender : 'all'
    overlay.querySelector('[data-roster-sort]').value = rosterSortOrder
    overlay.querySelector('[data-roster-gender]').value = rosterGender
    renderColumns(); renderPreview()
  }
  let previewVersion = 0
  let previewReady = Promise.resolve()
  const renderPreview = () => {
    currentSettings()
    const version = ++previewVersion
    const visibleMembers = rosterGender === 'all' ? members : members.filter(participant => normalizeGender(participant.students?.gender) === rosterGender)
    const head = columns.map(column => `<th style="text-align:${column.align || 'center'};width:${column.width}%">${esc(column.label)}</th>`).join('')
    const bodyRows = visibleMembers.map((participant, index) => {
      const student = participant.students ?? {}
      const cells = columns.map(column => {
        const value = column.key === 'row_no' ? index + 1 : column.key === 'student_code' ? student.student_code || '' : column.key === 'full_name' ? student.full_name || '' : column.key === 'main_room' ? student.main_room || '' : ''
        const rosterIndex = members.indexOf(participant)
        const removeControl = column.key === 'note' ? `<button type="button" class="roster-remove-control" data-remove-roster-member="${rosterIndex}" aria-label="ลบ ${esc(student.full_name || 'รายชื่อนี้')} ออกจากใบรายชื่อ">ลบ</button>` : ''
        return `<td style="text-align:${column.align || 'center'};width:${column.width}%">${esc(value)}${removeControl}</td>`
      }).join('')
      return `<tr>${cells}</tr>`
    }).join('')
    const emptyRow = visibleMembers.length ? '' : `<tr><td colspan="${columns.length}" class="empty">${members.length ? 'ไม่มีผู้เข้าร่วมในเพศที่เลือก' : 'ยังไม่มีผู้เข้าร่วม'}</td></tr>`
    const orientation = pageSize === 'landscape' ? 'landscape' : 'portrait'
    const printableWidth = orientation === 'landscape' ? '273mm' : '186mm'
    const printableHeight = orientation === 'landscape' ? '186mm' : '273mm'
    const bodyFont = YLA_ROSTER_FONTS[fontFamily].css
    const titleFont = YLA_ROSTER_FONTS[titleFontFamily].css
    const previewHtml = `<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500;600;700;800;900&family=Noto+Sans+Thai:wght@300;400;500;600;700;800;900&display=swap"><title>${esc(title)}</title><style>@page{size:A4 ${orientation};margin:12mm}*{box-sizing:border-box}html{background:#e5e7eb}body{font-family:${bodyFont};color:#111;margin:0;padding:12px;background:#e5e7eb}.paper{width:${printableWidth};height:${printableHeight};position:relative;overflow:hidden;margin:0 auto 12px;padding:0;background:#fff;box-shadow:0 2px 12px #0002}.header{text-align:center;border-bottom:2px solid #111;padding:0 0 12px;margin-bottom:14px}.logo{height:68px;max-width:150px;object-fit:contain;display:block;margin:0 auto 8px}.title{font-family:${titleFont};font-weight:${titleWeight};font-size:${fontSize + 5}pt;line-height:1.45;margin:0 auto 6px;white-space:pre-line;overflow-wrap:anywhere}.subtitle{font-size:${fontSize + 1}pt;line-height:1.5;white-space:pre-line;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:1px solid #333;padding:7px 6px;font-size:${fontSize}pt;line-height:1.35;white-space:normal;overflow-wrap:anywhere;vertical-align:middle}td{height:${rowHeight}px}th{background:#eee;text-align:center}tbody tr{break-inside:avoid;page-break-inside:avoid}.empty{text-align:center;padding:20px}thead{display:table-header-group}.roster-remove-control{display:inline-block;margin-left:5px;border:1px solid #fecaca;border-radius:5px;background:#fef2f2;color:#b91c1c;padding:2px 6px;font:700 9pt ${bodyFont};cursor:pointer}.paper:not(:last-child){break-after:page;page-break-after:always}@media print{html,body{background:#fff}body{padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}.roster-remove-control{display:none!important}.paper{width:auto;height:${printableHeight};min-height:0;margin:0;padding:0;box-shadow:none}}</style></head><body><main class="paper"><header class="header">${logo ? `<img class="logo" src="${esc(logo)}" alt="ตราโรงเรียน">` : ''}<h1 class="title">${esc(title)}</h1>${subtitle ? `<div class="subtitle">${esc(subtitle)}</div>` : ''}</header><table><thead><tr>${head}</tr></thead><tbody>${bodyRows}${emptyRow}</tbody></table></main></body></html>`
    previewReady = new Promise(resolve => {
      iframe.addEventListener('load', async () => {
        try {
          const doc = iframe.contentDocument
          doc?.body?.addEventListener('click', event => {
            const button = event.target?.closest?.('[data-remove-roster-member]')
            if (!button || version !== previewVersion) return
            const index = Number(button.dataset.removeRosterMember)
            removeMemberFromRoster(index)
          })
          if (doc?.fonts?.ready) await doc.fonts.ready
          const images = [...(doc?.images ?? [])]
          await Promise.all(images.map(image => image.decode().catch(() => {})))
          const firstPage = doc?.querySelector('.paper')
          const table = firstPage?.querySelector('table')
          const body = table?.querySelector('tbody')
          if (firstPage && table && body) {
            const rows = [...body.rows]
            const header = firstPage.querySelector('.header')
            const tableHead = table.querySelector('thead')
            const pageTemplate = firstPage.cloneNode(false)
            const createPage = () => {
              const page = pageTemplate.cloneNode(false)
              page.append(header.cloneNode(true))
              const pageTable = table.cloneNode(false)
              pageTable.append(tableHead.cloneNode(true), doc.createElement('tbody'))
              page.append(pageTable)
              doc.body.append(page)
              return { page, tbody: pageTable.querySelector('tbody') }
            }
            firstPage.remove()
            let currentPage = createPage()
            for (const row of rows) {
              currentPage.tbody.append(row)
              const pageRect = currentPage.page.getBoundingClientRect()
              const rowBottom = row.getBoundingClientRect().bottom
              const availableBottom = pageRect.bottom - 12
              if (rowBottom > availableBottom && currentPage.tbody.rows.length > 1) {
                currentPage.tbody.removeChild(row)
                currentPage = createPage()
                currentPage.tbody.append(row)
              }
            }
          }
          await new Promise(done => iframe.contentWindow?.requestAnimationFrame(() => iframe.contentWindow?.requestAnimationFrame(done)) ?? done())
        } catch { /* Preview rendering can continue when a linked logo is unavailable. */ }
        resolve(version)
      }, { once: true })
      iframe.srcdoc = previewHtml
    })
    return previewReady
  }
  renderColumns(); renderPreview()
  overlay.querySelector('[data-roster-gender]').value = rosterGender
  bindYlaLogoPicker(overlay, {
    urlInput: '[data-field="logo"]',
    choiceSelect: overlay.querySelector('[data-logo-choice]'),
    fileInput: overlay.querySelector('[data-logo-upload]'),
    onChange: renderPreview,
  })
  columnsList.addEventListener('input', e => {
    const index = Number(e.target.dataset.columnLabel)
    if (Number.isInteger(index)) { columns[index].label = e.target.value; renderPreview() }
    const widthIndex = Number(e.target.dataset.columnWidth)
    if (Number.isInteger(widthIndex)) {
      columns[widthIndex].width = Math.min(80, Math.max(5, Number(e.target.value) || 5))
      renderPreview()
    }
  })
  columnsList.addEventListener('change', e => {
    const index = Number(e.target.dataset.columnKey)
    if (Number.isInteger(index)) { columns[index].key = e.target.value; renderPreview() }
    const alignIndex = Number(e.target.dataset.columnAlign)
    if (Number.isInteger(alignIndex) && ['left', 'center', 'right'].includes(e.target.value)) {
      columns[alignIndex].align = e.target.value
      renderPreview()
    }
  })
  columnsList.addEventListener('click', e => {
    const move = e.target.closest('[data-move-column]')
    const remove = e.target.closest('[data-remove-column]')
    if (move) {
      const index = Number(move.dataset.moveColumn); const next = index + Number(move.dataset.dir)
      if (next >= 0 && next < columns.length) [columns[index], columns[next]] = [columns[next], columns[index]]
      renderColumns(); renderPreview()
    } else if (remove) {
      columns.splice(Number(remove.dataset.removeColumn), 1)
      renderColumns(); renderPreview()
    }
  })
  overlay.querySelector('[data-roster-gender]')?.addEventListener('change', e => { rosterGender = ['M', 'W'].includes(e.target.value) ? e.target.value : 'all'; renderPreview() })
  overlay.querySelector('[data-roster-sort]')?.addEventListener('change', e => {
    if (!['name_asc', 'name_desc', 'code_asc', 'code_desc', 'room_name', 'original'].includes(e.target.value)) return
    sortRosterMembers(e.target.value); renderPreview()
  })
  overlay.addEventListener('input', e => { if (e.target.matches('[data-field]')) renderPreview() })
  overlay.addEventListener('change', e => { if (e.target.matches('[data-field]')) renderPreview() })
  overlay.addEventListener('click', async e => {
    const action = e.target.closest('[data-action]')?.dataset.action
    if (action === 'close') overlay.remove()
    if (action === 'add-column') { columns.push({ key: 'blank', label: `ช่องใหม่ ${columns.length + 1}`, align: 'center', width: Math.round(100 / (columns.length + 1)) }); renderColumns(); renderPreview() }
    if (action === 'print') {
      const button = e.target.closest('[data-action="print"]')
      if (!button || button.disabled) return
      button.disabled = true
      button.textContent = 'กำลังเตรียมเอกสารพิมพ์…'
      try {
        renderPreview()
        while (true) {
          const requestedVersion = previewVersion
          const requestedPreview = previewReady
          await requestedPreview
          if (requestedVersion === previewVersion) break
        }
        iframe.contentWindow?.focus()
        iframe.contentWindow?.print()
      } finally {
        button.disabled = false
        button.textContent = 'พิมพ์ / PDF'
      }
    }
    if (action === 'save') {
      const button = e.target.closest('[data-action="save"]')
      currentSettings(); button.disabled = true; button.textContent = 'กำลังบันทึก...'
      try {
        const settings = collectSettings()
        if (persistSettings) {
          await updateCouncilYlaRosterSettings(event.id, { rosterTitle: title, rosterSubtitle: subtitle, rosterLogoUrl: logo, rosterFontSize: fontSize, rosterFontFamily: fontFamily, rosterTitleFontFamily: titleFontFamily, rosterTitleWeight: titleWeight, rosterRowHeight: rowHeight, rosterPageSize: pageSize, rosterColumns: columns })
          Object.assign(event, settings)
          showToast('บันทึกรูปแบบใบรายชื่อให้กิจกรรมนี้แล้ว ✅', 'success')
        } else {
          localStorage.setItem(settingsKey, JSON.stringify(settings))
          showToast('บันทึกค่าตั้งต้นใบรายชื่อเข้าร่วมกิจกรรมแล้ว ✅', 'success')
        }
        button.textContent = 'บันทึกแล้ว'
      } catch (err) { showToast('บันทึกรูปแบบไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error'); button.disabled = false; button.textContent = persistSettings ? 'บันทึกแบบนี้ให้กิจกรรม' : 'บันทึกค่าตั้งต้น' }
    }
    if (action === 'save-template') {
      const name = templatePanel.querySelector('[data-template-name]').value.trim()
      if (!name) { showToast('ตั้งชื่อแบบใบรายชื่อก่อนบันทึก', 'warning'); return }
      const button = e.target.closest('[data-action="save-template"]'); button.disabled = true; button.textContent = 'กำลังบันทึก…'
      try {
        currentSettings()
        const saved = await saveCouncilRosterTemplate({ templateScope, name, settings: collectSettings() })
        savedTemplates = await getCouncilRosterTemplates(templateScope); refreshTemplateOptions(saved.id)
        showToast(`บันทึกแบบ “${saved.name}” แล้ว เรียกใช้ได้ภายหลัง ✅`, 'success')
      } catch (err) { showToast('บันทึกแบบใบรายชื่อไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error') }
      finally { button.disabled = false; button.textContent = 'บันทึกเป็นแบบใหม่/อัปเดต' }
    }
    if (action === 'load-template') {
      const id = templatePanel.querySelector('[data-template-select]').value
      const saved = savedTemplates.find(row => String(row.id) === String(id))
      if (!saved) { showToast('เลือกแบบใบรายชื่อที่ต้องการเรียกใช้ก่อน', 'warning'); return }
      try { applyTemplateSettings(saved.settings); templatePanel.querySelector('[data-template-name]').value = saved.name; showToast(`เรียกใช้แบบ “${saved.name}” แล้ว`, 'success') }
      catch (err) { showToast('เรียกใช้แบบใบรายชื่อไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error') }
    }
    if (action === 'delete-template') {
      const id = templatePanel.querySelector('[data-template-select]').value
      const saved = savedTemplates.find(row => String(row.id) === String(id))
      if (!saved) { showToast('เลือกแบบใบรายชื่อที่ต้องการลบก่อน', 'warning'); return }
      if (!confirm(`ลบแบบใบรายชื่อ “${saved.name}”?`)) return
      try { await deleteCouncilRosterTemplate(saved.id); savedTemplates = await getCouncilRosterTemplates(templateScope); refreshTemplateOptions(); templatePanel.querySelector('[data-template-name]').value = ''; showToast('ลบแบบใบรายชื่อแล้ว', 'success') }
      catch (err) { showToast('ลบแบบใบรายชื่อไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error') }
    }
  })
  overlay.addEventListener('keydown', e => { if (e.key === 'Escape') overlay.remove() })
}

function ivTeacherLabel(id) {
  const t = ivTeachers?.find(x => x.id === id)
  return t ? `${t.full_name} · รหัส ${t.id}` : ''
}

// ฝังวิดีโอในหน้าได้เลยถ้าจับรูปแบบลิงก์ได้ (YouTube/Google Drive) ตามที่ผู้ใช้ขอ "คลิกดูในหน้านั้น
// ได้เลย" — แพลตฟอร์มอื่น (เช่น TikTok ที่ต้องใช้ embed widget เฉพาะ) fallback เป็นลิงก์เปิดแท็บใหม่
function videoEmbedHtml(url) {
  if (!url) return ''
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{6,})/)
  if (yt) return `<div class="aspect-video rounded-xl overflow-hidden bg-black"><iframe class="w-full h-full" src="https://www.youtube.com/embed/${esc(yt[1])}" allowfullscreen loading="lazy"></iframe></div>`
  // Google Drive มี 2 รูปแบบลิงก์แชร์ที่พบได้จริง: /file/d/{id}/... และ open?id={id}
  const gd = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/)
  if (gd) return `<div class="aspect-video rounded-xl overflow-hidden bg-black"><iframe class="w-full h-full" src="https://drive.google.com/file/d/${esc(gd[1])}/preview" allowfullscreen loading="lazy"></iframe></div>`
  // TikTok รองรับ embed ผ่าน /embed/v2/{videoId} ได้โดยไม่ต้องใช้ widget script ของแพลตฟอร์ม
  const tt = url.match(/tiktok\.com\/@[\w.-]+\/video\/(\d+)/)
  if (tt) return `<div class="rounded-xl overflow-hidden bg-black" style="aspect-ratio:9/16;max-width:280px;margin:0 auto;"><iframe class="w-full h-full" src="https://www.tiktok.com/embed/v2/${esc(tt[1])}" allowfullscreen loading="lazy"></iframe></div>`
  return `<a href="${esc(url)}" target="_blank" rel="noopener" class="block text-center py-3 rounded-xl border border-[var(--primary-45)] text-[var(--primary)] text-sm font-bold hover:bg-[var(--primary-soft)]">🎬 เปิดดูวิดีโอแนะนำตัว (แท็บใหม่ — แพลตฟอร์มนี้ไม่รองรับฝังดูในหน้า)</a>`
}

// ป๊อบอัพดูใบสมัครแบบเต็ม (เหมือนเอกสารใบสมัครจริง) — เกรด/แรงจูงใจ/วิดีโอฝังในหน้า/
// ความเห็นครูที่ปรึกษาสามัญ ตามที่ผู้ใช้ขอ 2026-08-16
function renderAdminAppDetailModal() {
  if (!adminAppDetailId) return ''
  const a = adminApps?.find(x => x.id === adminAppDetailId)
  if (!a) return ''
  return renderAppDetailModalBody(a, a.students, { closeId: 'btn-admin-app-detail-close', backdropId: 'admin-app-detail-backdrop', canDelete: !!ctx.isAdmin })
}

// นักเรียนดูใบสมัครของตัวเองแบบเต็ม (เหมือนที่แอดมิน/ครูเห็น) — reuse modal เดียวกัน
// isOwner=true เท่านั้นถึงจะโชว์ปุ่มเลือก/เปลี่ยนพี่สภาที่ต้องการให้รับรอง (แก้ไขได้เอง 2026-08-20)
function renderMyAppDetailModal() {
  if (!myAppDetailId) return ''
  const a = ctx.applications?.find(x => x.id === myAppDetailId)
  if (!a) return ''
  return renderAppDetailModalBody(a, ctx.student, { closeId: 'btn-my-app-detail-close', backdropId: 'my-app-detail-backdrop', isOwner: true })
}

// ป๊อบอัพเลือก/เปลี่ยนพี่สภาที่ต้องการให้รับรอง — ใช้ได้ทั้งตอนสมัครใหม่ (renderApplyStep6)
// และตอนแก้ไขใบสมัครที่ส่งไปแล้ว (จากปุ่มในรายละเอียดใบสมัครของตัวเอง) — เจ้าของใบสมัครเท่านั้น
// เห็นปุ่มนี้ และแก้ได้แค่ตอนยังไม่มีใครรับรอง (เช็คซ้ำทั้ง UI และ RLS/submitPeerEndorsement)
function openPeerEndorserPickerModal(applicationId, gender) {
  document.getElementById('peer-endorser-picker-modal')?.remove()
  const currentApp = ctx.applications?.find(x => x.id === applicationId)
  const candidates = (ctx.members || [])
    .filter(m => m.council_positions?.gender === gender && m.student_id !== ctx.student.id)
    .sort((a2, b2) => (a2.council_positions?.sort_order ?? 0) - (b2.council_positions?.sort_order ?? 0))

  const card = m => `
    <button type="button" class="btn-peer-picker-choose w-full flex items-center gap-3 rounded-xl border p-3 text-left transition ${String(currentApp?.requested_peer_endorser_id) === String(m.id) ? 'border-[var(--primary)] bg-[var(--primary-soft)]' : 'border-[var(--line)] hover:border-[var(--primary-45)]'}" data-id="${m.id}">
      ${studentPhoto(m.students, 'w-11 h-14')}
      <div class="min-w-0 flex-1">
        <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(m.students?.full_name ?? '—')}</p>
        <p class="text-xs text-[var(--muted)] truncate">${esc(m.council_positions?.position_name ?? '—')} · ${esc(m.students?.main_room ?? '—')}</p>
      </div>
      ${String(currentApp?.requested_peer_endorser_id) === String(m.id) ? `<span class="text-[var(--primary)] text-lg flex-shrink-0">✓</span>` : ''}
    </button>`

  const m = document.createElement('div')
  m.id = 'peer-endorser-picker-modal'
  m.className = 'fixed inset-0 z-[85] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4'
  m.innerHTML = `
    <div class="bg-[var(--surface)] rounded-2xl shadow-[0_8px_28px_rgba(11,20,16,0.25)] max-w-md w-full max-h-[85vh] overflow-y-auto p-5">
      <div class="flex items-start justify-between gap-3 mb-3">
        <p class="text-base font-bold text-[var(--ink)]">🙋 เลือกพี่สภาที่ต้องการให้รับรอง</p>
        <button type="button" id="btn-peer-picker-close" class="text-[var(--muted)] hover:text-[var(--bad)] text-2xl leading-none flex-shrink-0">✕</button>
      </div>
      ${candidates.length ? `<div class="space-y-2">${candidates.map(card).join('')}</div>` : `<p class="text-sm text-[var(--muted-2)] text-center py-8">ยังไม่มีสมาชิกสภานักเรียน${GENDER_LABEL[gender] ?? ''}ในระบบให้เลือก</p>`}
    </div>`
  document.body.appendChild(m)
  m.addEventListener('click', e => { if (e.target === m) m.remove() })
  m.querySelector('#btn-peer-picker-close').addEventListener('click', () => m.remove())
  m.querySelectorAll('.btn-peer-picker-choose').forEach(btn => {
    btn.addEventListener('click', async () => {
      btn.disabled = true
      try {
        await updateRequestedPeerEndorser({ applicationId, memberId: Number(btn.dataset.id) })
        await refreshMyApplications()
        showToast('เลือกพี่สภาที่ต้องการให้รับรองแล้ว ✅', 'success')
        m.remove()
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false
      }
    })
  })
}

function renderAppDetailModalBody(a, student, { closeId, backdropId, isOwner = false, canDelete = false }) {
  const genderCls = GENDER_BADGE_FIXED[a.council_positions?.gender] ?? 'bg-[var(--bg-2)] text-[var(--muted)]'
  return `
    <div class="fixed inset-0 z-[80] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4" id="${backdropId}">
      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_8px_28px_rgba(11,20,16,0.25)] max-w-lg w-full max-h-[85vh] overflow-y-auto p-5">
        <div class="flex items-start justify-between gap-3 mb-3">
          <p class="text-base font-bold text-[var(--ink)]">📄 ใบสมัครสภานักเรียน</p>
          <button type="button" id="${closeId}" class="text-[var(--muted)] hover:text-[var(--bad)] text-2xl leading-none flex-shrink-0">✕</button>
        </div>
        <div class="flex items-center gap-3 pb-3 border-b border-[var(--line-soft)]">
          ${studentPhoto(student, 'w-16 h-20')}
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-1.5 flex-wrap">
              <p class="font-bold text-[var(--ink)] truncate">${esc(student?.full_name ?? '—')}</p>
              <span class="text-[0.5625rem] font-bold px-2 py-0.5 rounded-full ${genderCls}">${esc(GENDER_LABEL[a.council_positions?.gender] ?? '—')}</span>
            </div>
            <p class="text-xs text-[var(--muted-2)]">${esc(student?.student_code ?? '')} · ${esc(student?.main_room ?? '')}</p>
            <p class="text-xs text-[var(--primary)] font-semibold mt-0.5">${esc(a.council_positions?.position_name ?? '—')}</p>
          </div>
        </div>
        <div class="space-y-3 pt-3 text-sm">
          <div class="grid grid-cols-2 gap-2">
            <div class="rounded-xl bg-[var(--surface-2)] p-2.5"><p class="text-[0.6875rem] text-[var(--muted)]">เกรดสามัญ</p><p class="font-bold text-[var(--ink)]">${esc(a.gpa_general ?? '—')}</p></div>
            <div class="rounded-xl bg-[var(--surface-2)] p-2.5"><p class="text-[0.6875rem] text-[var(--muted)]">เกรดศาสนา</p><p class="font-bold text-[var(--ink)]">${esc(a.gpa_religious ?? '—')}</p></div>
          </div>
          <div>
            <p class="text-xs font-bold text-[var(--muted)] mb-1">แรงจูงใจ / นโยบาย</p>
            <p class="text-[var(--ink-2)] bg-[var(--surface-2)] rounded-xl p-3 whitespace-pre-line">${esc(a.motivation || '—')}</p>
          </div>
          ${a.intro_video_url ? `
          <div>
            <p class="text-xs font-bold text-[var(--muted)] mb-1">🎬 วิดีโอแนะนำตัว</p>
            ${videoEmbedHtml(a.intro_video_url)}
          </div>` : ''}
          ${a.certificates?.length ? `
          <div>
            <p class="text-xs font-bold text-[var(--muted)] mb-1.5">🏅 เกียรติบัตร/รางวัล (${a.certificates.length} รายการ)</p>
            <div class="grid grid-cols-3 gap-2">
              ${a.certificates.map(c => `
                <a href="${esc(c.url)}" target="_blank" rel="noopener" class="block rounded-lg border border-[var(--line)] overflow-hidden hover:border-[var(--primary-45)]">
                  ${(c.url ?? '').endsWith('.pdf')
                    ? `<div class="aspect-square bg-[var(--surface-2)] flex items-center justify-center text-2xl">📄</div>`
                    : `<img src="${esc(c.url)}" class="aspect-square object-cover w-full" />`}
                  <p class="text-[0.5625rem] text-[var(--ink-2)] px-1 py-1 truncate">${esc(c.title || '—')}</p>
                </a>`).join('')}
            </div>
          </div>` : ''}
          <div>
            <p class="text-xs font-bold text-[var(--muted)] mb-1">✅ ความเห็นครูที่ปรึกษาสามัญ${a.teachers?.full_name ? ' — ' + esc(a.teachers.full_name) : ''}</p>
            ${a.endorsement_comment
              ? `<p class="text-[#106143] bg-[var(--ok-soft)] rounded-xl p-3">${esc(a.endorsement_comment)}</p>`
              : `<p class="text-[var(--muted-2)] bg-[var(--surface-2)] rounded-xl p-3">ยังไม่ได้รับรอง</p>`}
          </div>
          ${peerEndorsementRequired() ? `
          <div>
            <p class="text-xs font-bold text-[var(--muted)] mb-1">🏛️ ความเห็นสมาชิกสภาปัจจุบัน${a.council_members?.students?.full_name ? ' — ' + esc(a.council_members.students.full_name) : ''}</p>
            ${applicantIsCurrentMember(a)
              ? `<p class="text-[var(--muted-2)] bg-[var(--surface-2)] rounded-xl p-3">ผู้สมัครเป็นสมาชิกสภาปัจจุบันอยู่แล้ว — ข้ามขั้นตอนนี้</p>`
              : a.peer_endorsement_comment
                ? `<p class="text-[#106143] bg-[var(--ok-soft)] rounded-xl p-3">${esc(a.peer_endorsement_comment)}</p>`
                : a.peer_endorsed_at
                  ? `<p class="text-[var(--muted-2)] bg-[var(--surface-2)] rounded-xl p-3">รับรองแล้ว (ไม่มีความเห็นเพิ่มเติม)</p>`
                  : `<p class="text-[var(--muted-2)] bg-[var(--surface-2)] rounded-xl p-3">ยังไม่ได้รับรอง</p>`}
          </div>` : ''}
          ${isOwner && peerEndorsementRequired() && !applicantIsCurrentMember(a) && !a.peer_endorsed_at ? `
          <div class="rounded-xl border border-[var(--primary-45)] bg-[var(--primary-soft)] p-3 space-y-2">
            <p class="text-xs font-bold text-[var(--primary-dark)]">🙋 พี่สภาที่ต้องการให้รับรอง</p>
            <p class="text-sm text-[var(--ink)]">${a.requested_peer_endorser?.students?.full_name ? esc(a.requested_peer_endorser.students.full_name) : 'ยังไม่ได้เลือก'}</p>
            <button type="button" id="btn-pick-my-app-endorser" class="w-full py-2 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-xs font-bold" data-app-id="${a.id}" data-gender="${esc(a.council_positions?.gender ?? '')}">
              ${a.requested_peer_endorser_id ? '🔄 เปลี่ยนพี่สภา' : '➕ เลือกพี่สภา'}
            </button>
          </div>` : ''}
          ${canDelete && ['pending', 'rejected'].includes(a.status) ? `
          <button type="button" id="btn-delete-council-application" data-id="${a.id}" class="w-full py-2.5 rounded-xl bg-[var(--bad)] text-white text-sm font-bold">🗑️ ลบใบสมัคร</button>` : ''}
        </div>
      </div>
    </div>`
}

function renderCouncilDeleteModal() {
  if (!councilDeleteApplicationId) return ''
  const a = adminApps?.find(x => x.id === councilDeleteApplicationId)
  if (!a) return ''
  return `<div id="council-delete-backdrop" class="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
    <div class="bg-[var(--surface)] rounded-2xl p-5 max-w-md w-full space-y-3">
      <p class="text-base font-bold text-[var(--ink)]">🗑️ ยืนยันการนำใบสมัครนี้ออกจากระบบ?</p>
      <div class="text-sm text-[var(--ink-2)] space-y-1">
        <p><b>ชื่อ–สกุล:</b> ${esc(a.students?.full_name)}</p>
        <p><b>รหัสนักเรียน:</b> ${esc(a.students?.student_code)}</p>
        <p><b>ห้อง:</b> ${esc(a.students?.main_room || a.students?.religion_room || '—')}</p>
        <p><b>ตำแหน่ง:</b> ${esc(a.council_positions?.position_name)}</p>
        <p><b>สถานะ:</b> ${esc(APPLICATION_STATUS_LABEL[a.status] || a.status)}</p>
      </div>
      <p class="text-xs text-[var(--bad)]">โปรดตรวจสอบข้อมูลให้ถูกต้องก่อนดำเนินการ</p>
      <textarea id="council-delete-reason" required rows="3" placeholder="เหตุผลการลบ (จำเป็น)" class="w-full border border-[var(--line)] rounded-xl px-3 py-2 text-sm bg-[var(--surface)] text-[var(--ink)]"></textarea>
      <div class="flex gap-2">
        <button type="button" id="btn-cancel-council-delete" class="flex-1 py-2.5 rounded-xl border border-[var(--line)] text-sm">ยกเลิก</button>
        <button type="button" id="btn-confirm-council-delete" class="flex-1 py-2.5 rounded-xl bg-[var(--bad)] text-white text-sm font-bold">ยืนยันลบ</button>
      </div>
    </div>
  </div>`
}

async function loadExecAdvisorPositions() {
  execAdvisorPositions = await getAllAdvisorPositions().catch(() => [])
  render()
}

// ─── ภาพรวมผู้บริหาร (สเปคข้อ 8.17) — เฉพาะแอดมิน/ผู้บริหาร อ่านอย่างเดียว ─────────────
// สรุป 3 อย่างที่ผู้บริหารต้องเห็น: (1) สภาวาระปัจจุบัน (2) ใบสมัคร — สมัครแล้วกี่คน/
// รับรองแล้วกี่คน/กดดูใบสมัครได้ (3) รายนามครูที่ปรึกษา — reuse ข้อมูล/ฟังก์ชันเดิมทั้งหมด
// (adminApps, appPipelineStage, councilAdvisors, renderAdminAppDetailModal ฯลฯ) ไม่มี query
// ใหม่นอกจาก getAllAdvisorPositions — ไม่มีปุ่มแก้ไข/นัดสัมภาษณ์/อนุมัติใดๆ ในหน้านี้ตามที่ตั้งใจ
// (ต่างจากหน้า "ใบสมัคร" ของแอดมิน/ครูที่ปรึกษาสภาที่มีฟอร์มจัดการเต็มรูปแบบ)
function renderExecDashboardView() {
  if (!ctx.isAdmin && !ctx.isExecutive) return `<p class="text-sm text-[var(--muted-2)] text-center py-16">หน้านี้ใช้ได้เฉพาะแอดมินหรือผู้บริหารเท่านั้น</p>`
  if (adminApps === null) { loadAdminApps(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }
  if (councilAdvisors === null) { loadPermsRosters(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }
  if (execAdvisorPositions === null) { loadExecAdvisorPositions(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }

  // ── สภานักเรียนวาระปัจจุบัน ──
  const termText = (() => {
    const s = ctx.cfg.council_term_start_semester, sy = ctx.cfg.council_term_start_year
    const e = ctx.cfg.council_term_end_semester, ey = ctx.cfg.council_term_end_year
    if (!sy && !ey) return 'ยังไม่ได้ตั้งค่าวาระ'
    return `ภาคเรียนที่ ${s ?? '—'}/${sy ?? '—'} ถึง ภาคเรียนที่ ${e ?? '—'}/${ey ?? '—'}`
  })()
  const activeMembers = ctx.members // getCouncilMembers() ตอน init กรอง status='active' มาแล้ว
  const memberCountByGender = {
    M: activeMembers.filter(m => m.council_positions?.gender === 'M').length,
    W: activeMembers.filter(m => m.council_positions?.gender === 'W').length,
  }
  const leaders = activeMembers.filter(m => m.council_positions?.is_elected)
    .sort((a, b) => (a.council_positions?.sort_order ?? 0) - (b.council_positions?.sort_order ?? 0))

  // ── การสมัครสภานักเรียน ──
  const total = adminApps.length
  const stageCounts = { all: total }
  adminApps.forEach(a => { const s = appPipelineStage(a); stageCounts[s] = (stageCounts[s] ?? 0) + 1 })
  const homeroomEndorsedCount = adminApps.filter(a => a.endorsed_at).length
  const peerEndorsedCount = adminApps.filter(a => a.peer_endorsed_at || applicantIsCurrentMember(a)).length
  const candidateCount = adminApps.filter(a => a.status === 'candidate').length
  const appointedCount = adminApps.filter(a => a.status === 'appointed').length

  // ── รายนามครูที่ปรึกษา ──
  const positionNameById = Object.fromEntries(ctx.positions.map(p => [p.id, p.position_name]))
  const advisorRows = councilAdvisors.map(t => ({
    ...t,
    posNames: execAdvisorPositions.filter(r => r.teacher_id === t.id).map(r => positionNameById[r.position_id]).filter(Boolean),
  }))

  const statTile = (n, label, color) => `
    <div class="rounded-xl bg-[var(--surface-2)] p-3 text-center">
      <p class="text-xl font-extrabold" style="color:${color}">${esc(n)}</p>
      <p class="text-[0.6875rem] text-[var(--muted-2)] mt-0.5">${esc(label)}</p>
    </div>`

  return `
    <div class="max-w-4xl mx-auto space-y-5">
      <div>
        <h2 class="text-lg font-bold text-[var(--ink)] mb-0.5">📊 ภาพรวมผู้บริหาร</h2>
        <p class="text-xs text-[var(--muted-2)]">สรุปสภานักเรียนวาระปัจจุบัน สำหรับผู้บริหาร — ดูอย่างเดียว ไม่มีสิทธิ์แก้ไข</p>
      </div>

      <div class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4">
        <p class="text-sm font-bold text-[var(--ink)] mb-3">📋 การสมัครสภานักเรียน</p>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-3">
          ${statTile(total, 'สมัครแล้วทั้งหมด', 'var(--ink)')}
          ${statTile(homeroomEndorsedCount, 'ครูที่ปรึกษาสามัญรับรองแล้ว', 'var(--ok)')}
          ${peerEndorsementRequired()
            ? statTile(peerEndorsedCount, 'สภาปัจจุบันรับรองแล้ว', 'var(--ok)')
            : statTile('—', 'สภาปัจจุบันรับรอง (ปิดใช้งาน)', 'var(--muted-2)')}
          ${statTile(candidateCount, 'ว่าที่สภานักเรียน (ผู้สมัครเลือกตั้ง)', 'var(--primary)')}
          ${statTile(appointedCount, 'แต่งตั้งแล้ว', 'var(--teal)')}
        </div>
        <div class="flex gap-2 mb-3 overflow-x-auto pb-1">
          ${APPS_FILTERS.map(f => `
            <span class="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[var(--surface-2)] text-[var(--ink-2)]">
              ${esc(f.label)} <span class="text-[var(--muted-2)]">${stageCounts[f.id] ?? 0}</span>
            </span>`).join('')}
        </div>
        <p class="text-xs text-[var(--muted-2)] mb-2">รายชื่อล่าสุด — กดดูใบสมัครฉบับเต็มได้</p>
        <div class="space-y-1.5 max-h-96 overflow-y-auto">
          ${adminApps.slice(0, 30).map(a => {
            const [label, cls] = PIPELINE_STATUS_BADGE[a.status] ?? ['—', 'bg-[var(--bg-2)] text-[var(--muted)]']
            const homeroomMark = a.endorsed_at ? '✅' : '⬜'
            const peerMark = peerEndorsementRequired() ? ((a.peer_endorsed_at || applicantIsCurrentMember(a)) ? ' · ✅สภา' : ' · ⬜สภา') : ''
            return `
            <div class="flex items-center gap-2.5 rounded-xl border border-[var(--line-soft)] p-2">
              ${studentPhoto(a.students, 'w-8 h-10')}
              <div class="min-w-0 flex-1">
                <p class="text-xs font-bold text-[var(--ink)] truncate">${esc(a.students?.full_name ?? '—')}</p>
                <p class="text-[0.6875rem] text-[var(--muted)] truncate">${esc(a.council_positions?.position_name ?? '—')} · ${homeroomMark}ครู${peerMark}</p>
              </div>
              <span class="flex-shrink-0 text-[0.625rem] font-bold px-2 py-0.5 rounded-full ${cls}">${esc(label)}</span>
              <button type="button" class="btn-view-app-detail flex-shrink-0 text-[0.6875rem] font-bold px-2.5 py-1 rounded-lg border border-[var(--line)] text-[var(--ink-2)] hover:bg-[var(--surface-2)]" data-id="${a.id}">ดู</button>
            </div>`
          }).join('') || `<p class="text-xs text-[var(--muted-2)] text-center py-6">ยังไม่มีใบสมัคร</p>`}
        </div>
        ${adminApps.length > 30 ? `<p class="text-[0.6875rem] text-[var(--muted-2)] mt-2 text-center">แสดง 30 รายการล่าสุดจากทั้งหมด ${adminApps.length} รายการ</p>` : ''}
      </div>

      <div class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4">
        <p class="text-sm font-bold text-[var(--ink)] mb-1">🏛️ สภานักเรียนวาระปัจจุบัน</p>
        <p class="text-xs text-[var(--muted)] mb-3">${esc(termText)}</p>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-3">
          ${statTile(activeMembers.length, 'สมาชิกสภาทั้งหมด', 'var(--ink)')}
          ${statTile(memberCountByGender.M, 'สภาชาย', '#14563b')}
          ${statTile(memberCountByGender.W, 'สภาหญิง', '#a3134f')}
          ${statTile(leaders.length, 'ตำแหน่งผู้นำ', 'var(--primary)')}
        </div>
        ${leaders.length ? `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${leaders.map(m => `
            <div class="flex items-center gap-2.5 rounded-xl border border-[var(--line-soft)] p-2">
              ${studentPhoto(m.students, 'w-9 h-11')}
              <div class="min-w-0">
                <p class="text-xs font-bold text-[var(--ink)] truncate">${esc(m.students?.full_name ?? '—')}</p>
                <p class="text-[0.6875rem] text-[var(--muted)] truncate">${esc(m.council_positions?.position_name ?? '—')}</p>
              </div>
            </div>`).join('')}
        </div>` : `<p class="text-xs text-[var(--muted-2)]">ยังไม่มีตำแหน่งผู้นำที่เลือกตั้งแล้ว</p>`}
      </div>

      <div class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4">
        <p class="text-sm font-bold text-[var(--ink)] mb-3">👨‍🏫 รายนามครูที่ปรึกษาสภานักเรียน</p>
        ${advisorRows.length ? `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${advisorRows.map(t => `
            <div class="flex items-center gap-2.5 rounded-xl border border-[var(--line-soft)] p-2.5">
              <div class="w-9 h-9 rounded-full bg-[var(--surface-2)] flex-shrink-0 overflow-hidden flex items-center justify-center text-[var(--muted-2)]">${t.image_url ? `<img src="${esc(t.image_url)}" class="w-full h-full object-cover" />` : '👤'}</div>
              <div class="min-w-0">
                <p class="text-xs font-bold text-[var(--ink)] truncate">${esc(t.full_name)}</p>
                <p class="text-[0.6875rem] text-[var(--muted)] truncate">${t.posNames.length ? esc(t.posNames.join(', ')) : 'ยังไม่ได้กำหนดฝ่ายที่ดูแล'}</p>
              </div>
            </div>`).join('')}
        </div>` : `<p class="text-xs text-[var(--muted-2)]">ยังไม่มีครูที่ปรึกษาสภานักเรียน</p>`}
      </div>
    </div>
    ${renderAdminAppDetailModal()}${renderCouncilDeleteModal()}`
}

function filteredCouncilApplications() {
  return (adminApps ?? []).filter(a => {
    if (a.council_positions?.gender !== appsGenderTab) return false
    if (appsFilter !== 'all' && appPipelineStage(a) !== appsFilter) return false
    if (appsGradeFilter && studentGradeLevel(a.students) !== appsGradeFilter) return false
    if (appsPositionFilter && String(a.position_id) !== String(appsPositionFilter)) return false
    if (appsAdvisorEndorseFilter === 'yes' && !a.endorsed_at) return false
    if (appsAdvisorEndorseFilter === 'no' && a.endorsed_at) return false
    if (appsPeerEndorseFilter === 'yes' && !peerEndorsementSatisfied(a)) return false
    if (appsPeerEndorseFilter === 'no' && peerEndorsementSatisfied(a)) return false
    return true
  })
}

function printCouncilApplications() {
  if (!ctx.isAdmin && !ctx.isCouncilAdvisor) return
  const list = filteredCouncilApplications().sort((a, b) =>
    String(a.students?.main_room ?? '').localeCompare(String(b.students?.main_room ?? ''), 'th', { numeric: true }) ||
    String(a.students?.student_code ?? '').localeCompare(String(b.students?.student_code ?? ''), 'th', { numeric: true }))
  if (!list.length) { showToast('ไม่มีรายชื่อสำหรับพิมพ์', 'warning'); return }
  const peerRequired = peerEndorsementRequired()
  const filters = [APPS_FILTERS.find(f => f.id === appsFilter)?.label,
    appsGradeFilter,
    appsPositionFilter ? ctx.positions.find(p => String(p.id) === String(appsPositionFilter))?.position_name : '',
    appsAdvisorEndorseFilter ? 'ครูที่ปรึกษา: ' + (appsAdvisorEndorseFilter === 'yes' ? 'รับรองแล้ว' : 'ยังไม่รับรอง') : '',
    peerRequired && appsPeerEndorseFilter ? 'พี่สภา: ' + (appsPeerEndorseFilter === 'yes' ? 'ผ่านเงื่อนไข' : 'ยังไม่ผ่านเงื่อนไข') : '',
  ].filter(Boolean).join(' · ')
  const rows = list.map((a, index) => `<tr><td>${index + 1}</td><td>${esc(a.students?.student_code ?? '—')}</td><td>${esc(a.students?.full_name ?? '—')}</td><td>${esc(a.students?.main_room ?? '—')}</td><td>${esc(a.council_positions?.position_name ?? '—')}</td><td>${esc(PIPELINE_STATUS_BADGE[a.status]?.[0] ?? '—')}</td><td>${a.endorsed_at ? 'รับรองแล้ว' : 'ยังไม่รับรอง'}</td>${peerRequired ? `<td>${peerEndorsementSatisfied(a) ? 'ผ่านเงื่อนไข' : 'ยังไม่ผ่านเงื่อนไข'}</td>` : ''}<td></td></tr>`).join('')
  openHtmlPrintOverlay(`<!doctype html><html lang="th"><head><meta charset="utf-8"><title>รายชื่อผู้สมัครสภานักเรียน${esc(GENDER_LABEL[appsGenderTab])}</title><style>@page{size:A4 landscape;margin:12mm}body{font-family:Tahoma,Arial,sans-serif;color:#111;font-size:12px}h1{text-align:center;font-size:20px;margin:0 0 8px}.meta{text-align:center;margin:6px 0}table{width:100%;border-collapse:collapse;margin-top:14px}th,td{border:1px solid #555;padding:6px;vertical-align:top}th{background:#eee}thead{display:table-header-group}tr{break-inside:avoid}td:first-child{text-align:center}th:last-child{width:8%}</style></head><body><h1>รายชื่อผู้สมัครสภานักเรียน${esc(GENDER_LABEL[appsGenderTab])}</h1><p class="meta">ปีการศึกษา ${esc(String(electionYear))} · ${list.length} ใบสมัคร / ${new Set(list.map(a => a.students?.id ?? a.students?.student_code ?? a.id)).size} คน</p><p class="meta">${esc(filters)}</p><p class="meta">วันที่พิมพ์ ${esc(new Date().toLocaleString('th-TH', { timeZone: 'Asia/Bangkok', dateStyle: 'long', timeStyle: 'short' }))}</p><table><thead><tr><th>ลำดับ</th><th>รหัสนักเรียน</th><th>ชื่อ–สกุล</th><th>ห้อง</th><th>ฝ่ายที่สมัคร</th><th>สถานะใบสมัคร</th><th>ครูที่ปรึกษา</th>${peerRequired ? '<th>การรับรองพี่สภา</th>' : ''}<th>หมายเหตุ</th></tr></thead><tbody>${rows}</tbody></table></body></html>`)
}

function renderApplicationsAdminView() {
  if (!ctx.isAdmin && !ctx.isCouncilAdvisor) return ''
  if (adminApps === null) { loadAdminApps(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }
  if (interviewCriteria === null) { loadInterviewCriteria(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }
  if (ivTeachers === null) { loadIvTeachers(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }

  const maxWeight = interviewCriteria.reduce((t, c) => t + Number(c.weight), 0)
  const passThreshold = maxWeight / 2

  // แถบสลับชาย/หญิง — เพิ่มตามที่ผู้ใช้ขอ 2026-08-23 กันดูปนกันยาก แยกกรอง/นับทุกอย่างเฉพาะเพศที่เลือก
  if (appsGenderTab !== 'M' && appsGenderTab !== 'W') appsGenderTab = 'M'
  const genderApps = adminApps.filter(a => a.council_positions?.gender === appsGenderTab)

  const genderTabs = `
    <div class="flex gap-2 mb-3">
      ${['M', 'W'].map(g => `
        <button type="button" class="apps-gender-tab-btn flex-1 py-2.5 rounded-full text-sm font-bold transition ${g === appsGenderTab ? 'bg-[var(--primary)] text-white' : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--muted)]'}" data-gender="${g}">
          สภา${GENDER_LABEL[g]} <span class="${g === appsGenderTab ? 'text-white/80' : 'text-[var(--muted-2)]'}">${adminApps.filter(a => a.council_positions?.gender === g).length}</span>
        </button>`).join('')}
    </div>`

  const counts = { all: genderApps.length }
  genderApps.forEach(a => { const s = appPipelineStage(a); counts[s] = (counts[s] ?? 0) + 1 })
  if (!APPS_FILTERS.some(f => f.id === appsFilter)) appsFilter = 'all'

  const filterBar = `
    <div class="flex gap-2 mb-3 overflow-x-auto pb-1">
      ${APPS_FILTERS.map(f => `
        <button type="button" class="apps-filter-btn flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition ${f.id === appsFilter ? 'bg-[var(--primary)] text-white' : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--muted)]'}" data-filter="${f.id}">
          ${esc(f.label)} <span class="${f.id === appsFilter ? 'text-white/80' : 'text-[var(--muted-2)]'}">${counts[f.id] ?? 0}</span>
        </button>`).join('')}
    </div>`

  // ตัวเลือกกรองเพิ่มเติม — ตามที่ผู้ใช้ขอ 2026-08-23: ระดับชั้น/ฝ่ายที่สมัคร/รับรองครูที่ปรึกษา/
  // รับรองพี่สภา ตัวเลือกคำนวณจากใบสมัครในแท็บเพศที่เลือกอยู่เท่านั้น
  const gradeOptions = [...new Set(genderApps.map(a => studentGradeLevel(a.students)).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'th'))
  const positionsForGenderTab = ctx.positions.filter(p => p.gender === appsGenderTab).sort((a, b) => a.sort_order - b.sort_order)

  const extraFilterBar = `
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
      <select id="apps-grade-filter" class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]">
        <option value="">ทุกระดับชั้น</option>
        ${gradeOptions.map(g => `<option value="${esc(g)}" ${g === appsGradeFilter ? 'selected' : ''}>${esc(g)}</option>`).join('')}
      </select>
      <select id="apps-position-filter" class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]">
        <option value="">ทุกฝ่าย</option>
        ${positionsForGenderTab.map(p => `<option value="${p.id}" ${String(p.id) === String(appsPositionFilter) ? 'selected' : ''}>${esc(p.position_name)}</option>`).join('')}
      </select>
      <select id="apps-advisor-endorse-filter" class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]">
        <option value="">รับรองครูที่ปรึกษา: ทั้งหมด</option>
        <option value="yes" ${appsAdvisorEndorseFilter === 'yes' ? 'selected' : ''}>รับรองแล้ว</option>
        <option value="no" ${appsAdvisorEndorseFilter === 'no' ? 'selected' : ''}>ยังไม่รับรอง</option>
      </select>
      ${peerEndorsementRequired() ? `
      <select id="apps-peer-endorse-filter" class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]">
        <option value="">รับรองพี่สภา: ทั้งหมด</option>
        <option value="yes" ${appsPeerEndorseFilter === 'yes' ? 'selected' : ''}>รับรองแล้ว</option>
        <option value="no" ${appsPeerEndorseFilter === 'no' ? 'selected' : ''}>ยังไม่รับรอง</option>
      </select>` : ''}
    </div>`

  const datalist = `<datalist id="council-teacher-datalist">${ivTeachers.map(t => `<option value="${esc(t.full_name)} · รหัส ${t.id}"></option>`).join('')}</datalist>`

  if (!genderApps.length) return `${genderTabs}${filterBar}${extraFilterBar}${datalist}<p class="text-sm text-[var(--muted-2)] text-center py-16">ยังไม่มีใบสมัครสภา${GENDER_LABEL[appsGenderTab]}</p>`

  const list = filteredCouncilApplications()
  if (!list.length) return `${genderTabs}${filterBar}${extraFilterBar}${datalist}<p class="text-sm text-[var(--muted-2)] text-center py-10">ไม่มีใบสมัครในหมวดนี้</p>`

  const card = a => {
    const iv = a.council_interviews?.[0]
    const [label, cls] = PIPELINE_STATUS_BADGE[a.status] ?? ['—', 'bg-[var(--bg-2)] text-[var(--muted)]']
    const genderCls = GENDER_BADGE_FIXED[a.council_positions?.gender] ?? 'bg-[var(--bg-2)] text-[var(--muted)]'
    const isElected = !!a.council_positions?.is_elected
    const stage = appPipelineStage(a)
    return `
    <div class="rounded-xl border border-[var(--line-soft)] p-3 space-y-2.5 bg-[var(--surface)]" data-app-card="${a.id}">
      <div class="flex items-center gap-3">
        ${studentPhoto(a.students)}
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-1.5 flex-wrap">
            <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(a.students?.full_name ?? '—')}</p>
            <span class="flex-shrink-0 text-[0.5625rem] font-bold px-2 py-0.5 rounded-full ${genderCls}">${esc(GENDER_LABEL[a.council_positions?.gender] ?? '—')}</span>
          </div>
          <p class="text-xs text-[var(--muted)]">${esc(a.students?.student_code ?? '')} · ${esc(a.students?.main_room ?? '')} · ${esc(a.council_positions?.position_name ?? '—')}</p>
        </div>
        <span class="flex-shrink-0 text-[0.6875rem] font-bold px-2.5 py-1 rounded-full ${cls}">${label}</span>
      </div>
      <button type="button" class="btn-view-app-detail w-full text-xs font-bold py-1.5 rounded-[10px] border border-[var(--line)] text-[var(--ink-2)] hover:bg-[var(--surface-2)]" data-id="${a.id}">📄 ดูใบสมัคร</button>

      ${stage === 'awaiting_endorsement' ? `<p class="text-xs text-[var(--gold-ink)] pt-1 border-t border-[var(--line-soft)]">⏳ ${endorsementStatusNote(a)} ก่อน จึงจะนัดสัมภาษณ์ได้</p>` : ''}

      ${a.status === 'pending' && a.endorsed_at && peerEndorsementSatisfied(a) ? `
        <form class="schedule-form space-y-2 pt-1 border-t border-[var(--line-soft)]" data-app-id="${a.id}" data-iv-id="${iv?.id ?? ''}" data-profile-id="${esc(a.students?.profile_id ?? '')}" data-student-name="${esc(a.students?.full_name ?? '')}" data-position-name="${esc(a.council_positions?.position_name ?? '')}">
          <p class="text-xs font-semibold text-[var(--muted)]">นัดสัมภาษณ์</p>
          <div class="grid grid-cols-2 gap-2">
            <input type="datetime-local" name="scheduled_at" required class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]" />
            <input type="text" name="location" placeholder="สถานที่" class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]" />
          </div>
          <input type="text" name="interviewerText" list="council-teacher-datalist" placeholder="พิมพ์ชื่อครูกรรมการ (ไม่บังคับ)"
            value="${iv?.interviewer_teacher_id ? esc(ivTeacherLabel(iv.interviewer_teacher_id)) : ''}"
            class="w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]" />
          <button type="submit" class="w-full py-2 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-xs font-bold">บันทึกนัดสัมภาษณ์</button>
        </form>` : ''}

      ${a.status === 'interview_scheduled' ? `
        <div class="pt-1 border-t border-[var(--line-soft)] space-y-2">
          <p class="text-xs text-[var(--muted)]">📅 ${iv?.scheduled_at ? new Date(iv.scheduled_at).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' }) : '—'} ${iv?.location ? '· ' + esc(iv.location) : ''} ${iv?.interviewer_teacher_id ? '· กรรมการ ' + esc(ivTeachers.find(t => t.id === iv.interviewer_teacher_id)?.full_name ?? '') : ''}</p>
          <form class="score-form space-y-1.5" data-app-id="${a.id}" data-iv-id="${iv?.id ?? ''}" data-max-weight="${maxWeight}" data-pass-threshold="${passThreshold}">
            <p class="text-xs font-semibold text-[var(--muted)]">ให้คะแนนสัมภาษณ์รายหัวข้อ</p>
            ${interviewCriteria.map(c => `
              <div class="flex items-center gap-2">
                <span class="flex-1 text-xs text-[var(--ink-2)]">${esc(c.name)} <span class="text-[var(--muted-2)]">(เต็ม ${c.weight})</span></span>
                <input type="number" min="0" max="${c.weight}" step="0.5" name="c_${c.id}" data-criterion-id="${c.id}"
                  value="${iv?.scores?.[c.id] ?? ''}" class="score-input w-20 border border-[var(--line)] rounded-[10px] px-2 py-1.5 text-xs text-center bg-[var(--surface)] text-[var(--ink)]" />
              </div>`).join('')}
            <div class="flex items-center justify-between text-xs font-bold pt-1.5 border-t border-[var(--line-soft)]">
              <span class="text-[var(--ink-2)]">คะแนนรวม</span>
              <span class="score-total-display text-[var(--primary)]">${iv?.score ?? 0} / ${maxWeight} · ต้อง ≥ ${passThreshold} จึงผ่าน</span>
            </div>
            <textarea name="comment" rows="2" placeholder="ความเห็นกรรมการ" class="w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(iv?.comment ?? '')}</textarea>
            <button type="submit" class="w-full py-2 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-xs font-bold">บันทึกผล</button>
          </form>
        </div>` : ''}

      ${a.status === 'interviewed' ? `
        <div class="pt-1 border-t border-[var(--line-soft)]">
          ${isElected
            ? `<button type="button" class="btn-promote-candidate w-full py-2 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-xs font-bold" data-app-id="${a.id}">🗳️ ตั้งเป็นผู้สมัครเลือกตั้ง</button>`
            : `<button type="button" class="btn-appoint-member w-full py-2 rounded-[10px] bg-[var(--ok)] hover:bg-[#106143] text-white text-xs font-bold" data-app-id="${a.id}">✅ แต่งตั้งเข้าตำแหน่ง</button>`}
        </div>` : ''}

      ${a.status === 'candidate' ? `<p class="text-xs text-[var(--primary)] pt-1 border-t border-[var(--line-soft)]">เบอร์ผู้สมัคร ${a.council_candidates?.[0]?.ballot_number ?? '—'} · รอผลเลือกตั้ง</p>` : ''}
      ${a.status === 'rejected' && iv?.comment ? `<p class="text-xs text-[var(--bad)] pt-1 border-t border-[var(--line-soft)]">${esc(iv.comment)}</p>` : ''}
    </div>`
  }
  // ยังไม่ได้กรองฝ่าย — จัดกลุ่มแสดงแยกตามฝ่ายที่สมัคร (ตามที่ผู้ใช้ขอ 2026-08-23) กรองฝ่ายเจาะจง
  // แล้วถือว่าเหลือฝ่ายเดียวอยู่แล้ว แสดงเป็นรายการเรียบไปเลยไม่ต้องมีหัวข้อกลุ่มซ้ำ
  const body = !appsPositionFilter
    ? positionsForGenderTab.map(p => {
        const groupList = list.filter(a => a.position_id === p.id)
        if (!groupList.length) return ''
        return `
          <div class="mb-5">
            <p class="text-xs font-bold text-[var(--muted)] mb-2 px-1">${esc(p.position_name)} <span class="text-[var(--muted-2)]">(${groupList.length})</span></p>
            <div class="space-y-3">${groupList.map(card).join('')}</div>
          </div>`
      }).join('')
    : `<div class="space-y-3">${list.map(card).join('')}</div>`

  return `${genderTabs}${filterBar}${extraFilterBar}<div class="flex justify-end mb-4"><button type="button" id="apps-print-roster" class="px-4 py-2 rounded-xl bg-[var(--primary)] text-white text-sm font-bold">🖨️ พิมพ์รายชื่อผู้สมัคร${esc(GENDER_LABEL[appsGenderTab])}</button></div>${datalist}${body}${renderAdminAppDetailModal()}${renderCouncilDeleteModal()}`
}

function workflowSearchMatch(application, query) {
  const q = String(query ?? '').trim().toLocaleLowerCase()
  if (!q) return true
  return [
    application.students?.full_name,
    application.students?.student_code,
    application.students?.main_room,
    application.council_positions?.position_name,
  ].filter(Boolean).join(' ').toLocaleLowerCase().includes(q)
}

function renderInterviewView() {
  if (!ctx.isAdmin && !ctx.isCouncilAdvisor) return `<p class="text-sm text-[var(--muted-2)] text-center py-16">หน้านี้ใช้ได้เฉพาะครูที่ปรึกษาสภาหรือแอดมินเท่านั้น</p>`
  if (adminApps === null) { loadAdminApps(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลดข้อมูลสัมภาษณ์...</p>` }
  if (interviewCriteria === null) { loadInterviewCriteria(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลดเกณฑ์สัมภาษณ์...</p>` }
  if (ivTeachers === null) { loadIvTeachers(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลดรายชื่อกรรมการ...</p>` }

  if (!['M', 'W'].includes(interviewGenderTab)) interviewGenderTab = 'M'
  const genderApps = adminApps.filter(a => a.council_positions?.gender === interviewGenderTab)
  const maxWeight = interviewCriteria.reduce((total, criterion) => total + Number(criterion.weight), 0)
  const passThreshold = maxWeight / 2
  const ready = a => a.status === 'pending' && a.endorsed_at && peerEndorsementSatisfied(a)
  const scheduled = a => a.status === 'interview_scheduled'
  const completed = a => ['interviewed', 'rejected'].includes(a.status)
  const filterMatches = a => interviewFilter === 'ready' ? ready(a) : interviewFilter === 'scheduled' ? scheduled(a) : interviewFilter === 'completed' ? completed(a) : true
  const list = genderApps.filter(a => filterMatches(a) && workflowSearchMatch(a, interviewSearch))
  const counts = { all: genderApps.length, ready: genderApps.filter(ready).length, scheduled: genderApps.filter(scheduled).length, completed: genderApps.filter(completed).length }
  const filters = [
    ['all', 'ทั้งหมด'], ['ready', 'รอนัด'], ['scheduled', 'รอให้คะแนน'], ['completed', 'ประเมินแล้ว'],
  ]
  const genderTabs = ['M', 'W'].map(g => `<button type="button" class="interview-gender-tab-btn flex-1 py-2.5 rounded-full text-sm font-bold ${g === interviewGenderTab ? 'bg-[var(--primary)] text-white' : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--muted)]'}" data-gender="${g}">สภา${GENDER_LABEL[g]} <span class="${g === interviewGenderTab ? 'text-white/80' : 'text-[var(--muted-2)]'}">${adminApps.filter(a => a.council_positions?.gender === g).length}</span></button>`).join('')
  const filterBar = filters.map(([id, label]) => `<button type="button" class="interview-filter-btn flex-shrink-0 px-3.5 py-2 rounded-full text-xs font-bold ${id === interviewFilter ? 'bg-[var(--primary)] text-white' : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--muted)]'}" data-filter="${id}">${label} <span class="${id === interviewFilter ? 'text-white/80' : 'text-[var(--muted-2)]'}">${counts[id]}</span></button>`).join('')
  const datalist = `<datalist id="council-interview-teacher-datalist">${ivTeachers.map(t => `<option value="${esc(t.full_name)} · รหัส ${t.id}"></option>`).join('')}</datalist>`
  const cards = list.map(a => {
    const iv = a.council_interviews?.[0]
    const [label, badge] = PIPELINE_STATUS_BADGE[a.status] ?? ['—', 'bg-[var(--bg-2)] text-[var(--muted)]']
    const scheduleBlock = ready(a) ? `<form class="schedule-form space-y-2 pt-2 border-t border-[var(--line-soft)]" data-app-id="${a.id}" data-iv-id="${iv?.id ?? ''}" data-profile-id="${esc(a.students?.profile_id ?? '')}" data-position-name="${esc(a.council_positions?.position_name ?? '')}">
      <p class="text-xs font-semibold text-[var(--muted)]">นัดสัมภาษณ์</p><div class="grid grid-cols-2 gap-2"><input type="datetime-local" name="scheduled_at" required class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"><input type="text" name="location" placeholder="สถานที่" class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"></div>
      <input type="text" name="interviewerText" list="council-interview-teacher-datalist" placeholder="พิมพ์ชื่อครูกรรมการ (ไม่บังคับ)" class="w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]"><button type="submit" class="w-full py-2 rounded-[10px] bg-[var(--primary)] text-white text-xs font-bold">บันทึกนัดสัมภาษณ์</button></form>` : ''
    const scoreBlock = scheduled(a) ? `<div class="pt-2 border-t border-[var(--line-soft)]"><p class="text-xs text-[var(--muted)] mb-2">📅 ${iv?.scheduled_at ? new Date(iv.scheduled_at).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' }) : 'ยังไม่กำหนดเวลา'} ${iv?.location ? '· ' + esc(iv.location) : ''}</p><form class="score-form space-y-1.5" data-app-id="${a.id}" data-iv-id="${iv?.id ?? ''}" data-max-weight="${maxWeight}" data-pass-threshold="${passThreshold}"><p class="text-xs font-semibold text-[var(--muted)]">ให้คะแนนสัมภาษณ์รายหัวข้อ</p>${interviewCriteria.map(c => `<div class="flex items-center gap-2"><span class="flex-1 text-xs text-[var(--ink-2)]">${esc(c.name)} <span class="text-[var(--muted-2)]">(เต็ม ${c.weight})</span></span><input type="number" min="0" max="${c.weight}" step="0.5" name="c_${c.id}" data-criterion-id="${c.id}" value="${iv?.scores?.[c.id] ?? ''}" class="score-input w-20 border border-[var(--line)] rounded-[10px] px-2 py-1.5 text-xs text-center bg-[var(--surface)] text-[var(--ink)]"></div>`).join('')}<div class="flex items-center justify-between text-xs font-bold pt-1.5 border-t border-[var(--line-soft)]"><span>คะแนนรวม</span><span class="score-total-display text-[var(--primary)]">${iv?.score ?? 0} / ${maxWeight} · ต้อง ≥ ${passThreshold} จึงผ่าน</span></div><textarea name="comment" rows="2" placeholder="ความเห็นกรรมการ" class="w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(iv?.comment ?? '')}</textarea><button type="submit" class="w-full py-2 rounded-[10px] bg-[var(--primary)] text-white text-xs font-bold">บันทึกผล</button></form></div>` : ''
    const resultBlock = completed(a) ? `<div class="pt-2 border-t border-[var(--line-soft)] text-xs ${a.status === 'interviewed' ? 'text-[var(--ok)]' : 'text-[var(--bad)]'}">${a.status === 'interviewed' ? '✅ ผ่านสัมภาษณ์' : '❌ ไม่ผ่านสัมภาษณ์'}${iv?.score != null ? ` · คะแนน ${iv.score}/${maxWeight}` : ''}${iv?.comment ? `<p class="text-[var(--muted)] mt-1">${esc(iv.comment)}</p>` : ''}${a.status === 'interviewed' ? '<button type="button" class="goto-view mt-2 px-3 py-1.5 rounded-[10px] bg-[var(--primary)] text-white text-xs font-bold" data-view="yla">🌱 บันทึก/ติดตาม YLA →</button>' : ''}</div>` : ''
    return `<article class="rounded-xl border border-[var(--line-soft)] bg-[var(--surface)] p-3 space-y-2.5"><div class="flex items-center gap-3">${studentPhoto(a.students)}<div class="min-w-0 flex-1"><p class="text-sm font-bold text-[var(--ink)] truncate">${esc(a.students?.full_name ?? '—')}</p><p class="text-xs text-[var(--muted)]">${esc(a.students?.student_code ?? '')} · ${esc(a.students?.main_room ?? '')} · ${esc(a.council_positions?.position_name ?? '—')}</p></div><span class="flex-shrink-0 text-[0.6875rem] font-bold px-2.5 py-1 rounded-full ${badge}">${label}</span></div><button type="button" class="btn-view-app-detail w-full text-xs font-bold py-1.5 rounded-[10px] border border-[var(--line)] text-[var(--ink-2)]" data-id="${a.id}">📄 ดูใบสมัคร</button>${!ready(a) && a.status === 'pending' ? `<p class="text-xs text-[var(--gold-ink)] pt-1 border-t border-[var(--line-soft)]">⏳ ${endorsementStatusNote(a)} ก่อน จึงจะนัดสัมภาษณ์ได้</p>` : ''}${scheduleBlock}${scoreBlock}${resultBlock}</article>`
  }).join('')
  return `<div class="space-y-4"><section class="bg-[var(--surface)] border border-[var(--line-soft)] rounded-2xl p-5"><p class="text-xs font-bold text-[var(--primary)]">🗓️ งานสัมภาษณ์</p><h1 class="text-xl font-bold text-[var(--ink)] mt-1">นัดหมายและประเมินผู้สมัคร</h1><p class="text-xs text-[var(--muted)] mt-2">แสดงเฉพาะข้อมูลใบสมัครของปีการศึกษาปัจจุบัน และใช้เกณฑ์คะแนนที่ตั้งไว้ในระบบ</p></section><div class="flex gap-2">${genderTabs}</div><div class="flex gap-2 overflow-x-auto pb-1">${filterBar}</div><div class="flex gap-2"><input id="interview-search" value="${esc(interviewSearch)}" placeholder="ค้นหาชื่อนักเรียน รหัส ห้อง หรือฝ่าย" class="flex-1 border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]"><button type="button" class="interview-clear-search px-3 py-2 rounded-xl border border-[var(--line)] text-xs font-bold">ล้าง</button></div><p class="text-xs text-[var(--muted)]">แสดง ${list.length} รายการ จาก ${genderApps.length} รายการ</p>${datalist}${list.length ? `<div class="space-y-3">${cards}</div>` : `<div class="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-10 text-center text-sm text-[var(--muted)]">ไม่พบรายการในตัวกรองนี้</div>`}${renderAdminAppDetailModal()}</div>`
}

function renderAppointmentView() {
  if (!ctx.isAdmin && !ctx.isCouncilAdvisor) return `<p class="text-sm text-[var(--muted-2)] text-center py-16">หน้านี้ใช้ได้เฉพาะครูที่ปรึกษาสภาหรือแอดมินเท่านั้น</p>`
  if (adminApps === null) { loadAdminApps(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลดข้อมูลแต่งตั้ง...</p>` }
  if (!['M', 'W'].includes(appointmentGenderTab)) appointmentGenderTab = 'M'
  const genderApps = adminApps.filter(a => a.council_positions?.gender === appointmentGenderTab)
  const ready = a => a.status === 'interviewed' && !a.council_positions?.is_elected
  const appointed = a => a.status === 'appointed'
  const filterMatches = a => appointmentFilter === 'ready' ? ready(a) : appointmentFilter === 'appointed' ? appointed(a) : ready(a) || appointed(a)
  const list = genderApps.filter(a => filterMatches(a) && workflowSearchMatch(a, appointmentSearch))
  const counts = { ready: genderApps.filter(ready).length, appointed: genderApps.filter(appointed).length, all: genderApps.filter(a => ready(a) || appointed(a)).length }
  const genderTabs = ['M', 'W'].map(g => `<button type="button" class="appointment-gender-tab-btn flex-1 py-2.5 rounded-full text-sm font-bold ${g === appointmentGenderTab ? 'bg-[var(--primary)] text-white' : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--muted)]'}" data-gender="${g}">สภา${GENDER_LABEL[g]} <span class="${g === appointmentGenderTab ? 'text-white/80' : 'text-[var(--muted-2)]'}">${adminApps.filter(a => a.council_positions?.gender === g && (ready(a) || appointed(a))).length}</span></button>`).join('')
  const filters = [['ready', 'รอแต่งตั้ง'], ['appointed', 'แต่งตั้งแล้ว'], ['all', 'ทั้งหมด']]
  const filterBar = filters.map(([id, label]) => `<button type="button" class="appointment-filter-btn flex-shrink-0 px-3.5 py-2 rounded-full text-xs font-bold ${id === appointmentFilter ? 'bg-[var(--primary)] text-white' : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--muted)]'}" data-filter="${id}">${label} <span class="${id === appointmentFilter ? 'text-white/80' : 'text-[var(--muted-2)]'}">${counts[id]}</span></button>`).join('')
  const cards = list.map(a => `<article class="rounded-xl border border-[var(--line-soft)] bg-[var(--surface)] p-3 space-y-2.5"><div class="flex items-center gap-3">${studentPhoto(a.students)}<div class="min-w-0 flex-1"><p class="text-sm font-bold text-[var(--ink)] truncate">${esc(a.students?.full_name ?? '—')}</p><p class="text-xs text-[var(--muted)]">${esc(a.students?.student_code ?? '')} · ${esc(a.students?.main_room ?? '')} · ${esc(a.council_positions?.position_name ?? '—')}</p></div><span class="flex-shrink-0 text-[0.6875rem] font-bold px-2.5 py-1 rounded-full ${a.status === 'appointed' ? PIPELINE_STATUS_BADGE.appointed[1] : PIPELINE_STATUS_BADGE.interviewed[1]}">${a.status === 'appointed' ? 'แต่งตั้งแล้ว' : 'รอแต่งตั้ง'}</span></div><button type="button" class="btn-view-app-detail w-full text-xs font-bold py-1.5 rounded-[10px] border border-[var(--line)] text-[var(--ink-2)]" data-id="${a.id}">📄 ดูใบสมัครและผลสัมภาษณ์</button>${ready(a) ? `<button type="button" class="btn-appoint-member w-full py-2 rounded-[10px] bg-[var(--ok)] hover:bg-[#106143] text-white text-xs font-bold" data-app-id="${a.id}">✅ แต่งตั้งเข้าตำแหน่ง</button>` : '<p class="text-xs text-[var(--ok)] pt-1 border-t border-[var(--line-soft)]">บันทึกสมาชิกภาพเรียบร้อยแล้ว</p>'}</article>`).join('')
  const electedPassed = genderApps.filter(a => a.status === 'interviewed' && a.council_positions?.is_elected).length
  return `<div class="space-y-4"><section class="bg-[var(--surface)] border border-[var(--line-soft)] rounded-2xl p-5"><p class="text-xs font-bold text-[var(--primary)]">✅ การแต่งตั้งสมาชิก</p><h1 class="text-xl font-bold text-[var(--ink)] mt-1">ผู้ผ่านสัมภาษณ์ที่พร้อมเข้าสภา</h1><p class="text-xs text-[var(--muted)] mt-2">หน้านี้ใช้สำหรับตำแหน่งแต่งตั้งโดยตรง ส่วนตำแหน่งประธาน/รองประธานที่มาจากการเลือกตั้งให้ดำเนินการต่อในแท็บว่าที่ประธาน</p></section><div class="flex gap-2">${genderTabs}</div><div class="flex gap-2 overflow-x-auto pb-1">${filterBar}</div><div class="flex gap-2"><input id="appointment-search" value="${esc(appointmentSearch)}" placeholder="ค้นหาชื่อนักเรียน รหัส ห้อง หรือฝ่าย" class="flex-1 border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]"><button type="button" class="appointment-clear-search px-3 py-2 rounded-xl border border-[var(--line)] text-xs font-bold">ล้าง</button></div><p class="text-xs text-[var(--muted)]">แสดง ${list.length} รายการ จาก ${counts[appointmentFilter]} รายการ · ผ่านสัมภาษณ์สายเลือกตั้งรอดำเนินการ ${electedPassed} รายการ</p>${list.length ? `<div class="space-y-3">${cards}</div>` : `<div class="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-10 text-center text-sm text-[var(--muted)]">ไม่พบรายการในตัวกรองนี้</div>`}${renderAdminAppDetailModal()}</div>`
}

// ─── รายชื่อสภานักเรียนปัจจุบัน (public, จัดกลุ่มตามเพศ→ตำแหน่ง) ──────────────────
// จัดกลุ่มตามหมวดตำแหน่ง (สเปคข้อ 8.14: ประธาน/รองประธาน/สำนักงานสภา/ฝ่ายงาน) — แยกจาก
// position_name ตรงๆ ไม่ต้องเพิ่มคอลัมน์ใหม่ (ประธาน=is_elected, รองประธาน=ชื่อตรงๆ,
// ฝ่ายงาน=ขึ้นต้นด้วย "ฝ่าย", ที่เหลือ=สำนักงานสภา เช่น เลขานุการ/เหรัญญิก)
const ROSTER_CATEGORIES = [
  { label: 'ประธาน', match: p => !!p?.is_elected },
  { label: 'รองประธาน', match: p => p?.position_name === 'รองประธานสภานักเรียน' },
  { label: 'ฝ่ายงาน', match: p => (p?.position_name ?? '').startsWith('ฝ่าย') },
  { label: 'สำนักงานสภา', match: p => !p?.is_elected && !['รองประธานสภานักเรียน', 'เลขานุการ', 'เหรัญญิก', UNASSIGNED_POSITION_NAME].includes(p?.position_name) && !(p?.position_name ?? '').startsWith('ฝ่าย') },
  { label: 'ยังไม่ระบุฝ่าย', match: p => p?.position_name === UNASSIGNED_POSITION_NAME },
]

function membersVisibleToCouncilAdvisor(members = ctx.members) {
  if (!ctx.isCouncilAdvisor || ctx.isAdmin) return members
  const assigned = new Set((ctx.advisorPositionIds ?? []).map(Number))
  return members.filter(member => assigned.has(Number(member.position_id)))
}

function savingsMoney(value) {
  return Number(value || 0).toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function loadCouncilSavingsSnapshot() {
  if (isRolePreviewActive()) return
  if (councilSavingsLoading || !selectedCouncilTermId) return
  const termId = selectedCouncilTermId
  councilSavingsLoading = true
  councilSavingsLoadError = false
  getCouncilSavingsOverview(termId).then(snapshot => {
    councilSavingsSnapshot = snapshot
    councilSavingsTermId = termId
  }).catch(error => {
    if (String(selectedCouncilTermId) === String(termId)) {
      councilSavingsTermId = termId
      councilSavingsLoadError = true
    }
    showToast(getFriendlyErrorMessage(error), 'error')
  }).finally(() => {
    councilSavingsLoading = false
    render()
  })
}

function renderCouncilSavingsView() {
  const isManager = !!(ctx.isAdmin || ctx.isCouncilAdvisor || ctx.isSavingsTreasurer)
  if (!isManager && !ctx.membership.some(member => member.status === 'active')) {
    return '<div class="py-16 text-center text-sm text-[var(--muted)]">หน้านี้สำหรับสมาชิกสภานักเรียนและผู้ดูแลเงินออม</div>'
  }
  if (!selectedCouncilTermId) return '<div class="py-16 text-center text-sm text-[var(--muted)]">ยังไม่มีวาระสภาให้แสดง</div>'
  if (councilSavingsTermId !== selectedCouncilTermId || !councilSavingsSnapshot) {
    if (councilSavingsLoadError && councilSavingsTermId === selectedCouncilTermId) {
      return '<div class="py-16 text-center"><p class="text-sm text-[var(--muted)]">โหลดข้อมูลเงินออมไม่สำเร็จ</p><button id="council-savings-retry" type="button" class="mt-3 rounded-xl bg-[var(--primary)] px-4 py-2 text-xs font-bold text-white">ลองอีกครั้ง</button></div>'
    }
    if (!councilSavingsLoading) loadCouncilSavingsSnapshot()
    return '<div class="py-16 text-center text-sm text-[var(--muted)]">กำลังโหลดข้อมูลเงินออม…</div>'
  }

  const snapshot = councilSavingsSnapshot
  const members = snapshot.members ?? []
  const selectedSavingsMember = members.find(member => String(member.membership_id) === String(councilSavingsSelectedMemberId)) ?? null
  const memberQuery = councilSavingsMemberSearch.trim().toLocaleLowerCase()
  const matchingSavingsMembers = memberQuery ? members.filter(member => [member.full_name, member.student_code, member.main_room, member.position_name]
    .some(value => String(value ?? '').toLocaleLowerCase().includes(memberQuery))).slice(0, 12) : []
  const transactions = snapshot.transactions ?? []
  const reversed = new Set(transactions.filter(row => row.entry_type === 'reversal').map(row => Number(row.reversal_of_id)))
  const filter = councilSavingsSearch.trim().toLocaleLowerCase()
  const visibleMembers = members.filter(member => !filter || [member.full_name, member.student_code, member.main_room, member.position_name]
    .some(value => String(value ?? '').toLocaleLowerCase().includes(filter)))
  const today = localDateString(new Date())
  const summaryCard = (label, value, hint = '') => `<div class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4"><p class="text-xs text-[var(--muted)]">${label}</p><p class="mt-1 text-2xl font-extrabold text-[var(--primary)]">${value}</p>${hint ? `<p class="mt-1 text-[0.6875rem] text-[var(--muted-2)]">${hint}</p>` : ''}</div>`
  const transactionRows = transactions.slice(0, 80).map(row => {
    const isReversal = row.entry_type === 'reversal'
    const sign = isReversal ? '−' : '+'
    const alreadyReversed = reversed.has(Number(row.id))
    return `<tr class="border-t border-[var(--line-soft)] align-top"><td class="px-3 py-2.5 whitespace-nowrap">${esc(row.deposit_date)}<div class="text-[0.625rem] text-[var(--muted-2)]">สัปดาห์ ${esc(row.week_start)}</div></td>${snapshot.is_manager ? `<td class="px-3 py-2.5"><div class="font-semibold">${esc(row.student_name)}</div><div class="text-[0.625rem] text-[var(--muted-2)]">${esc(row.student_code)}</div></td>` : ''}<td class="px-3 py-2.5"><span class="font-bold ${isReversal ? 'text-[var(--bad)]' : 'text-[var(--ok)]'}">${sign}${savingsMoney(row.amount)} บาท</span><div class="text-[0.625rem] text-[var(--muted-2)]">${row.payment_method === 'cash' ? 'เงินสด' : row.payment_method === 'transfer' ? 'โอนเงิน' : 'อื่น ๆ'}${row.note ? ` · ${esc(row.note)}` : ''}</div><div class="text-[0.625rem] text-[var(--muted-2)]">บันทึกโดย ${esc(row.recorded_by_name)} · ${new Date(row.created_at).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' })}</div></td>${snapshot.is_manager ? `<td class="px-3 py-2.5 text-right">${!isReversal && !alreadyReversed ? `<button type="button" class="btn-reverse-savings rounded-lg border border-[var(--line)] px-2.5 py-1.5 text-[0.625rem] font-bold text-[var(--muted)] hover:bg-[var(--surface-2)]" data-id="${row.id}">ยกเลิก</button>` : alreadyReversed ? '<span class="text-[0.625rem] text-[var(--muted-2)]">ยกเลิกแล้ว</span>' : ''}</td>` : ''}</tr>`
  }).join('')
  if (!snapshot.is_manager) {
    const term = selectedCouncilTerm()
    const { start: termStartDate } = councilTermDateRange(term)
    const savingsSummary = computeMySavingsSummary({ snapshot, termStartDate })
    return renderMemberSavingsView({
      snapshot,
      savingsSummary,
      termLabel: term?.term_label ?? '',
      esc,
    })
  }
  const memberRows = visibleMembers.map(member => `<tr class="border-t border-[var(--line-soft)]"><td class="px-3 py-2.5"><div class="font-semibold">${esc(member.full_name)}</div><div class="text-[0.625rem] text-[var(--muted-2)]">${esc(member.student_code)} · ${esc(member.main_room ?? 'ไม่ระบุห้อง')} · ${esc(member.position_name)}</div></td><td class="px-3 py-2.5 text-right font-bold">${savingsMoney(member.this_week_amount)} บาท</td><td class="px-3 py-2.5 text-right font-bold text-[var(--primary)]">${savingsMoney(member.total_amount)} บาท</td></tr>`).join('')

  return `<div class="space-y-5">
    <header><h2 class="text-xl font-extrabold text-[var(--ink)]">💰 เงินออมสภานักเรียน</h2><p class="mt-1 text-xs text-[var(--muted)]">${esc(selectedCouncilTerm()?.term_label ?? '')} · ยอดประจำสัปดาห์คิดตามสัปดาห์วันจันทร์ถึงวันอาทิตย์</p></header>
    <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">${summaryCard('ยอดออมสะสมทั้งวาระ', `${savingsMoney(snapshot.total_amount)} บาท`)}${summaryCard('ยอดออมสัปดาห์นี้', `${savingsMoney(snapshot.this_week_amount)} บาท`, `เริ่มสัปดาห์ ${esc(snapshot.week_start)}`)}${summaryCard('สมาชิกที่มีรายการสัปดาห์นี้', `${snapshot.contributors_this_week ?? 0} คน`, `จากสมาชิกทั้งหมด ${snapshot.member_count ?? 0} คน`)}</div>
    ${snapshot.is_manager ? `<section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4"><h3 class="mb-3 text-sm font-extrabold text-[var(--ink)]">บันทึกเงินออม</h3><form id="council-savings-form" class="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-6"><div class="text-xs font-bold text-[var(--muted)] lg:col-span-2"><label for="council-savings-member-search">สมาชิก</label><div class="mt-1 flex gap-2"><input id="council-savings-member-search" type="search" autocomplete="off" value="${esc(councilSavingsMemberSearch)}" placeholder="ค้นหาชื่อ รหัส ฝ่าย หรือห้อง" class="min-w-0 flex-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--ink)]"><button id="council-savings-scan" type="button" class="shrink-0 rounded-xl border border-[var(--primary-soft-line)] bg-[var(--primary-soft)] px-3 py-2 text-xs font-bold text-[var(--primary)]">📷 สแกน QR</button></div><input type="hidden" name="membership_id" value="${esc(selectedSavingsMember?.membership_id ?? '')}">${selectedSavingsMember ? `<div class="mt-2 flex items-center justify-between gap-2 rounded-xl bg-[var(--surface-2)] px-3 py-2"><span class="truncate text-xs font-semibold text-[var(--ink)]">✓ ${esc(selectedSavingsMember.full_name)} · ${esc(selectedSavingsMember.student_code)}</span><button id="council-savings-clear-member" type="button" class="shrink-0 rounded-lg border border-[var(--line)] px-2 py-1 text-[0.625rem] font-bold text-[var(--muted)]">เปลี่ยน</button></div>` : ''}${memberQuery ? `<div class="mt-1 max-h-56 overflow-y-auto rounded-xl border border-[var(--line)] bg-[var(--surface)] shadow-lg">${matchingSavingsMembers.length ? matchingSavingsMembers.map(member => `<button type="button" data-savings-select-member="${member.membership_id}" class="block w-full border-b border-[var(--line-soft)] px-3 py-2.5 text-left last:border-0 hover:bg-[var(--surface-2)]"><span class="block truncate text-xs font-bold text-[var(--ink)]">${esc(member.full_name)}</span><span class="mt-0.5 block truncate text-[0.625rem] text-[var(--muted)]">${esc(member.student_code)} · ${esc(member.position_name)} · ${esc(member.main_room ?? 'ไม่ระบุห้อง')}</span></button>`).join('') : '<p class="px-3 py-3 text-xs font-normal text-[var(--muted)]">ไม่พบสมาชิกที่ตรงกับคำค้น</p>'}</div>` : '<p class="mt-1 text-[0.625rem] font-normal text-[var(--muted-2)]">ค้นจากชื่อ รหัสนักเรียน ฝ่าย หรือห้อง หรือสแกน QR</p>'}</div><label class="text-xs font-bold text-[var(--muted)]">จำนวนเงิน (บาท)<input name="amount" type="number" min="0.01" max="100000" step="0.01" required class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--ink)]" placeholder="เช่น 20"></label><label class="text-xs font-bold text-[var(--muted)]">วันที่รับเงิน<input name="deposit_date" type="date" value="${today}" required class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--ink)]"></label><label class="text-xs font-bold text-[var(--muted)]">วิธีรับ<select name="payment_method" class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--ink)]"><option value="cash">เงินสด</option><option value="transfer">โอนเงิน</option><option value="other">อื่น ๆ</option></select></label><label class="text-xs font-bold text-[var(--muted)] lg:col-span-2">หมายเหตุ (ถ้ามี)<input name="note" maxlength="500" class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--ink)]" placeholder="หมายเหตุหรือเลขอ้างอิง"></label><div class="flex items-end lg:col-span-2"><button type="submit" class="w-full rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50" ${councilSavingsBusy || !members.length ? 'disabled' : ''}>บันทึกรายการออม</button></div></form><p class="mt-2 text-[0.6875rem] text-[var(--muted-2)]">รายการที่บันทึกแล้วแก้ทับไม่ได้ หากผิดให้ยกเลิกรายการพร้อมระบุเหตุผล แล้วบันทึกรายการที่ถูกต้อง</p></section>
    <section class="overflow-hidden rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)]"><div class="flex flex-wrap items-center justify-between gap-2 p-4"><div><h3 class="text-sm font-extrabold text-[var(--ink)]">ยอดออมรายสมาชิก</h3><p class="mt-1 text-[0.6875rem] text-[var(--muted)]">ข้อมูลส่วนนี้เห็นได้เฉพาะผู้ดูแลเงินออม</p></div><input id="council-savings-search" type="search" value="${esc(councilSavingsSearch)}" placeholder="ค้นหาชื่อ รหัส ฝ่าย ห้อง" class="min-w-48 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--ink)]"></div><div class="overflow-x-auto"><table class="w-full min-w-[540px] text-xs"><thead class="bg-[var(--surface-2)] text-[var(--muted)]"><tr><th class="px-3 py-2 text-left">สมาชิก</th><th class="px-3 py-2 text-right">สัปดาห์นี้</th><th class="px-3 py-2 text-right">สะสม</th></tr></thead><tbody>${memberRows || '<tr><td colspan="3" class="px-3 py-8 text-center text-[var(--muted)]">ไม่พบสมาชิกที่ค้นหา</td></tr>'}</tbody></table></div></section>` : `<section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4"><h3 class="text-sm font-extrabold text-[var(--ink)]">ยอดออมของฉัน</h3><p class="mt-1 text-xs text-[var(--muted)]">สมาชิกทั่วไปเห็นรายละเอียดของตนเองและยอดรวมสภา</p></section>`}
    <section class="overflow-hidden rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)]"><div class="p-4"><h3 class="text-sm font-extrabold text-[var(--ink)]">ประวัติการออม${snapshot.is_manager ? 'ล่าสุด' : 'ของฉัน'}</h3><p class="mt-1 text-[0.6875rem] text-[var(--muted)]">แสดงรายการล่าสุดไม่เกิน 80 รายการ</p></div><div class="overflow-x-auto"><table class="w-full min-w-[520px] text-xs"><thead class="bg-[var(--surface-2)] text-[var(--muted)]"><tr><th class="px-3 py-2 text-left">วันที่ / สัปดาห์</th>${snapshot.is_manager ? '<th class="px-3 py-2 text-left">สมาชิก</th>' : ''}<th class="px-3 py-2 text-left">รายการ</th>${snapshot.is_manager ? '<th class="px-3 py-2 text-right">จัดการ</th>' : ''}</tr></thead><tbody>${transactionRows || `<tr><td colspan="${snapshot.is_manager ? 4 : 2}" class="px-3 py-8 text-center text-[var(--muted)]">ยังไม่มีรายการออมในวาระนี้</td></tr>`}</tbody></table></div></section>
    ${transactions.length > 80 ? '<p class="text-center text-[0.6875rem] text-[var(--muted-2)]">กำลังแสดง 80 รายการล่าสุด</p>' : ''}
    </div>`
}

let rosterGenderTab = 'all'
let rosterSearch = ''
let rosterDepartmentId = 'all'
function openCouncilOfficerModal(roleKey, gender) {
  if (!(ctx.isAdmin || ctx.isCouncilAdvisor) || !termIsEditable()) return
  const roleNames = { secretary: 'เลขานุการ', treasurer: 'เหรัญญิก' }
  const roleName = roleNames[roleKey]
  if (!roleName || !['M', 'W'].includes(gender)) return
  document.getElementById('council-officer-modal')?.remove()
  let selectedStudentId = null
  let query = ''
  const activeMembers = [...new Map((ctx.members ?? []).filter(member => member.status === 'active')
    .filter(member => member.council_positions?.gender === gender)
    .sort((a, b) => (a.council_positions?.sort_order ?? 99) - (b.council_positions?.sort_order ?? 99))
    .map(member => [Number(member.student_id), member])).values()]
  const modal = document.createElement('div')
  modal.id = 'council-officer-modal'
  modal.className = 'fixed inset-0 z-[300] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4'
  modal.innerHTML = `<div class="bg-[var(--surface)] rounded-2xl shadow-2xl w-full max-w-xl p-5 max-h-[88vh] flex flex-col">
    <div class="flex items-center justify-between gap-3 mb-3"><div><h2 class="text-base font-extrabold text-[var(--ink)]">เลือก${roleName}สภา${GENDER_LABEL[gender]}</h2><p class="mt-1 text-xs text-[var(--muted)]">เลือกสมาชิกสภา${GENDER_LABEL[gender]}ที่ยังดำรงสมาชิกภาพ และผู้ดำรงตำแหน่งเดิมจะถูกแทนที่</p></div><button type="button" data-close-officer-modal class="text-2xl text-[var(--muted)]">×</button></div>
    <input id="council-officer-search" type="search" placeholder="ค้นหาชื่อ รหัส ห้อง หรือฝ่าย" class="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--ink)]">
    <div id="council-officer-results" class="mt-3 min-h-0 flex-1 overflow-y-auto space-y-2"></div>
    <div class="mt-3 flex gap-2"><button type="button" data-close-officer-modal class="flex-1 rounded-xl border border-[var(--line)] px-4 py-2.5 text-sm font-bold text-[var(--ink-2)]">ยกเลิก</button><button type="button" id="council-officer-save" disabled class="flex-1 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50">ยืนยันเลือก</button></div>
  </div>`
  document.body.appendChild(modal)
  const results = modal.querySelector('#council-officer-results')
  const search = modal.querySelector('#council-officer-search')
  const close = () => modal.remove()
  modal.querySelectorAll('[data-close-officer-modal]').forEach(button => button.addEventListener('click', close))
  modal.addEventListener('click', event => { if (event.target === modal) close() })
  const renderResults = () => {
    const q = query.trim().toLocaleLowerCase()
    const choices = activeMembers.filter(member => {
      const holdsOtherOfficerRole = (ctx.officers ?? []).some(row =>
        Number(row.student_id) === Number(member.student_id) && !(row.role_key === roleKey && row.gender === gender))
      if (holdsOtherOfficerRole) return false
      return !q || [member.students?.full_name, member.students?.student_code, member.students?.main_room,
        member.council_positions?.position_name, GENDER_LABEL[member.council_positions?.gender]]
        .some(value => String(value ?? '').toLocaleLowerCase().includes(q))
    }).slice(0, 60)
    results.innerHTML = choices.length ? choices.map(member => `<button type="button" data-officer-student="${member.student_id}" class="w-full rounded-xl border ${Number(selectedStudentId) === Number(member.student_id) ? 'border-[var(--primary)] bg-[var(--primary-soft)]' : 'border-[var(--line-soft)] bg-[var(--surface)]'} p-2.5 text-left flex items-center gap-3 hover:bg-[var(--surface-2)]">${studentPhoto(member.students, 'w-10 h-12')}<span class="min-w-0 flex-1"><span class="block truncate text-sm font-bold text-[var(--ink)]">${esc(member.students?.full_name ?? 'ไม่ระบุชื่อ')}</span><span class="mt-0.5 block truncate text-xs text-[var(--muted)]">${esc(member.students?.student_code ?? '')} · ${esc(member.students?.main_room ?? 'ไม่ระบุห้อง')} · ${esc(member.council_positions?.position_name ?? 'สมาชิกสภา')}</span></span><span class="text-xs font-bold text-[var(--primary)]">${member.council_positions?.gender === 'W' ? 'หญิง' : 'ชาย'}</span></button>`).join('') : '<p class="py-8 text-center text-sm text-[var(--muted)]">ไม่พบสมาชิกสภาที่ตรงกับคำค้น</p>'
    results.querySelectorAll('[data-officer-student]').forEach(button => button.addEventListener('click', () => {
      selectedStudentId = Number(button.dataset.officerStudent)
      modal.querySelector('#council-officer-save').disabled = false
      renderResults()
    }))
  }
  search.addEventListener('input', () => { query = search.value; renderResults() })
  modal.querySelector('#council-officer-save').addEventListener('click', async event => {
    const button = event.currentTarget
    if (!selectedStudentId) return
    button.disabled = true; button.textContent = 'กำลังบันทึก…'
    try {
      await assignCouncilOfficer({ termId: selectedCouncilTermId, role: roleKey, gender, studentId: selectedStudentId })
      ctx.members = await getCouncilMembers(null, selectedCouncilTermId).catch(() => ctx.members)
      ctx.officers = await getCouncilOfficerAssignments(selectedCouncilTermId).catch(() => ctx.officers)
      showToast(`กำหนด${roleName}สภา${GENDER_LABEL[gender]}แล้ว ✅`, 'success')
      close(); render()
    } catch (error) {
      showToast('บันทึกไม่สำเร็จ: ' + getFriendlyErrorMessage(error), 'error')
      button.disabled = false; button.textContent = 'ยืนยันเลือก'
    }
  })
  renderResults()
  search.focus()
}

function renderRosterView() {
  if (!['all', 'M', 'W'].includes(rosterGenderTab)) rosterGenderTab = 'all'
  const scopedMembers = membersVisibleToCouncilAdvisor()
  const genderMembers = scopedMembers.filter(member => rosterGenderTab === 'all' || member.council_positions?.gender === rosterGenderTab)
  const assignedPositionIds = new Set((ctx.advisorPositionIds ?? []).map(Number))
  const departmentOrder = new Map()
  const departmentPositions = (ctx.positions ?? []).filter(position => position.is_active && (rosterGenderTab === 'all' || position.gender === rosterGenderTab)
    && (position.position_name ?? '').startsWith('ฝ่าย') && position.position_name !== UNASSIGNED_POSITION_NAME
    && (!ctx.isCouncilAdvisor || ctx.isAdmin || assignedPositionIds.has(Number(position.id))))
  departmentPositions.forEach(position => {
    const name = position.position_name
    const order = Number(position.sort_order) || 99
    departmentOrder.set(name, Math.min(departmentOrder.get(name) ?? 99, order))
  })
  const departmentOptions = [...departmentOrder.keys()].sort((a, b) => (departmentOrder.get(a) - departmentOrder.get(b)) || String(a).localeCompare(String(b), 'th'))
  if (rosterDepartmentId !== 'all' && !departmentOptions.includes(rosterDepartmentId)) rosterDepartmentId = 'all'
  const query = rosterSearch.trim().toLocaleLowerCase()
  const list = genderMembers.filter(member => {
    if (rosterDepartmentId !== 'all' && member.council_positions?.position_name !== rosterDepartmentId) return false
    if (!query) return true
    const searchable = [
      member.students?.full_name, member.students?.student_code, member.students?.main_room,
      member.council_positions?.position_name, member.position_role === 'head' ? 'หัวหน้าฝ่าย' : 'สมาชิกฝ่าย',
      member.status === 'designate' ? 'ว่าที่สมาชิก' : member.status === 'active' ? 'ปัจจุบัน' : 'หมดวาระ',
      GENDER_LABEL[member.council_positions?.gender],
    ].filter(Boolean).join(' ').toLocaleLowerCase()
    return searchable.includes(query)
  }).sort((a, b) => {
    if (rosterGenderTab === 'all') {
      const genderOrder = String(a.council_positions?.gender || '').localeCompare(String(b.council_positions?.gender || ''))
      if (genderOrder) return genderOrder
    }
    return (a.council_positions?.sort_order ?? 99) - (b.council_positions?.sort_order ?? 99)
  })

  const tabs = `
    <div class="flex gap-2 mb-3">
      ${[['all','ทั้งหมด'],['M',`สภา${GENDER_LABEL.M}`],['W',`สภา${GENDER_LABEL.W}`]].map(([g,label]) => `
        <button type="button" class="roster-gender-tab-btn flex-1 py-2.5 rounded-full text-sm font-bold transition ${g === rosterGenderTab ? 'bg-[var(--primary)] text-white' : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--muted)]'}" data-gender="${g}">${label}</button>`).join('')}
    </div>
    <div class="mb-4 grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_240px] gap-2">
      <input id="roster-search" type="search" value="${esc(rosterSearch)}" placeholder="ค้นหาชื่อ รหัส ห้อง ฝ่าย หรือตำแหน่ง" class="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--ink)]">
    </div>
    <div class="mb-4 flex gap-2 overflow-x-auto pb-1"><button type="button" class="roster-department-tab shrink-0 rounded-full px-4 py-2 text-xs font-bold ${rosterDepartmentId === 'all' ? 'bg-[var(--primary)] text-white' : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)]'}" data-department="all">ทั้งหมด</button>${departmentOptions.map(name => `<button type="button" class="roster-department-tab shrink-0 rounded-full px-4 py-2 text-xs font-bold ${rosterDepartmentId === name ? 'bg-[var(--primary)] text-white' : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)]'}" data-department="${esc(name)}">${esc(name)}</button>`).join('')}</div>
    <p class="mb-3 text-xs text-[var(--muted)]">พบ ${list.length} รายชื่อ${query ? ` จากคำค้น “${esc(rosterSearch.trim())}”` : ''}</p>`

  const addBtn = (ctx.isAdmin || ctx.isCouncilAdvisor) && termIsEditable()
    ? rosterGenderTab === 'all'
      ? `<div class="mb-4 grid grid-cols-2 gap-2">${['M','W'].map(gender => `<button type="button" class="btn-add-council-member-gender py-2.5 rounded-xl border border-dashed border-[var(--primary-45)] text-[var(--primary)] text-sm font-bold hover:bg-[var(--primary-soft)]" data-gender="${gender}">＋ เพิ่มสมาชิกสภา${GENDER_LABEL[gender]}</button>`).join('')}</div>`
      : `<button type="button" id="btn-add-council-member" class="w-full py-2.5 rounded-xl border border-dashed border-[var(--primary-45)] text-[var(--primary)] text-sm font-bold mb-4 hover:bg-[var(--primary-soft)]">＋ เพิ่มสมาชิกสภา${GENDER_LABEL[rosterGenderTab]}</button>`
    : ''

  const memberCard = (m, featured = false) => `
    <div class="rounded-2xl border border-[var(--line-soft)] p-4 bg-[var(--surface)] text-center ${featured ? 'mx-auto w-full max-w-sm shadow-sm' : 'h-full'}">
      ${studentPhoto(m.students, featured ? 'w-24 h-32 mx-auto' : 'w-16 h-20 mx-auto')}
      <p class="text-sm font-bold text-[var(--ink)] truncate mt-2">${esc(m.students?.full_name ?? '—')}</p>
      <p class="text-[0.6875rem] text-[var(--muted)] truncate">${esc(m.students?.main_room ?? '')}</p>
      <p class="text-[0.6875rem] text-[var(--primary)] font-semibold truncate mt-0.5">${esc(m.council_positions?.position_name ?? '—')}</p>
      ${m.council_positions?.is_elected ? '<span class="inline-block mt-1 rounded-full bg-[var(--gold-soft)] px-2.5 py-1 text-[0.625rem] font-bold text-[var(--gold-ink)]">ประธานสภานักเรียน</span>' : m.council_positions?.position_name === 'รองประธานสภานักเรียน' ? '<span class="inline-block mt-1 rounded-full bg-[var(--primary-soft)] px-2.5 py-1 text-[0.625rem] font-bold text-[var(--primary)]">รองประธานสภานักเรียน</span>' : m.position_role ? `<span class="inline-block mt-1 rounded-full px-2 py-0.5 text-[0.625rem] font-bold ${m.position_role === 'head' ? 'bg-[var(--gold-soft)] text-[var(--gold-ink)]' : 'bg-[var(--surface-2)] text-[var(--muted)]'}">${m.position_role === 'head' ? 'หัวหน้าฝ่าย' : 'สมาชิกฝ่าย'}</span>` : ''}
      ${m.status !== 'active' ? `<span class="inline-block mt-1 px-2 py-0.5 rounded-full text-[0.625rem] font-bold ${m.status === 'designate' ? 'bg-[var(--gold-soft)] text-[var(--gold-ink)]' : 'bg-[var(--surface-2)] text-[var(--muted)]'}">${m.status === 'designate' ? 'ว่าที่สมาชิก' : 'หมดวาระ'}</span>` : ''}
      ${(ctx.isAdmin || (ctx.isChair && ctx.chairGender === m.council_positions?.gender)) ? `
        <button type="button" class="btn-toggle-can-create w-full mt-2 text-[0.625rem] font-bold py-1 rounded-[8px] border ${m.can_create_activities ? 'border-[var(--ok-soft-line)] bg-[var(--ok-soft)] text-[#106143]' : 'border-[var(--line)] text-[var(--muted)]'}" data-id="${m.id}" data-value="${m.can_create_activities ? '' : '1'}">${m.can_create_activities ? '✅ สร้างกิจกรรมได้' : '➕ ให้สิทธิ์สร้างกิจกรรม'}</button>` : ''}
      ${(m.status === 'active' && (ctx.isAdmin || (ctx.isChair && ctx.chairGender === m.council_positions?.gender))) ? `
        <button type="button" class="btn-toggle-attendance-manager w-full mt-1 text-[0.625rem] font-bold py-1 rounded-[8px] border ${m.can_manage_attendance ? 'border-[var(--ok-soft-line)] bg-[var(--ok-soft)] text-[#106143]' : 'border-[var(--line)] text-[var(--muted)]'}" data-id="${m.id}" data-value="${m.can_manage_attendance ? '' : '1'}">${m.can_manage_attendance ? '✅ รับผิดชอบเช็คชื่อ' : '➕ มอบสิทธิ์เช็คชื่อ'}</button>` : ''}
      ${(ctx.isAdmin || ctx.isCouncilAdvisor) && termIsEditable() ? `
        <div class="flex gap-1.5 mt-2 pt-2 border-t border-[var(--line-soft)]">
          <button type="button" class="btn-edit-council-member flex-1 text-[0.6875rem] font-bold py-1 rounded-[8px] border border-[var(--line)] text-[var(--ink-2)] hover:bg-[var(--surface-2)]" data-id="${m.id}">✏️ แก้ไข</button>
          ${ctx.isAdmin ? `<button type="button" class="btn-remove-council-member flex-1 text-[0.6875rem] font-bold py-1 rounded-[8px] border border-[var(--bad-soft-line)] text-[var(--bad)] hover:bg-[var(--bad-soft)]" data-id="${m.id}">🗑️ ลบ</button>` : ''}
        </div>` : ''}
    </div>`

  const presidentMembers = list.filter(member => member.council_positions?.is_elected)
  const vicePresidents = list.filter(member => member.council_positions?.position_name === 'รองประธานสภานักเรียน')
  const roleNames = { secretary: 'เลขานุการ', treasurer: 'เหรัญญิก' }
  const editableOfficerSlots = (ctx.isAdmin || ctx.isCouncilAdvisor) && termIsEditable()
  const officerSlots = [['M', 'ชาย'], ['W', 'หญิง']]
    .filter(([gender]) => rosterGenderTab === 'all' || rosterGenderTab === gender)
    .flatMap(([gender, genderLabel]) => Object.entries(roleNames).map(([roleKey, roleName]) => ({ gender, genderLabel, roleKey, roleName })))
  const officerSection = rosterDepartmentId === 'all' ? `<section class="mb-5 rounded-2xl border border-[var(--gold-soft-line)] bg-[var(--surface)] p-4 sm:p-5"><h2 class="mb-1 text-center text-base font-extrabold text-[var(--gold-ink)]">เลขานุการและเหรัญญิก</h2><p class="mb-4 text-center text-xs text-[var(--muted)]">กำหนดแยกสภาชายและหญิง รวม 4 ตำแหน่ง · สมาชิกหนึ่งคนรับได้หนึ่งตำแหน่ง</p><div class="grid grid-cols-1 gap-3 sm:grid-cols-2">${officerSlots.map(({ gender, genderLabel, roleKey, roleName }) => {
    const assignment = (ctx.officers ?? []).find(row => row.role_key === roleKey && row.gender === gender)
    const assignedMember = assignment?.membership_id ? (ctx.members ?? []).find(member =>
      Number(member.id) === Number(assignment.membership_id) && member.status === 'active') : null
    const regularMembership = assignedMember ? (ctx.members ?? []).find(member =>
      member.status === 'active' && Number(member.student_id) === Number(assignedMember.student_id)
      && member.council_positions?.gender === gender
      && !['เลขานุการ', 'เหรัญญิก'].includes(member.council_positions?.position_name)) : null
    return `<article class="rounded-xl border border-[var(--line-soft)] bg-[var(--bg-2)] p-4 text-center"><h3 class="text-sm font-extrabold text-[var(--primary)]">${roleName}สภา${genderLabel}</h3>${assignedMember ? `<div class="mt-3">${studentPhoto(assignedMember.students, 'w-16 h-20 mx-auto')}<p class="mt-2 text-sm font-bold text-[var(--ink)]">${esc(assignedMember.students?.full_name ?? 'ไม่ระบุชื่อ')}</p><p class="mt-0.5 text-xs text-[var(--muted)]">${esc(assignedMember.students?.student_code ?? '')} · ${esc(assignedMember.students?.main_room ?? 'ไม่ระบุห้อง')}</p>${regularMembership ? `<p class="mt-1 text-xs text-[var(--muted)]">สังกัด ${esc(regularMembership.council_positions?.position_name ?? 'สมาชิกสภา')}</p>` : ''}</div>` : '<p class="my-5 rounded-xl border border-dashed border-[var(--line)] p-4 text-xs text-[var(--muted)]">ยังไม่ได้กำหนดผู้ดำรงตำแหน่ง</p>'}${editableOfficerSlots ? `<div class="mt-3 flex gap-2"><button type="button" class="btn-assign-council-officer flex-1 rounded-lg border border-[var(--primary-soft-line)] bg-[var(--primary-soft)] px-3 py-2 text-xs font-bold text-[var(--primary)]" data-role="${roleKey}" data-gender="${gender}">${assignedMember ? 'เปลี่ยนผู้ดำรงตำแหน่ง' : 'เลือกผู้ดำรงตำแหน่ง'}</button>${assignedMember ? `<button type="button" class="btn-clear-council-officer rounded-lg border border-[var(--bad-soft-line)] px-3 py-2 text-xs font-bold text-[var(--bad)]" data-role="${roleKey}" data-gender="${gender}" data-name="${roleName}สภา${genderLabel}">ถอด</button>` : ''}</div>` : ''}</article>`
  }).join('')}</div></section>` : ''
  const departmentSections = (rosterDepartmentId === 'all' ? departmentOptions : departmentOptions.filter(name => name === rosterDepartmentId)).map(name => {
    const visibleMembers = list.filter(member => member.council_positions?.position_name === name)
    if (query && !visibleMembers.length) return ''
    const heads = genderMembers.filter(member => member.council_positions?.position_name === name && member.position_role === 'head')
    const teamMembers = visibleMembers.filter(member => member.position_role !== 'head')
    return `<section class="rounded-2xl border border-[var(--primary-soft-line)] bg-[var(--bg-2)] p-4 sm:p-5"><h2 class="mb-4 text-center text-base font-extrabold text-[var(--primary)]">${esc(name)}</h2><div class="mb-4"><p class="mb-2 text-center text-xs font-bold text-[var(--muted)]">หัวหน้าฝ่าย</p>${heads.length ? `<div class="flex flex-wrap justify-center gap-3">${heads.map(member => memberCard(member, true)).join('')}</div>` : '<p class="mx-auto max-w-sm rounded-xl border border-dashed border-[var(--line)] bg-[var(--surface)] p-4 text-center text-xs text-[var(--muted)]">ยังไม่ได้กำหนดหัวหน้าฝ่าย</p>'}</div>${teamMembers.length ? `<p class="mb-2 text-center text-xs font-bold text-[var(--muted)]">สมาชิกฝ่าย</p><div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">${teamMembers.map(member => memberCard(member)).join('')}</div>` : '<p class="text-center text-xs text-[var(--muted)]">ยังไม่มีสมาชิกฝ่ายเพิ่มเติม</p>'}</section>`
  }).join('')
  const ungroupedMembers = list.filter(member => !member.council_positions?.is_elected && member.council_positions?.position_name !== 'รองประธานสภานักเรียน' && !(member.council_positions?.position_name ?? '').startsWith('ฝ่าย'))
  const supportGroups = rosterDepartmentId === 'all' ? ROSTER_CATEGORIES.filter(category => ['สำนักงานสภา', 'ยังไม่ระบุฝ่าย'].includes(category.label)).map(category => {
    const members = ungroupedMembers.filter(member => category.match(member.council_positions))
    return members.length ? `<section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--bg-2)] p-4"><h2 class="mb-3 text-center text-sm font-bold text-[var(--muted)]">${category.label}</h2><div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">${members.map(member => memberCard(member)).join('')}</div></section>` : ''
  }).join('') : ''
  const presidentSection = presidentMembers.length ? `<h2 class="mb-3 text-center text-sm font-bold text-[var(--muted)]">ประธานสภานักเรียน</h2><div class="flex flex-wrap justify-center gap-3">${presidentMembers.map(member => memberCard(member, true)).join('')}</div>` : !query ? '<h2 class="mb-3 text-center text-sm font-bold text-[var(--muted)]">ประธานสภานักเรียน</h2><p class="mx-auto max-w-sm rounded-xl border border-dashed border-[var(--line)] bg-[var(--surface)] p-4 text-center text-xs text-[var(--muted)]">ยังไม่มีประธานสภานักเรียน</p>' : ''
  const viceSection = vicePresidents.length ? `<h2 class="mb-3 mt-1 text-center text-sm font-bold text-[var(--muted)]">รองประธานสภานักเรียน</h2><div class="flex flex-wrap justify-center gap-3">${vicePresidents.map(member => memberCard(member, true)).join('')}</div>` : !query ? '<h2 class="mb-3 mt-1 text-center text-sm font-bold text-[var(--muted)]">รองประธานสภานักเรียน</h2><p class="mx-auto max-w-sm rounded-xl border border-dashed border-[var(--line)] bg-[var(--surface)] p-4 text-center text-xs text-[var(--muted)]">ยังไม่มีรองประธานสภานักเรียน</p>' : ''
  const leadership = rosterDepartmentId === 'all' ? `<section class="mb-6">${presidentSection}${presidentSection && viceSection ? '<div class="mx-auto h-6 w-px bg-[var(--line)]"></div>' : ''}${viceSection}${viceSection && departmentSections ? '<div class="mx-auto h-6 w-px bg-[var(--line)]"></div>' : ''}</section>` : ''
  const selectedDepartmentContent = rosterDepartmentId === 'all'
    ? `${leadership}${officerSection}<div class="space-y-4">${departmentSections}${supportGroups}</div>`
    : departmentSections || '<p class="py-10 text-center text-xs text-[var(--muted-2)]">ไม่พบสมาชิกในฝ่ายนี้ตามตัวกรอง</p>'

  const scopeNote = ctx.isCouncilAdvisor && !ctx.isAdmin
    ? `<p class="mb-3 rounded-xl border border-[var(--primary-soft-line)] bg-[var(--primary-soft)] px-4 py-3 text-xs text-[var(--primary-dark)]">แสดงรายชื่อเฉพาะฝ่ายที่ได้รับมอบหมาย (${scopedMembers.length} รายการ) · ครูแอดมินเป็นผู้กำหนดฝ่ายในหน้า มอบสิทธิ์</p>` : ''
  return `${scopeNote}${tabs}${addBtn}${query && !list.length ? `<p class="text-xs text-[var(--muted-2)] text-center py-10">ไม่พบรายชื่อที่ตรงกับตัวกรอง</p>` : selectedDepartmentContent}`
}

// ─── เพิ่ม/แก้ไขสมาชิกสภาโดยตรง (แอดมิน/ครูที่ปรึกษาสภา) ────────────────────────────
// ใช้ตอนนำเข้าข้อมูลสภาจริงจากภายนอก (เช่น Google ชีท) หรือแก้ไขข้อมูลที่คลาดเคลื่อน
function openMemberModal({ mode, gender, member }) {
  if (!(ctx.isAdmin || ctx.isCouncilAdvisor) || !termIsEditable()) return
  document.getElementById('member-modal')?.remove()
  const positionsForGender = ctx.positions.filter(p => p.gender === gender && !['เลขานุการ', 'เหรัญญิก'].includes(p.position_name))
  let selectedStudent = mode === 'edit' ? member.students : null
  let searchTimer = null

  const modal = document.createElement('div')
  modal.id = 'member-modal'
  modal.className = 'fixed inset-0 z-[300] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4'
  modal.innerHTML = `
    <div class="bg-[var(--surface)] rounded-2xl shadow-2xl w-full max-w-md p-5 max-h-[85vh] overflow-y-auto">
      <div class="flex items-center justify-between mb-3">
        <p class="text-base font-bold text-[var(--ink)]">${mode === 'add' ? `➕ เพิ่มสมาชิกสภา${GENDER_LABEL[gender]}` : '✏️ แก้ไขสมาชิกสภา'}</p>
        <button type="button" id="btn-close-member-modal" class="text-[var(--muted)] hover:text-[var(--bad)] text-2xl leading-none flex-shrink-0">✕</button>
      </div>
      <div class="space-y-3">
        ${mode === 'add' ? `
          <div>
            <label class="block text-xs font-semibold text-[var(--muted)] mb-1">ค้นหานักเรียน (พิมพ์ชื่อหรือรหัส)</label>
            <input type="text" id="member-student-search" placeholder="พิมพ์อย่างน้อย 2 ตัวอักษร" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
            <div id="member-student-results" class="mt-1.5 space-y-1"></div>
          </div>
          <div id="member-student-selected"></div>
        ` : `
          <div class="rounded-xl bg-[var(--surface-2)] p-3">
            <p class="text-[0.6875rem] text-[var(--muted)]">นักเรียน</p>
            <p class="text-sm font-bold text-[var(--ink)]">${esc(member.students?.full_name ?? '—')} · ${esc(member.students?.student_code ?? '')}</p>
          </div>
        `}
        <div>
          <label class="block text-xs font-semibold text-[var(--muted)] mb-1">ตำแหน่ง <span class="text-[var(--bad)]">*</span></label>
          <select id="member-position-select" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]">
            <option value="">— เลือกตำแหน่ง —</option>
            ${positionsForGender.map(p => `<option value="${p.id}" ${mode === 'edit' && member.position_id === p.id ? 'selected' : ''}>${esc(p.position_name)}</option>`).join('')}
          </select>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-xs font-semibold text-[var(--muted)] mb-1">เริ่มวาระ</label>
            <input type="date" id="member-term-start" value="${mode === 'edit' ? esc(member.term_start_date ?? '') : esc(selectedCouncilTerm()?.duty_start_date || new Date().toISOString().slice(0, 10))}" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
          </div>
          ${mode === 'edit' ? `
          <div>
            <label class="block text-xs font-semibold text-[var(--muted)] mb-1">สิ้นสุดวาระ (ถ้ามี)</label>
            <input type="date" id="member-term-end" value="${esc(member.term_end_date ?? '')}" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
          </div>` : ''}
        </div>
        ${mode === 'add' ? `<div class="rounded-xl border border-[var(--line-soft)] bg-[var(--surface-2)] p-3 space-y-2">
          <p class="text-xs font-bold text-[var(--ink-2)]">ข้อมูลการแต่งตั้งแยกจากการสัมภาษณ์</p>
          <select id="member-appointment-method" class="w-full border border-[var(--line)] rounded-xl px-3 py-2 text-sm bg-[var(--surface)]"><option value="direct">แต่งตั้งโดยตรง</option><option value="external_import">นำเข้าจากบัญชีรายชื่อภายนอก</option><option value="chair_nomination">เสนอโดยประธานสภา</option></select>
          <input id="member-order-ref" placeholder="เลขที่คำสั่ง/หนังสืออ้างอิง (ถ้ามี)" class="w-full border border-[var(--line)] rounded-xl px-3 py-2 text-sm bg-[var(--surface)]" />
          <textarea id="member-reason" rows="2" placeholder="เหตุผลหรือหมายเหตุการแต่งตั้ง" class="w-full border border-[var(--line)] rounded-xl px-3 py-2 text-sm bg-[var(--surface)] resize-none"></textarea>
          <input id="member-evidence" type="url" placeholder="ลิงก์หลักฐาน (ถ้ามี)" class="w-full border border-[var(--line)] rounded-xl px-3 py-2 text-sm bg-[var(--surface)]" />
        </div>` : ''}
        <button type="button" id="btn-save-member" class="w-full py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold">บันทึก</button>
      </div>
    </div>`
  document.body.appendChild(modal)
  modal.querySelector('#btn-close-member-modal').addEventListener('click', () => modal.remove())
  modal.addEventListener('click', e => { if (e.target === modal) modal.remove() })

  const renderSelectedStudent = () => {
    const el = modal.querySelector('#member-student-selected')
    if (!el) return
    el.innerHTML = selectedStudent ? `
      <div class="flex items-center gap-2 rounded-xl bg-[var(--primary-soft)] border border-[var(--primary-soft-line)] p-2.5">
        ${studentPhoto(selectedStudent, 'w-10 h-12')}
        <div class="min-w-0 flex-1">
          <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(selectedStudent.full_name)}</p>
          <p class="text-[0.6875rem] text-[var(--muted-2)] truncate">${esc(selectedStudent.student_code)} · ${esc(selectedStudent.main_room ?? '')}</p>
        </div>
      </div>` : ''
  }

  if (mode === 'add') {
    const searchInput = modal.querySelector('#member-student-search')
    const resultsEl = modal.querySelector('#member-student-results')
    searchInput.addEventListener('input', () => {
      clearTimeout(searchTimer)
      const q = searchInput.value.trim()
      if (q.length < 2) { resultsEl.innerHTML = ''; return }
      searchTimer = setTimeout(async () => {
        const results = await searchStudentsForCouncil(q).catch(() => [])
        resultsEl.innerHTML = results.length ? results.map(s => `
          <button type="button" class="member-search-result-item w-full text-left flex items-center gap-2 rounded-xl border border-[var(--line)] p-2 hover:bg-[var(--surface-2)]" data-id="${s.id}">
            <span class="text-sm font-bold text-[var(--ink)] flex-1 truncate">${esc(s.full_name)}</span>
            <span class="text-[0.6875rem] text-[var(--muted-2)] flex-shrink-0">${esc(s.student_code)} · ${esc(s.main_room ?? '')}</span>
          </button>`).join('') : `<p class="text-xs text-[var(--muted-2)] px-1">ไม่พบนักเรียน</p>`
        resultsEl.querySelectorAll('.member-search-result-item').forEach(btn => {
          btn.addEventListener('click', () => {
            selectedStudent = results.find(s => s.id === Number(btn.dataset.id))
            resultsEl.innerHTML = ''
            searchInput.value = ''
            renderSelectedStudent()
          })
        })
      }, 300)
    })
  }

  modal.querySelector('#btn-save-member').addEventListener('click', async () => {
    const positionId = Number(modal.querySelector('#member-position-select').value)
    if (!positionId) { showToast('กรุณาเลือกตำแหน่ง', 'warning'); return }
    if (mode === 'add' && !selectedStudent) { showToast('กรุณาค้นหาและเลือกนักเรียน', 'warning'); return }
    const termStart = modal.querySelector('#member-term-start').value
    const btn = modal.querySelector('#btn-save-member')
    btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
    try {
      if (mode === 'add') {
        await addCouncilMemberManual({
          termId: selectedCouncilTermId, positionId, studentId: selectedStudent.id,
          appointmentMethod: modal.querySelector('#member-appointment-method')?.value || 'direct',
          termStartDate: termStart, orderRef: modal.querySelector('#member-order-ref')?.value.trim(),
          reason: modal.querySelector('#member-reason')?.value.trim(), evidenceUrl: modal.querySelector('#member-evidence')?.value.trim(),
          appointedByTeacherId: ctx.teacher?.id ?? null,
        })
      } else {
        const termEnd = modal.querySelector('#member-term-end').value
        await updateCouncilMember(member.id, { positionId, termStartDate: termStart, termEndDate: termEnd })
      }
      showToast('บันทึกแล้ว ✅', 'success')
      modal.remove()
      ctx.members = await getCouncilMembers(null, selectedCouncilTermId).catch(() => ctx.members)
      render()
    } catch (err) {
      showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      btn.disabled = false; btn.textContent = 'บันทึก'
    }
  })
}

// ─── คิว "รอฉันยืนยัน" — เฉพาะครูที่ปรึกษาสามัญของห้องที่มีใบสมัครค้างอยู่ ─────────────
function renderEndorseView() {
  if (ctx.role !== 'teacher' || !ctx.teacher) return ''
  if (!ctx.pendingEndorsements.length) {
    return `<div class="bg-[var(--ok-soft)] border border-[var(--ok-soft-line)] rounded-2xl p-6 text-center text-[#106143] text-sm">✅ ไม่มีใบสมัครค้างยืนยันในตอนนี้</div>`
  }

  const card = a => `
    <div class="rounded-xl border border-[var(--line-soft)] p-3 space-y-2.5 bg-[var(--surface)]" data-endorsement-card="${a.id}">
      <div class="flex items-center gap-3">
        ${studentPhoto(a.students)}
        <div class="min-w-0 flex-1">
          <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(a.students?.full_name ?? '—')}</p>
          <p class="text-xs text-[var(--muted)]">${esc(a.students?.student_code ?? '')} · ${esc(a.students?.main_room ?? '')} · สมัคร${esc(a.council_positions?.position_name ?? '—')}</p>
          ${a.gpa_general != null || a.gpa_religious != null ? `<p class="text-xs text-[var(--muted)] mt-0.5">เกรดสามัญ ${esc(a.gpa_general ?? '—')} · เกรดศาสนา ${esc(a.gpa_religious ?? '—')}</p>` : ''}
        </div>
      </div>
      ${a.motivation ? `<p class="text-xs text-[var(--ink-2)] bg-[var(--surface-2)] rounded-[10px] p-2.5">${esc(a.motivation)}</p>` : ''}
      ${a.intro_video_url ? `<a href="${esc(a.intro_video_url)}" target="_blank" rel="noopener" class="inline-block text-xs font-bold text-[var(--primary)] hover:underline">🎬 ดูวิดีโอแนะนำตัว</a>` : ''}
      <div class="flex flex-wrap gap-1.5">
        ${ctx.endorsementPhrases.map(p => `
          <button type="button" class="endorse-phrase-chip text-[0.6875rem] px-2.5 py-1 rounded-full border border-[var(--line)] bg-[var(--surface-2)] hover:bg-[var(--primary-soft)] hover:border-[var(--primary-45)] text-[var(--ink-2)] transition"
            data-target="${a.id}" data-phrase="${esc(p.phrase)}">${esc(p.phrase)}</button>`).join('')}
      </div>
      <textarea class="endorse-comment w-full border border-[var(--line)] rounded-xl px-3 py-2 text-sm resize-none" data-id="${a.id}" rows="2"
        placeholder="คอมเมนต์ถึงนักเรียนคนนี้ (เลือกจากปุ่มด้านบนแล้วแก้ไขเพิ่มได้)"></textarea>
      <div class="flex gap-2">
        <button type="button" class="btn-endorse-decline flex-1 py-2 rounded-xl border border-[var(--bad-soft-line)] text-[#8a2f22] text-xs font-bold hover:bg-[var(--bad-soft)]" data-id="${a.id}">❌ ไม่รับรอง</button>
        <button type="button" class="btn-endorse-confirm flex-1 py-2 rounded-xl bg-[var(--ok)] hover:bg-[#106143] text-white text-xs font-bold" data-id="${a.id}">✅ รับรอง</button>
      </div>
    </div>`

  return `<div class="space-y-3">${ctx.pendingEndorsements.map(card).join('')}</div>`
}

// ─── รับรองจากสภานักเรียนปัจจุบัน — เพิ่มตามที่ผู้ใช้ขอ 2026-08-16 ──────────────────────
// 2026-08-20: ผู้สมัครเลือกเองว่าอยากให้ "พี่สภา" คนไหนรับรอง คิวนี้จึงเจาะจงเฉพาะคนที่ถูก
// เลือกเท่านั้น (ใบสมัครเก่าก่อนฟีเจอร์นี้ที่ไม่ได้ระบุใครไว้ ยังเป็น pool กลางเหมือนเดิม)
const peerEndorsements = {} // { [memberId]: [...] } — undefined = ยังไม่โหลด

async function loadPeerEndorsements(gender, memberId) {
  peerEndorsements[memberId] = await getPendingPeerEndorsements(gender, memberId).catch(() => [])
  render()
}

function renderPeerEndorseView() {
  const myMember = ctx.membership[0]
  if (!myMember) return `<p class="text-sm text-[var(--muted-2)] text-center py-16">หน้านี้ใช้ได้เฉพาะสมาชิกสภานักเรียนปัจจุบันเท่านั้น</p>`
  const gender = myMember.council_positions?.gender
  if (!gender) return ''
  if (peerEndorsements[myMember.id] === undefined) { loadPeerEndorsements(gender, myMember.id); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }
  const list = peerEndorsements[myMember.id]
  if (!list.length) return `<div class="bg-[var(--ok-soft)] border border-[var(--ok-soft-line)] rounded-2xl p-6 text-center text-[var(--ok)] text-sm">✅ ไม่มีใบสมัครค้างรับรองในตอนนี้</div>`

  const card = a => `
    <div class="rounded-xl border border-[var(--line-soft)] p-3 space-y-2.5 bg-[var(--surface)]" data-peer-endorsement-card="${a.id}">
      <div class="flex items-center gap-3">
        ${studentPhoto(a.students)}
        <div class="min-w-0 flex-1">
          <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(a.students?.full_name ?? '—')}</p>
          <p class="text-xs text-[var(--muted)]">${esc(a.students?.student_code ?? '')} · ${esc(a.students?.main_room ?? '')} · สมัคร${esc(a.council_positions?.position_name ?? '—')}</p>
        </div>
        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--primary-soft)] text-[var(--primary-dark)] flex-shrink-0">ขอให้คุณรับรอง</span>
      </div>
      ${a.motivation ? `<p class="text-xs text-[var(--ink-2)] bg-[var(--surface-2)] rounded-[10px] p-2.5">${esc(a.motivation)}</p>` : ''}
      <textarea class="peer-endorse-comment w-full border border-[var(--line)] rounded-xl px-3 py-2 text-sm resize-none" data-id="${a.id}" rows="2"
        placeholder="ความเห็นถึงนักเรียนคนนี้ (ไม่บังคับ)"></textarea>
      <button type="button" class="btn-peer-endorse w-full py-2 rounded-xl bg-[var(--ok)] hover:bg-[#106143] text-white text-xs font-bold" data-id="${a.id}">✅ รับรองในนามสภานักเรียน</button>
    </div>`

  return `<div class="space-y-3">${list.map(card).join('')}</div>`
}

async function handlePeerEndorsement(applicationId) {
  const myMember = ctx.membership[0]
  if (!myMember) return
  const ta = document.querySelector(`.peer-endorse-comment[data-id="${applicationId}"]`)
  const comment = ta?.value.trim() || null
  try {
    await submitPeerEndorsement({ applicationId: Number(applicationId), memberId: myMember.id, comment })
    showToast('รับรองในนามสภานักเรียนแล้ว ✅', 'success')
    delete peerEndorsements[myMember.id]
    render()
  } catch (err) {
    showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
  }
}

async function handleEndorsement(applicationId, action) {
  const ta = document.querySelector(`.endorse-comment[data-id="${applicationId}"]`)
  const comment = ta?.value.trim() ?? ''
  if (!comment) { showToast('กรุณาใส่คอมเมนต์ก่อนยืนยัน', 'warning'); return }
  try {
    if (action === 'confirm') {
      await confirmApplicationEndorsement({ applicationId: Number(applicationId), teacherId: ctx.teacher.id, comment })
      showToast('รับรองใบสมัครแล้ว ✅', 'success')
    } else {
      await declineApplicationEndorsement({ applicationId: Number(applicationId), teacherId: ctx.teacher.id, comment })
      showToast('บันทึกผล "ไม่รับรอง" แล้ว', 'success')
    }
    await refreshPendingEndorsements()
    render()
  } catch (err) {
    showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
  }
}

// ─── กิจกรรมประจำปีของสภา — public browse + แอดมิน/ประธานสภาจัดการ+เช็คชื่อ ──────────────
const ACT_STATUS_BADGE = {
  planned: ['ยังไม่จัด', 'text-[var(--gold-ink)]', 'bg-[var(--gold-soft-line)]', 'border-[var(--gold-soft-line)]'],
  ongoing: ['กำลังดำเนินการ', 'text-[var(--primary-dark)]', 'bg-[var(--primary-soft-line)]', 'border-[var(--primary-45)]'],
  completed: ['เสร็จแล้ว', 'text-[var(--ok)]', 'bg-[var(--ok-soft)]', 'border-[var(--ok-soft-line)]'],
  cancelled: ['ยกเลิก', 'text-[var(--muted-2)]', 'bg-[var(--surface-2)]', 'border-[var(--line)]'],
}
const ACT_SUMMARY_TILES = [
  ['completed', 'เสร็จแล้ว', 'border-[var(--ok-soft-line)] bg-[var(--ok-soft)]', 'text-[var(--ok)]'],
  ['ongoing', 'กำลังดำเนินการ', 'border-[var(--primary-soft-line)] bg-[var(--primary-soft)]', 'text-[var(--primary)]'],
  ['planned', 'ยังไม่จัด', 'border-[var(--gold-soft-line)] bg-[var(--gold-soft)]', 'text-[var(--gold-ink)]'],
  ['cancelled', 'ยกเลิก', 'border-[var(--line-soft)] bg-[var(--surface-2)]', 'text-[var(--muted-2)]'],
]
const ACT_NEXT_STATUS = { planned: 'ongoing', ongoing: 'completed' }
const ACT_NEXT_LABEL = { planned: '▶️ เริ่มดำเนินการ', ongoing: '✅ ทำเครื่องหมายเสร็จแล้ว' }

async function loadActivities() {
  if (isRolePreviewActive()) return
  activities = await getCouncilActivities(electionYear, selectedCouncilTermId).catch(() => [])
  render()
}

async function loadAttendance(activityId) {
  attendanceByActivity[activityId] = await getActivityAttendance(activityId).catch(() => new Set())
  render()
}

// ─── เกียรติบัตรกิจกรรม — คำนวณสิทธิ์อัตโนมัติจากเช็คชื่อ + ให้ override รายคนได้เสมอ ───────────
function canManageActivity(a) {
  if (ctx.isAdmin || ctx.isChair || ctx.isCouncilAdvisor) return true
  return !!(a.owner_member_id && ctx.membership.some(m => m.id === a.owner_member_id))
}

function canCreateActivityCheckinQr(activity) {
  if (!activity || activity.status === 'cancelled') return false
  if (ctx.isAdmin || ctx.isCouncilAdvisor) return true
  return (ctx.isChair || ctx.isAttendanceDelegate) &&
    (!activity.gender || normalizeGender(activity.gender) === normalizeGender(ctx.attendanceManagerGender))
}

function activityQrMembers(activity) {
  const requiredIds = Array.isArray(activity?.required_student_ids) && activity.required_student_ids.length
    ? new Set(activity.required_student_ids.map(Number)) : null
  return councilDutyVisibleMembers().filter(member =>
    (!activity?.gender || normalizeGender(activity.gender) === normalizeGender(member.council_positions?.gender)) &&
    (!requiredIds || requiredIds.has(Number(member.student_id))) &&
    member.students?.is_active !== false)
}

async function loadCertTemplates() {
  certTemplates = await getCertificateTemplates().catch(() => [])
  render()
}

async function loadCertManageData(activityId) {
  const [rule, overrides, detail, issued] = await Promise.all([
    getCertificateRule(activityId).catch(() => null),
    getActivityCertificateOverrides(activityId).catch(() => []),
    getActivityAttendanceDetailed(activityId).catch(() => []),
    getCertificatesBySource('council_activity', activityId).catch(() => []),
  ])
  certRuleByActivity[activityId] = rule
  certOverridesByActivity[activityId] = overrides
  certAttendanceDetailByActivity[activityId] = detail
  certIssuedByActivity[activityId] = Object.fromEntries(issued.map(c => [c.student_id, c]))
  render()
}

// ผลลัพธ์: 'pass' | 'fail' | 'not_eligible' | 'no_rule' — override ชนะการคำนวณเสมอ
function computeCertEligibility({ rule, override, attendanceRows }) {
  if (override?.override_decision === 'pass') return 'pass'
  if (override?.override_decision === 'fail') return 'fail'
  if (!rule) return 'no_rule'
  const count = attendanceRows.length
  if (rule.min_attendance_count && count < rule.min_attendance_count) return 'not_eligible'
  if (rule.required_dates?.length) {
    const attendedDates = new Set(attendanceRows.map(r => (r.checked_in_at || '').slice(0, 10)))
    const missing = rule.required_dates.some(d => !attendedDates.has(d))
    if (missing) return 'not_eligible'
  }
  return 'pass'
}

function renderActivitiesView() {
  if (activities === null) { loadActivities(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }
  if (ylaEvents === null) loadYlaEvents()
  const canCreate = ctx.canCreateActivities
  // สมาชิกที่ได้รับมอบหมาย (ไม่ใช่แอดมิน/ประธาน) สร้างได้เอง แต่ owner_member_id ของกิจกรรมที่
  // สร้างต้องเป็นตัวเองเสมอ (RLS บังคับไว้แล้วฝั่ง DB) — ล็อกเฉพาะจุดนี้ให้ตรงกับสิทธิ์จริง
  // (ไม่โชว์ตัวเลือกที่กดแล้วจะโดน RLS ปฏิเสธ) ส่วนเพศของกิจกรรม (ชาย/หญิง/ทั้งหมด) เลือกได้
  // อิสระเหมือนแอดมิน/ประธานเสมอ — แค่ preselect เพศฝั่งตัวเองไว้เป็นค่าเริ่มต้นให้สะดวก
  // เพราะบางกิจกรรมที่สมาชิกได้รับมอบหมายจัดเป็นงานร่วมสองฝั่งจริง ไม่ควรบังคับ
  const isDelegatedCreator = canCreate && !ctx.isAdmin && !ctx.isCouncilAdvisor && !ctx.isChair
  const myMember = ctx.membership.find(m => m.status === 'active' && m.can_create_activities)
    ?? ctx.membership.find(m => m.status === 'active')
  const counts = {}
  activities.forEach(a => { counts[a.status] = (counts[a.status] ?? 0) + 1 })

  const summary = `
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
      ${ACT_SUMMARY_TILES.map(([k, label, box, num]) => `
        <div class="rounded-xl border ${box} p-3 text-center">
          <p class="text-2xl font-bold ${num}">${counts[k] ?? 0}</p>
          <p class="text-[0.6875rem] text-[var(--muted)]">${label}</p>
        </div>`).join('')}
    </div>`

  const createForm = canCreate ? `
    <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 mb-4">
      <p class="text-sm font-bold text-[var(--ink-2)] mb-3">➕ สร้างกิจกรรมใหม่</p>
      <form id="activity-form" class="space-y-2">
        <input name="title" required placeholder="ชื่อกิจกรรม" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm" />
        <textarea name="detail" rows="2" placeholder="รายละเอียด (ถ้ามี)" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm resize-none"></textarea>
        <div class="grid grid-cols-2 gap-2">
          <input name="activity_date" type="date" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm" />
          <input name="location" placeholder="สถานที่จัดกิจกรรม" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm" />
          <input name="budget" type="number" step="0.01" placeholder="งบประมาณ (บาท)" class="col-span-2 border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm" />
        </div>
        <div class="grid grid-cols-2 gap-2">
          <select name="gender" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]">
            <option value="" ${isDelegatedCreator && !myMember?.council_positions?.gender ? 'selected' : ''}>สภาชาย+หญิงร่วมกัน</option>
            <option value="M" ${isDelegatedCreator && myMember?.council_positions?.gender === 'M' ? 'selected' : ''}>สภาชายเท่านั้น</option>
            <option value="W" ${isDelegatedCreator && myMember?.council_positions?.gender === 'W' ? 'selected' : ''}>สภาหญิงเท่านั้น</option>
          </select>
          <input name="owner_text" placeholder="ฝ่าย/ผู้รับผิดชอบ (ข้อความ)" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm" />
        </div>
        ${isDelegatedCreator ? `
        <input type="hidden" name="owner_member_id" value="${myMember?.id ?? ''}" />
        <p class="text-xs text-[var(--muted-2)] bg-[var(--surface-2)] rounded-xl px-3 py-2">👤 ผู้รับผิดชอบกิจกรรมนี้คือคุณเอง (ตามสิทธิ์ที่ได้รับมอบหมาย)</p>` : `
        <div>
          <label class="block text-xs font-medium text-[var(--muted)] mb-1">ผู้รับผิดชอบกิจกรรม (สมาชิกสภา — จัดการเช็คชื่อ/เกียรติบัตรของกิจกรรมนี้ได้เอง)</label>
          <select name="owner_member_id" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]">
            <option value="">— ไม่ระบุ (แอดมิน/ครูที่ปรึกษาสภา/ประธานจัดการเท่านั้น) —</option>
            ${ctx.members.map(m => `<option value="${m.id}">${esc(m.students?.full_name ?? '—')} (${esc(m.council_positions?.position_name ?? '—')})</option>`).join('')}
          </select>
        </div>`}
        <label class="flex items-center gap-2 text-sm text-[var(--ink-2)]">
          <input type="checkbox" name="open_to_general" class="w-4 h-4" />
          เปิดให้นักเรียนทั่วไป (ไม่ใช่แค่สมาชิกสภา) เช็คชื่อเข้าร่วมได้
        </label>
        <label class="flex items-center gap-2 text-sm text-[var(--ink-2)]">
          <input type="checkbox" name="counts_for_evaluation" checked class="w-4 h-4" />
          นับกิจกรรมนี้ในเกณฑ์ % เช็คชื่อสำหรับประเมินความเป็นสมาชิกสภา
        </label>
        <!-- ตั้งใจไม่มีปุ่มแก้ไขค่านี้หลังสร้างแล้ว — กันคนที่เป็นทั้งผู้สร้าง+ผู้ถูกประเมิน
             ย้อนกลับมาปลดกิจกรรมที่ตัวเองขาดออกจากตัวหารทีหลัง ตั้งได้ครั้งเดียวตอนสร้างเท่านั้น -->
        <button type="submit" class="w-full py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold">สร้างกิจกรรม</button>
      </form>
    </div>` : ''

  const card = a => {
    const [label, fg, bg, border] = ACT_STATUS_BADGE[a.status] ?? ['—', 'text-[var(--muted)]', 'bg-[var(--bg-2)]', 'border-[var(--line)]']
    const members = ctx.members.filter(m => !a.gender || m.council_positions?.gender === a.gender)
    const attendance = attendanceByActivity[a.id]
    const manageable = canManageActivity(a)
    const canShowQr = canCreateActivityCheckinQr(a)
    const qrMembers = canShowQr ? activityQrMembers(a) : []
    const ownerName = a.council_members?.students?.full_name
    return `
      <div class="rounded-xl border border-[var(--line-soft)] p-3 space-y-2 bg-[var(--surface)]" data-activity-card="${a.id}">
        <div class="flex items-start gap-2">
          <div class="min-w-0 flex-1">
            <p class="text-sm font-bold text-[var(--ink)]">${esc(a.title)}</p>
            <p class="text-xs text-[var(--muted-2)] mt-0.5">${a.activity_date ? new Date(a.activity_date).toLocaleDateString('th-TH', { dateStyle: 'medium' }) : 'ยังไม่กำหนดวัน'} ${a.location ? '· ' + esc(a.location) : ''} ${a.gender ? '· สภา' + GENDER_LABEL[a.gender] : ''} ${a.owner_text ? '· ' + esc(a.owner_text) : ''} ${ownerName ? '· ผู้รับผิดชอบ ' + esc(ownerName) : ''}</p>
            ${a.open_to_general ? `<span class="inline-block text-[0.625rem] font-bold px-2 py-0.5 rounded-full bg-[var(--primary-soft)] text-[var(--primary)] mt-1">🙋 เปิดให้นักเรียนทั่วไปเข้าร่วม</span>` : ''}
          </div>
          <span class="flex-shrink-0 text-[0.6875rem] font-bold px-2.5 py-1 rounded-full border ${border} ${bg} ${fg}">${label}</span>
        </div>
        ${a.detail ? `<p class="text-xs text-[var(--ink-2)]">${esc(a.detail)}</p>` : ''}
        ${manageable ? `
          <details class="rounded-xl border border-[var(--line-soft)] bg-[var(--bg-2)] p-3">
            <summary class="cursor-pointer text-xs font-bold text-[var(--primary)]">✏️ แก้ไขชื่อกิจกรรม วันที่ สถานที่ และรายละเอียด</summary>
            <form class="activity-details-form grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3" data-activity-id="${a.id}">
              <input name="title" required value="${esc(a.title)}" placeholder="ชื่อกิจกรรม" class="sm:col-span-2 border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]" />
              <input name="activity_date" type="date" value="${esc(a.activity_date || '')}" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]" />
              <input name="location" value="${esc(a.location || '')}" placeholder="สถานที่จัดกิจกรรม" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]" />
              <textarea name="detail" rows="3" placeholder="รายละเอียดกิจกรรม" class="sm:col-span-2 border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] resize-y">${esc(a.detail || '')}</textarea>
              <button type="submit" class="sm:col-span-2 py-2.5 rounded-xl bg-[var(--primary)] text-white text-sm font-bold">บันทึกรายละเอียดกิจกรรม</button>
            </form>
          </details>
          <div class="flex flex-wrap gap-2 pt-1 border-t border-[var(--line-soft)]">
            <!-- เดิมจำกัดแค่ admin/chair เปลี่ยนสถานะได้ — แต่กิจกรรมที่ค้างสถานะ "planned" ตลอดไป
                 จะไม่ถูกนับใน % เช็คชื่อสำหรับประเมินเลย (นับเฉพาะ ongoing/completed) ผู้รับผิดชอบ
                 ที่ได้รับมอบหมาย (owner) จึงต้องเปลี่ยนสถานะกิจกรรมของตัวเองได้ด้วย ไม่งั้นฟีเจอร์
                 "สร้าง+เช็คชื่อได้เอง" จะใช้ไม่ได้จริงเพราะกิจกรรมไม่มีวันถูกนับผล -->
            ${manageable ? (ACT_NEXT_STATUS[a.status] ? `<button type="button" class="btn-activity-next text-xs font-bold px-3 py-1.5 rounded-[10px] border border-[var(--primary-45)] text-[var(--primary)] hover:bg-[var(--primary-soft)]" data-id="${a.id}" data-next="${ACT_NEXT_STATUS[a.status]}">${ACT_NEXT_LABEL[a.status]}</button>` : '') : ''}
            ${manageable && a.status !== 'cancelled' && a.status !== 'completed' ? `<button type="button" class="btn-activity-cancel text-xs font-bold px-3 py-1.5 rounded-[10px] border border-[var(--bad-soft-line)] text-[var(--bad)] hover:bg-[var(--bad-soft)]" data-id="${a.id}">ยกเลิก</button>` : ''}
            <button type="button" class="btn-activity-attendance text-xs font-bold px-3 py-1.5 rounded-[10px] border border-[var(--line)] text-[var(--ink-2)] hover:bg-[var(--surface-2)]" data-id="${a.id}">👥 เช็คชื่อสมาชิก</button>
            <button type="button" class="btn-activity-scan text-xs font-bold px-3 py-1.5 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white" data-id="${a.id}" data-title="${esc(a.title)}" data-open-general="${a.open_to_general ? '1' : ''}">📷 สแกน QR เช็คอิน</button>
            <button type="button" class="btn-activity-cert-manage text-xs font-bold px-3 py-1.5 rounded-[10px] border border-[var(--gold-soft-line)] text-[var(--gold-ink)] hover:bg-[var(--gold-soft)]" data-id="${a.id}">🏅 จัดการเกียรติบัตร</button>
          </div>
          <div class="activity-attendance-panel" data-panel-for="${a.id}">
            ${attendance ? `
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-2">
                ${members.map(m => {
                  const done = attendance.has(m.student_id)
                  return `<button type="button" class="btn-checkin flex items-center gap-2 text-xs rounded-[10px] border px-2.5 py-2 text-left ${done ? 'border-[var(--ok-soft-line)] bg-[var(--ok-soft)] text-[#106143]' : 'border-[var(--line)] text-[var(--ink-2)] hover:bg-[var(--surface-2)]'}" data-activity-id="${a.id}" data-student-id="${m.student_id}" ${done ? 'disabled' : ''}>
                    <span>${done ? '✅' : '➕'}</span><span class="truncate">${esc(m.students?.full_name ?? '—')}</span>
                  </button>`
                }).join('')}
                ${!members.length ? '<p class="text-xs text-[var(--muted-2)] col-span-2">ยังไม่มีสมาชิกสภาที่เกี่ยวข้อง</p>' : ''}
              </div>` : ''}
          </div>
          ${certManageActivityId === a.id ? renderCertManagePanel(a) : ''}` : ''}
        ${canShowQr ? `<button type="button" class="btn-activity-show-qr w-full rounded-[10px] bg-emerald-600 px-3 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50" data-id="${a.id}" ${qrMembers.length ? '' : 'disabled'}>▦ แสดง QR เช็คอินสมาชิก · ${qrMembers.length} คน</button>` : ''}
      </div>`
  }

  const ylaActivityCards = (ylaEvents ?? []).map(event => `<button type="button" class="btn-open-yla-from-activities w-full text-left rounded-xl border border-[var(--ok-soft-line)] bg-[var(--ok-soft)] p-3 space-y-1 transition hover:opacity-95" data-event-id="${event.id}"><p class="text-sm font-bold text-[var(--ink)]">🌱 ${esc(event.title)} <span class="text-xs font-bold text-[var(--ok)]">· YLA</span></p><p class="text-xs text-[var(--ink-2)]">${esc(ylaDateRange(event))}${event.location ? ` · ${esc(event.location)}` : ''}</p><span class="inline-block text-xs font-bold text-[var(--ok)]">เปิดรายละเอียดและผู้เข้าร่วม →</span></button>`).join('')
  const ylaSection = (ylaEvents ?? []).length ? `<section class="rounded-2xl border border-[var(--ok-soft-line)] bg-[var(--surface)] p-4 space-y-3"><div><h2 class="font-bold text-[var(--ink)]">กิจกรรม YLA</h2><p class="text-xs text-[var(--muted)] mt-1">กิจกรรมที่สร้างในเมนู YLA จะแสดงที่นี่ด้วย และใช้รายชื่อผู้เข้าร่วมชุดเดียวกัน</p></div><div class="grid grid-cols-1 lg:grid-cols-2 gap-2">${ylaActivityCards}</div></section>` : ''
  return `${summary}${createForm}${ylaEvents === null ? '<p class="text-xs text-[var(--muted)]">กำลังโหลดกิจกรรม YLA...</p>' : ylaSection}<div class="space-y-3">${activities.map(card).join('') || (!ylaSection ? '<p class="text-sm text-[var(--muted-2)] text-center py-10">ยังไม่มีกิจกรรม</p>' : '')}</div>`
}

const ELIGIBILITY_BADGE = {
  pass: ['ผ่าน', 'text-[#106143] bg-[var(--ok-soft)] border-[var(--ok-soft-line)]'],
  fail: ['ไม่ผ่าน', 'text-[#8a2f22] bg-[var(--bad-soft)] border-[var(--bad-soft-line)]'],
  not_eligible: ['ยังไม่ครบเงื่อนไข', 'text-[var(--muted)] bg-[var(--bg-2)] border-[var(--line)]'],
  no_rule: ['ยังไม่ตั้งเงื่อนไข', 'text-[var(--muted-2)] bg-[var(--bg-2)] border-[var(--line)]'],
}

// แผงจัดการเกียรติบัตรต่อกิจกรรม — เห็นเฉพาะแอดมิน/ประธาน/ครูที่ปรึกษาสภา/ผู้รับผิดชอบกิจกรรมนั้นๆ
// (canManageActivity เช็คมาก่อนแล้วตอนเรียก) — ตั้งเงื่อนไข + ดูรายชื่อพร้อมสถานะสิทธิ์คำนวณอัตโนมัติ
// + override รายคนได้ + ออกเกียรติบัตรจริง
function renderCertManagePanel(a) {
  if (certTemplates === null) loadCertTemplates()
  if (certRuleByActivity[a.id] === undefined) loadCertManageData(a.id)
  if (certTemplates === null || certRuleByActivity[a.id] === undefined) {
    return `<div class="mt-2 pt-2 border-t border-dashed border-[var(--line)]"><p class="text-xs text-[var(--muted-2)] text-center py-4">⏳ กำลังโหลด...</p></div>`
  }
  const rule = certRuleByActivity[a.id]
  const overrides = certOverridesByActivity[a.id] ?? []
  const detail = certAttendanceDetailByActivity[a.id] ?? []
  const overrideByStudent = Object.fromEntries(overrides.map(o => [o.student_id, o]))
  const issuedByStudent = certIssuedByActivity[a.id] ?? {}

  // จัดกลุ่มเช็คชื่อทั้งหมดของกิจกรรมนี้ตามนักเรียน (คนนึงอาจเช็คชื่อหลายวัน/หลายรอบ)
  const byStudent = {}
  detail.forEach(r => {
    if (!byStudent[r.student_id]) byStudent[r.student_id] = { student: r.students, rows: [] }
    byStudent[r.student_id].rows.push(r)
  })

  const ruleForm = `
    <form class="cert-rule-form space-y-2 bg-[var(--surface-2)] rounded-xl p-3" data-activity-id="${a.id}">
      <p class="text-xs font-bold text-[var(--ink-2)]">🏅 เงื่อนไขการรับเกียรติบัตร</p>
      <select name="template_id" class="w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)]">
        <option value="">— ยังไม่เลือกเทมเพลต —</option>
        ${certTemplates.map(t => `<option value="${t.id}" ${rule?.template_id === t.id ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}
      </select>
      <div class="flex items-center gap-2">
        <span class="text-xs text-[var(--muted)] flex-shrink-0">ต้องเข้าร่วมอย่างน้อย</span>
        <input type="number" min="0" name="min_attendance_count" value="${rule?.min_attendance_count ?? ''}" class="w-16 border border-[var(--line)] rounded-[10px] px-2 py-1.5 text-xs text-center bg-[var(--surface)]" />
        <span class="text-xs text-[var(--muted)]">ครั้ง</span>
      </div>
      <div>
        <label class="block text-[0.6875rem] text-[var(--muted)] mb-1">วันที่บังคับต้องเข้าร่วม (ถ้ามี บรรทัดละ 1 วัน รูปแบบ YYYY-MM-DD)</label>
        <textarea name="required_dates" rows="2" class="w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs resize-none bg-[var(--surface)]">${esc((rule?.required_dates ?? []).join('\n'))}</textarea>
      </div>
      <textarea name="notes" rows="2" placeholder="หมายเหตุเงื่อนไข (แสดงให้นักเรียนเห็น เช่น ต้องผ่านการประเมินความประพฤติด้วย)" class="w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs resize-none bg-[var(--surface)]">${esc(rule?.notes ?? '')}</textarea>
      <button type="submit" class="w-full py-2 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-xs font-bold">บันทึกเงื่อนไข</button>
    </form>`

  const studentIds = Object.keys(byStudent)
  const rows = studentIds.map(sidStr => {
    const sid = Number(sidStr)
    const { student, rows: attendanceRows } = byStudent[sid]
    const override = overrideByStudent[sid]
    const eligibility = computeCertEligibility({ rule, override, attendanceRows })
    const [label, cls] = ELIGIBILITY_BADGE[eligibility]
    const issued = issuedByStudent[sid]
    return `
      <div class="rounded-xl border border-[var(--line-soft)] p-2.5 space-y-1.5" data-cert-row="${sid}">
        <div class="flex items-center gap-2">
          ${studentPhoto(student, 'w-8 h-10')}
          <div class="min-w-0 flex-1">
            <p class="text-xs font-bold text-[var(--ink)] truncate">${esc(student?.full_name ?? '—')}</p>
            <p class="text-[0.625rem] text-[var(--muted-2)]">เข้าร่วม ${attendanceRows.length} ครั้ง</p>
          </div>
          <span class="flex-shrink-0 text-[0.625rem] font-bold px-2 py-0.5 rounded-full border ${cls}">${label}</span>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" class="btn-cert-override text-[0.625rem] font-bold px-2 py-1 rounded-[8px] border ${override?.override_decision === 'pass' ? 'border-[var(--ok-soft-line)] bg-[var(--ok-soft)] text-[#106143]' : 'border-[var(--line)] text-[var(--ink-2)]'}" data-activity-id="${a.id}" data-student-id="${sid}" data-decision="pass">✅ ผ่าน (บังคับ)</button>
          <button type="button" class="btn-cert-override text-[0.625rem] font-bold px-2 py-1 rounded-[8px] border ${override?.override_decision === 'fail' ? 'border-[var(--bad-soft-line)] bg-[var(--bad-soft)] text-[#8a2f22]' : 'border-[var(--line)] text-[var(--ink-2)]'}" data-activity-id="${a.id}" data-student-id="${sid}" data-decision="fail">❌ ไม่ผ่าน (บังคับ)</button>
          ${override?.override_decision ? `<button type="button" class="btn-cert-override text-[0.625rem] font-bold px-2 py-1 rounded-[8px] border border-[var(--line)] text-[var(--ink-2)]" data-activity-id="${a.id}" data-student-id="${sid}" data-decision="">↺ กลับเป็นอัตโนมัติ</button>` : ''}
          ${eligibility === 'pass' ? (issued
            ? `<button type="button" class="btn-cert-view text-[0.625rem] font-bold px-2 py-1 rounded-[8px] bg-[var(--gold)] hover:bg-[var(--gold-ink)] text-white" data-activity-id="${a.id}" data-student-id="${sid}">🏅 ดูเกียรติบัตร</button>`
            : `<button type="button" class="btn-cert-issue text-[0.625rem] font-bold px-2 py-1 rounded-[8px] bg-[var(--gold)] hover:bg-[var(--gold-ink)] text-white" data-activity-id="${a.id}" data-student-id="${sid}">🏅 ออกเกียรติบัตร</button>`) : ''}
        </div>
      </div>`
  }).join('')

  return `
    <div class="mt-2 pt-2 border-t border-dashed border-[var(--line)] space-y-3">
      ${ruleForm}
      <div>
        <p class="text-xs font-bold text-[var(--ink-2)] mb-1.5">รายชื่อผู้เข้าร่วม (${studentIds.length} คน)</p>
        <div class="space-y-1.5">${rows || '<p class="text-xs text-[var(--muted-2)] text-center py-3">ยังไม่มีใครเช็คชื่อเข้าร่วมกิจกรรมนี้</p>'}</div>
      </div>
    </div>`
}

// ─── ประกาศสภานักเรียน — feed+ปักหมุด+รับทราบ, โพสต์ได้เฉพาะแอดมิน/ประธานสภา ────────────────
const ANN_TYPE_BADGE = {
  info: ['แจ้งให้ทราบ', 'text-[var(--primary-dark)]', 'bg-[var(--primary-soft-line)]', 'border-[var(--primary-45)]'],
  ack: ['ต้องกดรับทราบ', 'text-[var(--gold-ink)]', 'bg-[var(--gold-soft-line)]', 'border-[var(--gold-soft-line)]'],
  urgent: ['ด่วน', 'text-[#8a2f22]', 'bg-[var(--bad-soft-line)]', 'border-[var(--bad-soft-line)]'],
}

async function loadAnnouncements() {
  if (isRolePreviewActive()) return
  announcements = await getCouncilAnnouncements().catch(() => [])
  render()
}

async function loadMyAcks() {
  if (isRolePreviewActive()) return
  myAcks = await getMyAnnouncementAcks(ctx.student.id).catch(() => new Set())
  render()
}

async function loadAnnouncementStats() {
  if (isRolePreviewActive()) return
  const [counts, totalAll, totalM, totalW] = await Promise.all([
    getAnnouncementAckCounts().catch(() => ({})),
    getTotalActiveStudentCount().catch(() => 0),
    getEligibleVoterCount('M').catch(() => 0),
    getEligibleVoterCount('W').catch(() => 0),
  ])
  annAckCounts = counts
  annAudienceSizes = { all: totalAll, M: totalM, W: totalW }
  render()
}

function renderNewsView() {
  if (announcements === null) { loadAnnouncements(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }
  if (ctx.role === 'student' && ctx.student && myAcks === null) loadMyAcks()
  if (annAckCounts === null) loadAnnouncementStats()
  // ครูที่ปรึกษาสภาโพสต์ได้ด้วย (เดิมพลาดจำกัดแค่แอดมิน/ประธาน ขัดกับสเปคข้อ 8.10 ที่ระบุ
  // "ประธาน/หัวหน้าฝ่าย/ครูที่ปรึกษาสภา/แอดมิน" — "หัวหน้าฝ่าย" ยังไม่มีแนวคิดนี้ในระบบ
  // (ไม่มีการแยกบทบาทหัวหน้าฝ่ายจากสมาชิกสภาทั่วไป) จึงยังไม่ implement ส่วนนั้น
  const canPost = ctx.isAdmin || ctx.isCouncilAdvisor || ctx.isChair

  const visible = announcements.filter(a =>
    a.audience === 'all' || a.audience === (ctx.student ? normalizeGender(ctx.student.gender) : null) ||
    (a.audience === 'candidates' && !!myCouncilCampaign) || ctx.isAdmin || ctx.isChair || ctx.isCouncilAdvisor
  )
  const filtered = annFilter === 'all' ? visible : visible.filter(a => a.type === annFilter)

  const postBtn = canPost ? `<button type="button" id="btn-open-ann-form" class="w-full py-3 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold mb-4">➕ เพิ่มประกาศ</button>` : ''

  const form = (canPost && showAnnForm) ? `
    <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 mb-4">
      <p class="text-sm font-bold text-[var(--ink-2)] mb-3">📣 ประกาศใหม่</p>
      <form id="announcement-form" class="space-y-2">
        <input name="title" required placeholder="หัวเรื่องประกาศ" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm" />
        <textarea name="body" rows="3" placeholder="รายละเอียด" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm resize-none"></textarea>
        <div class="grid grid-cols-2 gap-2">
          <select name="type" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]">
            <option value="info">แจ้งให้ทราบ</option>
            <option value="ack">ต้องกดรับทราบ</option>
            <option value="urgent">ด่วน</option>
          </select>
          <select name="audience" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]">
            <option value="all">ทุกคน</option>
            <option value="M">สภาชาย</option>
            <option value="W">สภาหญิง</option>
            <option value="candidates">ว่าที่ประธานทุกคน</option>
          </select>
        </div>
        <label class="flex items-center gap-2 text-xs text-[var(--muted)]"><input type="checkbox" name="pinned" class="rounded" /> ปักหมุดไว้บนสุด</label>
        <div class="flex gap-2 pt-1">
          <button type="button" id="btn-cancel-ann" class="flex-1 py-2.5 rounded-xl border border-[var(--line)] text-sm text-[var(--ink-2)]">ยกเลิก</button>
          <button type="submit" class="flex-1 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold">เผยแพร่ประกาศ</button>
        </div>
      </form>
    </div>` : ''

  const filters = [['all', 'ทั้งหมด'], ['urgent', 'ด่วน'], ['ack', 'ต้องรับทราบ'], ['info', 'แจ้งให้ทราบ']]
  const filterBar = `
    <div class="flex gap-2 overflow-x-auto pb-1 mb-4">
      ${filters.map(([k, label]) => `
        <button type="button" class="ann-filter-btn flex-shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold border ${annFilter === k ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--line)]'}" data-filter="${k}">${label}</button>`).join('')}
    </div>`

  if (!filtered.length) return `${postBtn}${form}${filterBar}<p class="text-sm text-[var(--muted-2)] text-center py-10">ไม่มีประกาศ</p>`

  const card = a => {
    const [label, fg, bg, border] = ANN_TYPE_BADGE[a.type] ?? ANN_TYPE_BADGE.info
    const author = a.teachers?.full_name ? esc(a.teachers.full_name) + ' (ครู)' : a.students?.full_name ? esc(a.students.full_name) + ' (ประธานสภา)' : 'ระบบ'
    const acked = myAcks?.has(a.id)
    const needsAck = a.type === 'ack' && ctx.role === 'student' && ctx.student
    const ackTotal = annAudienceSizes ? (annAudienceSizes[a.audience] ?? annAudienceSizes.all) : null
    return `
      <div class="rounded-xl border ${a.pinned ? 'border-[var(--gold-soft-line)] bg-[var(--gold-soft)]/40' : 'border-[var(--line-soft)] bg-[var(--surface)]'} p-3.5 space-y-2">
        <div class="flex items-center gap-2 flex-wrap">
          ${a.pinned ? '<span class="text-[0.6875rem] font-bold text-[var(--gold-ink)]">📌 ปักหมุด</span>' : ''}
          <span class="text-[0.6875rem] font-bold px-2 py-0.5 rounded-full border ${border} ${bg} ${fg}">${label}</span>
          ${a.audience === 'M' || a.audience === 'W' ? `<span class="text-[0.6875rem] text-[var(--muted-2)]">สภา${GENDER_LABEL[a.audience]}</span>` : a.audience === 'candidates' ? '<span class="text-[0.6875rem] text-[var(--muted-2)]">ว่าที่ประธาน</span>' : ''}
        </div>
        <p class="text-sm font-bold text-[var(--ink)]">${esc(a.title)}</p>
        ${a.body ? `<p class="text-xs text-[var(--ink-2)] whitespace-pre-line">${esc(a.body)}</p>` : ''}
        <p class="text-[0.6875rem] text-[var(--muted-2)]">${author} · ${new Date(a.created_at).toLocaleDateString('th-TH', { dateStyle: 'medium' })}</p>
        ${a.type === 'ack' ? `<p class="text-[0.6875rem] text-[var(--muted-2)]">✋ รับทราบแล้ว ${annAckCounts?.[a.id] ?? 0}${ackTotal != null ? ' จาก ' + ackTotal : ''} คน</p>` : ''}
        ${needsAck ? (acked
          ? `<p class="text-xs font-bold text-[var(--ok)] pt-1 border-t border-[var(--line-soft)]">✅ รับทราบแล้ว</p>`
          : `<button type="button" class="btn-ack-ann text-xs font-bold px-3 py-1.5 rounded-[10px] bg-[var(--gold)] hover:bg-[var(--gold-ink)] text-white" data-id="${a.id}">รับทราบ</button>`) : ''}
      </div>`
  }

  return `${postBtn}${form}${filterBar}<div class="space-y-3">${filtered.map(card).join('')}</div>`
}

// ─── ประเมินผลปฏิบัติหน้าที่ + เกียรติบัตร — ครู/แอดมินให้คะแนน (ไม่ให้ประธานประเมินตัวเอง) ──
let evalCriteria = null
let evaluations = null // { [memberId]: evaluationRow }
let evalOpenMemberId = null
let dutySummaryByMember = {}
let dailyDutyDate = new Date().toLocaleDateString('en-CA')
let dailyDutyType = 'assembly'
let dutyCalendarMonth = new Date().toLocaleDateString('en-CA').slice(0, 7)
let dutyCalendarMode = 'month'
let dutyCalendarRecords = null
let dutyCalendarActivities = null
let dutyCalendarActivityAttendance = {}
let dutyCalendarRequestId = 0
let dutyCalendarLoading = false
let dutyAttendanceDayModal = null

const localDateString = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
const dateFromKey = key => new Date(`${key}T00:00:00`)
const dateKeyFromParts = (year, month, day = 1) => `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`

function councilTermDateRange(term = selectedCouncilTerm()) {
  if (!term) return { start: dailyDutyDate, end: dailyDutyDate }
  const gregorianYear = year => Number(year) > 2400 ? Number(year) - 543 : Number(year)
  const startYear = gregorianYear(term.start_year)
  const endYear = gregorianYear(term.end_year)
  const start = term.duty_start_date || dateKeyFromParts(startYear, Number(term.start_semester) === 2 ? 11 : 5, 1)
  let end = term.duty_end_date
  if (!end) {
    if (Number(term.end_semester) === 2) {
      end = dateKeyFromParts(endYear + 1, 3, 31)
    } else {
      end = dateKeyFromParts(endYear, 10, 31)
    }
  }
  return { start, end }
}

function summarizeCouncilDutyRows(rows, countAsr = ctx?.cfg?.council_duty_asr_counts_for_evaluation === 'true') {
  const summary = {}
  for (const row of rows || []) {
    if (!countAsr && row.duty_type === 'asr') continue
    const memberId = Number(row.membership_id)
    const item = summary[memberId] ||= { total_count: 0, present_count: 0, late_count: 0, absent_count: 0, excused_count: 0 }
    item.total_count++
    if (row.status === 'present') item.present_count++
    else if (row.status === 'late') item.late_count++
    else if (row.status === 'absent') item.absent_count++
    else if (row.status === 'excused') item.excused_count++
  }
  for (const item of Object.values(summary)) {
    const denominator = item.total_count - item.excused_count
    item.duty_rate = denominator > 0 ? Math.round(((item.present_count + item.late_count) / denominator) * 1000) / 10 : null
  }
  return summary
}

async function loadDutyCalendarData() {
  dutyCalendarLoading = true
  if (!selectedCouncilTermId) {
    dutyCalendarRecords = []; dutyCalendarActivities = []; dutyCalendarLoading = false; render(); return
  }
  const requestId = ++dutyCalendarRequestId
  const { start, end } = councilTermDateRange()
  const [dutyResult, activityResult] = await Promise.allSettled([
    getCouncilDailyDutyCalendar(selectedCouncilTermId, start, end),
    getCouncilActivities(electionYear, selectedCouncilTermId),
  ])
  if (requestId !== dutyCalendarRequestId) return
  dutyCalendarRecords = dutyResult.status === 'fulfilled' ? dutyResult.value : []
  dutyCalendarActivities = activityResult.status === 'fulfilled' ? activityResult.value : []
  if (activityResult.status === 'fulfilled') {
    dutyCalendarActivityAttendance = await getCouncilActivityAttendanceForActivities(activityResult.value.map(a => a.id)).catch(() => ({}))
  } else {
    dutyCalendarActivityAttendance = {}
  }
  if (requestId !== dutyCalendarRequestId) return
  dutyCalendarLoading = false
  if (dutyResult.status === 'rejected') showToast('โหลดภาพรวมเวรไม่สำเร็จ: ' + getFriendlyErrorMessage(dutyResult.reason), 'error')
  if (activityResult.status === 'rejected') showToast('โหลดกิจกรรมไม่สำเร็จ: ' + getFriendlyErrorMessage(activityResult.reason), 'error')
  render()
}

const DECISION_LABEL = {
  pass: ['ผ่าน', 'text-[var(--ok)] bg-[var(--ok-soft)] border-[var(--ok-soft-line)]'],
  improve: ['ควรปรับปรุง', 'text-[var(--gold-ink)] bg-[var(--gold-soft)] border-[var(--gold-soft-line)]'],
  fail: ['ไม่ผ่าน', 'text-[var(--bad)] bg-[var(--bad-soft)] border-[var(--bad-soft-line)]'],
}

async function loadEvalCriteria() {
  if (isRolePreviewActive()) return
  evalCriteria = await getEvaluationCriteria().catch(() => [])
  render()
}
async function loadEvaluations() {
  if (isRolePreviewActive()) return
  const rows = await getCouncilEvaluations(electionYear, selectedCouncilTermId).catch(() => [])
  evaluations = Object.fromEntries(rows.map(r => [r.member_id, r]))
  if (ctx?.isAdmin || ctx?.isCouncilAdvisor) {
    const { start, end } = councilTermDateRange()
    const dutyRows = await getCouncilDailyDutyCalendar(selectedCouncilTermId, start, end).catch(() => [])
    dutySummaryByMember = summarizeCouncilDutyRows(dutyRows)
  } else dutySummaryByMember = {}
  render()
}

function renderDailyDutyTracker() {
  if (dutyCalendarRecords === null || dutyCalendarActivities === null) {
    if (!dutyCalendarLoading) loadDutyCalendarData()
    return '<p class="text-sm text-[var(--muted-2)] text-center py-16">กำลังโหลดปฏิทินเช็คชื่อ…</p>'
  }
  const isStaff = ctx.isAdmin || ctx.isCouncilAdvisor
  const managerGender = ctx.isChair && !isStaff ? ctx.chairGender : null
  let members = membersVisibleToCouncilAdvisor(ctx.members).filter(member => member.status === 'active')
  if (managerGender) members = members.filter(member => normalizeGender(member.council_positions?.gender) === normalizeGender(managerGender))
  const typeLabels = { assembly: 'กิจกรรมเข้าแถว', dhuhr: 'เวรช่วงละหมาดดุฮรี', asr: 'เวรช่วงละหมาดอัศรี' }
  const monthDate = dateFromKey(`${dutyCalendarMonth}-01`)
  const monthLabel = monthDate.toLocaleDateString('th-TH', { month: 'long', year: 'numeric' })
  const monthStart = localDateString(monthDate)
  const monthEnd = localDateString(new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0))
  const visibleRows = dutyCalendarRecords.filter(row => members.some(member => Number(member.id) === Number(row.membership_id)))
  const monthlyRows = visibleRows.filter(row => row.duty_date >= monthStart && row.duty_date <= monthEnd && row.duty_type === dailyDutyType)
  const activityRows = dutyCalendarActivities.filter(item => item.activity_date && item.activity_date >= monthStart && item.activity_date <= monthEnd && item.status !== 'cancelled')
  const byDate = new Map()
  for (const row of monthlyRows) byDate.set(row.duty_date, [...(byDate.get(row.duty_date) || []), row])
  const activitiesByDate = new Map()
  for (const item of activityRows) activitiesByDate.set(item.activity_date, [...(activitiesByDate.get(item.activity_date) || []), item])
  const dateButtons = []
  const firstDayOffset = (monthDate.getDay() + 6) % 7
  const daysInMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate()
  for (let i = 0; i < firstDayOffset; i++) dateButtons.push('<div aria-hidden="true"></div>')
  for (let day = 1; day <= daysInMonth; day++) {
    const dateKey = dateKeyFromParts(monthDate.getFullYear(), monthDate.getMonth() + 1, day)
    const records = byDate.get(dateKey) || []
    const dayActivities = activitiesByDate.get(dateKey) || []
    const counts = Object.fromEntries(['present','late','absent','excused'].map(status => [status, records.filter(row => row.status === status).length]))
    const isToday = dateKey === localDateString(new Date())
    dateButtons.push(`<button type="button" class="council-duty-calendar-day min-h-24 sm:min-h-28 rounded-xl border ${isToday ? 'border-[var(--primary-45)] bg-[var(--primary-soft)]' : 'border-[var(--line-soft)] bg-[var(--surface)]'} p-1.5 sm:p-2 text-left hover:border-[var(--primary-45)] hover:shadow-sm transition" data-duty-open-date="${dateKey}"><span class="flex items-center justify-between"><b class="text-xs sm:text-sm">${day}</b>${dayActivities.length ? `<span class="rounded-full bg-[var(--gold-soft)] text-[var(--gold-ink)] px-1.5 py-0.5 text-[9px] font-bold">กิจกรรม ${dayActivities.length}</span>` : ''}</span><span class="mt-1 block text-[9px] sm:text-[10px] text-[var(--muted)]">${records.length}/${members.length} เช็คชื่อ</span><span class="mt-1 flex flex-wrap gap-1">${counts.present ? `<i class="not-italic rounded bg-[var(--ok-soft)] text-[#106143] px-1 text-[9px]">ม ${counts.present}</i>` : ''}${counts.late ? `<i class="not-italic rounded bg-[var(--gold-soft)] text-[var(--gold-ink)] px-1 text-[9px]">ส ${counts.late}</i>` : ''}${counts.absent ? `<i class="not-italic rounded bg-[var(--bad-soft)] text-[var(--bad)] px-1 text-[9px]">ข ${counts.absent}</i>` : ''}${counts.excused ? `<i class="not-italic rounded bg-[var(--bg-2)] text-[var(--muted)] px-1 text-[9px]">ล ${counts.excused}</i>` : ''}</span>${dayActivities.length ? `<span class="mt-1 block truncate text-[9px] text-[var(--gold-ink)]">${esc(dayActivities[0].title)}${dayActivities.length > 1 ? ` +${dayActivities.length - 1}` : ''}</span>` : ''}</button>`)
  }
  const monthCalendar = `<div class="grid grid-cols-7 gap-1 sm:gap-2">${['จ','อ','พ','พฤ','ศ','ส','อา'].map(day => `<div class="py-1 text-center text-[10px] font-bold text-[var(--muted)]">${day}</div>`).join('')}${dateButtons.join('')}</div>`

  const range = councilTermDateRange()
  const termStartMonth = dateFromKey(range.start)
  const termEndMonth = dateFromKey(range.end)
  const termStartMonthKey = `${termStartMonth.getFullYear()}-${String(termStartMonth.getMonth() + 1).padStart(2, '0')}`
  const termEndMonthKey = `${termEndMonth.getFullYear()}-${String(termEndMonth.getMonth() + 1).padStart(2, '0')}`
  const monthCards = []
  for (let cursor = new Date(termStartMonth.getFullYear(), termStartMonth.getMonth(), 1), endMonth = new Date(termEndMonth.getFullYear(), termEndMonth.getMonth(), 1); cursor <= endMonth; cursor.setMonth(cursor.getMonth() + 1)) {
    const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}`
    const startKey = dateKeyFromParts(cursor.getFullYear(), cursor.getMonth() + 1, 1)
    const endKey = localDateString(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0))
    const dutyCount = visibleRows.filter(row => row.duty_date >= startKey && row.duty_date <= endKey).length
    const eventCount = dutyCalendarActivities.filter(item => item.activity_date >= startKey && item.activity_date <= endKey && item.status !== 'cancelled').length
    monthCards.push(`<button type="button" class="council-duty-term-month rounded-xl border border-[var(--line-soft)] p-3 text-left hover:border-[var(--primary-45)]" data-month="${key}"><b class="text-xs">${cursor.toLocaleDateString('th-TH', { month: 'long', year: 'numeric' })}</b><span class="mt-1 block text-[10px] text-[var(--muted)]">ลงผลเวร ${dutyCount} รายการ · กิจกรรม ${eventCount}</span></button>`)
  }
  const summaryByMember = summarizeCouncilDutyRows(visibleRows)
  const countableActivities = dutyCalendarActivities.filter(item => ['ongoing','completed'].includes(item.status) && item.counts_for_evaluation !== false)
  const termTable = members.map((member, index) => {
    const duty = summaryByMember[Number(member.id)] || {}
    const eligibleEvents = countableActivities.filter(item => !item.gender || normalizeGender(item.gender) === normalizeGender(member.council_positions?.gender))
    const attendedEvents = eligibleEvents.filter(item => dutyCalendarActivityAttendance[item.id]?.has(member.student_id)).length
    return `<tr class="border-t border-[var(--line-soft)]"><td class="p-2 text-center text-[var(--muted)]">${index + 1}</td><td class="p-2"><b>${esc(member.students?.full_name || '—')}</b><span class="block text-[10px] text-[var(--muted)]">${esc(member.students?.student_code || '')}</span></td><td class="p-2 text-center">${Number(duty.total_count || 0)}</td><td class="p-2 text-center text-[#106143]">${Number(duty.present_count || 0)}</td><td class="p-2 text-center text-[var(--gold-ink)]">${Number(duty.late_count || 0)}</td><td class="p-2 text-center text-[var(--bad)]">${Number(duty.absent_count || 0)}</td><td class="p-2 text-center">${duty.duty_rate == null ? '—' : `${duty.duty_rate}%`}</td><td class="p-2 text-center">${attendedEvents}/${eligibleEvents.length}</td></tr>`
  }).join('')
  const asrEvaluationLabel = ctx.cfg?.council_duty_asr_counts_for_evaluation === 'true' ? 'นับเวรอัศรี' : 'ไม่นับเวรอัศรี'
  const termOverview = `<section class="space-y-3"><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">${monthCards.join('') || '<p class="text-xs text-[var(--muted)]">ไม่พบช่วงวันที่ของวาระ</p>'}</div><div class="overflow-x-auto rounded-xl border border-[var(--line-soft)]"><table class="w-full min-w-[760px] text-xs"><thead class="bg-[var(--bg-2)]"><tr><th class="p-2">#</th><th class="p-2 text-left">สมาชิก</th><th class="p-2">เวรที่บันทึก</th><th class="p-2">มา</th><th class="p-2">สาย</th><th class="p-2">ขาด</th><th class="p-2">อัตราปฏิบัติ</th><th class="p-2">เข้าร่วมกิจกรรม</th></tr></thead><tbody>${termTable || '<tr><td colspan="8" class="p-6 text-center text-[var(--muted)]">ไม่มีสมาชิกในขอบเขตนี้</td></tr>'}</tbody></table></div><p class="text-[10px] text-[var(--muted)]">อัตราปฏิบัติเวรคำนวณจาก มา+สาย เทียบกับรายการที่ไม่ใช่ลา · ${asrEvaluationLabel} ในอัตราประเมิน · ปรับได้ที่ ตั้งค่า &gt; ทั่วไป · กิจกรรมนับเฉพาะกิจกรรมที่กำลังดำเนินการหรือเสร็จแล้วและตั้งให้นับประเมิน</p></section>`
  const typeSelect = `<label class="text-xs font-bold">ประเภทเวร<select id="council-duty-type" class="ml-2 border border-[var(--line)] rounded-lg px-2 py-1.5 bg-[var(--surface)]">${Object.entries(typeLabels).map(([key, label]) => `<option value="${key}" ${dailyDutyType === key ? 'selected' : ''}>${label}</option>`).join('')}</select></label>`
  const viewTabs = [['month','ปฏิทินรายเดือน'],['term','ภาพรวมทั้งวาระ']].map(([key,label]) => `<button type="button" class="council-duty-view px-3 py-2 rounded-lg text-xs font-bold ${dutyCalendarMode === key ? 'bg-[var(--primary)] text-white' : 'border border-[var(--line)] text-[var(--ink-2)]'}" data-view="${key}">${label}</button>`).join('')
  const monthHeader = `<div class="flex items-center justify-between gap-2"><button type="button" id="council-duty-month-prev" ${dutyCalendarMonth <= termStartMonthKey ? 'disabled' : ''} class="px-3 py-2 rounded-lg border border-[var(--line)] disabled:opacity-40" aria-label="เดือนก่อนหน้า">‹</button><h3 class="font-bold text-[var(--ink)]">${esc(monthLabel)}</h3><button type="button" id="council-duty-month-next" ${dutyCalendarMonth >= termEndMonthKey ? 'disabled' : ''} class="px-3 py-2 rounded-lg border border-[var(--line)] disabled:opacity-40" aria-label="เดือนถัดไป">›</button></div>`
  return `<div class="space-y-4"><section class="bg-[var(--surface)] border border-[var(--line-soft)] rounded-2xl p-4 md:p-6 space-y-4"><div class="flex flex-wrap items-start justify-between gap-3"><div><h2 class="text-lg font-bold">🗓️ เช็คชื่อกิจกรรมและปฏิบัติหน้าที่</h2><p class="text-xs text-[var(--muted)] mt-1">กดวันที่เพื่อเปิดหน้าจอเช็คชื่อเต็มจอ · ${members.length} สมาชิกในขอบเขตที่ดูแล</p></div><button type="button" id="council-duty-print-monthly" class="px-3 py-2 rounded-xl border border-[var(--line)] text-xs font-bold">🖨️ พิมพ์ใบรายชื่อ</button></div><div class="flex flex-wrap items-center justify-between gap-2"><div class="flex gap-2">${viewTabs}</div>${typeSelect}</div>${dutyCalendarMode === 'month' ? `<div class="space-y-3">${monthHeader}${monthCalendar}<p class="text-[10px] text-[var(--muted)]">สีสถานะ: มา · สาย · ขาด · ลา/ยกเว้น · ป้ายสีทองคือวันที่มีกิจกรรม</p></div>` : termOverview}</section></div>`
}

function councilDutyVisibleMembers() {
  const isStaff = ctx.isAdmin || ctx.isCouncilAdvisor
  const managerGender = !isStaff && (ctx.isChair || ctx.isAttendanceDelegate) ? ctx.attendanceManagerGender : null
  return membersVisibleToCouncilAdvisor(ctx.members).filter(member => member.status === 'active')
    .filter(member => !managerGender || normalizeGender(member.council_positions?.gender) === normalizeGender(managerGender))
}

function councilDutyDayVisibleMembers(current = dutyAttendanceDayModal) {
  const gender = current?.gender || 'all'
  const positionId = current?.positionId || 'all'
  return councilDutyVisibleMembers()
    .filter(member => gender === 'all' || normalizeGender(member.council_positions?.gender) === gender)
    .filter(member => positionId === 'all' || Number(member.position_id) === Number(positionId))
}

const COUNCIL_DUTY_STATUSES = [
  ['present', 'มา', 'bg-emerald-500 text-white shadow-sm'],
  ['late', 'สาย', 'bg-amber-400 text-white shadow-sm'],
  ['absent', 'ขาด', 'bg-red-500 text-white shadow-sm'],
  ['excused', 'ลา', 'bg-blue-500 text-white shadow-sm'],
]

function syncCouncilDutyDayModalFields(root) {
  if (!dutyAttendanceDayModal || !root) return
  const current = dutyAttendanceDayModal
  if (current.type.startsWith('activity:')) return
  current.notesByType[current.type] = {
    ...(current.notesByType[current.type] || {}),
    ...Object.fromEntries([...root.querySelectorAll('[data-duty-note]')].map(input => [input.dataset.dutyNote, input.value])),
  }
}

function renderCouncilAttendanceDayModal() {
  if (!dutyAttendanceDayModal) return ''
  const { date, type } = dutyAttendanceDayModal
  const allMembers = councilDutyVisibleMembers()
  const allowedGenders = [...new Set(allMembers.map(member => normalizeGender(member.council_positions?.gender)).filter(Boolean))].sort()
  const selectedGender = dutyAttendanceDayModal.gender || 'all'
  const genderFilteredMembers = allMembers.filter(member => selectedGender === 'all' || normalizeGender(member.council_positions?.gender) === selectedGender)
  const allowedPositions = [...new Map(genderFilteredMembers.map(member => [Number(member.position_id), member.council_positions]).filter(([id, position]) => id && position)).values()]
    .sort((a, b) => (a.sort_order ?? 99) - (b.sort_order ?? 99) || String(a.position_name).localeCompare(String(b.position_name), 'th'))
  const selectedPositionId = dutyAttendanceDayModal.positionId || 'all'
  const members = councilDutyDayVisibleMembers()
  const dateLabel = dateFromKey(date).toLocaleDateString('th-TH', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  const rows = dutyCalendarRecords.filter(row => row.duty_date === date && row.duty_type === type)
  const byId = new Map(rows.map(row => [Number(row.membership_id), row]))
  const statuses = dutyAttendanceDayModal.statusesByType[type] || {}
  const notes = dutyAttendanceDayModal.notesByType[type] || {}
  const activitiesToday = dutyCalendarActivities.filter(activity => activity.activity_date === date && activity.status !== 'cancelled')
  const typeLabels = { assembly: 'กิจกรรมเข้าแถว', dhuhr: 'เวรช่วงละหมาดดุฮรี', asr: 'เวรช่วงละหมาดอัศรี' }
  const selectedActivity = type.startsWith('activity:') ? activitiesToday.find(activity => Number(activity.id) === Number(type.slice(9))) : null
  const activityTabs = activitiesToday.map(activity => `<button type="button" class="council-duty-day-type rounded-lg px-3 py-2 text-xs font-bold whitespace-nowrap ${type === `activity:${activity.id}` ? 'bg-[var(--primary)] text-white' : 'border border-[var(--line)]'}" data-type="activity:${activity.id}">🎯 ${esc(activity.title)}</button>`).join('')
  const activitySection = selectedActivity ? (() => {
    const requiredStudentIds = Array.isArray(selectedActivity.required_student_ids) && selectedActivity.required_student_ids.length
      ? new Set(selectedActivity.required_student_ids.map(Number)) : null
    const eventMembers = members.filter(member => (!selectedActivity.gender || normalizeGender(selectedActivity.gender) === normalizeGender(member.council_positions?.gender))
      && (!requiredStudentIds || requiredStudentIds.has(Number(member.student_id))))
    const checked = dutyCalendarActivityAttendance[selectedActivity.id] || new Set()
    const manageable = canManageActivity(selectedActivity)
    const canShowQr = manageable || (ctx.isAttendanceDelegate && (!selectedActivity.gender || normalizeGender(selectedActivity.gender) === normalizeGender(ctx.attendanceManagerGender)))
    const checkedCount = eventMembers.filter(member => checked.has(member.student_id)).length
    const activityRows = eventMembers.map((member, index) => {
      const done = checked.has(member.student_id)
      return `<div class="flex items-center gap-2 border-t border-[var(--line-soft)] py-2"><span class="w-5 text-right text-[10px] text-[var(--muted)]">${index + 1}</span>${studentPhoto(member.students, 'w-10 h-10')}<span class="min-w-0 flex-1"><b class="block truncate text-xs">${esc(member.students?.full_name || '—')}</b><small class="text-[10px] text-[var(--muted)]">${esc(member.students?.student_code || '')} · ${esc(member.council_positions?.position_name || '')}</small></span>${manageable ? `<button type="button" class="council-day-activity-toggle rounded-lg border px-3 py-2 text-[10px] font-bold ${done ? 'border-transparent bg-emerald-500 text-white' : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]'}" data-activity-id="${selectedActivity.id}" data-student-id="${member.student_id}" data-checked="${done ? '1' : '0'}">${done ? '✓ เช็คแล้ว · ยกเลิก' : '＋ เช็คชื่อ'}</button>` : `<span class="text-[10px] ${done ? 'text-emerald-700' : 'text-[var(--muted)]'}">${done ? '✓ เช็คแล้ว' : 'ยังไม่เช็ค'}</span>`}</div>`
    }).join('')
    return `<section class="rounded-xl border border-[var(--line-soft)] p-3"><div class="flex flex-wrap items-center justify-between gap-2"><div><h3 class="font-bold text-sm">🎯 ${esc(selectedActivity.title)}</h3><p class="text-[10px] text-[var(--muted)]">${esc(selectedActivity.location || '')}${selectedActivity.owner_text ? ` · ${esc(selectedActivity.owner_text)}` : ''} · เช็คแล้ว ${checkedCount}/${eventMembers.length}</p></div>${canShowQr ? `<div class="flex flex-wrap gap-1.5"><button type="button" id="council-duty-activity-show-qr" ${eventMembers.length ? '' : 'disabled'} class="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white disabled:opacity-50">▦ แสดง QR ให้นักเรียนเช็คชื่อ</button>${manageable ? '<button type="button" id="council-duty-activity-scan" class="rounded-lg bg-slate-900 px-3 py-2 text-xs font-bold text-white">📷 สแกน QR</button>' : ''}</div>` : ''}</div><div class="mt-3">${activityRows || '<p class="py-6 text-center text-xs text-[var(--muted)]">ไม่มีสมาชิกตามตัวกรองนี้</p>'}</div></section>`
  })() : ''
  const statusButtons = member => {
    const selectedStatus = statuses[member.id] ?? byId.get(Number(member.id))?.status ?? null
    const shortLabels = { present: 'ม', late: 'ส', absent: 'ข', excused: 'ล' }
    return COUNCIL_DUTY_STATUSES.map(([key, label, activeClass]) => `<button type="button" aria-label="${label} · ${esc(member.students?.full_name || '')}" aria-pressed="${selectedStatus === key}" title="${label}" class="council-day-duty-status h-10 w-7 shrink-0 rounded-lg border p-0 text-xs font-extrabold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] sm:w-8 ${selectedStatus === key ? `${activeClass} border-transparent` : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--primary-45)]'}" data-member-id="${member.id}" data-status="${key}">${shortLabels[key]}</button>`).join('')
  }
  const memberRows = members.map((member, index) => `<div class="flex w-full min-w-0 flex-nowrap items-center gap-1 border-t border-[var(--line-soft)] py-2.5"><span class="w-[18px] shrink-0 text-right text-[10px] tabular-nums text-[var(--muted)]">${index + 1}</span>${studentPhoto(member.students, 'h-10 w-8 shrink-0')}<div class="min-w-0 flex-1"><b class="block truncate text-xs font-bold sm:text-sm">${esc(member.students?.full_name || '—')}</b><small class="block truncate text-[9px] text-[var(--muted)] sm:text-[10px]">${esc(member.students?.student_code || '')} · ${esc(member.council_positions?.position_name || '—')}</small></div><div class="flex shrink-0 items-center gap-0.5" role="group" aria-label="สถานะ ${esc(member.students?.full_name || '')}">${statusButtons(member)}</div><input data-duty-note="${member.id}" aria-label="หมายเหตุ ${esc(member.students?.full_name || '')}" maxlength="500" value="${esc(notes[member.id] ?? byId.get(Number(member.id))?.note ?? '')}" placeholder="หมายเหตุ" class="h-10 min-w-0 max-w-48 flex-1 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2 text-[10px] text-[var(--ink)] placeholder:text-[var(--muted)] sm:px-3 sm:text-xs" style="flex-basis: 4.75rem"></div>`).join('')
  const dutyTab = !type.startsWith('activity:')
  const selectedCountLabel = `${members.length} คน`
  const genderTabs = allowedGenders.map(gender => `<button type="button" class="council-duty-day-gender rounded-lg px-3 py-2 text-xs font-bold ${selectedGender === gender ? 'bg-[var(--primary)] text-white' : 'border border-[var(--line)]'}" data-gender="${gender}">${gender === 'M' ? 'ชาย' : 'หญิง'}</button>`).join('')
  const positionOptions = allowedPositions.map(position => `<option value="${position.id}" ${String(selectedPositionId) === String(position.id) ? 'selected' : ''}>${esc(position.position_name)}</option>`).join('')
  const mainSection = dutyTab ? `<section class="rounded-xl border border-[var(--line-soft)] p-3"><div class="flex flex-wrap items-center justify-between gap-2"><div><h3 class="font-bold text-sm">👥 ${typeLabels[type]}</h3><p class="text-[10px] text-[var(--muted)]">สถานะเริ่มต้นว่าง · เลือกสถานะก่อนบันทึก หรือกด “มาทุกคน” เพื่อกำหนดพร้อมกัน</p></div><div class="flex flex-wrap gap-1.5"><button type="button" id="council-duty-day-show-qr" ${members.length ? '' : 'disabled'} class="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white disabled:opacity-50">▦ แสดง QR เช็คอิน</button><button type="button" id="council-duty-day-scan" class="rounded-lg bg-slate-900 px-3 py-2 text-xs font-bold text-white">📷 สแกน QR</button>${[['present','มาทุกคน'],['absent','ขาดทุกคน']].map(([key,label]) => `<button type="button" class="council-day-duty-fill rounded-lg border border-[var(--line)] px-2.5 py-2 text-[10px] font-bold" data-status="${key}">${label}</button>`).join('')}</div></div><div class="mt-3">${memberRows || '<p class="py-8 text-center text-xs text-[var(--muted)]">ไม่มีสมาชิกตามตัวกรองนี้</p>'}</div><button type="button" id="council-duty-day-save" ${members.length ? '' : 'disabled'} class="mt-3 w-full rounded-xl bg-[var(--primary)] px-4 py-3 text-sm font-bold text-white disabled:opacity-50">💾 บันทึกผล${rows.length ? ` · บันทึกแล้ว ${rows.length} คน` : ''}</button></section>` : activitySection
  return `<div id="council-duty-day-modal" class="fixed inset-0 z-[220] flex flex-col bg-[var(--surface)] text-[var(--ink)]" role="dialog" aria-modal="true" aria-label="เช็คชื่อกิจกรรมและเวร"><header class="flex items-center gap-3 border-b border-[var(--line-soft)] px-3 sm:px-6 py-3 shrink-0"><button type="button" id="council-duty-day-close" class="rounded-xl border border-[var(--line)] px-3 py-2 text-sm font-bold">← กลับ</button><div class="min-w-0 flex-1"><h2 class="font-bold text-sm sm:text-base">เช็คชื่อรายวัน</h2><p class="text-[10px] sm:text-xs text-[var(--muted)] truncate">${esc(dateLabel)}</p></div><span class="rounded-full bg-[var(--primary-soft)] px-3 py-1.5 text-xs font-bold text-[var(--primary)]">${selectedCountLabel}</span></header><div class="flex gap-2 overflow-x-auto border-b border-[var(--line-soft)] px-3 sm:px-6 py-2 shrink-0">${Object.entries(typeLabels).map(([key,label]) => `<button type="button" class="council-duty-day-type rounded-lg px-3 py-2 text-xs font-bold whitespace-nowrap ${type === key ? 'bg-[var(--primary)] text-white' : 'border border-[var(--line)]'}" data-type="${key}">${label}</button>`).join('')}${activityTabs}</div><div class="flex flex-wrap items-center gap-2 border-b border-[var(--line-soft)] px-3 sm:px-6 py-2 shrink-0"><span class="text-[10px] font-bold text-[var(--muted)]">เพศ:</span>${genderTabs}<label class="ml-auto flex items-center gap-2 text-[10px] font-bold text-[var(--muted)]">ฝ่าย<select id="council-duty-day-position" class="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2 py-2 text-xs text-[var(--ink)]"><option value="all">ทุกฝ่าย</option>${positionOptions}</select></label></div><main class="flex-1 overflow-y-auto px-3 sm:px-6 py-4 space-y-5">${mainSection || '<div class="rounded-xl border border-dashed border-[var(--line)] p-5 text-center text-xs text-[var(--muted)]">ไม่พบกิจกรรม</div>'}</main></div>`
}

function openCouncilAttendanceDay(date) {
  const existing = document.getElementById('council-duty-day-modal')
  existing?.remove()
  const statusesByType = {}
  const notesByType = {}
  for (const type of ['assembly','dhuhr','asr']) {
    const entries = dutyCalendarRecords.filter(row => row.duty_date === date && row.duty_type === type)
    statusesByType[type] = Object.fromEntries(entries.map(row => [Number(row.membership_id), row.status]))
    notesByType[type] = Object.fromEntries(entries.map(row => [Number(row.membership_id), row.note || '']))
  }
  dutyAttendanceDayModal = { date, type: dailyDutyType, gender: 'all', positionId: 'all', statusesByType, notesByType }
  document.body.insertAdjacentHTML('beforeend', renderCouncilAttendanceDayModal())
  wireCouncilAttendanceDayModal()
}

async function openCouncilDailyDutyQr({ termId, dutyDate, dutyType, membershipIds, mode = 'duty', activityId, activityTitle, onClose }) {
  const isActivity = mode === 'activity'
  document.getElementById('council-daily-duty-qr-modal')?.remove()
  const modal = document.createElement('div')
  modal.id = 'council-daily-duty-qr-modal'
  modal.className = 'fixed inset-0 z-[260] flex items-center justify-center bg-slate-950/80 p-3 sm:p-6'
  const subtitle = isActivity
    ? `${activityTitle} · ${dutyDate ? dateFromKey(dutyDate).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}`
    : `${({ assembly: 'กิจกรรมเข้าแถว', dhuhr: 'เวรช่วงละหมาดดุฮรี', asr: 'เวรช่วงละหมาดอัศรี' })[dutyType]} · ${dateFromKey(dutyDate).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' })}`
  modal.innerHTML = `<section class="relative flex max-h-full w-full max-w-3xl flex-col items-center overflow-y-auto rounded-3xl bg-white p-4 text-center shadow-2xl sm:p-7" role="dialog" aria-modal="true" aria-label="QR เช็คอิน${isActivity ? 'กิจกรรม' : 'เวรรายวัน'}"><button type="button" data-qr-close class="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-3xl leading-none text-slate-500 shadow" aria-label="ปิด">×</button><div class="w-full shrink-0 pr-12 text-left"><h2 class="text-lg font-extrabold text-slate-900 sm:text-xl">QR เช็คอิน${isActivity ? 'กิจกรรม' : 'เวรรายวัน'}</h2><p class="mt-1 text-sm text-slate-600">${esc(subtitle)}</p><p class="mt-1 text-xs text-slate-500">สมาชิกสภาที่อยู่ในรายการที่คุณมีสิทธิ์ดูแลสามารถสแกนได้</p></div><label class="mt-3 flex w-full shrink-0 items-center justify-between gap-3 rounded-xl bg-slate-50 px-3 py-2 text-left text-xs font-bold text-slate-700">เวลานับถอยหลังต่อ QR (วินาที)<input data-qr-duration type="number" inputmode="numeric" min="10" max="600" step="10" value="90" class="w-24 rounded-lg border border-slate-200 bg-white px-2 py-2 text-center text-sm font-extrabold text-slate-900" aria-label="เวลานับถอยหลัง QR เป็นวินาที"><span class="text-[10px] font-medium text-slate-500">10–600</span></label><div class="my-4 flex min-h-0 w-full flex-1 items-center justify-center"><div class="relative flex aspect-square w-[min(72vw,62vh,560px)] max-w-full items-center justify-center rounded-2xl bg-white p-2 shadow-[0_0_0_1px_rgba(15,23,42,.08)]"><canvas data-qr-canvas class="block h-full w-full max-h-full max-w-full object-contain"></canvas><div data-qr-overlay class="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-white/95 p-5"><p data-qr-status class="text-sm font-bold text-slate-600">กำหนดเวลาแล้วกดสร้าง QR Code</p><button type="button" data-qr-renew class="mt-3 min-h-11 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-extrabold text-white shadow">สร้าง QR Code</button></div></div></div><p data-qr-countdown class="shrink-0 text-sm font-extrabold text-amber-700">ตั้งเวลาที่ต้องการก่อนเริ่ม</p><div class="mt-2 h-2 w-full max-w-xl shrink-0 overflow-hidden rounded-full bg-slate-100"><div data-qr-progress class="h-full w-full origin-left rounded-full bg-emerald-500 transition-transform duration-1000"></div></div><p class="mt-2 shrink-0 text-xs text-slate-500">ให้นักเรียนเปิดกล้องเช็กชื่อ / เช็กอินในหน้าโปรไฟล์</p></section><div data-qr-notifications class="pointer-events-none fixed right-3 top-3 z-[280] flex max-w-[min(24rem,calc(100vw-1.5rem))] flex-col gap-2 sm:right-6 sm:top-6"></div>`
  document.body.appendChild(modal)
  const notifications = modal.querySelector('[data-qr-notifications]')
  const closeButton = modal.querySelector('[data-qr-close]')
  const renewButton = modal.querySelector('[data-qr-renew]')
  const status = modal.querySelector('[data-qr-status]')
  const overlay = modal.querySelector('[data-qr-overlay]')
  const canvas = modal.querySelector('[data-qr-canvas]')
  const countdown = modal.querySelector('[data-qr-countdown]')
  const progress = modal.querySelector('[data-qr-progress]')
  const durationInput = modal.querySelector('[data-qr-duration]')
  const scansByMember = new Map()
  const sessionTokens = []
  let activeToken = null
  let expiresAt = 0
  let activeDurationSeconds = 90
  let closed = false
  let generating = false
  let timerId = null
  let pollId = null
  const notifyScan = scan => {
    const preserved = scan.result_status === 'status_preserved'
    const toast = document.createElement('div')
    toast.className = 'pointer-events-auto flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-600 px-3 py-3 text-left text-white shadow-xl animate-fade'
    const photo = scan.student_image_url
      ? `<img src="${esc(scan.student_image_url)}" alt="" class="h-11 w-11 shrink-0 rounded-xl border-2 border-white/70 object-cover">`
      : `<span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/20 text-lg font-bold">${esc((scan.student_name || '?').slice(0, 1))}</span>`
    const toastText = preserved
      ? `รับการสแกนแล้ว · คงสถานะ ${esc(scan.attendance_status || '')}`
      : `เช็คอิน${isActivity ? 'กิจกรรม' : 'เวร'}สำเร็จ`
    toast.innerHTML = `${photo}<span class="min-w-0"><b class="block truncate text-sm">${esc(scan.student_name || 'สมาชิกสภา')}</b><small class="block text-xs">${toastText}</small></span><span class="ml-auto text-lg">✓</span>`
    notifications.appendChild(toast)
    window.setTimeout(() => toast.remove(), 5000)
  }
  const createQr = async () => {
    if (closed || generating) return
    const durationSeconds = Number(durationInput.value)
    if (!Number.isInteger(durationSeconds) || durationSeconds < 10 || durationSeconds > 600) {
      status.textContent = 'กรุณากำหนดเวลาระหว่าง 10–600 วินาที'
      overlay.classList.remove('hidden')
      renewButton.classList.remove('hidden')
      renewButton.disabled = true
      return
    }
    generating = true
    renewButton.disabled = true
    renewButton.classList.add('hidden')
    overlay.classList.remove('hidden')
    status.textContent = 'กำลังสร้าง QR Code...'
    try {
      const previousToken = activeToken
      if (previousToken) await pollScans(previousToken)
      const session = isActivity
        ? await createCouncilActivityQr({ activityId, membershipIds, durationSeconds, previousToken })
        : await createCouncilDailyDutyQr({ termId, dutyDate, dutyType, membershipIds, durationSeconds, previousToken })
      if (closed) return
      if (!session?.token || !session?.expires_at) throw new Error('ระบบไม่ได้รับ QR session ที่ถูกต้อง')
      activeDurationSeconds = durationSeconds
      activeToken = session.token
      sessionTokens.push(activeToken)
      expiresAt = new Date(session.expires_at).getTime()
      if (previousToken) await pollScans(previousToken)
      await QRCode.toCanvas(canvas, `${isActivity ? 'PP5CACT' : 'PP5CDUTY'}:${activeToken}`, {
        width: 700, margin: 4, errorCorrectionLevel: 'M',
        color: { dark: '#0f172a', light: '#ffffff' },
      })
      if (closed) return
      overlay.classList.add('hidden')
      countdown.textContent = `QR พร้อมสแกน · หมดอายุใน ${activeDurationSeconds} วินาที`
      renewButton.disabled = false
      await pollScans()
    } catch (error) {
      if (!closed) {
        status.textContent = getFriendlyErrorMessage(error)
        overlay.classList.remove('hidden')
        renewButton.classList.remove('hidden')
        renewButton.disabled = false
      }
    } finally {
      generating = false
    }
  }
  const pollScans = async (token = activeToken) => {
    if (closed || !token) return
    try {
      const scans = isActivity
        ? await getCouncilActivityQrScans(token)
        : await getCouncilDailyDutyQrScans(token)
      for (const scan of scans) {
        const key = Number(scan.membership_id)
        const known = scansByMember.has(key)
        scansByMember.set(key, scan)
        if (!known) notifyScan(scan)
      }
    } catch (error) {
      if (!closed && !generating) status.textContent = getFriendlyErrorMessage(error)
    }
  }
  const close = async () => {
    if (closed) return
    closed = true
    window.clearInterval(timerId)
    window.clearInterval(pollId)
    document.removeEventListener('keydown', onKeydown)
    modal.remove()
    for (const closingToken of sessionTokens) {
      const finalScans = isActivity
        ? await getCouncilActivityQrScans(closingToken).catch(() => [])
        : await getCouncilDailyDutyQrScans(closingToken).catch(() => [])
      for (const scan of finalScans) scansByMember.set(Number(scan.membership_id), scan)
    }
    onClose?.([...scansByMember.values()])
  }
  const onKeydown = event => { if (event.key === 'Escape') close() }
  closeButton.addEventListener('click', close)
  renewButton.addEventListener('click', createQr)
  durationInput.addEventListener('input', () => {
    const seconds = Number(durationInput.value)
    const valid = Number.isInteger(seconds) && seconds >= 10 && seconds <= 600
    renewButton.disabled = !valid
    renewButton.textContent = activeToken
      ? (expiresAt && Date.now() < expiresAt ? 'ใช้เวลานี้และออก QR ใหม่' : 'ออก QR Code ใหม่')
      : 'สร้าง QR Code'
    overlay.classList.remove('hidden')
    renewButton.classList.remove('hidden')
    status.textContent = valid
      ? (activeToken ? 'ใช้เวลาที่เลือกเพื่อออก QR รอบใหม่' : 'กำหนดเวลาแล้วกดสร้าง QR Code')
      : 'กรุณากำหนดเวลาระหว่าง 10–600 วินาที'
  })
  modal.addEventListener('click', event => { if (event.target === modal) close() })
  document.addEventListener('keydown', onKeydown)
  timerId = window.setInterval(() => {
    const seconds = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000))
    if (seconds > 0) {
      countdown.textContent = `QR หมดอายุใน ${seconds} วินาที`
      progress.style.transform = `scaleX(${Math.min(1, seconds / activeDurationSeconds)})`
    } else if (expiresAt) {
      countdown.textContent = 'QR หมดอายุแล้ว'
      progress.style.transform = 'scaleX(0)'
      overlay.classList.remove('hidden')
      status.textContent = 'หมดเวลาแล้ว ออก QR Code ใหม่เพื่อเช็คอินต่อ'
      renewButton.classList.remove('hidden')
      renewButton.disabled = false
      renewButton.textContent = 'ออก QR Code ใหม่'
      expiresAt = 0
    }
  }, 500)
  pollId = window.setInterval(pollScans, 2200)
}

function wireCouncilAttendanceDayModal() {
  const root = document.getElementById('council-duty-day-modal')
  if (!root || !dutyAttendanceDayModal) return
  root.querySelector('#council-duty-day-close')?.addEventListener('click', () => { dutyAttendanceDayModal = null; root.remove() })
  root.querySelector('#council-duty-day-scan')?.addEventListener('click', () => {
    syncCouncilDutyDayModalFields(root)
    const current = dutyAttendanceDayModal
    const scanType = current.type
    const scanDate = current.date
    openCouncilCheckinScanner({
      mode: 'duty',
      activityTitle: `${dateFromKey(scanDate).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' })} · ${({ assembly: 'กิจกรรมเข้าแถว', dhuhr: 'เวรช่วงละหมาดดุฮรี', asr: 'เวรช่วงละหมาดอัศรี' })[scanType]}`,
      members: councilDutyDayVisibleMembers(),
      faceScan: { purpose: 'council_attendance', contextKind: 'council_term', contextKey: selectedCouncilTermId },
      onDutyScanned: async ({ member, status }) => {
        const membershipId = Number(member.id)
        const note = String(current.notesByType[scanType]?.[membershipId] || '').trim() || null
        await saveCouncilDailyDutyAttendance({
          termId: selectedCouncilTermId, dutyDate: scanDate, dutyType: scanType,
          entries: [{ membership_id: membershipId, status, note }],
        })
        current.statusesByType[scanType][membershipId] = status
        const existing = dutyCalendarRecords.find(row => Number(row.membership_id) === membershipId && row.duty_date === scanDate && row.duty_type === scanType)
        if (existing) { existing.status = status; existing.note = note }
        else dutyCalendarRecords.push({ membership_id: membershipId, duty_date: scanDate, duty_type: scanType, status, note })
      },
      onClose: () => {
        const modalRoot = document.getElementById('council-duty-day-modal')
        if (!modalRoot || !dutyAttendanceDayModal) return
        modalRoot.outerHTML = renderCouncilAttendanceDayModal()
        wireCouncilAttendanceDayModal()
      },
    })
  })
  root.querySelector('#council-duty-day-show-qr')?.addEventListener('click', () => {
    syncCouncilDutyDayModalFields(root)
    const current = dutyAttendanceDayModal
    openCouncilDailyDutyQr({
      termId: selectedCouncilTermId,
      dutyDate: current.date,
      dutyType: current.type,
      membershipIds: councilDutyDayVisibleMembers().map(member => Number(member.id)),
      onClose: scans => {
        for (const scan of scans) {
          const membershipId = Number(scan.membership_id)
          current.statusesByType[current.type][membershipId] = scan.attendance_status
          const existing = dutyCalendarRecords.find(row => Number(row.membership_id) === membershipId && row.duty_date === current.date && row.duty_type === current.type)
          if (existing) existing.status = scan.attendance_status
          else dutyCalendarRecords.push({ membership_id: membershipId, duty_date: current.date, duty_type: current.type, status: scan.attendance_status, note: null })
        }
        const modalRoot = document.getElementById('council-duty-day-modal')
        if (modalRoot && dutyAttendanceDayModal) {
          modalRoot.outerHTML = renderCouncilAttendanceDayModal()
          wireCouncilAttendanceDayModal()
        }
      },
    }).catch(error => showToast(getFriendlyErrorMessage(error), 'error'))
  })
  root.querySelectorAll('.council-duty-day-type').forEach(button => button.addEventListener('click', () => {
    syncCouncilDutyDayModalFields(root)
    dutyAttendanceDayModal.type = button.dataset.type
    root.outerHTML = renderCouncilAttendanceDayModal()
    wireCouncilAttendanceDayModal()
  }))
  root.querySelectorAll('.council-duty-day-gender').forEach(button => button.addEventListener('click', () => {
    syncCouncilDutyDayModalFields(root)
    dutyAttendanceDayModal.gender = button.dataset.gender
    dutyAttendanceDayModal.positionId = 'all'
    root.outerHTML = renderCouncilAttendanceDayModal()
    wireCouncilAttendanceDayModal()
  }))
  root.querySelector('#council-duty-day-position')?.addEventListener('change', event => {
    syncCouncilDutyDayModalFields(root)
    dutyAttendanceDayModal.positionId = event.target.value
    root.outerHTML = renderCouncilAttendanceDayModal()
    wireCouncilAttendanceDayModal()
  })
  root.querySelector('#council-duty-activity-scan')?.addEventListener('click', () => {
    const current = dutyAttendanceDayModal
    const activity = dutyCalendarActivities.find(item => Number(item.id) === Number(current?.type.slice(9)))
    if (!activity) return
    const requiredStudentIds = Array.isArray(activity.required_student_ids) && activity.required_student_ids.length
      ? new Set(activity.required_student_ids.map(Number)) : null
    const activityMembers = councilDutyDayVisibleMembers().filter(member => (!activity.gender || normalizeGender(activity.gender) === normalizeGender(member.council_positions?.gender))
      && (!requiredStudentIds || requiredStudentIds.has(Number(member.student_id))))
    openCouncilCheckinScanner({
      activityId: activity.id, activityTitle: activity.title, members: activityMembers,
      faceScan: { purpose: 'council_attendance', contextKind: 'council_term', contextKey: selectedCouncilTermId },
      alreadyChecked: dutyCalendarActivityAttendance[activity.id] || new Set(),
      onCheckedIn: studentId => { (dutyCalendarActivityAttendance[activity.id] ||= new Set()).add(studentId) },
      onUndo: studentId => { dutyCalendarActivityAttendance[activity.id]?.delete(studentId) },
      onClose: () => {
        const modalRoot = document.getElementById('council-duty-day-modal')
        if (!modalRoot || !dutyAttendanceDayModal) return
        modalRoot.outerHTML = renderCouncilAttendanceDayModal()
        wireCouncilAttendanceDayModal()
      },
    })
  })
  root.querySelector('#council-duty-activity-show-qr')?.addEventListener('click', () => {
    const current = dutyAttendanceDayModal
    const activity = dutyCalendarActivities.find(item => Number(item.id) === Number(current?.type.slice(9)))
    if (!activity) return
    const requiredStudentIds = Array.isArray(activity.required_student_ids) && activity.required_student_ids.length
      ? new Set(activity.required_student_ids.map(Number)) : null
    const activityMembers = councilDutyDayVisibleMembers().filter(member => (!activity.gender || normalizeGender(activity.gender) === normalizeGender(member.council_positions?.gender))
      && (!requiredStudentIds || requiredStudentIds.has(Number(member.student_id))))
    openCouncilDailyDutyQr({
      mode: 'activity', activityId: Number(activity.id), activityTitle: activity.title,
      dutyDate: activity.activity_date || current.date,
      membershipIds: activityMembers.map(member => Number(member.id)),
      onClose: scans => {
        const checked = dutyCalendarActivityAttendance[activity.id] ||= new Set()
        for (const scan of scans) if (scan.student_id) checked.add(Number(scan.student_id))
        const modalRoot = document.getElementById('council-duty-day-modal')
        if (modalRoot && dutyAttendanceDayModal) {
          modalRoot.outerHTML = renderCouncilAttendanceDayModal()
          wireCouncilAttendanceDayModal()
        }
      },
    }).catch(error => showToast(getFriendlyErrorMessage(error), 'error'))
  })
  root.querySelectorAll('.council-day-duty-status').forEach(button => button.addEventListener('click', () => {
    syncCouncilDutyDayModalFields(root)
    const { type, statusesByType } = dutyAttendanceDayModal
    statusesByType[type][button.dataset.memberId] = button.dataset.status
    root.outerHTML = renderCouncilAttendanceDayModal()
    wireCouncilAttendanceDayModal()
  }))
  root.querySelectorAll('.council-day-duty-fill').forEach(button => button.addEventListener('click', () => {
    syncCouncilDutyDayModalFields(root)
    const statuses = dutyAttendanceDayModal.statusesByType[dutyAttendanceDayModal.type]
    for (const member of councilDutyDayVisibleMembers()) statuses[member.id] = button.dataset.status
    root.outerHTML = renderCouncilAttendanceDayModal()
    wireCouncilAttendanceDayModal()
  }))
  root.querySelectorAll('.council-day-activity-toggle').forEach(button => button.addEventListener('click', async () => {
    const activityId = Number(button.dataset.activityId)
    const studentId = Number(button.dataset.studentId)
    button.disabled = true
    try {
      if (button.dataset.checked === '1') {
        await undoCheckInAttendance({ activityId, studentId })
        dutyCalendarActivityAttendance[activityId]?.delete(studentId)
      } else {
        await checkInAttendance({ activityId, studentId })
        dutyCalendarActivityAttendance[activityId]?.add(studentId)
      }
      syncCouncilDutyDayModalFields(root)
      root.outerHTML = renderCouncilAttendanceDayModal()
      wireCouncilAttendanceDayModal()
    } catch (error) {
      showToast('อัปเดตการเข้าร่วมกิจกรรมไม่สำเร็จ: ' + getFriendlyErrorMessage(error), 'error')
      button.disabled = false
    }
  }))
  root.querySelector('#council-duty-day-save')?.addEventListener('click', async buttonEvent => {
    syncCouncilDutyDayModalFields(root)
    const { type, date, statusesByType, notesByType } = dutyAttendanceDayModal
    const visibleMembershipIds = new Set(councilDutyDayVisibleMembers().map(member => Number(member.id)))
    const entries = Object.entries(statusesByType[type] || {}).filter(([membershipId, status]) => status && visibleMembershipIds.has(Number(membershipId))).map(([membershipId, status]) => ({
      membership_id: Number(membershipId), status, note: String(notesByType[type]?.[membershipId] || '').trim() || null,
    }))
    if (!entries.length) { showToast('เลือกผลการปฏิบัติอย่างน้อยหนึ่งคนก่อนบันทึก', 'warning'); return }
    const button = buttonEvent.currentTarget
    button.disabled = true; button.textContent = 'กำลังบันทึก…'
    try {
      const count = await saveCouncilDailyDutyAttendance({ termId: selectedCouncilTermId, dutyDate: date, dutyType: type, entries })
      dailyDutyDate = date
      dutyAttendanceDayModal = null
      root.remove()
      dutyCalendarRecords = null; dutyCalendarActivities = null
      await loadDutyCalendarData()
      showToast(`บันทึกผลเวรแล้ว ${count} รายการ`, 'success')
    } catch (error) {
      showToast('บันทึกผลเวรไม่สำเร็จ: ' + getFriendlyErrorMessage(error), 'error')
      button.disabled = false; button.textContent = '💾 บันทึกผล'
    }
  })
}

function printCouncilMonthlyDutyRoster() {
  const isStaff = ctx.isAdmin || ctx.isCouncilAdvisor
  const managerGender = !isStaff && (ctx.isChair || ctx.isAttendanceDelegate) ? ctx.attendanceManagerGender : null
  let members = membersVisibleToCouncilAdvisor(ctx.members).filter(member => member.status === 'active')
  if (managerGender) members = members.filter(member => normalizeGender(member.council_positions?.gender) === normalizeGender(managerGender))
  members = [...members].sort((a, b) => String(a.students?.student_code || '').localeCompare(String(b.students?.student_code || ''), 'th'))
  if (!members.length) {
    showToast('ไม่มีสมาชิกในขอบเขตนี้สำหรับพิมพ์', 'warning')
    return
  }
  const selectedDate = dateFromKey(`${dutyCalendarMonth}-01`)
  const monthLabel = Number.isNaN(selectedDate.getTime())
    ? 'เดือนที่เลือก'
    : selectedDate.toLocaleDateString('th-TH', { month: 'long', year: 'numeric' })
  const typeLabels = { assembly: 'กิจกรรมเข้าแถว', dhuhr: 'เวรช่วงละหมาดดุฮรี', asr: 'เวรช่วงละหมาดอัศรี' }
  const rows = members.map((member, index) => `<tr><td class="number">${index + 1}</td><td>${esc(member.students?.student_code || '—')}</td><td>${esc(member.students?.full_name || '—')}</td><td>${esc(member.council_positions?.position_name || '—')}</td><td class="check-cell"></td></tr>`).join('')
  openHtmlPrintOverlay(`<!doctype html><html lang="th"><head><meta charset="utf-8"><title>ใบเช็ครายชื่อเวรสภานักเรียน ${esc(monthLabel)}</title><style>
    @page{size:A4 portrait;margin:12mm}*{box-sizing:border-box}body{font-family:Tahoma,Arial,sans-serif;color:#111;font-size:12px;margin:0}h1{text-align:center;font-size:19px;margin:0 0 6px}.meta{text-align:center;margin:4px 0 14px;color:#333}table{width:100%;border-collapse:collapse}th,td{border:1px solid #555;padding:7px 6px;vertical-align:middle}th{background:#eee;text-align:center}.number{text-align:center;width:8%}.check-cell{width:18%;height:30px}thead{display:table-header-group}tr{break-inside:avoid;page-break-inside:avoid}.signature{margin-top:22px;text-align:right}@media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
    </style></head><body><h1>ใบเช็ครายชื่อการปฏิบัติหน้าที่สภานักเรียน</h1><p class="meta">${esc(monthLabel)} · ${esc(typeLabels[dailyDutyType] || 'หน้าที่สภานักเรียน')} · จำนวน ${members.length} คน</p><table><thead><tr><th>ลำดับ</th><th>รหัสนักเรียน</th><th>ชื่อ–สกุล</th><th>ตำแหน่ง</th><th>เช็ค/หมายเหตุ</th></tr></thead><tbody>${rows}</tbody></table><p class="signature">ผู้ตรวจ ............................................................</p></body></html>`)
}

// ใช้ร่วมกัน 2 จุด: หน้า "ประเมิน/เกียรติบัตร" และแท็บ "เกณฑ์และข้อความ" ของหน้าตั้งค่า
// (สเปคข้อ 8.18.3 — เกณฑ์ประเมินการปฏิบัติหน้าที่แก้ได้จากหน้าตั้งค่าด้วย ไม่ใช่แค่หน้าประเมิน)
function renderDutyCriteriaEditor() {
  const totalWeight = evalCriteria.reduce((t, c) => t + Number(c.weight), 0)
  return `
    <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 mb-4">
      <p class="text-sm font-bold text-[var(--ink-2)] mb-3">📐 เกณฑ์การประเมินการปฏิบัติหน้าที่ (รวม ${totalWeight} คะแนน)</p>
      <div class="space-y-1.5">
        ${evalCriteria.map(c => `
          <div class="flex items-center gap-2 text-xs">
            <span class="flex-1 text-[var(--ink-2)]">${esc(c.name)}</span>
            <span class="font-bold text-[var(--muted)]">${c.weight} คะแนน</span>
            <button type="button" class="btn-remove-criterion text-[var(--bad)] hover:text-[#8a2f22]" data-id="${c.id}">✕</button>
          </div>`).join('')}
      </div>
      <form id="criterion-form" class="flex gap-2 mt-3">
        <input name="name" placeholder="เพิ่มเกณฑ์ใหม่" class="flex-1 border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs" required />
        <input name="weight" type="number" min="1" placeholder="คะแนน" class="w-20 border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs" required />
        <button type="submit" class="px-3 py-2 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-xs font-bold">เพิ่ม</button>
      </form>
    </div>`
}

function renderEvalView() {
  if (evalCriteria === null) { loadEvalCriteria(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }
  if (evaluations === null) { loadEvaluations(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }

  const canEvaluate = ctx.isAdmin || ctx.role === 'teacher'
  const totalWeight = evalCriteria.reduce((t, c) => t + Number(c.weight), 0)

  const criteriaEditor = canEvaluate ? renderDutyCriteriaEditor() : ''

  const memberCard = m => {
    const ev = evaluations[m.id]
    const duty = dutySummaryByMember[m.id]
    const [decLabel, decCls] = ev?.decision ? DECISION_LABEL[ev.decision] : ['ยังไม่ประเมิน', 'text-[var(--muted-2)] bg-[var(--bg-2)] border-[var(--line)]']
    const isOwn = ctx.role === 'student' && ctx.student && m.student_id === ctx.student.id
    if (!canEvaluate && !isOwn) return ''

    const open = evalOpenMemberId === m.id
    return `
      <div class="rounded-xl border border-[var(--line-soft)] p-3 space-y-2 bg-[var(--surface)]" data-eval-card="${m.id}">
        <div class="flex items-center gap-3">
          ${studentPhoto(m.students, 'w-10 h-12')}
          <div class="min-w-0 flex-1">
            <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(m.students?.full_name ?? '—')}</p>
            <p class="text-xs text-[var(--muted)]">${esc(m.council_positions?.position_name ?? '—')}</p>
          </div>
          <div class="text-right flex-shrink-0">
            <span class="text-[0.6875rem] font-bold px-2 py-0.5 rounded-full border ${decCls}">${decLabel}</span>
            ${ev?.total_score != null ? `<p class="text-xs text-[var(--muted-2)] mt-0.5">${ev.total_score}/${ev.max_score ?? totalWeight}</p>` : ''}
          </div>
        </div>
        ${duty ? `<p class="text-[0.6875rem] text-[var(--muted)] rounded-lg bg-[var(--bg-2)] px-2.5 py-2">เวรสภาที่บันทึก ${Number(duty.total_count || 0)} ครั้ง · มาปฏิบัติ ${Number(duty.present_count || 0)} · สาย ${Number(duty.late_count || 0)} · ขาด ${Number(duty.absent_count || 0)} · อัตราปฏิบัติ ${duty.duty_rate == null ? '—' : `${duty.duty_rate}%`}</p>` : ''}
        ${canEvaluate ? `<button type="button" class="btn-toggle-eval text-xs font-bold text-[var(--primary)]" data-id="${m.id}">${open ? '▲ ซ่อนแบบประเมิน' : (ev ? '✏️ แก้ไขคะแนน' : '📝 ให้คะแนน')}</button>` : ''}
        ${canEvaluate && open ? `
          <form class="eval-score-form space-y-2 pt-2 border-t border-[var(--line-soft)]" data-member-id="${m.id}">
            ${evalCriteria.map(c => `
              <div class="flex items-center gap-2">
                <span class="flex-1 text-xs text-[var(--ink-2)]">${esc(c.name)} <span class="text-[var(--muted-2)]">(เต็ม ${c.weight})</span></span>
                <input type="number" min="0" max="${c.weight}" step="0.5" name="c_${c.id}" value="${ev?.scores?.[c.id] ?? ''}" class="w-20 border border-[var(--line)] rounded-[10px] px-2 py-1.5 text-xs text-center" />
              </div>`).join('')}
            <select name="decision" required class="w-full border border-[var(--line)] rounded-xl px-3 py-2 text-xs bg-[var(--surface)]">
              <option value="">— สรุปผล —</option>
              <option value="pass" ${ev?.decision === 'pass' ? 'selected' : ''}>ผ่าน</option>
              <option value="improve" ${ev?.decision === 'improve' ? 'selected' : ''}>ควรปรับปรุง</option>
              <option value="fail" ${ev?.decision === 'fail' ? 'selected' : ''}>ไม่ผ่าน</option>
            </select>
            <textarea name="comment" rows="2" placeholder="ความเห็นผู้ประเมิน" class="w-full border border-[var(--line)] rounded-xl px-3 py-2 text-xs resize-none">${esc(ev?.comment ?? '')}</textarea>
            <button type="submit" class="w-full py-2 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-xs font-bold">บันทึกผลประเมิน</button>
          </form>` : ''}
        ${ev?.decision === 'pass' ? (ev.certificate_issued_at
          ? `<button type="button" class="btn-view-cert text-xs font-bold px-3 py-1.5 rounded-[10px] border border-[var(--gold-soft-line)] text-[var(--gold-ink)] hover:bg-[var(--gold-soft)]" data-member-id="${m.id}">🏅 ดูเกียรติบัตร</button>`
          : (canEvaluate ? `<button type="button" class="btn-issue-cert text-xs font-bold px-3 py-1.5 rounded-[10px] bg-[var(--gold)] hover:bg-[var(--gold-ink)] text-white" data-member-id="${m.id}">🏅 ออกเกียรติบัตร</button>` : '')) : ''}
      </div>`
  }

  const relevant = ctx.members.filter(m => canEvaluate || (ctx.role === 'student' && ctx.student && m.student_id === ctx.student.id))
  const list = relevant.map(memberCard).filter(Boolean).join('')

  if (!canEvaluate && !list) return `${criteriaEditor}<p class="text-sm text-[var(--muted-2)] text-center py-10">คุณยังไม่ได้เป็นสมาชิกสภาที่มีผลประเมิน</p>`
  if (!list) return `${criteriaEditor}<p class="text-sm text-[var(--muted-2)] text-center py-10">ยังไม่มีสมาชิกสภาให้ประเมิน</p>`

  return `${criteriaEditor}<div class="space-y-3">${list}</div>`
}

function buildCertificateHtml({ member, evaluation, cfg }) {
  const name = esc(member.students?.full_name ?? '—')
  const position = esc(member.council_positions?.position_name ?? '—')
  const councilName = esc(cfg.council_name || 'ระบบสภานักเรียน')
  const no = esc(evaluation.certificate_no || '')
  const issuedAt = new Date(evaluation.certificate_issued_at || Date.now()).toLocaleDateString('th-TH', { dateStyle: 'long' })
  return `<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8">
    <title>เกียรติบัตร ${name}</title>
    <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;600;700&display=swap" rel="stylesheet">
    <style>
      * { box-sizing: border-box; }
      body { font-family: 'Sarabun', sans-serif; background: #fdfaf3; padding: 40px; }
      .cert { max-width: 900px; margin: 0 auto; border: 6px double #b5892b; padding: 50px 40px; text-align: center; background: #fffdf8; }
      .badge { width: 74px; height: 74px; border-radius: 50%; border: 2px solid #e2d4ae; background: #fdf7e9; display: grid; place-items: center; margin: 0 auto 14px; font-size: 24px; color: #8a6a1f; font-weight: 700; }
      h1 { color: #8a6a1f; font-size: 34px; margin: 6px 0 18px; }
      .name { font-size: 26px; font-weight: 700; border-bottom: 1px solid #e2d4ae; display: inline-block; padding: 0 24px 8px; margin: 10px 0 18px; }
      .sign { display: flex; justify-content: space-around; margin-top: 60px; }
      .sign div { width: 220px; border-top: 1px solid #999; padding-top: 6px; font-size: 13px; color: #555; }
      @media print { body { background: #fff; padding: 0; } .cert { border-width: 4px; } }
    </style></head>
    <body>
      <div class="cert">
        <div class="badge">🏛️</div>
        <p style="color:#6e5f65;font-size:13px;letter-spacing:1px;">${councilName}</p>
        <h1>เกียรติบัตร</h1>
        <p style="color:#4a3b41;">มอบเพื่อแสดงว่า</p>
        <p class="name">${name}</p>
        <p style="color:#1d1519;line-height:1.9;max-width:560px;margin:0 auto;">ได้ปฏิบัติหน้าที่ <b>${position}</b> ของ${councilName} ด้วยความรับผิดชอบ ทุ่มเท และเป็นแบบอย่างที่ดี จึงมอบเกียรติบัตรฉบับนี้ไว้เป็นเกียรติประวัติสืบไป</p>
        <p style="color:#90828a;font-size:12px;margin-top:16px;">ให้ไว้ ณ วันที่ ${issuedAt} ${no ? '· เลขที่ ' + no : ''}</p>
        <div class="sign">
          <div>ครูที่ปรึกษาสภานักเรียน</div>
          <div>ผู้อำนวยการโรงเรียน</div>
        </div>
      </div>
    </body></html>`
}

function openCertificatePrint(member, evaluation) {
  openHtmlPrintOverlay(buildCertificateHtml({ member, evaluation, cfg: ctx.cfg }))
}

// ─── เอกสารขออนุมัติโครงการ/กิจกรรม — อนุมัติ 3 ระดับตามแบบฟอร์มโรงเรียนจริง (2026-08-17) ──
// origin='teacher' (ครูที่ปรึกษาสภาริเริ่ม): draft → pending_dept_head → pending_director → approved
// origin='council'  (ประธานสภาริเริ่ม): draft → pending_advisor (ครูที่ปรึกษาประจำฝ่าย) →
//   pending_dept_head → pending_director → approved — ตีกลับขั้นไหนก็กลับเป็น draft เสมอ
let docs = null
let docEditingId = null // null=ไม่ได้แก้ไข, 'new'=ร่างใหม่, <id>=แก้ไขร่างเดิม
let docFormKey = 'FORM_09_1_PROJECT_PROPOSAL'
let docDetailId = null // id ของเอกสารที่กำลังเปิดดูรายละเอียดแบบเต็ม (ป๊อบอัพ)
let myAdvisorPositionIds = null // null=ยังไม่โหลด — ฝ่ายที่ตัวเอง (ถ้าเป็นครูที่ปรึกษาสภา) ดูแล

const DOC_STATUS_BADGE = {
  draft: ['ร่าง', 'text-[var(--muted)] bg-[var(--bg-2)] border-[var(--line)]'],
  pending_advisor: ['รอครูที่ปรึกษาประจำฝ่ายรับรอง', 'text-[var(--gold-ink)] bg-[var(--gold-soft-line)] border-[var(--gold-soft-line)]'],
  pending_dept_head: ['รอหัวหน้าฝ่ายกิจการนักเรียน', 'text-[var(--gold-ink)] bg-[var(--gold-soft-line)] border-[var(--gold-soft-line)]'],
  pending_director: ['รอผู้อำนวยการ', 'text-[var(--gold-ink)] bg-[var(--gold-soft-line)] border-[var(--gold-soft-line)]'],
  approved: ['อนุมัติแล้ว', 'text-[#106143] bg-[var(--ok-soft-line)] border-[var(--ok-soft-line)]'],
}
const DOC_FORM_LABEL = {
  FORM_09_ACTIVITY_APPROVAL: 'แบบ 09 ขออนุมัติจัดกิจกรรม',
  FORM_09_1_PROJECT_PROPOSAL: 'แบบ 09.1 แบบเสนอโครงการ',
}
const docFormLabel = key => DOC_FORM_LABEL[key] ?? key ?? 'เอกสารโครงการ'

async function loadDocs() {
  if (isRolePreviewActive()) return
  docs = await getCouncilDocuments(electionYear, selectedCouncilTermId).catch(() => [])
  render()
}
async function loadMyAdvisorPositions() {
  myAdvisorPositionIds = ctx.teacher ? await getAdvisorPositions(ctx.teacher.id).catch(() => []) : []
  render()
}

const parseList = text => (text || '').split('\n').map(l => l.trim()).filter(Boolean)
const parseRows = (text, numCols) => parseList(text).map(l => {
  const parts = l.split('|').map(s => s.trim())
  while (parts.length < numCols) parts.push('')
  return parts.slice(0, numCols)
})
const rowsToText = rows => (Array.isArray(rows) ? rows : []).map(r => r.join(' | ')).join('\n')
const listToText = list => (Array.isArray(list) ? list : []).join('\n')
const moneyFmt = n => Number(n || 0).toLocaleString('th-TH')
const budgetTotal = d => (d.budget_items || []).reduce((sum, r) => sum + (Number(r[1]) || 0), 0)

// ─── AI ช่วยกรอกฟอร์มเอกสารโครงการจากไฟล์เดิม (ผู้ใช้ copy prompt ไปใช้กับ ChatGPT ฯลฯ ภายนอก แล้วนำคำตอบ/ไฟล์ CSV กลับมาอัปโหลด) ───
// ชื่อคอลัมน์ตรงกับ name attribute ของ input/textarea ในฟอร์ม doc-form ทุกตัว (ยกเว้น positionId ซึ่งเป็นการตัดสินใจเชิงบริหาร ไม่ใช่เนื้อหาเอกสาร จึงไม่ให้ AI เลือกแทน)
const DOC_IMPORT_FIELDS = ['title', 'planArea', 'projectType', 'schoolStrategy', 'educationStandard', 'responsiblePersons', 'rationale', 'objectives', 'goalsQuantitative', 'goalsQualitative', 'workSteps', 'durationText', 'locationText', 'budgetItems', 'stakeholders', 'evaluationItems', 'expectedResults']

function buildDocAiPrompt() {
  return [
    'คุณคือผู้ช่วยแปลงไฟล์ใบเสนอโครงการของโรงเรียน (ไฟล์ที่แนบมาในแชทนี้) ให้เป็นข้อมูล CSV ตามสเปคที่กำหนดไว้เป๊ะๆ ด้านล่างนี้ ห้ามแต่งข้อมูลขึ้นเองถ้าไม่มีในไฟล์ต้นฉบับ — เว้นว่างไว้แทน',
    '',
    'สร้างตาราง CSV จำนวน 1 แถวข้อมูล (แถวหัวตาราง 1 แถว + แถวข้อมูล 1 แถว) โดยแถวหัวตารางต้องเป็นข้อความนี้เป๊ะๆ (ห้ามแปล ห้ามสลับลำดับ ห้ามเว้นคอลัมน์):',
    DOC_IMPORT_FIELDS.join(','),
    '',
    'ความหมายแต่ละคอลัมน์และวิธีใส่ข้อมูล:',
    '- title: ชื่อโครงการ',
    '- planArea: แผนงาน',
    '- projectType: ลักษณะโครงการ (เช่น โครงการต่อเนื่อง/โครงการใหม่)',
    '- schoolStrategy: สนองกลยุทธ์โรงเรียน',
    '- educationStandard: สนองมาตรฐานการศึกษา/ตัวชี้วัด',
    '- responsiblePersons: ผู้รับผิดชอบโครงการ — ถ้ามีหลายคน ให้ขึ้นบรรทัดใหม่ทีละคนภายในเซลล์เดียวกัน',
    '- rationale: หลักการและเหตุผล',
    '- objectives: วัตถุประสงค์ — ขึ้นบรรทัดใหม่ทีละข้อภายในเซลล์เดียวกัน',
    '- goalsQuantitative: เป้าหมายเชิงปริมาณ — ขึ้นบรรทัดใหม่ทีละข้อ',
    '- goalsQualitative: เป้าหมายเชิงคุณภาพ — ขึ้นบรรทัดใหม่ทีละข้อ',
    '- workSteps: วิธีดำเนินงาน — แต่ละขั้นตอนขึ้นบรรทัดใหม่ 1 บรรทัดต่อ 1 ขั้นตอน แต่ละบรรทัดคั่น 4 ค่าด้วย " | " ตามลำดับ: ขั้นตอน/กิจกรรม | ระยะเวลา | งบประมาณ | ผู้รับผิดชอบ',
    '- durationText: ระยะเวลาดำเนินการโครงการโดยรวม',
    '- locationText: สถานที่ดำเนินงาน',
    '- budgetItems: งบประมาณ — แต่ละบรรทัดคั่นด้วย " | " ตามลำดับ: รายการ | จำนวนเงิน (ตัวเลขล้วน ห้ามมีคอมมาคั่นหลักหรือคำว่า "บาท")',
    '- stakeholders: หน่วยงาน/ผู้เกี่ยวข้อง — แต่ละบรรทัดคั่นด้วย " | " ตามลำดับ: หน่วยงาน/บุคคล | จำนวน (คน)',
    '- evaluationItems: การประเมินผลความสำเร็จ — แต่ละบรรทัดคั่นด้วย " | " ตามลำดับ: เป้าหมาย | ตัวบ่งชี้ความสำเร็จ | วิธีวัดและประเมินผล | เครื่องมือวัด',
    '- expectedResults: ผลที่คาดว่าจะได้รับ — ขึ้นบรรทัดใหม่ทีละข้อ',
    '',
    'กฎสำคัญที่ต้องทำตามเป๊ะๆ:',
    '1. คอลัมน์ไหนมีการขึ้นบรรทัดใหม่ภายในเซลล์ ต้องครอบข้อความทั้งเซลล์ด้วยเครื่องหมายคำพูด " " เสมอ (มาตรฐาน CSV)',
    '2. มีข้อมูลแค่ 1 แถวข้อมูลเท่านั้น (1 โครงการต่อ 1 ไฟล์)',
    '3. ถ้าหาข้อมูลคอลัมน์ไหนไม่เจอในไฟล์ต้นฉบับ ให้เว้นว่างไว้ ห้ามเดาขึ้นมาเอง',
    '4. ตอบกลับเฉพาะเนื้อหา CSV เท่านั้น ห้ามมีคำอธิบายอื่นปนอยู่ในคำตอบ ให้ครอบคำตอบทั้งหมดด้วย code block รูปแบบนี้: ```csv (เนื้อหา CSV) ```',
  ].join('\n')
}

function stripDocCodeFence(text) {
  let t = (text ?? '').trim()
  if (t.startsWith('```')) t = t.replace(/^```[a-zA-Z]*\n?/, '').replace(/```\s*$/, '').trim()
  return t
}

// parser CSV แบบ RFC4180 เบาๆ — รองรับเซลล์ที่ครอบด้วย " " และมีขึ้นบรรทัดใหม่/comma อยู่ข้างในได้ (จำเป็นเพราะฟิลด์รายการ/ตารางของฟอร์มนี้เก็บเป็นข้อความหลายบรรทัดในเซลล์เดียว)
function parseCsvGeneric(text) {
  const rows = []
  let row = [], field = '', inQuotes = false
  const s = text.replace(/\r\n/g, '\n')
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (inQuotes) {
      if (c === '"') { if (s[i + 1] === '"') { field += '"'; i++ } else inQuotes = false }
      else field += c
    } else {
      if (c === '"') inQuotes = true
      else if (c === ',') { row.push(field); field = '' }
      else if (c === '\n') { row.push(field); rows.push(row); row = []; field = '' }
      else field += c
    }
  }
  row.push(field)
  rows.push(row)
  return rows.filter(r => r.some(c => c.trim() !== ''))
}

// รับได้ทั้ง CSV (ตามพรอมต์หลัก) และ JSON object เผื่อ AI ตอบมาเป็น JSON แทน — คืน object { fieldName: text } พร้อมใส่ลงฟอร์มตรงๆ ได้เลย
function parseDocAIResponse(rawText) {
  const text = stripDocCodeFence(rawText)
  if (text.startsWith('{')) {
    const obj = JSON.parse(text)
    const fields = {}
    for (const key of DOC_IMPORT_FIELDS) {
      if (!(key in obj)) continue
      const v = obj[key]
      fields[key] = Array.isArray(v) ? v.map(item => Array.isArray(item) ? item.join(' | ') : String(item ?? '')).join('\n') : String(v ?? '')
    }
    return fields
  }
  const rows = parseCsvGeneric(text)
  if (rows.length < 2) throw new Error('ไม่พบข้อมูล — ต้องมีทั้งแถวหัวตารางและแถวข้อมูล')
  const header = rows[0].map(h => h.trim())
  const data = rows[1]
  const fields = {}
  header.forEach((h, i) => { if (DOC_IMPORT_FIELDS.includes(h)) fields[h] = (data[i] ?? '').trim() })
  return fields
}

// เติมค่าลงฟอร์ม doc-form ที่เปิดอยู่ตรงๆ (ไม่ผ่าน re-render เพื่อไม่ให้ค่าที่ผู้ใช้พิมพ์ไปแล้วหายระหว่างนำเข้า) — คืนจำนวนช่องที่เติมสำเร็จ
function applyDocImportFields(fields) {
  const form = document.getElementById('doc-form')
  if (!form) return 0
  let filled = 0
  for (const key of DOC_IMPORT_FIELDS) {
    if (fields[key] === undefined) continue
    const el = form.elements[key]
    if (!el) continue
    el.value = fields[key]
    filled++
  }
  return filled
}

function openDocAiImportModal() {
  document.getElementById('doc-ai-import-modal')?.remove()
  const modal = document.createElement('div')
  modal.id = 'doc-ai-import-modal'
  modal.className = 'fixed inset-0 z-[300] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4'
  modal.innerHTML = `
    <div class="bg-[var(--surface)] rounded-2xl shadow-2xl w-full max-w-lg p-5 max-h-[85vh] overflow-y-auto">
      <div class="flex items-center justify-between mb-3">
        <p class="text-base font-bold text-[var(--ink)]">🤖 ใช้ AI ช่วยกรอกจากไฟล์ใบโครงการเดิม</p>
        <button type="button" id="btn-close-doc-ai-import" class="text-[var(--muted)] hover:text-[var(--bad)] text-2xl leading-none flex-shrink-0">✕</button>
      </div>
      <ol class="text-xs text-[var(--muted-2)] list-decimal list-inside space-y-1 mb-3">
        <li>กด “⚡ สร้าง Prompt” แล้วจึงคัดลอกคำสั่ง</li>
        <li>วางในแชท ChatGPT (หรือ AI อื่น) พร้อมแนบไฟล์ใบโครงการเดิม (Word/PDF/รูปถ่าย)</li>
        <li>คัดลอกคำตอบที่ได้ (หรือดาวน์โหลดไฟล์ CSV ถ้า AI สร้างไฟล์ให้) แล้วนำกลับมาวาง/อัปโหลดด้านล่างนี้</li>
      </ol>
      <div class="flex gap-2 mb-3"><button type="button" id="btn-doc-ai-generate-prompt" class="flex-1 py-2.5 rounded-xl bg-[var(--primary)] text-white font-bold text-xs">⚡ สร้าง Prompt</button><button type="button" hidden disabled aria-disabled="true" id="btn-doc-ai-copy-prompt" class="flex-1 py-2.5 rounded-xl border border-[var(--primary-45)] text-[var(--primary)] hover:bg-[var(--primary-soft)] font-bold text-xs disabled:opacity-40">📋 คัดลอกคำสั่งสำหรับ AI</button></div>
      <textarea id="doc-ai-prompt" readonly rows="9" placeholder="กด ⚡ สร้าง Prompt ก่อนคัดลอก" class="w-full border border-[var(--line)] rounded-xl px-3 py-2 text-xs font-mono resize-y bg-[var(--surface)] text-[var(--ink)] mb-3"></textarea>
      <div class="space-y-3 pt-2 border-t border-[var(--line-soft)]">
        <div>
          <label class="text-xs font-semibold text-[var(--muted)] mb-1 block">อัปโหลดไฟล์ CSV ที่ได้จาก AI</label>
          <input type="file" id="doc-ai-csv-file" accept=".csv,text/csv" class="w-full text-xs border border-[var(--line)] rounded-xl px-3 py-2 bg-[var(--surface)] text-[var(--ink)]" />
        </div>
        <div>
          <label class="text-xs font-semibold text-[var(--muted)] mb-1 block">หรือวางคำตอบที่ AI ตอบกลับมาตรงนี้</label>
          <textarea id="doc-ai-paste" rows="5" placeholder="วางคำตอบ CSV จาก AI ที่นี่" class="w-full border border-[var(--line)] rounded-xl px-3 py-2 text-xs font-mono resize-none bg-[var(--surface)] text-[var(--ink)]"></textarea>
          <button type="button" id="btn-doc-ai-import" class="w-full mt-2 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white font-bold text-xs">นำเข้าข้อมูลนี้ลงในฟอร์ม</button>
        </div>
      </div>
    </div>`
  document.body.appendChild(modal)
  modal.querySelector('#btn-close-doc-ai-import').addEventListener('click', () => modal.remove())
  modal.addEventListener('click', e => { if (e.target === modal) modal.remove() })

  const docPrompt = modal.querySelector('#doc-ai-prompt')
  const docPromptGate = createAIPromptCopyGate({ copyButton: modal.querySelector('#btn-doc-ai-copy-prompt') })
  modal.querySelector('#btn-doc-ai-generate-prompt').addEventListener('click', () => {
    docPrompt.value = buildDocAiPrompt()
    docPromptGate.markGenerated()
    showToast('สร้างคำสั่งสำหรับ AI แล้ว', 'success')
  })
  modal.querySelector('#btn-doc-ai-copy-prompt').addEventListener('click', async () => {
    if (!docPromptGate.isReady()) { showToast('กรุณากด “สร้าง Prompt” ก่อนคัดลอก', 'warning'); return }
    try {
      await navigator.clipboard.writeText(docPrompt.value)
      showToast('คัดลอกคำสั่งแล้ว — ไปวางในแชท AI พร้อมแนบไฟล์ใบโครงการได้เลย', 'success')
    } catch (err) {
      docPrompt.select(); document.execCommand('copy')
      showToast('คัดลอกคำสั่งแล้ว — ไปวางในแชท AI พร้อมแนบไฟล์ใบโครงการได้เลย', 'success')
    }
  })

  const runImport = text => {
    try {
      const fields = parseDocAIResponse(text)
      const filled = applyDocImportFields(fields)
      if (!filled) throw new Error('ไม่พบข้อมูลที่ตรงกับฟอร์ม ตรวจสอบว่าหัวตาราง CSV ตรงกับคำสั่งที่กำหนด')
      showToast(`นำเข้าข้อมูลแล้ว ${filled} ช่อง — กรุณาตรวจสอบความถูกต้องก่อนบันทึกร่าง`, 'success')
      modal.remove()
    } catch (err) {
      showToast('นำเข้าข้อมูลไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
    }
  }

  modal.querySelector('#doc-ai-csv-file').addEventListener('change', async e => {
    const file = e.target.files?.[0]
    if (!file) return
    try { runImport(await file.text()) }
    finally { e.target.value = '' }
  })

  modal.querySelector('#btn-doc-ai-import').addEventListener('click', () => {
    const raw = modal.querySelector('#doc-ai-paste').value
    if (!raw.trim()) { showToast('กรุณาวางคำตอบจาก AI ก่อน', 'warning'); return }
    runImport(raw)
  })
}

function canCreateDoc() {
  return ctx.isCouncilAdvisor || ctx.isAdmin || ctx.isChair
}
function canDecideAdvisor(d) {
  return d.status === 'pending_advisor' && (ctx.isAdmin || (ctx.isCouncilAdvisor && myAdvisorPositionIds?.includes(d.position_id)))
}
function canDecideDeptHead(d) {
  return d.status === 'pending_dept_head' && (ctx.isAdmin || ctx.isStudentAffairsHead)
}
function canDecideDirector(d) {
  return d.status === 'pending_director' && (ctx.isAdmin || ctx.isSchoolDirector)
}

function renderDocsView() {
  const canView = ctx.isAdmin || ctx.role === 'teacher' || ctx.isChair
  if (!canView) return `<p class="text-sm text-[var(--muted-2)] text-center py-16">หน้านี้ใช้ได้เฉพาะแอดมิน ครู หรือประธานสภาที่ล็อกอินอยู่</p>`
  if (docs === null) { loadDocs(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }
  if (ctx.isCouncilAdvisor && myAdvisorPositionIds === null) { loadMyAdvisorPositions(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }

  if (docEditingId !== null) return renderDocEditForm()

  const createBtn = canCreateDoc()
    ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
        <button type="button" class="btn-new-doc py-3 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold" data-form-key="FORM_09_ACTIVITY_APPROVAL">➕ ร่างแบบ 09 ขออนุมัติกิจกรรม</button>
        <button type="button" class="btn-new-doc py-3 rounded-2xl border border-[var(--primary-45)] text-[var(--primary)] hover:bg-[var(--primary-soft)] text-sm font-bold" data-form-key="FORM_09_1_PROJECT_PROPOSAL">➕ ร่างแบบ 09.1 เสนอโครงการ</button>
      </div>` : ''

  if (!docs.length) return `${createBtn}<p class="text-sm text-[var(--muted-2)] text-center py-10">ยังไม่มีเอกสารโครงการ</p>`

  const card = d => {
    const [label, cls] = DOC_STATUS_BADGE[d.status] ?? ['—', 'text-[var(--muted)] bg-[var(--bg-2)] border-[var(--line)]']
    const isOwner = (ctx.student && d.created_by_student_id === ctx.student.id) || (ctx.teacher && d.created_by_teacher_id === ctx.teacher.id)
    return `
      <div class="rounded-xl border border-[var(--line-soft)] p-3.5 space-y-2 bg-[var(--surface)]">
        <div class="flex items-start gap-2">
          <div class="min-w-0 flex-1">
            <p class="text-sm font-bold text-[var(--ink)]">${esc(d.title)}</p>
            <p class="text-xs text-[var(--muted-2)]">${esc(docFormLabel(d.form_key || 'FORM_09_1_PROJECT_PROPOSAL'))} · v${Number(d.form_version) || 1} · ${d.council_positions?.position_name ? esc(d.council_positions.position_name) + ' · ' : ''}${moneyFmt(budgetTotal(d))} บาท</p>
          </div>
          <span class="flex-shrink-0 text-[0.6875rem] font-bold px-2.5 py-1 rounded-full border ${cls}">${label}</span>
        </div>
        ${d.status === 'draft' && d.last_rejected_stage ? `<p class="text-xs text-[var(--bad)] bg-[var(--bad-soft)] rounded-[10px] p-2.5">↩️ ถูกตีกลับจากขั้น${esc({ advisor: 'ครูที่ปรึกษาประจำฝ่าย', dept_head: 'หัวหน้าฝ่ายกิจการนักเรียน', director: 'ผู้อำนวยการ' }[d.last_rejected_stage] ?? d.last_rejected_stage)}${d.last_rejection_comment ? ': ' + esc(d.last_rejection_comment) : ''}</p>` : ''}
        <div class="flex flex-wrap gap-2 pt-1 border-t border-[var(--line-soft)]">
          <button type="button" class="btn-view-doc-detail text-xs font-bold px-3 py-1.5 rounded-[10px] border border-[var(--line)] text-[var(--ink-2)] hover:bg-[var(--surface-2)]" data-id="${d.id}">📄 ดูรายละเอียด</button>
          ${d.status === 'draft' && (isOwner || ctx.isAdmin) ? `<button type="button" class="btn-edit-doc text-xs font-bold px-3 py-1.5 rounded-[10px] border border-[var(--primary-45)] text-[var(--primary)] hover:bg-[var(--primary-soft)]" data-id="${d.id}">✏️ แก้ไข</button>` : ''}
          ${d.status === 'draft' && (isOwner || ctx.isAdmin) ? `<button type="button" class="btn-submit-doc text-xs font-bold px-3 py-1.5 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white" data-id="${d.id}">📤 เสนอขออนุมัติ</button>` : ''}
          ${canDecideAdvisor(d) || canDecideDeptHead(d) || canDecideDirector(d) ? `
            <button type="button" class="btn-approve-doc text-xs font-bold px-3 py-1.5 rounded-[10px] bg-[var(--ok)] hover:bg-[#106143] text-white" data-id="${d.id}">✅ อนุมัติ</button>
            <button type="button" class="btn-reject-doc text-xs font-bold px-3 py-1.5 rounded-[10px] border border-[var(--bad-soft-line)] text-[var(--bad)] hover:bg-[var(--bad-soft)]" data-id="${d.id}">❌ ไม่อนุมัติ</button>` : ''}
          ${d.status === 'approved' ? `<button type="button" class="btn-print-doc text-xs font-bold px-3 py-1.5 rounded-[10px] border border-[var(--line)] text-[var(--ink-2)] hover:bg-[var(--surface-2)]" data-id="${d.id}">🖨️ พิมพ์เอกสาร</button>${canCreateDoc() ? `<button type="button" class="btn-new-doc-revision text-xs font-bold px-3 py-1.5 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white" data-id="${d.id}">➕ สร้างฉบับแก้ไข</button>` : ''}` : ''}
        </div>
      </div>`
  }

  return `${createBtn}<div class="space-y-3">${docs.map(card).join('')}</div>${renderDocDetailModal()}`
}

// ตัวเลือกฟอร์มเอกสารโครงการ (แผนงาน/ลักษณะโครงการ/สนองกลยุทธ์/สนองมาตรฐาน) — แอดมินตั้งค่าเองในหน้าตั้งค่า
// เพราะเป็นข้อมูลเฉพาะของโรงเรียน (ตามที่ผู้ใช้ขอ) — ถ้ายังไม่ตั้งค่า fallback เป็นช่องพิมพ์เองแทน
function docOptionsFor(key) {
  try { return JSON.parse(ctx.cfg[key] || '[]') } catch { return [] }
}
function docFieldSelectOrInput({ name, placeholder, configKey, value, extraClass = '' }) {
  const options = docOptionsFor(configKey)
  if (!options.length) {
    return `<input name="${name}" placeholder="${esc(placeholder)} (ยังไม่ได้ตั้งค่าตัวเลือกในหน้าตั้งค่า)" value="${esc(value ?? '')}" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)] ${extraClass}" />`
  }
  return `<select name="${name}" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)] ${extraClass}">
    <option value="">— เลือก${esc(placeholder)} —</option>
    ${options.map(v => `<option value="${esc(v)}" ${value === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
  </select>`
}

function renderDocEditForm() {
  const isNew = docEditingId === 'new'
  const d = isNew ? {} : (docs.find(x => x.id === docEditingId) ?? {})
  const formKey = isNew ? docFormKey : (d.form_key || 'FORM_09_1_PROJECT_PROPOSAL')
  const formLabel = docFormLabel(formKey)
  const origin = ctx.isChair && !ctx.isCouncilAdvisor && !ctx.isAdmin ? 'council' : (d.origin ?? (ctx.isChair ? 'council' : 'teacher'))
  if (councilAdvisors === null) loadPermsRosters() // โหลดครูที่ปรึกษาสภาแบบไม่บล็อกฟอร์ม — ใช้ทำ chip เพิ่มชื่อในช่องผู้รับผิดชอบ
  const advisorChips = councilAdvisors?.length ? `
    <div>
      <p class="text-[0.6875rem] text-[var(--muted-2)] mb-1">ครูที่ปรึกษาสภานักเรียน (คลิกเพื่อเพิ่ม)</p>
      <div class="flex flex-wrap gap-1.5">
        ${councilAdvisors.map(t => `<button type="button" class="doc-responsible-chip text-[0.6875rem] px-2.5 py-1 rounded-full border border-[var(--line)] bg-[var(--surface-2)] hover:bg-[var(--primary-soft)] hover:border-[var(--primary-45)] text-[var(--ink-2)] transition" data-name="${esc(t.full_name)}">+ ${esc(t.full_name)}</button>`).join('')}
      </div>
    </div>` : ''
  return `
    <div class="flex items-center gap-3 mb-4">
      <button type="button" id="btn-doc-form-back" class="w-8 h-8 rounded-full hover:bg-[var(--bg-2)] text-[var(--muted)] flex items-center justify-center flex-shrink-0 text-lg">←</button>
      <h2 class="text-base font-bold text-[var(--ink)]">${isNew ? 'ร่าง' : 'แก้ไขร่าง'}${esc(formLabel)}</h2>
    </div>
    <button type="button" id="btn-doc-ai-import-open" class="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-[var(--primary-45)] text-[var(--primary)] hover:bg-[var(--primary-soft)] text-xs font-bold mb-3">🤖 ใช้ AI ช่วยกรอกจากไฟล์ใบโครงการเดิม</button>
    <form id="doc-form" class="space-y-3" data-origin="${origin}" data-form-key="${esc(formKey)}">
      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 space-y-2.5">
        <p class="text-sm font-bold text-[var(--ink-2)]">ข้อมูลทั่วไป</p>
        <p class="text-xs font-bold text-[var(--primary)] mb-1">${esc(formLabel)} · ฉบับร่าง v${Number(d.form_version) || 1}</p>
        <input name="title" required placeholder="ชื่อโครงการหรือชื่อกิจกรรม" value="${esc(d.title ?? '')}" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
        <div class="grid grid-cols-2 gap-2">
          ${docFieldSelectOrInput({ name: 'planArea', placeholder: 'แผนงาน', configKey: 'council_doc_plan_areas', value: d.plan_area })}
          ${docFieldSelectOrInput({ name: 'projectType', placeholder: 'ลักษณะโครงการ', configKey: 'council_doc_project_types', value: d.project_type })}
        </div>
        ${docFieldSelectOrInput({ name: 'schoolStrategy', placeholder: 'สนองกลยุทธ์โรงเรียน', configKey: 'council_doc_school_strategies', value: d.school_strategy, extraClass: 'w-full' })}
        ${docFieldSelectOrInput({ name: 'educationStandard', placeholder: 'สนองมาตรฐานการศึกษา/ตัวชี้วัด', configKey: 'council_doc_education_standards', value: d.education_standard, extraClass: 'w-full' })}
        ${advisorChips}
        <textarea name="responsiblePersons" rows="2" placeholder="ผู้รับผิดชอบโครงการ (บรรทัดละ 1 ชื่อ)" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(listToText(d.responsible_persons))}</textarea>
        <div>
          <label class="block text-xs font-semibold text-[var(--muted)] mb-1">ฝ่ายที่รับผิดชอบ ${origin === 'council' ? '<span class="text-[var(--bad)]">*</span>' : ''}</label>
          <select name="positionId" ${origin === 'council' ? 'required' : ''} class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]">
            <option value="">— ไม่ระบุ —</option>
            ${ctx.positions.map(p => `<option value="${p.id}" ${d.position_id === p.id ? 'selected' : ''}>${esc(p.position_name)} (สภา${esc(GENDER_LABEL[p.gender] ?? '')})</option>`).join('')}
          </select>
          ${origin === 'council' ? `<p class="text-[0.6875rem] text-[var(--muted-2)] mt-1">โครงการที่สภาริเริ่มเองต้องระบุฝ่าย เพื่อส่งให้ครูที่ปรึกษาประจำฝ่ายนั้นตรวจก่อน</p>` : ''}
        </div>
      </div>

      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 space-y-2.5">
        <p class="text-sm font-bold text-[var(--ink-2)]">หลักการ วัตถุประสงค์ เป้าหมาย</p>
        <textarea name="rationale" rows="3" placeholder="หลักการและเหตุผล" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(d.rationale ?? '')}</textarea>
        <textarea name="objectives" rows="2" placeholder="วัตถุประสงค์ (บรรทัดละ 1 ข้อ)" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(listToText(d.objectives))}</textarea>
        <textarea name="goalsQuantitative" rows="2" placeholder="เป้าหมายเชิงปริมาณ (บรรทัดละ 1 ข้อ)" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(listToText(d.goals_quantitative))}</textarea>
        <textarea name="goalsQualitative" rows="2" placeholder="เป้าหมายเชิงคุณภาพ (บรรทัดละ 1 ข้อ)" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(listToText(d.goals_qualitative))}</textarea>
      </div>

      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 space-y-2.5">
        <p class="text-sm font-bold text-[var(--ink-2)]">วิธีดำเนินงาน</p>
        <p class="text-[0.6875rem] text-[var(--muted-2)]">บรรทัดละ 1 แถว รูปแบบ: ขั้นตอน/กิจกรรม | ระยะเวลา | งบประมาณ | ผู้รับผิดชอบ</p>
        <textarea name="workSteps" rows="4" placeholder="เสนอโครงการต่อผู้บริหาร | ธ.ค.2568 | - | นายเปาซี" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(rowsToText(d.work_steps))}</textarea>
        <div class="grid grid-cols-2 gap-2">
          <input name="durationText" placeholder="ระยะเวลาดำเนินการ" value="${esc(d.duration_text ?? '')}" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
          <input name="locationText" placeholder="สถานที่ดำเนินงาน" value="${esc(d.location_text ?? '')}" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
        </div>
      </div>

      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 space-y-2.5">
        <p class="text-sm font-bold text-[var(--ink-2)]">งบประมาณ</p>
        <p class="text-[0.6875rem] text-[var(--muted-2)]">บรรทัดละ 1 รายการ รูปแบบ: รายการ | จำนวนเงิน(บาท) — รวมยอดคำนวณอัตโนมัติ</p>
        <textarea name="budgetItems" rows="4" placeholder="ค่าอาหาร 115 คน x 5 มื้อ | 17250" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(rowsToText(d.budget_items))}</textarea>
      </div>

      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 space-y-2.5">
        <p class="text-sm font-bold text-[var(--ink-2)]">หน่วยงาน/ผู้เกี่ยวข้อง</p>
        <p class="text-[0.6875rem] text-[var(--muted-2)]">บรรทัดละ 1 รายการ รูปแบบ: หน่วยงาน/บุคคล | จำนวน(คน)</p>
        <textarea name="stakeholders" rows="3" placeholder="ครูที่ปรึกษา | 9" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(rowsToText(d.stakeholders))}</textarea>
      </div>

      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 space-y-2.5">
        <p class="text-sm font-bold text-[var(--ink-2)]">การประเมินผลความสำเร็จ</p>
        <p class="text-[0.6875rem] text-[var(--muted-2)]">บรรทัดละ 1 แถว รูปแบบ: เป้าหมาย | ตัวบ่งชี้ความสำเร็จ | วิธีวัดและประเมินผล | เครื่องมือวัด</p>
        <textarea name="evaluationItems" rows="4" placeholder="ผู้เรียนพัฒนาศักยภาพผู้นำ | ร้อยละ 80 | ประเมินจากแบบสังเกตการณ์ | แบบสังเกตการณ์" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(rowsToText(d.evaluation_items))}</textarea>
        <textarea name="expectedResults" rows="2" placeholder="ผลที่คาดว่าจะได้รับ (บรรทัดละ 1 ข้อ)" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(listToText(d.expected_results))}</textarea>
      </div>

      <div class="sticky bottom-0 -mx-4 px-4 py-3 bg-[var(--surface)] border-t border-[var(--line)] flex gap-2">
        <button type="button" id="btn-doc-form-cancel" class="flex-1 py-2.5 rounded-xl border border-[var(--line)] text-sm text-[var(--ink-2)]">ยกเลิก</button>
        <button type="submit" class="flex-1 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold">💾 บันทึกร่าง</button>
      </div>
    </form>`
}

// เนื้อหาเอกสารโครงการแบบเดียวกับที่พิมพ์จริง — ใช้ร่วมกันทั้งป๊อบอัพดูในแอปและหน้าต่างพิมพ์
// (ให้สองที่นี้เหมือนกันเป๊ะ ไม่ต้องดูแล layout แยกกัน 2 ชุด) — เลขข้อ 1-10 ตรงกับแบบฟอร์มต้นฉบับ
// ของโรงเรียน (ดึงจาก Google Doc ต้นฉบับ) ส่วนข้อมูลหัวเรื่อง (แผนงาน/ลักษณะโครงการ/ฯลฯ) ต้นฉบับ
// ไม่มีเลขข้อกำกับ จึงไม่ใส่เลขให้เช่นกัน
function renderDocumentPreviewBody(d, cfg) {
  const councilName = esc(cfg.council_name || 'ระบบสภานักเรียน')
  const table = (headers, rows) => rows?.length ? `
    <table style="width:100%;border-collapse:collapse;margin:8px 0;font-size:13px;">
      <thead><tr>${headers.map(h => `<th style="border:1px solid #ccc;padding:6px;background:#f8f4f4;">${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(r => `<tr>${r.map(c => `<td style="border:1px solid #ccc;padding:6px;">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>` : ''
  const list = items => items?.length ? `<ol style="margin:4px 0;padding-left:20px;">${items.map(i => `<li>${esc(i)}</li>`).join('')}</ol>` : '—'
  const B = 'style="display:block;margin-bottom:3px;"'

  return `
    ${cfg.council_logo_url ? `<img src="${esc(cfg.council_logo_url)}" style="height:64px;object-fit:contain;display:block;margin:0 auto 8px;" />` : ''}
    <h1 style="text-align:center;font-size:20px;margin-bottom:2px;">${esc(docFormLabel(d.form_key || 'FORM_09_1_PROJECT_PROPOSAL'))}</h1>
    <p style="text-align:center;color:#6e5f65;font-size:13px;margin-bottom:20px;">${councilName} · ปีการศึกษา ${d.academic_year}</p>
    <div style="margin-bottom:12px;"><b ${B}>ชื่อโครงการ</b>${esc(d.title)}</div>
    <div style="margin-bottom:12px;"><b ${B}>แผนงาน</b>${esc(d.plan_area || '—')} &nbsp;·&nbsp; <b style="display:inline">ลักษณะโครงการ</b> ${esc(d.project_type || '—')}</div>
    <div style="margin-bottom:12px;"><b ${B}>สนองกลยุทธ์โรงเรียน</b>${esc(d.school_strategy || '—')}</div>
    <div style="margin-bottom:12px;"><b ${B}>สนองมาตรฐานการศึกษา/ตัวชี้วัด</b>${esc(d.education_standard || '—')}</div>
    <div style="margin-bottom:12px;"><b ${B}>ผู้รับผิดชอบโครงการ</b>${list(d.responsible_persons)}</div>
    <div style="margin-bottom:12px;"><b ${B}>ฝ่ายที่รับผิดชอบ</b>${esc(d.council_positions?.position_name || '—')}</div>
    <div style="margin-bottom:12px;"><b ${B}>1. หลักการและเหตุผล</b>${esc(d.rationale || '—')}</div>
    <div style="margin-bottom:12px;"><b ${B}>2. วัตถุประสงค์</b>${list(d.objectives)}</div>
    <div style="margin-bottom:12px;"><b ${B}>3. เป้าหมาย</b>
      <div style="margin-top:4px;"><i>3.1 เชิงปริมาณ</i>${list(d.goals_quantitative)}</div>
      <div><i>3.2 เชิงคุณภาพ</i>${list(d.goals_qualitative)}</div>
    </div>
    <div style="margin-bottom:12px;"><b ${B}>4. วิธีดำเนินงาน</b>${table(['ขั้นตอน/กิจกรรม', 'ระยะเวลา', 'งบประมาณ', 'ผู้รับผิดชอบ'], d.work_steps)}</div>
    <div style="margin-bottom:12px;"><b ${B}>5. ระยะเวลาดำเนินการ</b>${esc(d.duration_text || '—')}</div>
    <div style="margin-bottom:12px;"><b ${B}>6. สถานที่ดำเนินงาน</b>${esc(d.location_text || '—')}</div>
    <div style="margin-bottom:12px;"><b ${B}>7. งบประมาณ</b>${table(['รายการ', 'จำนวนเงิน (บาท)'], d.budget_items)}<b>รวมเป็นเงิน ${moneyFmt(budgetTotal(d))} บาท</b></div>
    <div style="margin-bottom:12px;"><b ${B}>8. หน่วยงาน/ผู้เกี่ยวข้อง</b>${table(['หน่วยงาน/บุคคล', 'จำนวน (คน)'], d.stakeholders)}</div>
    <div style="margin-bottom:12px;"><b ${B}>9. การประเมินผลความสำเร็จ</b>${table(['เป้าหมาย', 'ตัวบ่งชี้ความสำเร็จ', 'วิธีวัดและประเมินผล', 'เครื่องมือวัด'], d.evaluation_items)}</div>
    <div style="margin-bottom:12px;"><b ${B}>10. ผลที่คาดว่าจะได้รับ</b>${list(d.expected_results)}</div>
    <div style="display:flex;justify-content:space-around;margin-top:50px;text-align:center;flex-wrap:wrap;gap:20px;">
      <div style="width:200px;"><div style="border-top:1px solid #999;padding-top:6px;font-size:13px;">ผู้เสนอโครงการ</div></div>
      <div style="width:200px;">
        ${d.dept_head_signature_url ? `<img src="${esc(d.dept_head_signature_url)}" style="height:50px;object-fit:contain;display:block;margin:0 auto 4px;" />` : ''}
        <div style="border-top:1px solid #999;padding-top:6px;font-size:13px;">หัวหน้าฝ่ายกิจการนักเรียน</div>
      </div>
      <div style="width:200px;">
        ${d.director_signature_url ? `<img src="${esc(d.director_signature_url)}" style="height:50px;object-fit:contain;display:block;margin:0 auto 4px;" />` : ''}
        <div style="border-top:1px solid #999;padding-top:6px;font-size:13px;">ผู้อำนวยการ${cfg.council_signer_director_name ? ' (' + esc(cfg.council_signer_director_name) + ')' : ''}</div>
      </div>
    </div>`
}

// เต็มหน้าจอ (ไม่ใช่ป๊อบอัพแคบ) ตามที่ผู้ใช้ขอ — ให้ดูเหมือนเปิดอ่านเอกสารจริง มีปุ่มพิมพ์ในตัว
function renderDocDetailModal() {
  if (!docDetailId) return ''
  const d = docs.find(x => x.id === docDetailId)
  if (!d) return ''
  const [label, cls] = DOC_STATUS_BADGE[d.status] ?? ['—', 'text-[var(--muted)] bg-[var(--bg-2)] border-[var(--line)]']
  const approvalTrail = [
    d.advisor_decided_at ? `✅ ครูที่ปรึกษาประจำฝ่ายรับรองแล้ว${d.advisor_comment ? ' — ' + esc(d.advisor_comment) : ''}` : '',
    d.dept_head_decided_at ? `✅ หัวหน้าฝ่ายกิจการนักเรียนอนุมัติแล้ว${d.dept_head_comment ? ' — ' + esc(d.dept_head_comment) : ''}` : '',
    d.director_decided_at ? `✅ ผู้อำนวยการอนุมัติแล้ว${d.director_comment ? ' — ' + esc(d.director_comment) : ''}` : '',
  ].filter(Boolean)

  return `
    <div class="fixed inset-0 z-[90] bg-[var(--surface)] flex flex-col" id="doc-detail-backdrop">
      <div class="flex items-center justify-between gap-3 px-4 py-3 border-b border-[var(--line)] flex-shrink-0">
        <div class="min-w-0">
          <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(d.title)}</p>
          <p class="text-[0.625rem] text-[var(--muted-2)] mt-0.5">${esc(docFormLabel(d.form_key || 'FORM_09_1_PROJECT_PROPOSAL'))} · v${Number(d.form_version) || 1} · แก้ไขครั้งที่ ${Number(d.document_revision) || 1}</p>
          <span class="text-[0.625rem] font-bold px-2 py-0.5 rounded-full border ${cls} inline-block mt-0.5">${label}</span>
        </div>
        <div class="flex items-center gap-2 flex-shrink-0">
          <button type="button" id="btn-doc-detail-print" class="text-xs font-bold px-3 py-1.5 rounded-[10px] border border-[var(--line)] text-[var(--ink-2)] hover:bg-[var(--surface-2)]">🖨️ พิมพ์</button>
          <button type="button" id="btn-doc-detail-close" class="text-[var(--muted)] hover:text-[var(--bad)] text-2xl leading-none">✕</button>
        </div>
      </div>
      <div class="flex-1 overflow-y-auto p-5">
        <div style="font-family:'Sarabun',sans-serif;line-height:1.8;color:#1d1519;max-width:800px;margin:0 auto;">
          ${renderDocumentPreviewBody(d, ctx.cfg)}
          ${approvalTrail.length ? `<div style="margin-top:24px;padding-top:16px;border-top:1px dashed #ccc;"><b style="display:block;margin-bottom:6px;font-size:13px;">ประวัติการอนุมัติ</b><div style="font-size:13px;color:#106143;">${approvalTrail.map(t => `<p style="margin-bottom:2px;">${t}</p>`).join('')}</div></div>` : ''}
        </div>
      </div>
    </div>`
}

function buildDocumentHtml(d, cfg) {
  return `<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>${esc(docFormLabel(d.form_key || 'FORM_09_1_PROJECT_PROPOSAL'))} ${esc(d.title)}</title>
    <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;600;700&display=swap" rel="stylesheet">
    <style>
      body { font-family: 'Sarabun', sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; line-height: 1.8; color: #1d1519; }
      @media print { body { padding: 0; } }
    </style></head><body>
      ${renderDocumentPreviewBody(d, cfg)}
    </body></html>`
}

function openDocumentPrint(d) {
  openHtmlPrintOverlay(buildDocumentHtml(d, ctx.cfg))
}

// ─── หน้าตั้งค่า (Phase 2) — 4 แท็บ: ทั่วไป / ตำแหน่ง / เกณฑ์และข้อความ / โมดูล ────────────
const toDatetimeLocal = iso => {
  if (!iso) return ''
  const d = new Date(iso)
  if (isNaN(d)) return ''
  const pad = n => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

function renderSettingsGeneral() {
  const cfg = ctx.cfg
  return `
    <form id="settings-general-form" class="space-y-4 pb-4">
      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 space-y-3">
        <p class="text-sm font-bold text-[var(--ink-2)]">🏛️ ข้อมูลทั่วไป</p>
        <div>
          <label class="block text-xs font-medium text-[var(--muted)] mb-1">ชื่อสภานักเรียน</label>
          <input name="council_name" value="${esc(cfg.council_name || '')}" placeholder="สภานักเรียนโรงเรียน..." class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
        </div>
        <div>
          <label class="block text-xs font-medium text-[var(--muted)] mb-1">โลโก้ (URL รูปภาพ)</label>
          <input name="council_logo_url" value="${esc(cfg.council_logo_url || '')}" placeholder="https://..." class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-medium text-[var(--muted)] mb-1">สีธีมฝ่ายชาย</label>
            <input type="color" name="council_theme_side_m" value="${esc(cfg.council_theme_side_m || '#14563b')}" class="w-full h-10 border border-[var(--line)] rounded-xl px-1 bg-[var(--surface)]" />
          </div>
          <div>
            <label class="block text-xs font-medium text-[var(--muted)] mb-1">สีธีมฝ่ายหญิง</label>
            <input type="color" name="council_theme_side_w" value="${esc(cfg.council_theme_side_w || '#a3134f')}" class="w-full h-10 border border-[var(--line)] rounded-xl px-1 bg-[var(--surface)]" />
          </div>
        </div>
        <p class="text-[0.6875rem] text-[var(--muted-2)]">⚠️ สีธีมยังเป็นค่าที่บันทึกไว้เฉยๆ ยังไม่ได้ใช้สลับสีจริงในหน้าเว็บ (รอฟีเจอร์สลับธีมตามฝ่ายในเฟสถัดไป)</p>
      </div>

      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 space-y-3">
        <p class="text-sm font-bold text-[var(--ink-2)]">🗓️ ห้วงปฏิบัติหน้าที่</p>
        <div class="grid grid-cols-2 gap-3">
          <div class="flex gap-2 items-center">
            <span class="text-xs text-[var(--muted)] flex-shrink-0">เริ่ม ภาค/ปี</span>
            <input name="council_term_start_semester" value="${esc(cfg.council_term_start_semester || '')}" placeholder="2" class="w-14 border border-[var(--line)] rounded-xl px-2 py-2 text-sm text-center bg-[var(--surface)] text-[var(--ink)]" />
            <input name="council_term_start_year" value="${esc(cfg.council_term_start_year || '')}" placeholder="2568" class="flex-1 min-w-0 border border-[var(--line)] rounded-xl px-2 py-2 text-sm text-center bg-[var(--surface)] text-[var(--ink)]" />
          </div>
          <div class="flex gap-2 items-center">
            <span class="text-xs text-[var(--muted)] flex-shrink-0">สิ้นสุด ภาค/ปี</span>
            <input name="council_term_end_semester" value="${esc(cfg.council_term_end_semester || '')}" placeholder="2" class="w-14 border border-[var(--line)] rounded-xl px-2 py-2 text-sm text-center bg-[var(--surface)] text-[var(--ink)]" />
            <input name="council_term_end_year" value="${esc(cfg.council_term_end_year || '')}" placeholder="2569" class="flex-1 min-w-0 border border-[var(--line)] rounded-xl px-2 py-2 text-sm text-center bg-[var(--surface)] text-[var(--ink)]" />
          </div>
        </div>
      </div>

      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 space-y-3">
        <p class="text-sm font-bold text-[var(--ink-2)]">✅ เกณฑ์คุณสมบัติผู้สมัคร</p>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-medium text-[var(--muted)] mb-1">เกรดเฉลี่ยขั้นต่ำ (สามัญ)</label>
            <input type="number" step="0.01" min="0" max="4" name="council_min_gpa" value="${esc(cfg.council_min_gpa || '2.50')}" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
          </div>
          <div>
            <label class="block text-xs font-medium text-[var(--muted)] mb-1">เกรดเฉลี่ยขั้นต่ำ (ศาสนา)</label>
            <input type="number" step="0.01" min="0" max="4" name="council_min_gpa_religious" value="${esc(cfg.council_min_gpa_religious || '2.50')}" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
          </div>
        </div>
        <div>
          <label class="block text-xs font-medium text-[var(--muted)] mb-1">ระดับชั้นที่สมัครได้ (คั่นด้วย ,)</label>
          <input name="council_eligible_grade_levels" value="${esc(cfg.council_eligible_grade_levels || DEFAULT_COUNCIL_ELIGIBLE_GRADES)}" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
        </div>
        <div>
          <label class="block text-xs font-medium text-[var(--muted)] mb-1">จำนวนเกียรติบัตร/รางวัลขั้นต่ำที่ต้องแนบ</label>
          <input type="number" min="0" step="1" name="council_min_certificates" value="${esc(cfg.council_min_certificates || '5')}" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
        </div>
        <label class="flex items-center gap-2 text-sm text-[var(--ink-2)]">
          <input type="checkbox" name="council_require_teacher_endorsement" ${cfg.council_require_teacher_endorsement !== 'false' ? 'checked' : ''} class="w-4 h-4" />
          บังคับให้ครูที่ปรึกษาสามัญรับรองก่อนเข้าสัมภาษณ์
        </label>
        <label class="flex items-center gap-2 text-sm text-[var(--ink-2)]">
          <input type="checkbox" name="council_require_peer_endorsement" ${cfg.council_require_peer_endorsement === 'true' ? 'checked' : ''} class="w-4 h-4" />
          บังคับให้สมาชิกสภานักเรียนปัจจุบัน (เพศเดียวกัน) รับรองด้วยก่อนเข้าสัมภาษณ์ — ยกเว้นผู้สมัครที่เป็นสมาชิกสภาปัจจุบันอยู่แล้ว
        </label>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-medium text-[var(--muted)] mb-1">เปิดรับสมัครตั้งแต่</label>
            <input type="datetime-local" name="council_apply_opens_at" value="${esc(toDatetimeLocal(cfg.council_apply_opens_at))}" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
          </div>
          <div>
            <label class="block text-xs font-medium text-[var(--muted)] mb-1">ปิดรับสมัครเมื่อ</label>
            <input type="datetime-local" name="council_apply_closes_at" value="${esc(toDatetimeLocal(cfg.council_apply_closes_at))}" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
          </div>
        </div>
      </div>

      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 space-y-3">
        <p class="text-sm font-bold text-[var(--ink-2)]">📈 เกณฑ์การประเมินความเป็นสมาชิกสภา</p>
        <p class="text-[0.6875rem] text-[var(--muted-2)]">คิดจากกิจกรรมที่เกิดขึ้นแล้ว (กำลังดำเนินการ/เสร็จแล้ว) และถูกเลือกไว้ตอนสร้างว่า "นับผล" เท่านั้น — ตัวเลข % เป็นข้อมูลให้ครูที่ปรึกษาสภาดูประกอบการตัดสินใจเท่านั้น ไม่ตัดสิทธิ์อัตโนมัติ</p>
        <div>
          <label class="block text-xs font-medium text-[var(--muted)] mb-1">% เช็คชื่อขั้นต่ำที่ควรผ่าน (เว้นว่าง = ไม่ตั้งเกณฑ์)</label>
          <input type="number" min="0" max="100" step="1" name="council_min_attendance_pct" value="${esc(cfg.council_min_attendance_pct || '')}" placeholder="เช่น 80" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
        </div>
        <div class="rounded-xl border border-[var(--line-soft)] bg-[var(--bg-2)] p-3 space-y-2">
          <div><p class="text-xs font-bold text-[var(--ink-2)]">การนับเวรช่วงละหมาดอัศรีในการประเมิน</p><p class="text-[10px] text-[var(--muted)] mt-1">เลือกว่าจะนำผลเวรอัศรีไปรวมกับอัตราปฏิบัติหน้าที่ของสมาชิกหรือไม่ · ค่าเริ่มต้นไม่นับ</p></div>
          <input type="hidden" name="council_duty_asr_counts_for_evaluation" value="${cfg.council_duty_asr_counts_for_evaluation === 'true' ? 'true' : 'false'}">
          <div class="flex flex-wrap gap-2"><button type="button" class="council-duty-asr-setting rounded-lg px-3 py-2 text-xs font-bold ${cfg.council_duty_asr_counts_for_evaluation === 'true' ? 'bg-[var(--primary)] text-white' : 'border border-[var(--line)] text-[var(--ink-2)]'}" data-value="true">นับเวรอัศรีในการประเมิน</button><button type="button" class="council-duty-asr-setting rounded-lg px-3 py-2 text-xs font-bold ${cfg.council_duty_asr_counts_for_evaluation === 'true' ? 'border border-[var(--line)] text-[var(--ink-2)]' : 'bg-[var(--primary)] text-white'}" data-value="false">ไม่นับเวรอัศรี</button></div>
        </div>
      </div>

      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 space-y-2">
        <p class="text-sm font-bold text-[var(--ink-2)]">🌟 จุดเด่นในหน้าหลัก</p>
        <p class="text-[0.6875rem] text-[var(--muted-2)]">ควบคุมว่าปุ่ม "สมัครสภานักเรียน" หรือ "การเลือกตั้ง" จะโชว์เด่นในหน้าหลักของนักเรียน/ครูทั่วไป — ปล่อยว่างไว้ให้ระบบคำนวณจากช่วงเปิด-ปิดรับสมัคร/เลือกตั้งด้านบนให้อัตโนมัติ</p>
        <select name="council_featured_phase" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]">
          <option value="" ${!cfg.council_featured_phase ? 'selected' : ''}>— อัตโนมัติจากวันที่ (แนะนำ) —</option>
          <option value="apply" ${cfg.council_featured_phase === 'apply' ? 'selected' : ''}>เน้น "สมัครสภานักเรียน"</option>
          <option value="election" ${cfg.council_featured_phase === 'election' ? 'selected' : ''}>เน้น "การเลือกตั้ง"</option>
          <option value="none" ${cfg.council_featured_phase === 'none' ? 'selected' : ''}>ไม่เน้นอะไรเป็นพิเศษ (แสดงเท่ากัน)</option>
        </select>
      </div>

      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 space-y-3">
        <p class="text-sm font-bold text-[var(--ink-2)]">👁️ การมองเห็นระบบ</p>
        <label class="flex items-center gap-2 text-sm text-[var(--ink-2)]">
          <input type="checkbox" name="council_visible_to_all" ${cfg.council_visible_to_all !== 'false' ? 'checked' : ''} class="w-4 h-4" />
          เปิดให้นักเรียน/ครูทุกคนเห็นเมนูสภานักเรียน
        </label>
        <div>
          <label class="block text-xs font-medium text-[var(--muted)] mb-1">รหัสนักเรียนที่ทดสอบได้แม้ปิดระบบ (คั่นด้วย , หรือขึ้นบรรทัดใหม่)</label>
          <textarea name="council_test_student_codes" rows="2" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(cfg.council_test_student_codes || '')}</textarea>
        </div>
        <div>
          <label class="block text-xs font-medium text-[var(--muted)] mb-1">ข้อความขอบคุณหลังโหวต</label>
          <textarea name="council_election_thank_you_message" rows="2" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(cfg.council_election_thank_you_message || '')}</textarea>
        </div>
      </div>

      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 space-y-3">
        <p class="text-sm font-bold text-[var(--ink-2)]">✍️ ผู้ลงนามเอกสาร/เกียรติบัตร</p>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-medium text-[var(--muted)] mb-1">ครูที่ปรึกษาสภา</label>
            <input name="council_signer_advisor_name" value="${esc(cfg.council_signer_advisor_name || '')}" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
          </div>
          <div>
            <label class="block text-xs font-medium text-[var(--muted)] mb-1">ผู้อำนวยการโรงเรียน</label>
            <input name="council_signer_director_name" value="${esc(cfg.council_signer_director_name || '')}" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
          </div>
        </div>
      </div>

      <div class="sticky bottom-0 -mx-4 px-4 py-3 bg-[var(--surface)] border-t border-[var(--line)] flex justify-end">
        <button type="submit" class="px-6 py-2.5 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold">💾 บันทึกการตั้งค่า</button>
      </div>
    </form>`
}

function renderSettingsPositions() {
  const byGender = {
    M: ctx.positions.filter(p => p.gender === 'M').sort((a, b) => a.sort_order - b.sort_order),
    W: ctx.positions.filter(p => p.gender === 'W').sort((a, b) => a.sort_order - b.sort_order),
  }
  const section = gender => {
    const label = gender === 'M' ? '👦 ฝ่ายชาย' : '👧 ฝ่ายหญิง'
    const rows = byGender[gender].map(p => ['เลขานุการ', 'เหรัญญิก'].includes(p.position_name)
      ? `<div class="flex items-center justify-between gap-2 py-2 border-b border-[var(--line-soft)] last:border-0"><span class="text-sm font-bold text-[var(--ink)]">${esc(p.position_name)}</span><span class="text-[0.625rem] text-[var(--muted)]">กำหนดรายชื่อในหน้าสภาของเรา</span></div>`
      : `
        <form class="position-row-form flex items-center gap-2 py-2 border-b border-[var(--line-soft)] last:border-0" data-id="${p.id}">
          <input name="position_name" value="${esc(p.position_name)}" class="flex-1 min-w-0 border border-[var(--line)] rounded-[10px] px-2.5 py-1.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
          <input name="seats_count" type="number" min="1" value="${p.seats_count}" class="w-16 border border-[var(--line)] rounded-[10px] px-2 py-1.5 text-sm text-center bg-[var(--surface)] text-[var(--ink)]" />
          ${p.is_elected ? '<span class="text-[0.625rem] font-bold px-2 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold-ink)] flex-shrink-0">มาจากเลือกตั้ง</span>' : ''}
          <button type="submit" class="text-xs font-bold text-[var(--primary)] flex-shrink-0 px-2 py-1.5">บันทึก</button>
          <button type="button" class="btn-delete-position text-[var(--bad)] flex-shrink-0 px-1 text-lg leading-none" data-id="${p.id}" title="ลบตำแหน่ง">✕</button>
        </form>`).join('')
    return `
      <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4">
        <p class="text-sm font-bold text-[var(--ink-2)] mb-2">${label}</p>
        ${rows || '<p class="text-xs text-[var(--muted-2)] py-2">ยังไม่มีตำแหน่ง</p>'}
        <form class="position-add-form flex gap-2 mt-3" data-gender="${gender}">
          <input name="position_name" placeholder="เพิ่มตำแหน่งใหม่" class="flex-1 min-w-0 border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]" required />
          <input name="seats_count" type="number" min="1" value="1" class="w-16 border border-[var(--line)] rounded-[10px] px-2 py-2 text-xs text-center bg-[var(--surface)] text-[var(--ink)]" />
          <button type="submit" class="px-3 py-2 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-xs font-bold flex-shrink-0">เพิ่ม</button>
        </form>
      </div>`
  }
  // สรุปรวมจำนวนที่นั่งทั้งสภาชาย+หญิง — ชื่อฝ่ายฝั่งชายกับหญิงมักตรงกัน แต่จำนวนที่นั่งตั้งแยกกันได้
  // อิสระต่อกัน (คนละแถวในตาราง) จึงรวมยอดที่นี่ให้ดูภาพรวมทั้งสภาในที่เดียว ไม่ได้ผูกข้อมูลเป็นแถวเดียวกัน
  const order = []
  const seen = new Set()
  ;[...byGender.M, ...byGender.W].forEach(p => { if (!seen.has(p.position_name)) { seen.add(p.position_name); order.push(p.position_name) } })
  const grandM = byGender.M.reduce((s, p) => s + Number(p.seats_count), 0)
  const grandW = byGender.W.reduce((s, p) => s + Number(p.seats_count), 0)
  const summaryBlock = `
    <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 mt-4">
      <p class="text-sm font-bold text-[var(--ink-2)] mb-2">📊 สรุปรวมจำนวนที่นั่งทั้งสภา</p>
      <div class="overflow-x-auto">
        <table class="w-full text-xs">
          <thead><tr class="text-left text-[var(--muted)]"><th class="py-1.5 pr-2">ตำแหน่ง</th><th class="py-1.5 px-2 text-center">ชาย</th><th class="py-1.5 px-2 text-center">หญิง</th><th class="py-1.5 pl-2 text-center">รวม</th></tr></thead>
          <tbody>
            ${order.map(name => {
              const m = byGender.M.find(p => p.position_name === name)?.seats_count ?? 0
              const w = byGender.W.find(p => p.position_name === name)?.seats_count ?? 0
              return `<tr class="border-t border-[var(--line-soft)]"><td class="py-1.5 pr-2 text-[var(--ink-2)]">${esc(name)}</td><td class="py-1.5 px-2 text-center">${m}</td><td class="py-1.5 px-2 text-center">${w}</td><td class="py-1.5 pl-2 text-center font-bold text-[var(--primary)]">${m + w}</td></tr>`
            }).join('')}
            <tr class="border-t-2 border-[var(--line)] font-bold"><td class="py-1.5 pr-2 text-[var(--ink)]">รวมทั้งหมด</td><td class="py-1.5 px-2 text-center">${grandM}</td><td class="py-1.5 px-2 text-center">${grandW}</td><td class="py-1.5 pl-2 text-center text-[var(--primary)]">${grandM + grandW}</td></tr>
          </tbody>
        </table>
      </div>
    </div>`
  return `<div class="grid grid-cols-1 md:grid-cols-2 gap-4">${section('M')}${section('W')}</div>${summaryBlock}`
}

function renderSettingsCriteria() {
  if (interviewCriteria === null) { loadInterviewCriteria(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }
  if (endorsementPhrasesAdmin === null) { loadEndorsementPhrasesAdmin(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }
  if (evalCriteria === null) { loadEvalCriteria(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }
  if (certTemplates === null) { loadCertTemplates(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }

  const ivTotal = interviewCriteria.reduce((t, c) => t + Number(c.weight), 0)
  const passThreshold = (ivTotal / 2).toFixed(1)

  const interviewBlock = `
    <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 mb-4">
      <p class="text-sm font-bold text-[var(--ink-2)] mb-1">🎤 หัวข้อสัมภาษณ์ (รวม ${ivTotal} คะแนน · ผ่านเกณฑ์ที่ ≥ ${passThreshold})</p>
      <div class="space-y-1.5 mt-2">
        ${interviewCriteria.map(c => `
          <div class="flex items-center gap-2 text-xs">
            <span class="flex-1 text-[var(--ink-2)]">${esc(c.name)}</span>
            <span class="font-bold text-[var(--muted)]">${c.weight} คะแนน</span>
            <button type="button" class="btn-remove-interview-criterion text-[var(--bad)] hover:text-[#8a2f22]" data-id="${c.id}">✕</button>
          </div>`).join('') || '<p class="text-xs text-[var(--muted-2)]">ยังไม่มีหัวข้อ</p>'}
      </div>
      <form id="interview-criterion-form" class="flex gap-2 mt-3">
        <input name="name" placeholder="เพิ่มหัวข้อใหม่" class="flex-1 border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]" required />
        <input name="weight" type="number" min="1" value="10" class="w-20 border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]" required />
        <button type="submit" class="px-3 py-2 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-xs font-bold">เพิ่ม</button>
      </form>
    </div>`

  const videoBrief = (() => { try { return JSON.parse(ctx.cfg.council_video_brief || '[]') } catch { return [] } })()
  const videoBlock = `
    <form id="settings-video-form" class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 mb-4 space-y-2">
      <p class="text-sm font-bold text-[var(--ink-2)] mb-1">🎬 วิดีโอแนะนำตัว</p>
      <div class="flex items-center gap-2">
        <span class="text-xs text-[var(--muted)]">ความยาวไม่เกิน</span>
        <input name="council_video_max_minutes" type="number" min="1" value="${esc(ctx.cfg.council_video_max_minutes || '3')}" class="w-16 border border-[var(--line)] rounded-[10px] px-2 py-1.5 text-xs text-center bg-[var(--surface)] text-[var(--ink)]" />
        <span class="text-xs text-[var(--muted)]">นาที</span>
      </div>
      <label class="block text-xs font-medium text-[var(--muted)]">หัวข้อที่ต้องพูด (บรรทัดละ 1 หัวข้อ)</label>
      <textarea name="council_video_brief" rows="5" class="w-full border border-[var(--line)] rounded-xl px-3 py-2 text-xs resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(videoBrief.join('\n'))}</textarea>
      <button type="submit" class="px-4 py-2 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-xs font-bold">บันทึก</button>
    </form>`

  const phraseBlock = `
    <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 mb-4">
      <p class="text-sm font-bold text-[var(--ink-2)] mb-2">💬 ข้อความสำเร็จรูปของครูที่ปรึกษาสามัญ</p>
      <div class="space-y-1.5">
        ${endorsementPhrasesAdmin.map(p => `
          <div class="flex items-center gap-2 text-xs">
            <span class="flex-1 text-[var(--ink-2)]">${esc(p.phrase)}</span>
            <button type="button" class="btn-remove-phrase text-[var(--bad)] hover:text-[#8a2f22]" data-id="${p.id}">✕</button>
          </div>`).join('') || '<p class="text-xs text-[var(--muted-2)]">ยังไม่มีข้อความ</p>'}
      </div>
      <form id="phrase-form" class="flex gap-2 mt-3">
        <input name="phrase" placeholder="เพิ่มข้อความใหม่" class="flex-1 border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]" required />
        <button type="submit" class="px-3 py-2 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-xs font-bold">เพิ่ม</button>
      </form>
    </div>`

  // ตัวเลือกฟอร์มเอกสารโครงการ — ข้อมูลเฉพาะของโรงเรียน (แผนงาน/ลักษณะโครงการ/สนองกลยุทธ์/สนองมาตรฐาน)
  // แอดมินเพิ่ม/แก้ไข/ลบเองได้ (บรรทัดละ 1 รายการ ตรง convention เดียวกับ "หัวข้อที่ต้องพูด" ด้านบน)
  const docOptField = (labelText, key) => `
    <div>
      <label class="block text-xs font-medium text-[var(--muted)] mb-1">${labelText} (บรรทัดละ 1 รายการ)</label>
      <textarea name="${key}" rows="3" class="w-full border border-[var(--line)] rounded-xl px-3 py-2 text-xs resize-none bg-[var(--surface)] text-[var(--ink)]">${esc(docOptionsFor(key).join('\n'))}</textarea>
    </div>`
  const docOptionsBlock = `
    <form id="settings-doc-options-form" class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 mb-4 space-y-3">
      <p class="text-sm font-bold text-[var(--ink-2)] mb-1">📄 ตัวเลือกฟอร์มเอกสารโครงการ</p>
      <p class="text-[0.6875rem] text-[var(--muted-2)] -mt-2">ใช้เป็นตัวเลือกในฟอร์มร่างเอกสารโครงการ (ถ้าไม่ตั้งค่าไว้ ฟอร์มจะให้พิมพ์เองแทน)</p>
      ${docOptField('แผนงาน', 'council_doc_plan_areas')}
      ${docOptField('ลักษณะโครงการ', 'council_doc_project_types')}
      ${docOptField('สนองกลยุทธ์โรงเรียน', 'council_doc_school_strategies')}
      ${docOptField('สนองมาตรฐานการศึกษา/ตัวชี้วัด', 'council_doc_education_standards')}
      <button type="submit" class="px-4 py-2 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-xs font-bold">บันทึก</button>
    </form>`

  // เทมเพลตเกียรติบัตรกิจกรรม — ใช้ร่วมกันได้ทุกกิจกรรม เลือกดีไซน์สำเร็จรูปหรืออัปโหลดพื้นหลังเอง
  const certTemplatesBlock = `
    <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 mb-4">
      <p class="text-sm font-bold text-[var(--ink-2)] mb-2">🏅 เทมเพลตเกียรติบัตรกิจกรรม</p>
      <div class="space-y-1.5 mb-3">
        ${certTemplates.map(t => {
          const bg = t.layout?.background
          const thumbUrl = bg ? (bg.type === 'image' ? bg.imageUrl : null) : (t.type === 'custom' ? t.background_image_url : null)
          return `
          <div class="flex items-center gap-2 text-xs">
            ${thumbUrl ? `<img src="${esc(thumbUrl)}" class="w-10 h-7 object-cover rounded border border-[var(--line)] flex-shrink-0" />` : `<span class="flex-shrink-0">${esc((CERT_PRESET_LABELS[t.preset_key] ?? '🏅').split(' ')[0])}</span>`}
            <span class="flex-1 text-[var(--ink-2)] truncate">${esc(t.name)} ${t.type === 'preset' ? '· ' + esc(CERT_PRESET_LABELS[t.preset_key] ?? t.preset_key) : '· อัปโหลดเอง'}</span>
            <button type="button" class="btn-design-cert-template text-[var(--primary)] hover:text-[var(--primary-dark)] font-bold flex-shrink-0" data-id="${t.id}">🎨 ออกแบบ</button>
            <button type="button" class="btn-remove-cert-template text-[var(--bad)] hover:text-[#8a2f22] flex-shrink-0" data-id="${t.id}">✕</button>
          </div>`
        }).join('') || '<p class="text-xs text-[var(--muted-2)]">ยังไม่มีเทมเพลต</p>'}
      </div>
      <form id="cert-template-form" class="space-y-2 pt-2 border-t border-[var(--line-soft)]">
        <input name="name" placeholder="ชื่อเทมเพลต เช่น เกียรติบัตรกิจกรรม YLA" class="w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)]" required />
        <div class="flex gap-2">
          <label class="flex-1 flex items-center gap-1.5 text-xs cursor-pointer">
            <input type="radio" name="template_type" value="preset" checked class="cert-template-type-radio" /> ดีไซน์สำเร็จรูป
          </label>
          <label class="flex-1 flex items-center gap-1.5 text-xs cursor-pointer">
            <input type="radio" name="template_type" value="custom" class="cert-template-type-radio" /> อัปโหลดเอง
          </label>
        </div>
        <select name="preset_key" id="cert-template-preset-select" class="w-full border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)]">
          ${Object.entries(CERT_PRESET_LABELS).map(([k, label]) => `<option value="${k}">${esc(label)}</option>`).join('')}
        </select>
        <input type="file" name="background_image" id="cert-template-file-input" accept="image/*" class="hidden w-full text-xs" />
        <button type="submit" class="w-full py-2 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-xs font-bold">เพิ่มเทมเพลต</button>
      </form>
    </div>`

  return `${interviewBlock}${videoBlock}${renderDutyCriteriaEditor()}${phraseBlock}${docOptionsBlock}${certTemplatesBlock}`
}

function renderSettingsModules() {
  const modules = getModulesConfig()
  return `
    <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4">
      <p class="text-sm font-bold text-[var(--ink-2)] mb-1">🧩 เปิด/ปิดโมดูลย่อย</p>
      <p class="text-xs text-[var(--muted-2)] mb-3">ปิดแล้วเมนู/หน้านั้นจะหายไปทั้งระบบทันที (บันทึกอัตโนมัติเมื่อกดสวิตช์)</p>
      ${Object.entries(MODULE_LABELS).map(([key, label]) => `
        <label class="flex items-center justify-between gap-3 py-2 border-b border-[var(--line-soft)] last:border-0">
          <span class="text-sm text-[var(--ink-2)]">${esc(label)}</span>
          <input type="checkbox" class="module-toggle w-5 h-5 flex-shrink-0" data-key="${key}" ${modules[key] !== false ? 'checked' : ''} />
        </label>`).join('')}
    </div>`
}

// ─── เสนอคณะทำงาน (ประธาน) → แต่งตั้ง (ครูที่ปรึกษาสภา) — สเปคข้อ 8.6 ───────────────────────
const openPositionsByGender = {} // { M: [...], W: [...] } — undefined = ยังไม่โหลด
const nomineesByGender = {}
const pendingNomsByGender = {}
const teamProposalsByGender = {}
const teamDraftByGender = {}
const teamStepByGender = {}

function openTeamNomineePicker({ gender, position, candidates, mode, selectedKeys = [], usedStudentIds = [] }) {
  document.getElementById('team-nominee-picker-modal')?.remove()
  const selected = new Set(selectedKeys)
  const used = new Set(usedStudentIds.map(Number))
  const modal = document.createElement('div')
  modal.id = 'team-nominee-picker-modal'
  modal.className = 'fixed inset-0 z-[90] bg-black/50 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4'
  modal.innerHTML = `
    <section class="flex max-h-[96vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[var(--surface)] shadow-2xl">
      <header class="border-b border-[var(--line-soft)] p-4 sm:p-5">
        <div class="flex items-start justify-between gap-3">
          <div><h2 class="text-base font-bold text-[var(--ink)]">${mode === 'head' ? 'เลือกหัวหน้าฝ่าย' : 'เพิ่มสมาชิกฝ่าย'}</h2><p class="mt-1 text-xs text-[var(--muted)]">${esc(position.position_name)} · ค้นหาจากชื่อ รหัส ห้อง หรือฝ่ายเดิม</p></div>
          <button type="button" data-close-team-picker class="rounded-lg px-2 py-1 text-2xl leading-none text-[var(--muted)] hover:bg-[var(--surface-2)]" aria-label="ปิด">×</button>
        </div>
        <input id="team-nominee-search" type="search" autocomplete="off" placeholder="พิมพ์อะไรก็เจอ เช่น ชื่อ รหัสนักเรียน ห้อง หรือฝ่าย" class="mt-3 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)]">
        <p class="mt-2 text-xs text-[var(--muted)]">${mode === 'head' ? 'เลือกหัวหน้าฝ่ายหนึ่งคน แล้วกดยืนยัน' : `เลือกสมาชิกได้หลายคน · รวมกับหัวหน้าไม่เกิน ${position.seats_count} ที่นั่ง`}</p>
      </header>
      <div id="team-nominee-results" class="min-h-0 flex-1 space-y-2 overflow-y-auto p-3 sm:p-4"></div>
      <footer class="flex items-center justify-between gap-3 border-t border-[var(--line-soft)] p-3 sm:p-4">
        <span id="team-nominee-selection-count" class="text-xs font-semibold text-[var(--muted)]"></span>
        <div class="flex gap-2"><button type="button" data-close-team-picker class="rounded-xl border border-[var(--line)] px-4 py-2 text-sm font-bold text-[var(--ink-2)]">ยกเลิก</button><button type="button" id="btn-confirm-team-nominee-selection" class="rounded-xl bg-[var(--primary)] px-5 py-2 text-sm font-bold text-white">${mode === 'head' ? 'ยืนยันหัวหน้าฝ่าย' : 'ยืนยันเพิ่มสมาชิก'}</button></div>
      </footer>
    </section>`
  document.body.appendChild(modal)

  const results = modal.querySelector('#team-nominee-results')
  const countLabel = modal.querySelector('#team-nominee-selection-count')
  const confirmButton = modal.querySelector('#btn-confirm-team-nominee-selection')
  const close = () => modal.remove()
  modal.querySelectorAll('[data-close-team-picker]').forEach(button => button.addEventListener('click', close))
  modal.addEventListener('click', event => { if (event.target === modal) close() })
  const update = () => {
    const query = modal.querySelector('#team-nominee-search').value.trim().toLocaleLowerCase()
    const visibleCandidates = candidates.filter(nominee => {
      const text = [nominee.students?.full_name, nominee.students?.student_code, nominee.students?.main_room,
        nominee.council_positions?.position_name, nominee.nominee_source === 'member' ? 'สมาชิกสภา' : 'ผ่านสัมภาษณ์']
        .filter(Boolean).join(' ').toLocaleLowerCase()
      return !query || text.includes(query)
    })
    results.innerHTML = visibleCandidates.length ? visibleCandidates.map(nominee => {
      const alreadyUsed = used.has(Number(nominee.student_id)) && !selected.has(nominee.nominee_key)
      const isSelected = selected.has(nominee.nominee_key)
      const full = mode === 'member' && !isSelected && selected.size >= Math.max(0, Number(position.seats_count) - 1)
      const control = mode === 'head'
        ? `<input type="radio" name="team-head-choice" value="${esc(nominee.nominee_key)}" ${isSelected ? 'checked' : ''} ${alreadyUsed ? 'disabled' : ''}>`
        : `<input type="checkbox" class="team-nominee-choice" value="${esc(nominee.nominee_key)}" ${isSelected ? 'checked' : ''} ${alreadyUsed || full ? 'disabled' : ''}>`
      const currentDept = nominee.council_positions?.position_name || (nominee.nominee_source === 'member' ? 'สมาชิกสภา' : position.position_name)
      return `<label class="flex cursor-pointer items-center gap-3 rounded-xl border ${isSelected ? 'border-[var(--primary)] bg-[var(--primary-soft)]' : 'border-[var(--line-soft)] bg-[var(--surface)]'} ${alreadyUsed ? 'opacity-50' : ''} p-3 hover:border-[var(--primary-45)]">
        ${studentPhoto(nominee.students, 'w-11 h-14 shrink-0')}
        <span class="min-w-0 flex-1"><span class="block truncate text-sm font-bold text-[var(--ink)]">${esc(nominee.students?.full_name ?? 'ไม่ระบุชื่อ')}</span><span class="mt-0.5 block truncate text-xs text-[var(--muted)]">${esc(nominee.students?.student_code ?? '')} · ${esc(nominee.students?.main_room ?? 'ไม่ระบุห้อง')} · ${esc(currentDept)}${alreadyUsed ? ' · เพิ่มในฝ่ายอื่นแล้ว' : ''}</span></span>${control}
      </label>`
    }).join('') : `<p class="py-10 text-center text-sm text-[var(--muted)]">ไม่พบรายชื่อที่ตรงกับคำค้น</p>`
    const checked = mode === 'head' ? [...results.querySelectorAll('input[name="team-head-choice"]:checked')] : [...results.querySelectorAll('.team-nominee-choice:checked')]
    countLabel.textContent = mode === 'head' ? (checked.length ? 'เลือกหัวหน้าแล้ว 1 คน' : 'ยังไม่ได้เลือกหัวหน้าฝ่าย') : `เลือกสมาชิก ${selected.size} คน`
    confirmButton.disabled = selected.size === 0
    confirmButton.classList.toggle('opacity-50', confirmButton.disabled)
    confirmButton.classList.toggle('cursor-not-allowed', confirmButton.disabled)
  }
  results.addEventListener('change', event => {
    if (mode === 'head') {
      selected.clear()
      if (event.target.checked) selected.add(event.target.value)
    } else if (event.target.matches('.team-nominee-choice')) {
      if (event.target.checked) selected.add(event.target.value)
      else selected.delete(event.target.value)
    }
    update()
  })
  modal.querySelector('#team-nominee-search').addEventListener('input', update)
  confirmButton.addEventListener('click', () => {
    const checkedHead = results.querySelector('input[name="team-head-choice"]:checked')?.value
    if (mode === 'head' && !checkedHead) return
    const draft = teamDraftByGender[gender]?.[position.id]
    if (!draft) return close()
    if (mode === 'head') {
      draft.headKey = checkedHead
      draft.memberKeys = draft.memberKeys.filter(key => key !== checkedHead)
    } else {
      draft.memberKeys = [...selected].filter(key => key !== draft.headKey)
      if (draft.headKey && draft.memberKeys.length) {
        const departments = ctx.positions.filter(item => item.gender === gender && item.is_active && !item.is_elected && item.position_name.startsWith('ฝ่าย') && item.position_name !== UNASSIGNED_POSITION_NAME)
        const currentIndex = departments.findIndex(item => Number(item.id) === Number(position.id))
        const orderedNext = [...departments.slice(currentIndex + 1), ...departments.slice(0, currentIndex)]
        const nextPosition = orderedNext.find(item =>
          !teamDraftByGender[gender]?.[item.id]?.headKey || !(teamDraftByGender[gender]?.[item.id]?.memberKeys?.length))
        if (nextPosition) teamStepByGender[gender] = nextPosition.id
      }
    }
    close()
    render()
  })
  update()
  modal.querySelector('#team-nominee-search').focus()
}

async function loadChairTeamData(gender) {
  const [positions, nominees, noms, teams] = await Promise.all([
    getOpenPositionsForNomination(gender, selectedCouncilTermId).catch(() => []),
    getNomineesForTeamProposal(gender, selectedCouncilTermId).catch(() => []),
    getPendingNominations(gender).catch(() => []),
    getCouncilTeamProposals(selectedCouncilTermId).catch(() => []),
  ])
  openPositionsByGender[gender] = positions
  nomineesByGender[gender] = nominees
  pendingNomsByGender[gender] = noms
  teamProposalsByGender[gender] = teams.filter(proposal => proposal.gender === gender)
  render()
}

function renderChairTeamView() {
  const canPropose = ctx.isChair
  const canDecide = ctx.isAdmin || ctx.isCouncilAdvisor
  if (!canPropose && !canDecide) return `<p class="text-sm text-[var(--muted-2)] text-center py-16">หน้านี้ใช้ได้เฉพาะประธานสภาหรือครูที่ปรึกษาสภา/แอดมินเท่านั้น</p>`

  const loading = `<p class="text-sm text-[var(--muted-2)] text-center py-10">⏳ กำลังโหลด...</p>`
  let html = ''

  if (canPropose) {
    const gender = normalizeGender(ctx.student?.gender)
    if (gender && openPositionsByGender[gender] === undefined) { loadChairTeamData(gender); html += loading }
    else if (gender) {
      const nominees = nomineesByGender[gender] || []
      const departments = ctx.positions.filter(p => p.gender === gender && p.is_active && !p.is_elected && p.position_name.startsWith('ฝ่าย') && p.position_name !== UNASSIGNED_POSITION_NAME)
      const eligibleByPosition = new Map(departments.map(position => [position.id, nominees.filter(nominee => nominee.nominee_source === 'member' || Number(nominee.position_id) === Number(position.id))]))
      const proposals = teamProposalsByGender[gender] || []
      const pending = proposals.filter(proposal => proposal.status === 'proposed')
      const statusLabel = { proposed: 'รอตรวจสอบ', approved: 'อนุมัติแล้ว', rejected: 'ส่งกลับแก้ไข' }
      const nomineeByKey = new Map(nominees.map(nominee => [nominee.nominee_key, nominee]))
      const draft = teamDraftByGender[gender] ||= Object.fromEntries(departments.map(position => [position.id, { headKey: '', memberKeys: [] }]))
      departments.forEach(position => { draft[position.id] ||= { headKey: '', memberKeys: [] } })
      let currentPositionId = teamStepByGender[gender]
      if (!departments.some(position => Number(position.id) === Number(currentPositionId))) {
        currentPositionId = departments.find(position => !draft[position.id]?.headKey || (draft[position.id]?.memberKeys?.length ?? 0) < 1)?.id ?? departments[0]?.id
        teamStepByGender[gender] = currentPositionId
      }
      const completedDepartments = departments.filter(position => {
        const selected = draft[position.id] || {}
        return !!selected.headKey && (selected.memberKeys?.length ?? 0) >= 1
          && (selected.memberKeys.length + 1) <= Number(position.seats_count)
      })
      const canBuildTeam = departments.length > 0 && completedDepartments.length === departments.length
      const activePosition = departments.find(position => Number(position.id) === Number(currentPositionId))
      const activeDraft = activePosition ? (draft[activePosition.id] ||= { headKey: '', memberKeys: [] }) : null
      const activeCandidates = activePosition ? (eligibleByPosition.get(activePosition.id) || []) : []
      const selectedHead = nomineeByKey.get(activeDraft?.headKey)
      const selectedMembers = (activeDraft?.memberKeys || []).map(key => nomineeByKey.get(key)).filter(Boolean)
      const usedStudentIds = departments.filter(position => Number(position.id) !== Number(currentPositionId)).flatMap(position => {
        const selected = draft[position.id] || {}
        return [selected.headKey, ...(selected.memberKeys || [])].map(key => nomineeByKey.get(key)?.student_id).filter(Boolean)
      })
      const departmentSteps = departments.map((position, index) => {
        const selected = draft[position.id] || {}
        const done = !!selected.headKey && (selected.memberKeys?.length ?? 0) >= 1
          && (selected.memberKeys.length + 1) <= Number(position.seats_count)
        const isCurrent = Number(position.id) === Number(currentPositionId)
        return `<button type="button" class="btn-team-step flex w-full items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-bold ${isCurrent ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]' : done ? 'border-[var(--ok-soft-line)] bg-[var(--ok-soft)] text-[#106143]' : 'border-[var(--line-soft)] bg-[var(--surface)] text-[var(--ink-2)]'}" data-position="${position.id}"><span class="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/70">${done ? '✓' : index + 1}</span><span class="min-w-0 flex-1 truncate">${esc(position.position_name)}</span><span class="shrink-0 font-normal">${done ? `${selected.memberKeys.length + 1} คน` : 'รอเลือก'}</span></button>`
      }).join('')
      const selectedCard = (nominee, role) => `<div class="flex items-center gap-3 rounded-xl border border-[var(--line-soft)] bg-[var(--surface)] p-3">${studentPhoto(nominee.students, 'w-10 h-12 shrink-0')}<div class="min-w-0 flex-1"><p class="truncate text-sm font-bold text-[var(--ink)]">${esc(nominee.students?.full_name ?? 'ไม่ระบุชื่อ')}</p><p class="truncate text-xs text-[var(--muted)]">${esc(nominee.students?.student_code ?? '')} · ${esc(nominee.students?.main_room ?? '')}</p></div><span class="rounded-full px-2.5 py-1 text-[10px] font-bold ${role === 'head' ? 'bg-[var(--gold-soft)] text-[var(--gold-ink)]' : 'bg-[var(--surface-2)] text-[var(--muted)]'}">${role === 'head' ? 'หัวหน้าฝ่าย' : 'สมาชิก'}</span>${role === 'member' ? `<button type="button" class="btn-remove-team-member rounded-lg px-2 py-1 text-sm font-bold text-[var(--bad)]" data-key="${esc(nominee.nominee_key)}" aria-label="นำสมาชิกออก">×</button>` : ''}</div>`
      const pendingBlock = pending.length
        ? `<p class="rounded-xl border border-[var(--gold-soft-line)] bg-[var(--gold-soft)] px-3 py-2 text-xs font-bold text-[var(--gold-ink)]">มีข้อเสนอรอตรวจสอบอยู่ ${pending.length} ชุด</p><p class="rounded-xl bg-[var(--surface-2)] px-4 py-3 text-xs text-[var(--muted)]">โปรดรอครูที่ปรึกษาตรวจสอบข้อเสนอชุดนี้ก่อนเริ่มชุดใหม่</p>`
        : departments.length && activePosition
          ? `<div class="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(220px,0.8fr)_minmax(0,2fr)]">
              <nav class="space-y-2" aria-label="เลือกฝ่าย">${departmentSteps}</nav>
              <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface-2)] p-4 sm:p-5" data-team-position="${activePosition.id}">
                <div class="mb-4 flex flex-wrap items-start justify-between gap-3"><div><p class="text-xs font-semibold text-[var(--muted)]">ฝ่ายที่ ${departments.findIndex(position => position.id === activePosition.id) + 1} จาก ${departments.length}</p><h3 class="mt-1 text-lg font-bold text-[var(--ink)]">${esc(activePosition.position_name)}</h3></div><span class="rounded-full bg-[var(--surface)] px-3 py-1 text-xs font-bold text-[var(--muted)]">${selectedMembers.length + (selectedHead ? 1 : 0)} / ${activePosition.seats_count} คน</span></div>
                ${activeCandidates.length < 2 ? `<p class="mb-3 rounded-xl bg-[var(--gold-soft)] px-3 py-2 text-xs text-[var(--gold-ink)]">ฝ่ายนี้มีรายชื่อให้เลือก ${activeCandidates.length} คน ต้องมีอย่างน้อย 2 คนและที่นั่งอย่างน้อย 2 ที่นั่งจึงจะเสนอได้</p>` : ''}
                <div class="space-y-2">${selectedHead ? selectedCard(selectedHead, 'head') : `<div class="rounded-xl border border-dashed border-[var(--gold-soft-line)] bg-[var(--surface)] px-4 py-5 text-center text-sm text-[var(--muted)]">เริ่มจากเลือกหัวหน้าฝ่ายก่อน</div>`}${selectedMembers.map(member => selectedCard(member, 'member')).join('')}</div>
                <div class="mt-4 flex flex-wrap gap-2"><button type="button" class="btn-pick-team-head rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm font-bold text-[var(--ink-2)]" data-position="${activePosition.id}">👑 ${selectedHead ? 'เปลี่ยนหัวหน้าฝ่าย' : 'เลือกหัวหน้าฝ่าย'}</button><button type="button" class="btn-add-team-members rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50" data-position="${activePosition.id}" ${!selectedHead || selectedMembers.length + 1 >= Number(activePosition.seats_count) ? 'disabled' : ''}>＋ เพิ่มสมาชิก</button></div>
                ${!selectedHead ? `<p class="mt-2 text-xs text-[var(--muted)]">เลือกหัวหน้าฝ่ายก่อน แล้วจึงเพิ่มสมาชิกได้</p>` : selectedMembers.length === 0 ? `<p class="mt-2 text-xs text-[var(--muted)]">เพิ่มสมาชิกอย่างน้อย 1 คนเพื่อบันทึกฝ่ายนี้</p>` : ''}
              </section>
            </div>
            <div class="mt-4 flex flex-wrap items-center justify-between gap-3"><span class="text-xs font-semibold text-[var(--muted)]">จัดครบแล้ว ${completedDepartments.length}/${departments.length} ฝ่าย · รายชื่อที่เลือกจะยังเป็นฉบับร่างจนกว่าจะยืนยันส่งให้ครู</span><button type="button" id="btn-submit-council-team" class="rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50" ${canBuildTeam ? '' : 'disabled'}>ยืนยันรายชื่อและส่งให้ครูตรวจสอบ</button></div>`
          : departments.length ? `<p class="rounded-xl bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--muted)]">กำลังเตรียมรายชื่อฝ่าย…</p>`
            : `<p class="rounded-xl bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--muted)]">ยังไม่มีการตั้งค่าฝ่ายสำหรับสภา${GENDER_LABEL[gender]}</p>`
      html += `
        <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-5 mb-5">
          <div class="flex flex-wrap items-start justify-between gap-3 mb-4"><div><p class="text-sm font-bold text-[var(--ink-2)]">👔 จัดคณะทำงานสภา${GENDER_LABEL[gender]}ทีละฝ่าย</p><p class="text-xs text-[var(--muted)] mt-1">เลือกหัวหน้าฝ่ายก่อน จากนั้นเพิ่มสมาชิกผ่านช่องค้นหา ระบบเตรียมชื่อฝ่ายไว้ให้และเก็บเป็นฉบับร่างจนกว่าจะยืนยันส่งครบทุกฝ่าย</p></div><span class="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-xs font-bold text-[var(--primary)]">${departments.length} ฝ่าย</span></div>
          <div class="mb-4 flex flex-wrap items-center gap-2 text-xs"><span class="rounded-full bg-[var(--ok-soft)] px-3 py-1 font-bold text-[#106143]">เลือกครบ ${completedDepartments.length}/${departments.length} ฝ่าย</span><span class="text-[var(--muted)]">เลือกจากสมาชิกสภาปัจจุบันทุกฝ่าย หรือผู้สมัครที่ผ่านสัมภาษณ์ในฝ่ายนั้น · ประธานไม่อยู่ในตัวเลือก</span></div>
          ${pendingBlock}
        </section>`
      if (proposals.length) html += `<section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-5 mb-5"><h3 class="text-sm font-bold text-[var(--ink)] mb-3">ประวัติข้อเสนอคณะทำงานของสภา${GENDER_LABEL[gender]}</h3><div class="space-y-2">${proposals.map(proposal => `<article class="rounded-xl border border-[var(--line-soft)] p-3"><div class="flex items-center justify-between gap-2"><span class="text-sm font-bold text-[var(--ink)]">${proposal.council_team_proposal_members?.length ?? 0} รายชื่อ</span><span class="rounded-full px-2.5 py-1 text-xs font-bold ${proposal.status === 'approved' ? 'bg-[var(--ok-soft)] text-[#106143]' : proposal.status === 'rejected' ? 'bg-[var(--bad-soft)] text-[var(--bad)]' : 'bg-[var(--gold-soft)] text-[var(--gold-ink)]'}">${statusLabel[proposal.status] || proposal.status}</span></div>${proposal.comment ? `<p class="text-xs text-[var(--muted)] mt-1">${esc(proposal.comment)}</p>` : ''}</article>`).join('')}</div></section>`
    }
  }

  if (canDecide) {
    if (teamProposalsByGender.M === undefined || teamProposalsByGender.W === undefined) {
      if (teamProposalsByGender.M === undefined) loadChairTeamData('M')
      if (teamProposalsByGender.W === undefined) loadChairTeamData('W')
      html += loading
    }
    else {
      const proposals = ['M', 'W'].flatMap(g => teamProposalsByGender[g] ?? []).filter(proposal => proposal.status === 'proposed')
      if (proposals.length) html += `<section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-5 mb-5"><div class="mb-4"><h2 class="text-lg font-bold text-[var(--ink)]">ตรวจสอบข้อเสนอคณะทำงาน</h2><p class="text-xs text-[var(--muted)] mt-1">ตรวจรายชื่อหัวหน้าและสมาชิกในทุกฝ่าย แล้วอนุมัติทั้งชุดพร้อมกัน</p></div><div class="grid grid-cols-1 2xl:grid-cols-2 gap-4">${proposals.map(proposal => {
        const entries = [...(proposal.council_team_proposal_members ?? [])].sort((a,b) => (a.council_positions?.sort_order ?? 99) - (b.council_positions?.sort_order ?? 99) || (a.position_role === 'head' ? -1 : 1))
        const groups = new Map()
        entries.forEach(entry => { const key = entry.position_id ?? entry.council_positions?.position_name; if (!groups.has(key)) groups.set(key, { name: entry.council_positions?.position_name ?? 'ฝ่าย', people: [] }); groups.get(key).people.push(entry) })
        return `<article class="rounded-xl border border-[var(--line-soft)] bg-[var(--surface-2)] p-4" data-team-proposal-card="${proposal.id}"><div class="flex items-center justify-between gap-2 mb-3"><h3 class="font-bold text-[var(--ink)]">คณะทำงานสภา${GENDER_LABEL[proposal.gender]}</h3><span class="text-xs text-[var(--muted)]">${entries.length} คน</span></div><div class="space-y-3">${[...groups.values()].map(group => `<div><p class="text-xs font-bold text-[var(--primary)]">${esc(group.name)}</p><div class="mt-1 space-y-1">${group.people.map(entry => `<div class="flex items-center gap-2 text-xs text-[var(--ink-2)]">${studentPhoto(entry.students, 'w-7 h-9')}<span class="font-bold">${entry.position_role === 'head' ? 'หัวหน้า' : 'สมาชิก'}:</span><span>${esc(entry.students?.full_name ?? '—')} · ${esc(entry.students?.main_room ?? '')}</span></div>`).join('')}</div></div>`).join('')}</div><textarea class="team-proposal-comment mt-3 w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink)]" rows="2" placeholder="ความเห็น (ถ้าไม่อนุมัติ กรุณาระบุเหตุผล)"></textarea><div class="mt-2 flex flex-wrap gap-2"><button type="button" class="btn-decide-team flex-1 rounded-lg bg-[var(--ok)] px-3 py-2 text-xs font-bold text-white" data-id="${proposal.id}" data-approve="true">อนุมัติทั้งชุดและแต่งตั้ง</button><button type="button" class="btn-decide-team flex-1 rounded-lg border border-[var(--bad-soft-line)] px-3 py-2 text-xs font-bold text-[var(--bad)]" data-id="${proposal.id}" data-approve="false">ส่งกลับแก้ไข</button></div></article>`
      }).join('')}</div></section>`
      else html += `<section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-5 mb-5"><div class="flex flex-wrap items-start justify-between gap-3"><div><h2 class="text-lg font-bold text-[var(--ink)]">ตรวจสอบข้อเสนอคณะทำงาน</h2><p class="text-xs text-[var(--muted)] mt-1">หน้านี้ใช้ตรวจและอนุมัติข้อเสนอจากประธานสภา ปุ่มอนุมัติหรือส่งกลับจะแสดงเมื่อมีข้อเสนอเข้ามา</p></div><span class="rounded-full bg-[var(--surface-2)] px-3 py-1 text-xs font-bold text-[var(--muted)]">ไม่มีรายการรอตรวจ</span></div><p class="mt-4 rounded-xl border border-[var(--line-soft)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--ink-2)]">ขณะนี้ยังไม่มีข้อเสนอคณะทำงานในวาระนี้ ให้ประธานสภาส่งรายชื่อหัวหน้าฝ่ายและสมาชิกให้ครบทุกฝ่ายก่อน</p><div class="mt-3 flex flex-wrap gap-2"><button type="button" class="goto-view rounded-xl border border-[var(--line)] px-4 py-2 text-xs font-bold text-[var(--ink-2)] hover:bg-[var(--surface-2)]" data-view="interview">ดูผลสัมภาษณ์ผู้สมัคร</button><button type="button" class="goto-view rounded-xl border border-[var(--line)] px-4 py-2 text-xs font-bold text-[var(--ink-2)] hover:bg-[var(--surface-2)]" data-view="apps">ดูใบสมัคร</button></div></section>`
    }
    html += ['M', 'W'].map(gender => {
      if (pendingNomsByGender[gender] === undefined) { loadChairTeamData(gender); return loading }
      const noms = pendingNomsByGender[gender]
      if (!noms.length) return ''
      return `
        <div class="mb-4">
          <p class="text-sm font-bold text-[var(--ink-2)] mb-2">🗳️ รออนุมัติ — สภา${GENDER_LABEL[gender]}</p>
          <div class="space-y-2.5">
            ${noms.map(n => `
              <div class="rounded-xl border border-[var(--line-soft)] p-3 bg-[var(--surface)] space-y-2" data-nom-card="${n.id}">
                <div class="flex items-center gap-3">
                  ${studentPhoto(n.council_applications?.students)}
                  <div class="min-w-0 flex-1">
                    <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(n.council_applications?.students?.full_name ?? '—')}</p>
                    <p class="text-xs text-[var(--muted)]">${esc(n.council_positions?.position_name ?? '—')}</p>
                  </div>
                </div>
                ${n.council_applications?.motivation ? `<p class="text-xs text-[var(--ink-2)] bg-[var(--surface-2)] rounded-[10px] p-2.5">${esc(n.council_applications.motivation)}</p>` : ''}
                <textarea class="nom-comment w-full border border-[var(--line)] rounded-xl px-3 py-2 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]" data-id="${n.id}" rows="2" placeholder="ความเห็น (ไม่บังคับถ้าอนุมัติ, บังคับถ้าไม่อนุมัติ)"></textarea>
                <div class="flex gap-2">
                  <button type="button" class="btn-decide-nomination flex-1 py-2 rounded-[10px] border border-[var(--bad-soft-line)] text-[var(--bad)] text-xs font-bold" data-id="${n.id}" data-approve="false">❌ ไม่อนุมัติ</button>
                  <button type="button" class="btn-decide-nomination flex-1 py-2 rounded-[10px] bg-[var(--ok)] hover:bg-[#106143] text-white text-xs font-bold" data-id="${n.id}" data-approve="true">✅ อนุมัติ</button>
                </div>
              </div>`).join('')}
          </div>
        </div>`
    }).join('')
  }

  return html || `<p class="text-sm text-[var(--muted-2)] text-center py-16">ยังไม่มีรายการรอดำเนินการ</p>`
}

async function openCouncilPrayerDutyManager() {
  if (ctx?.role !== 'student' || !ctx?.isChair || ctx?.chairGender !== 'W') {
    return showToast('หน้านี้ใช้ได้เฉพาะประธานสภานักเรียนหญิง', 'error')
  }
  if (document.getElementById('council-prayer-duty-overlay')) return

  const overlay = document.createElement('div')
  overlay.id = 'council-prayer-duty-overlay'
  overlay.className = 'fixed inset-0 z-[200] overflow-y-auto bg-[var(--bg)] p-3 sm:p-5'
  overlay.innerHTML = `<div class="mx-auto max-w-4xl">
    <header class="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] px-4 py-3">
      <h1 class="text-lg font-bold text-[var(--ink)]">เวรสแกนละหมาดปกติ</h1>
      <button type="button" id="council-prayer-duty-close" class="rounded-xl border border-[var(--line)] px-3 py-2 text-sm font-bold text-[var(--ink-2)] hover:bg-[var(--surface-2)]">← กลับระบบสภา</button>
    </header>
    <main id="council-prayer-duty-content" class="space-y-4"><div class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--muted)]">กำลังโหลดรายชื่อและตารางเวร…</div></main>
  </div>`
  document.body.append(overlay)
  overlay.querySelector('#council-prayer-duty-close')?.addEventListener('click', () => overlay.remove())

  try {
    const activeTerm = councilTerms.find(term => term.status === 'active')
    if (!activeTerm) throw new Error('ไม่พบวาระสภาที่กำลังดำรงตำแหน่ง')
    const [members, config] = await Promise.all([
      getCouncilMembers(null, activeTerm.id),
      getSystemConfig(),
    ])
    const femaleMembers = members.filter(member => member.status === 'active'
      && normalizeGender(member.council_positions?.gender) === 'W'
      && member.students?.id && member.students?.student_code)
    const memberIds = [...new Set(femaleMembers.map(member => Number(member.students.id)).filter(Number.isFinite))]
    const { data: scannerPermissions, error: scannerError } = memberIds.length
      ? await supabase.from('students').select('id, can_scan_prayer').in('id', memberIds)
      : { data: [], error: null }
    if (scannerError) throw scannerError
    const permittedIds = new Set((scannerPermissions ?? []).filter(row => row.can_scan_prayer).map(row => Number(row.id)))
    const candidates = femaleMembers
      .filter(member => permittedIds.has(Number(member.students.id)))
      .map(member => ({
        id: Number(member.students.id),
        code: String(member.students.student_code).trim(),
        name: member.students.full_name ?? 'ไม่ระบุชื่อ',
        room: member.students.main_room ?? 'ไม่ระบุห้อง',
        position: member.council_positions?.position_name ?? 'สมาชิกสภา',
        image: member.students.image_url || member.students.photo_url || '',
      }))
      .sort((a, b) => a.name.localeCompare(b.name, 'th'))

    const days = [
      { key: 'Sun', name: 'วันอาทิตย์' }, { key: 'Mon', name: 'วันจันทร์' },
      { key: 'Tue', name: 'วันอังคาร' }, { key: 'Wed', name: 'วันพุธ' },
      { key: 'Thu', name: 'วันพฤหัสบดี' },
    ]
    const configCodes = value => [...new Set(String(value ?? '').split(/[\s,]+/).map(code => code.trim()).filter(Boolean))]
    const dayDrafts = Object.fromEntries(days.map(day => [day.key, {
      start: String(config[`prayerScan${day.key}StartTime`] || config.prayerScanStartTime || '12:20').slice(0, 5),
      end: String(config[`prayerScan${day.key}EndTime`] || config.prayerScanEndTime || '12:50').slice(0, 5),
      codes: new Set(configCodes(config[`prayerScanner${day.key}`]).filter(code => candidates.some(student => student.code === code))),
    }]))
    let activeDay = 'Sun'
    const panel = overlay.querySelector('#council-prayer-duty-content')

    const drawDay = () => {
      const draft = dayDrafts[activeDay]
      const day = days.find(item => item.key === activeDay)
      const candidateHtml = candidates.map(student => `<label class="prayer-duty-candidate flex items-center gap-3 rounded-xl border border-[var(--line-soft)] bg-[var(--surface)] p-3 hover:bg-[var(--surface-2)]" data-search="${esc(`${student.name} ${student.code} ${student.room} ${student.position}`.toLowerCase())}">
        <input type="checkbox" class="prayer-duty-member h-4 w-4 rounded border-[var(--line)] accent-[var(--ok)]" value="${student.id}" ${draft.codes.has(student.code) ? 'checked' : ''}>
        ${student.image ? `<img src="${esc(student.image)}" alt="" class="h-11 w-9 rounded-lg object-cover object-top">` : `<span class="grid h-11 w-9 place-items-center rounded-lg bg-[var(--surface-2)] text-sm font-bold text-[var(--ink-2)]">${esc(student.name.slice(0, 1))}</span>`}
        <span class="min-w-0 flex-1"><b class="block truncate text-sm text-[var(--ink)]">${esc(student.name)}</b><span class="block truncate text-xs text-[var(--muted)]">${esc(student.code)} · ${esc(student.room)} · ${esc(student.position)}</span></span>
      </label>`).join('')

      panel.innerHTML = `<section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5">
        <h2 class="text-base font-bold text-[var(--ink)]">กำหนดผู้สแกนและเวลาแยกตามวัน</h2>
        <p class="mt-1 text-sm text-[var(--muted)]">เลือกได้เฉพาะสมาชิกหญิงในวาระปัจจุบันที่ได้รับสิทธิ์สแกนละหมาดจากฝ่ายอีบาดัตแล้ว</p>
        <p class="mt-1 text-xs text-[var(--muted)]">เวลาเริ่มและสิ้นสุดที่ตั้งในหน้านี้ใช้กับระบบสแกนละหมาดปกติของวันนั้น</p>
      </section>
      <nav class="flex gap-2 overflow-x-auto rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-2" role="tablist" aria-label="เลือกวันจัดเวร">
        ${days.map(item => `<button type="button" role="tab" aria-selected="${item.key === activeDay}" data-prayer-duty-day="${item.key}" class="shrink-0 rounded-xl px-4 py-2.5 text-sm font-bold ${item.key === activeDay ? 'bg-[var(--primary)] text-white' : 'text-[var(--ink-2)] hover:bg-[var(--surface-2)]'}">${item.name}</button>`).join('')}
      </nav>
      <form id="council-prayer-duty-form" class="space-y-4">
        <section class="grid gap-3 rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:grid-cols-2 sm:p-5">
          <label class="text-sm font-semibold text-[var(--ink-2)]">${day.name} · เริ่มสแกน<input name="start" type="time" value="${esc(draft.start)}" required class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-3 font-mono text-base text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-45)]"></label>
          <label class="text-sm font-semibold text-[var(--ink-2)]">${day.name} · สิ้นสุดการสแกน<input name="end" type="time" value="${esc(draft.end)}" required class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-3 font-mono text-base text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-45)]"></label>
        </section>
        <section class="overflow-hidden rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)]">
          <div class="space-y-3 border-b border-[var(--line-soft)] p-4">
            <div class="flex flex-wrap items-center justify-between gap-2"><div><h3 class="font-bold text-[var(--ink)]">สมาชิกผู้รับเวร · ${draft.codes.size} คน</h3><p class="text-xs text-[var(--muted)]">${candidates.length ? `เลือกจากสมาชิกที่มีสิทธิ์สแกน ${candidates.length} คน` : 'ยังไม่มีสมาชิกที่ได้รับสิทธิ์สแกน'}</p></div><button type="button" id="prayer-duty-select-visible" ${candidates.length ? '' : 'disabled'} class="rounded-xl border border-[var(--line)] px-3 py-2 text-xs font-bold text-[var(--ink-2)] disabled:opacity-50">เลือก/ยกเลิกที่แสดง</button></div>
            <input id="prayer-duty-search" type="search" autocomplete="off" placeholder="ค้นหาชื่อ รหัส ห้อง หรือฝ่าย" class="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-45)]">
          </div>
          <div id="prayer-duty-candidates" class="grid max-h-[55vh] gap-2 overflow-auto p-3 sm:grid-cols-2">${candidateHtml || '<p class="col-span-full rounded-xl border border-dashed border-[var(--line)] p-6 text-center text-sm text-[var(--muted)]">ไม่มีรายชื่อที่เลือกได้ กรุณาให้ฝ่ายอีบาดัตมอบสิทธิ์สแกนก่อน</p>'}</div>
        </section>
        <button type="submit" class="w-full rounded-xl bg-[var(--ok)] px-4 py-3 text-sm font-bold text-white hover:brightness-95 disabled:opacity-50">บันทึกเวรและเวลาของ${day.name}</button>
      </form>`

      const form = panel.querySelector('#council-prayer-duty-form')
      const captureDraft = () => {
        if (!form) return
        dayDrafts[activeDay].start = form.elements.start.value
        dayDrafts[activeDay].end = form.elements.end.value
        dayDrafts[activeDay].codes = new Set([...form.querySelectorAll('.prayer-duty-member:checked')]
          .map(input => candidates.find(student => student.id === Number(input.value))?.code).filter(Boolean))
      }
      form?.addEventListener('input', event => {
        captureDraft()
        if (event.target.id === 'prayer-duty-search') {
          const query = event.target.value.trim().toLowerCase()
          panel.querySelectorAll('.prayer-duty-candidate').forEach(row => row.classList.toggle('hidden', !!query && !row.dataset.search.includes(query)))
        }
        const count = form.querySelectorAll('.prayer-duty-member:checked').length
        const title = form.querySelector('h3')
        if (title) title.textContent = `สมาชิกผู้รับเวร · ${count} คน`
      })
      form?.addEventListener('change', captureDraft)
      panel.querySelector('#prayer-duty-select-visible')?.addEventListener('click', () => {
        const visible = [...panel.querySelectorAll('.prayer-duty-candidate:not(.hidden) .prayer-duty-member')]
        const select = visible.length > 0 && !visible.every(input => input.checked)
        visible.forEach(input => { input.checked = select })
        captureDraft()
        const title = form.querySelector('h3')
        if (title) title.textContent = `สมาชิกผู้รับเวร · ${draft.codes.size} คน`
      })
      form?.addEventListener('submit', async event => {
        event.preventDefault()
        captureDraft()
        const submit = form.querySelector('button[type="submit"]')
        if (!draft.start || !draft.end || draft.start >= draft.end) {
          showToast('เวลาเริ่มสแกนต้องอยู่ก่อนเวลาสิ้นสุด', 'warning')
          return
        }
        submit.disabled = true
        submit.textContent = 'กำลังบันทึก…'
        try {
          const studentIds = candidates.filter(student => draft.codes.has(student.code)).map(student => student.id)
          const { data, error } = await supabase.rpc('set_council_prayer_scanner_duty', {
            p_day: activeDay,
            p_student_ids: studentIds,
            p_start_time: draft.start,
            p_end_time: draft.end,
          })
          if (error) throw error
          const savedCodes = new Set(configCodes(data?.scanner_codes))
          draft.codes = new Set(candidates.filter(student => savedCodes.has(student.code)).map(student => student.code))
          config[`prayerScan${activeDay}StartTime`] = data?.start_time ?? draft.start
          config[`prayerScan${activeDay}EndTime`] = data?.end_time ?? draft.end
          showToast(`บันทึกเวรและเวลา${day.name}แล้ว`, 'success')
          drawDay()
        } catch (error) {
          showToast('บันทึกเวรไม่สำเร็จ: ' + getFriendlyErrorMessage(error), 'error')
          submit.disabled = false
          submit.textContent = `บันทึกเวรและเวลาของ${day.name}`
        }
      })
    }

    panel.addEventListener('click', event => {
      const tab = event.target.closest('[data-prayer-duty-day]')
      if (!tab || tab.dataset.prayerDutyDay === activeDay) return
      activeDay = tab.dataset.prayerDutyDay
      drawDay()
    })
    drawDay()
  } catch (error) {
    const panel = overlay.querySelector('#council-prayer-duty-content')
    if (panel) panel.innerHTML = `<div class="rounded-2xl border border-[var(--bad-soft-line)] bg-[var(--bad-soft)] p-5 text-sm text-[var(--bad)]">โหลดหน้าจัดเวรไม่สำเร็จ: ${esc(getFriendlyErrorMessage(error))}</div>`
  }
}

async function openCouncilIbadatPrayerAdmin() {
  if (!ctx?.canScanIbadatPrayer) return showToast('บัญชีนี้ไม่มีสิทธิ์จัดการผู้สแกนฝ่ายอีบาดัต', 'error')
  if (document.getElementById('council-ibadat-prayer-admin-overlay')) return
  const activeTerm = councilTerms.find(term => term.status === 'active')
  if (!activeTerm) return showToast('ไม่พบวาระสภาที่กำลังดำรงตำแหน่ง', 'warning')
  let councilMembers
  try {
    councilMembers = (await getCouncilMembers(null, activeTerm.id)).filter(member => member.status === 'active')
  } catch (error) {
    return showToast('โหลดรายชื่อสภาปัจจุบันไม่สำเร็จ: ' + getFriendlyErrorMessage(error), 'error')
  }
  const overlay = document.createElement('div')
  overlay.id = 'council-ibadat-prayer-admin-overlay'
  overlay.className = 'fixed inset-0 z-[200] overflow-y-auto bg-slate-50 p-3 sm:p-5'
  overlay.innerHTML = `
    <div class="mx-auto max-w-5xl">
      <header class="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
        <h1 class="text-lg font-bold text-slate-800">คะแนนละหมาด</h1>
        <button type="button" id="council-prayer-dashboard-close" aria-label="กลับระบบสภ"
          class="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50">← กลับระบบสภา</button>
      </header>
      <main id="council-ibadat-prayer-admin-content" class="min-h-[70vh]"><div class="py-16 text-center text-sm text-slate-400">กำลังเปิดหน้ามอบสิทธิ์สแกนเนอร์…</div></main>
    </div>`
  document.body.append(overlay)
  document.getElementById('council-prayer-dashboard-close')?.addEventListener('click', () => overlay.remove())
  try {
    const { renderPrayerAdmin } = await import('./views.js')
    const councilStudentIds = new Set(councilMembers.map(member => Number(member.student_id)).filter(Number.isFinite))
    const ibadatScannerCandidates = councilMembers
      .filter(member => !member.council_positions?.is_elected && member.students?.id)
      .map(member => ({
        id: Number(member.students.id),
        code: String(member.students.student_code ?? ''),
        name: member.students.full_name ?? '',
        room: member.students.main_room ?? '',
        gender: member.council_positions.gender ?? member.students.gender ?? '',
        position_id: Number(member.position_id),
        position_name: member.council_positions?.position_name ?? 'ไม่ระบุฝ่าย',
        image_url: member.students.image_url || member.students.photo_url || '',
      }))
    await renderPrayerAdmin(ctx.teacher ?? null, {
      councilPrayerAccess: true,
      councilStudentIds,
      councilScannerCandidates: ibadatScannerCandidates,
      initialTab: 'scanners',
    })
  } catch (error) {
    overlay.remove()
    showToast('เปิดหน้ามอบสิทธิ์ไม่สำเร็จ: ' + getFriendlyErrorMessage(error), 'error')
  }
}

async function openCouncilIbadatPrayerScanner() {
  if (!ctx?.canScanIbadatPrayer) return showToast('บัญชีนี้ไม่มีสิทธิ์สแกนละหมาดฝ่ายอีบาดัต', 'error')
  const actor = ctx.role === 'teacher' ? ctx.teacher : ctx.student
  if (!actor) return showToast('โหลดข้อมูลผู้ใช้งานไม่สำเร็จ กรุณาออกจากระบบแล้วเข้าใหม่', 'error')
  const overlay = document.createElement('div')
  overlay.id = 'council-ibadat-prayer-scanner-overlay'
  overlay.className = 'fixed inset-0 z-[200] overflow-y-auto bg-white'
  overlay.innerHTML = '<div id="stu-content" class="min-h-screen w-full bg-white"></div>'
  document.body.append(overlay)
  try {
    const { renderStudentPrayerScanner } = await import('./student-views.js')
    await renderStudentPrayerScanner(actor, {
      authorizedByCouncil: true,
      onBack: () => overlay.remove(),
    })
  } catch (error) {
    overlay.remove()
    showToast('เปิดหน้าสแกนไม่สำเร็จ: ' + getFriendlyErrorMessage(error), 'error')
  }
}

const SETTINGS_TAB_RENDERERS = {
  general: renderSettingsGeneral, positions: renderSettingsPositions,
  criteria: renderSettingsCriteria, modules: renderSettingsModules,
}

function renderSettingsView() {
  if (!(ctx.isAdmin || ctx.isCouncilAdvisor)) return `<p class="text-sm text-[var(--muted-2)] text-center py-16">หน้านี้ใช้ได้เฉพาะแอดมินหรือครูที่ปรึกษาสภาเท่านั้น</p>`
  if (!SETTINGS_TABS.some(t => t.id === settingsTab)) settingsTab = 'general'
  return `
    <div class="flex gap-2 mb-4 overflow-x-auto pb-1">
      ${SETTINGS_TABS.map(t => `
        <button type="button" class="settings-tab-btn flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold transition ${t.id === settingsTab ? 'bg-[var(--primary)] text-white' : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--muted)]'}" data-tab="${t.id}">${esc(t.label)}</button>`).join('')}
    </div>
    <div>${SETTINGS_TAB_RENDERERS[settingsTab]()}</div>`
}

// ─── หน้าที่/งานของฉัน (สมาชิกสภา) — 2 แท็บย่อย (สเปคข้อ 8.8) ─────────────────────────────
let myDutySubtab = 'duty' // 'duty' | 'work'
let myRoutines = null // null = ยังไม่โหลด
let myRoutineLogDone = null // Set<routineId> — รูทีนที่ติ๊กแล้วในสัปดาห์นี้
let myAssignments = null

const DAY_NAMES = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์']

function currentWeekStart() {
  const d = new Date()
  const day = d.getDay()
  const diff = (day === 0 ? -6 : 1) - day
  const monday = new Date(d)
  monday.setDate(d.getDate() + diff)
  monday.setHours(0, 0, 0, 0)
  return monday.toISOString().slice(0, 10)
}

async function loadMyDutyData() {
  if (isRolePreviewActive()) return
  const member = ctx.membership[0]
  if (!member) { myRoutines = []; myRoutineLogDone = new Set(); myAssignments = []; render(); return }
  const [routines, assignments] = await Promise.all([
    getMyRoutines(member.id).catch(() => []),
    getMyAssignments(member.id).catch(() => []),
  ])
  myRoutines = routines
  myAssignments = assignments
  myRoutineLogDone = await getRoutineLogsForWeek(routines.map(r => r.id), currentWeekStart()).catch(() => new Set())
  render()
}

function renderMyDutyView() {
  const member = ctx.membership[0]
  if (!member) return `<p class="text-sm text-[var(--muted-2)] text-center py-16">หน้านี้ใช้ได้เฉพาะสมาชิกสภาที่ล็อกอินอยู่เท่านั้น</p>`
  if (myRoutines === null) { loadMyDutyData(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }

  const tabs = `
    <div class="flex gap-2 mb-4">
      <button type="button" class="myduty-subtab-btn flex-1 py-2.5 rounded-full text-sm font-bold transition ${myDutySubtab === 'duty' ? 'bg-[var(--primary)] text-white' : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--muted)]'}" data-tab="duty">หน้าที่</button>
      <button type="button" class="myduty-subtab-btn flex-1 py-2.5 rounded-full text-sm font-bold transition ${myDutySubtab === 'work' ? 'bg-[var(--primary)] text-white' : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--muted)]'}" data-tab="work">งานของฉัน</button>
    </div>`

  return `${tabs}${myDutySubtab === 'duty' ? renderMyDutyTab(member) : renderMyWorkTab()}`
}

function renderMyDutyTab(member) {
  const doneCount = myRoutines.filter(r => myRoutineLogDone.has(r.id)).length
  const pct = myRoutines.length ? Math.round((doneCount / myRoutines.length) * 100) : 0
  return `
    <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 mb-4">
      <div class="flex items-center gap-3">
        ${studentPhoto(ctx.student, 'w-14 h-18')}
        <div class="min-w-0 flex-1">
          <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(member.council_positions?.position_name ?? '—')}</p>
          <p class="text-xs text-[var(--muted)]">${member.source === 'elected' ? '🗳️ มาจากการเลือกตั้ง' : '✅ ได้รับการแต่งตั้ง'} · ${member.term_start_date ? new Date(member.term_start_date).toLocaleDateString('th-TH', { dateStyle: 'medium' }) : '—'}</p>
        </div>
      </div>
    </div>
    <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4">
      <div class="flex items-center justify-between mb-2">
        <p class="text-sm font-bold text-[var(--ink-2)]">📅 รูทีนประจำสัปดาห์นี้</p>
        <span class="text-xs font-bold text-[var(--primary)]">${doneCount}/${myRoutines.length}</span>
      </div>
      <div class="w-full h-2 rounded-full bg-[var(--bg-2)] overflow-hidden mb-3"><div class="h-full bg-[var(--primary)]" style="width:${pct}%"></div></div>
      ${myRoutines.length ? `<div class="space-y-1.5">${myRoutines.map(r => {
        const done = myRoutineLogDone.has(r.id)
        return `
        <div class="flex items-center gap-2 rounded-xl border ${done ? 'border-[var(--ok-soft-line)] bg-[var(--ok-soft)]' : 'border-[var(--line-soft)]'} pl-3 pr-1 py-1.5">
          <label class="flex items-center gap-3 min-w-0 flex-1 py-1 cursor-pointer">
            <input type="checkbox" class="routine-check w-5 h-5 flex-shrink-0 accent-[var(--primary)]" data-id="${r.id}" ${done ? 'checked' : ''} />
            <div class="min-w-0 flex-1">
              <p class="text-sm ${done ? 'text-[var(--ok)] line-through' : 'text-[var(--ink-2)]'} truncate">${esc(r.task)}</p>
              <p class="text-[0.6875rem] text-[var(--muted-2)]">${r.day_of_week != null ? DAY_NAMES[r.day_of_week] : ''}${r.time_range ? ' · ' + esc(r.time_range) : ''}${r.location ? ' · ' + esc(r.location) : ''}</p>
            </div>
          </label>
          <button type="button" aria-label="ลบรูทีนนี้" class="btn-remove-routine min-w-10 min-h-10 rounded-lg flex items-center justify-center text-[var(--bad)] hover:bg-[var(--bad-soft)] flex-shrink-0" data-id="${r.id}">${councilIcon('x', 'w-4 h-4')}</button>
        </div>`
      }).join('')}</div>` : '<p class="text-xs text-[var(--muted-2)] text-center py-4">ยังไม่มีรูทีน — เพิ่มได้ด้านล่าง</p>'}
      <form id="routine-add-form" class="grid grid-cols-2 gap-2 mt-3">
        <select name="dayOfWeek" class="col-span-2 border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]">
          <option value="">— วัน (ไม่บังคับ) —</option>
          ${DAY_NAMES.map((d, i) => `<option value="${i}">${d}</option>`).join('')}
        </select>
        <input name="timeRange" placeholder="เวลา เช่น 07:00-07:20" class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]" />
        <input name="location" placeholder="สถานที่" class="border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]" />
        <input name="task" required placeholder="งานที่ต้องทำ" class="col-span-2 border border-[var(--line)] rounded-[10px] px-2.5 py-2 text-xs bg-[var(--surface)] text-[var(--ink)]" />
        <button type="submit" class="col-span-2 py-2 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-xs font-bold">+ เพิ่มรูทีน</button>
      </form>
    </div>`
}

function renderMyWorkTab() {
  const openTasks = myAssignments.filter(a => a.status !== 'done')
  const doneTasks = myAssignments.filter(a => a.status === 'done')
  const taskCard = a => `
    <label class="flex items-center gap-2.5 rounded-xl border ${a.status === 'done' ? 'border-[var(--ok-soft-line)] bg-[var(--ok-soft)]' : 'border-[var(--line-soft)] bg-[var(--surface)]'} p-3 min-h-12 cursor-pointer">
      <input type="checkbox" class="assignment-check w-5 h-5 flex-shrink-0 accent-[var(--primary)]" data-id="${a.id}" ${a.status === 'done' ? 'checked' : ''} />
      <div class="min-w-0 flex-1">
        <p class="text-sm ${a.status === 'done' ? 'text-[var(--ok)] line-through' : 'text-[var(--ink)]'}">${esc(a.task)}</p>
        <p class="text-[0.6875rem] text-[var(--muted-2)]">${a.due_date ? 'กำหนดส่ง ' + new Date(a.due_date).toLocaleDateString('th-TH', { dateStyle: 'medium' }) : 'ไม่กำหนดวัน'}</p>
      </div>
      <span class="text-[0.6875rem] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${a.status === 'done' ? 'bg-[var(--ok-soft)] text-[var(--ok)] border border-[var(--ok-soft-line)]' : 'bg-[var(--gold-soft)] text-[var(--gold-ink)] border border-[var(--gold-soft-line)]'}">${a.status === 'done' ? 'ส่งงานแล้ว' : 'กำลังทำ'}</span>
    </label>`
  return `
    <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 mb-4 text-center">
      <p class="text-sm font-bold text-[var(--ink-2)] mb-2">🎫 QR เช็คอินกิจกรรมของฉัน</p>
      <p class="text-xs text-[var(--muted-2)] mb-3">แสดงให้ผู้ดูแลกิจกรรมสแกนเพื่อเช็คอิน</p>
      <button type="button" id="btn-show-my-council-qr" class="px-6 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold">แสดง QR ของฉัน</button>
    </div>
    <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4">
      <p class="text-sm font-bold text-[var(--ink-2)] mb-3">📋 งานที่ได้รับมอบหมาย (${doneTasks.length}/${myAssignments.length} เสร็จแล้ว)</p>
      ${myAssignments.length ? `<div class="space-y-2">${[...openTasks, ...doneTasks].map(taskCard).join('')}</div>` : `<p class="text-xs text-[var(--muted-2)] text-center py-6">ยังไม่มีงานที่ได้รับมอบหมาย</p>`}
    </div>`
}

function showMyCouncilQr(student) {
  document.getElementById('council-my-qr-modal')?.remove()
  const modal = document.createElement('div')
  modal.id = 'council-my-qr-modal'
  modal.className = 'fixed inset-0 z-[300] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4'
  modal.innerHTML = `
    <div class="bg-[var(--surface)] rounded-3xl shadow-2xl w-full max-w-sm p-6 text-center">
      <p class="text-lg font-bold text-[var(--ink)]">🎫 QR เช็คอินของฉัน</p>
      <p class="text-sm font-semibold text-[var(--primary)] mt-1">${esc(student.full_name)}</p>
      <div class="w-56 h-56 mx-auto my-4 bg-[var(--surface-2)] border border-[var(--line)] rounded-2xl flex items-center justify-center">
        <canvas id="council-my-qr-canvas" class="w-48 h-48"></canvas>
      </div>
      <p class="text-xs text-[var(--muted-2)]">หมดอายุใน <span id="council-qr-timer">60</span> วินาที (สร้างใหม่อัตโนมัติ)</p>
      <button type="button" id="btn-close-council-qr" class="w-full mt-4 py-2.5 rounded-xl border border-[var(--line)] text-sm text-[var(--ink-2)]">ปิด</button>
    </div>`
  document.body.appendChild(modal)
  const canvas = modal.querySelector('#council-my-qr-canvas')
  const draw = async () => {
    const payload = `SQ:${student.student_code}:${Math.floor(Date.now() / 1000)}`
    try { await QRCode.toCanvas(canvas, payload, { width: 190, margin: 1.5, color: { dark: '#111827', light: '#FFFFFF' } }) } catch { /* วาดไม่สำเร็จ ปล่อยแคนวาสว่าง ไม่บล็อกการปิดหน้าต่าง */ }
  }
  draw()
  let secs = 60
  const timerEl = modal.querySelector('#council-qr-timer')
  const timer = setInterval(() => {
    secs -= 1
    if (timerEl) timerEl.textContent = String(secs)
    if (secs <= 0) { secs = 60; draw() }
  }, 1000)
  const close = () => { clearInterval(timer); modal.remove() }
  modal.querySelector('#btn-close-council-qr').addEventListener('click', close)
  modal.addEventListener('click', e => { if (e.target === modal) close() })
}

// ─── สรุปของฉัน — กิจกรรม/กำหนดการ + ผลเช็คชื่อ % + สถานะเทียบเกณฑ์ที่แอดมิน/ครูที่ปรึกษาตั้งไว้ ──
// หน้าเดียวจบสำหรับสมาชิกสภา ไม่ต้องไปนับเองจากหน้ากิจกรรม — ตัวเลข % เป็นข้อมูลให้ดูเฉย ๆ
// (ไม่ตัดสินผ่าน/ไม่ผ่านอัตโนมัติ ครูที่ปรึกษาเป็นคนตัดสินใจสุดท้ายเสมอ ตามที่ตกลงกันไว้)
let mySummaryData = null // { activities, myAttendance } | null = ยังไม่โหลด

async function loadMySummary() {
  if (isRolePreviewActive()) return
  const member = ctx.membership.find(m => m.status === 'active') || ctx.membership[0]
  if (!member || !ctx.student) {
    mySummaryData = { activities: [], myAttendance: [] }
    myDailyDutyOverview = { unavailable: false, membership_id: null, records: [] }
    render()
    return
  }
  const reqTermId = selectedCouncilTermId
  const [summaryRes, dutyRes, critRes, evalRes] = await Promise.allSettled([
    getMyActivityAttendanceSummary(ctx.student.id, member.council_positions?.gender, electionYear),
    reqTermId ? getMyCouncilDailyDutyOverview(reqTermId) : Promise.resolve({ unavailable: false, membership_id: null, records: [] }),
    evalCriteria === null ? getEvaluationCriteria() : Promise.resolve(evalCriteria),
    evaluations === null ? getCouncilEvaluations(electionYear, reqTermId) : Promise.resolve(null),
  ])
  mySummaryData = summaryRes.status === 'fulfilled' ? summaryRes.value : { activities: [], myAttendance: [] }
  myDailyDutyOverview = dutyRes.status === 'fulfilled' ? dutyRes.value : { unavailable: true, membership_id: null, records: [] }
  if (critRes.status === 'fulfilled') evalCriteria = critRes.value ?? []
  if (evalRes.status === 'fulfilled' && Array.isArray(evalRes.value)) {
    evaluations = Object.fromEntries(evalRes.value.map(r => [r.member_id, r]))
  }
  render()
}

function renderMySummaryView() {
  const member = ctx.membership.find(m => m.status === 'active') || ctx.membership[0]
  if (!member) return `<p class="text-sm text-[var(--muted-2)] text-center py-16">หน้านี้ใช้ได้เฉพาะสมาชิกสภาที่ล็อกอินอยู่เท่านั้น</p>`
  if (mySummaryData === null || myDailyDutyOverview === null) { loadMySummary(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลดสรุปและสถิติของคุณ...</p>` }

  const countAsr = ctx.cfg?.council_duty_asr_counts_for_evaluation === 'true'
  const minAttendancePct = ctx.cfg?.council_min_attendance_pct ? Number(ctx.cfg.council_min_attendance_pct) : 80
  const myAttendanceIds = new Set((mySummaryData?.myAttendance ?? []).map(r => Number(r.activity_id)))
  const dutyRows = myDailyDutyOverview?.records ?? []
  const mandatorySummary = computeMandatoryAttendanceSummary({
    dailyDutyRows: dutyRows,
    activities: mySummaryData?.activities ?? [],
    myAttendanceIds,
    countAsr,
    minAttendancePct,
  })
  return renderMemberSummaryDetailView({
    mandatorySummary,
    dutyUnavailable: Boolean(myDailyDutyOverview?.unavailable),
    dutyRows,
    activities: mySummaryData?.activities ?? [],
    myAttendanceIds,
    evaluation: evaluations?.[member.id] ?? null,
    evalCriteria: evalCriteria ?? [],
    member,
    esc,
  })
}

// ─── มอบหมายงาน (ประธาน) — สเปคข้อ 8.7 ───────────────────────────────────────────
const assignmentsByGender = {} // { M: [...], W: [...] } — undefined = ยังไม่โหลด

async function loadAssignmentsData(gender) {
  assignmentsByGender[gender] = await getAssignmentsForGender(gender).catch(() => [])
  render()
}

function renderAssignmentsView() {
  if (!ctx.isChair) return `<p class="text-sm text-[var(--muted-2)] text-center py-16">หน้านี้ใช้ได้เฉพาะประธานสภาเท่านั้น</p>`
  const gender = normalizeGender(ctx.student?.gender)
  if (!gender) return ''
  if (assignmentsByGender[gender] === undefined) { loadAssignmentsData(gender); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }
  const list = assignmentsByGender[gender]
  const doneCount = list.filter(a => a.status === 'done').length
  const membersOfGender = ctx.members.filter(m => m.council_positions?.gender === gender)

  const form = `
    <form id="assignment-form" class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-4 mb-4 space-y-2.5">
      <p class="text-sm font-bold text-[var(--ink-2)]">➕ มอบหมายงานใหม่ — สภา${GENDER_LABEL[gender]}</p>
      <select name="memberId" required class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]">
        <option value="">— เลือกผู้รับมอบหมาย —</option>
        ${membersOfGender.map(m => `<option value="${m.id}">${esc(m.students?.full_name ?? '—')} (${esc(m.council_positions?.position_name ?? '')})</option>`).join('')}
      </select>
      <textarea name="task" required rows="2" placeholder="รายละเอียดงาน" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm resize-none bg-[var(--surface)] text-[var(--ink)]"></textarea>
      <input name="dueDate" type="date" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)] text-[var(--ink)]" />
      <button type="submit" class="w-full py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold">มอบหมายงาน</button>
    </form>`

  if (!list.length) return `${form}<p class="text-sm text-[var(--muted-2)] text-center py-10">ยังไม่มีงานที่มอบหมาย</p>`

  const card = a => `
    <div class="rounded-xl border ${a.status === 'done' ? 'border-[var(--ok-soft-line)] bg-[var(--ok-soft)]' : 'border-[var(--line-soft)] bg-[var(--surface)]'} p-3 flex items-center gap-3">
      ${studentPhoto(a.council_members?.students)}
      <div class="min-w-0 flex-1">
        <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(a.council_members?.students?.full_name ?? '—')}</p>
        <p class="text-xs text-[var(--ink-2)]">${esc(a.task)}</p>
        <p class="text-[0.6875rem] text-[var(--muted-2)]">${a.due_date ? 'กำหนดส่ง ' + new Date(a.due_date).toLocaleDateString('th-TH', { dateStyle: 'medium' }) : 'ไม่กำหนดวัน'}</p>
      </div>
      <div class="flex flex-col items-end gap-1 flex-shrink-0">
        <span class="text-[0.6875rem] font-bold px-2 py-0.5 rounded-full ${a.status === 'done' ? 'bg-[var(--ok-soft-line)] text-[#106143]' : 'bg-[var(--gold-soft-line)] text-[var(--gold-ink)]'}">${a.status === 'done' ? 'ส่งงานแล้ว' : 'กำลังทำ'}</span>
        <button type="button" class="btn-delete-assignment text-[var(--bad)] text-xs" data-id="${a.id}">ลบ</button>
      </div>
    </div>`

  return `${form}<p class="text-xs font-bold text-[var(--muted-2)] mb-2">งานทั้งหมด (${doneCount}/${list.length} เสร็จแล้ว)</p><div class="space-y-2">${list.map(card).join('')}</div>`
}

// ─── มอบสิทธิ์บทบาทครู (แอดมิน) — สเปคข้อ 8.19 + ครูที่ปรึกษาสภาผูกฝ่ายที่ดูแล + หัวหน้าฝ่าย
// กิจการนักเรียน/ผู้อำนวยการ (2 ตำแหน่งที่ผู้ใช้ขอเพิ่ม 2026-08-16) ──────────────────────────
let studentAffairsHeads = null
let schoolDirectors = null
let editingAdvisorDeptId = null // teacherId ที่กำลังเปิดแก้ไขฝ่ายที่ดูแลอยู่ (null = ไม่มีใครเปิด)
const advisorDeptCache = {} // { [teacherId]: number[] } แคชฝ่ายที่ดูแลของครูที่ปรึกษาแต่ละคน

async function loadPermsRosters() {
  const [advisors, deptHeads, directors] = await Promise.all([
    getTeachersByPosition('council_advisor').catch(() => []),
    getTeachersByPosition('student_affairs_head').catch(() => []),
    getTeachersByPosition('school_director').catch(() => []),
  ])
  councilAdvisors = advisors
  studentAffairsHeads = deptHeads
  schoolDirectors = directors
  render()
}
async function loadAdvisorDepts(teacherId) {
  advisorDeptCache[teacherId] = await getAdvisorPositions(teacherId).catch(() => [])
  render()
}

function renderAdvisorDeptEditor(teacherId) {
  if (advisorDeptCache[teacherId] === undefined) { loadAdvisorDepts(teacherId); return `<p class="text-xs text-[var(--muted-2)] py-2">⏳ กำลังโหลด...</p>` }
  const selected = new Set(advisorDeptCache[teacherId])
  return `
    <form class="advisor-dept-form mt-3 pt-3 border-t border-[var(--line-soft)]" data-teacher-id="${teacherId}">
      <p class="text-xs font-semibold text-[var(--muted)] mb-2">ติ๊กฝ่ายที่ครูคนนี้รับผิดชอบตรวจ/รับรองเอกสารโครงการ</p>
      <div class="grid grid-cols-2 gap-1.5 mb-2">
        ${ctx.positions.map(p => `
          <label class="flex items-center gap-1.5 text-xs text-[var(--ink-2)]">
            <input type="checkbox" name="pos_${p.id}" value="${p.id}" ${selected.has(p.id) ? 'checked' : ''} />
            ${esc(p.position_name)} (${esc(GENDER_LABEL[p.gender] ?? '')})
          </label>`).join('')}
      </div>
      <button type="submit" class="px-4 py-1.5 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-xs font-bold">บันทึกฝ่าย</button>
    </form>`
}

function rosterCard(t, positionValue, showDeptEditor) {
  const expanded = editingAdvisorDeptId === t.id
  return `
    <div class="rounded-xl border border-[var(--line-soft)] p-3 bg-[var(--surface)]">
      <div class="flex items-center gap-3">
        ${t.image_url
          ? `<img src="${esc(t.image_url)}" class="w-10 h-12 rounded-[10px] object-cover border border-[var(--line)] flex-shrink-0" />`
          : `<div class="w-10 h-12 rounded-[10px] bg-[var(--primary-soft)] text-[var(--primary-70)] grid place-items-center font-bold flex-shrink-0 border border-[var(--line)]">${esc((t.full_name || '?').charAt(0))}</div>`}
        <div class="min-w-0 flex-1">
          <p class="text-sm font-bold text-[var(--ink)] truncate">${esc(t.full_name)}</p>
          <p class="text-xs text-[var(--muted)]">${esc(t.teacher_code || '')}${t.category ? ' · ' + esc(t.category) : ''} · ${t.signature_url ? '✅ มีลายเซ็นแล้ว' : '⚠️ ยังไม่มีลายเซ็น'}</p>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mt-2 pt-2 border-t border-[var(--line-soft)]">
        <button type="button" class="btn-edit-council-profile text-[0.6875rem] font-bold px-2.5 py-1 rounded-[10px] border border-[var(--line)] text-[var(--ink-2)] hover:bg-[var(--surface-2)]" data-id="${t.id}" data-name="${esc(t.full_name)}" data-image="${esc(t.image_url ?? '')}" data-signature="${esc(t.signature_url ?? '')}">✍️ รูป/ลายเซ็น</button>
        ${showDeptEditor ? `<button type="button" class="btn-toggle-advisor-depts text-[0.6875rem] font-bold px-2.5 py-1 rounded-[10px] border border-[var(--line)] text-[var(--ink-2)] hover:bg-[var(--surface-2)]" data-id="${t.id}">${expanded ? '▲ ซ่อนฝ่ายที่ดูแล' : '🏛️ ฝ่ายที่ดูแล'}</button>` : ''}
        <button type="button" class="btn-remove-teacher-position text-[0.6875rem] font-bold px-2.5 py-1 rounded-[10px] border border-[var(--bad-soft-line)] text-[var(--bad)] hover:bg-[var(--bad-soft)]" data-id="${t.id}" data-position="${positionValue}">ถอดถอน</button>
      </div>
      ${showDeptEditor && expanded ? renderAdvisorDeptEditor(t.id) : ''}
    </div>`
}

function renderPermsView() {
  if (!ctx.isAdmin) return `<p class="text-sm text-[var(--muted-2)] text-center py-16">หน้านี้ใช้ได้เฉพาะแอดมินเท่านั้น</p>`
  if (councilAdvisors === null) { loadPermsRosters(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }
  if (ivTeachers === null) { loadIvTeachers(); return `<p class="text-sm text-[var(--muted-2)] text-center py-16">⏳ กำลังโหลด...</p>` }

  const datalist = `<datalist id="council-teacher-datalist">${ivTeachers.map(t => `<option value="${esc(t.full_name)} · รหัส ${t.id}"></option>`).join('')}</datalist>`

  const section = (title, list, positionValue, showDeptEditor) => `
    <div class="mb-5">
      <p class="text-sm font-bold text-[var(--ink-2)] mb-2">${title} (${list.length} คน)</p>
      <form class="perms-add-form bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-3 mb-2 flex gap-2" data-position="${positionValue}">
        <input type="text" name="teacherText" list="council-teacher-datalist" placeholder="พิมพ์ชื่อครู แล้วเลือกจากรายการ..." required
          class="flex-1 min-w-0 border border-[var(--line)] rounded-[10px] px-3 py-2 text-sm bg-[var(--surface)] text-[var(--ink)]" />
        <button type="submit" class="px-4 py-2 rounded-[10px] bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-xs font-bold flex-shrink-0">เพิ่ม</button>
      </form>
      ${list.length ? `<div class="space-y-2">${list.map(t => rosterCard(t, positionValue, showDeptEditor)).join('')}</div>` : `<p class="text-xs text-[var(--muted-2)] text-center py-4">ยังไม่มี</p>`}
    </div>`

  return `${datalist}
    ${section('ครูที่ปรึกษาสภานักเรียน', councilAdvisors, 'council_advisor', true)}
    ${section('หัวหน้าฝ่ายกิจการนักเรียน', studentAffairsHeads, 'student_affairs_head', false)}
    ${section('ผู้อำนวยการ', schoolDirectors, 'school_director', false)}`
}

// ─── ลายเซ็น/รูปประจำตัว — วาดเองหรืออัปโหลด (mirror pattern js/terangganu.js wireSignatureInput) ──
function wireSignatureCanvas(canvasEl) {
  const g = canvasEl.getContext('2d')
  const clear = () => { g.fillStyle = '#fff'; g.fillRect(0, 0, canvasEl.width, canvasEl.height); g.strokeStyle = '#0f172a' }
  clear(); g.lineWidth = 4; g.lineCap = 'round'
  let drawing = false, drawn = false
  const pos = e => {
    const r = canvasEl.getBoundingClientRect()
    return { x: (e.clientX - r.left) * canvasEl.width / r.width, y: (e.clientY - r.top) * canvasEl.height / r.height }
  }
  canvasEl.addEventListener('pointerdown', e => { drawing = true; canvasEl.setPointerCapture?.(e.pointerId); const p = pos(e); g.beginPath(); g.moveTo(p.x, p.y) })
  canvasEl.addEventListener('pointermove', e => { if (!drawing) return; const p = pos(e); g.lineTo(p.x, p.y); g.stroke(); drawn = true })
  canvasEl.addEventListener('pointerup', () => { drawing = false })
  canvasEl.addEventListener('pointercancel', () => { drawing = false })
  return {
    clear: () => { clear(); drawn = false },
    isDrawn: () => drawn,
    toBlob: () => new Promise(resolve => canvasEl.toBlob(resolve, 'image/png')),
  }
}

function openCouncilProfileModal(teacher) {
  document.getElementById('council-profile-modal')?.remove()
  const modal = document.createElement('div')
  modal.id = 'council-profile-modal'
  modal.className = 'fixed inset-0 z-[300] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4'
  modal.innerHTML = `
    <div class="bg-[var(--surface)] rounded-2xl shadow-2xl w-full max-w-md p-5 max-h-[85vh] overflow-y-auto">
      <div class="flex items-center justify-between mb-3">
        <p class="text-base font-bold text-[var(--ink)]">✍️ รูปและลายเซ็น — ${esc(teacher.full_name)}</p>
        <button type="button" id="btn-close-council-profile" class="text-[var(--muted)] hover:text-[var(--bad)] text-2xl leading-none flex-shrink-0">✕</button>
      </div>
      <div class="space-y-4">
        <div>
          <p class="text-xs font-bold text-[var(--muted)] mb-1.5">รูปประจำตัว</p>
          <div class="flex items-center gap-3">
            ${teacher.image_url ? `<img src="${esc(teacher.image_url)}" class="w-14 h-[4.5rem] rounded-[10px] object-cover border border-[var(--line)] flex-shrink-0" />` : `<div class="w-14 h-[4.5rem] rounded-[10px] bg-[var(--primary-soft)] text-[var(--primary-70)] grid place-items-center font-bold border border-[var(--line)] flex-shrink-0">${esc((teacher.full_name || '?').charAt(0))}</div>`}
            <input type="file" id="council-profile-photo-file" accept="image/*" class="text-xs flex-1 min-w-0" />
          </div>
        </div>
        <div>
          <p class="text-xs font-bold text-[var(--muted)] mb-1.5">ลายเซ็น</p>
          ${teacher.signature_url ? `<img src="${esc(teacher.signature_url)}" class="h-16 max-w-full object-contain bg-white border border-[var(--line)] rounded-lg p-1 mb-2" />` : ''}
          <canvas id="council-signature-canvas" width="700" height="220" class="w-full h-32 border border-[var(--line)] rounded-xl bg-white touch-none"></canvas>
          <button type="button" id="council-signature-clear" class="text-xs text-[var(--bad)] mt-1">ล้างลายเซ็น</button>
          <p class="text-xs font-medium text-[var(--muted)] mt-2 mb-1">หรืออัปโหลดรูปลายเซ็น</p>
          <input type="file" id="council-signature-file" accept="image/*" class="text-xs" />
        </div>
        <button type="button" id="council-profile-save" class="w-full py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold">บันทึก</button>
      </div>
    </div>`
  document.body.appendChild(modal)

  const canvas = modal.querySelector('#council-signature-canvas')
  const sig = wireSignatureCanvas(canvas)
  modal.querySelector('#council-signature-clear').addEventListener('click', () => sig.clear())
  modal.querySelector('#btn-close-council-profile').addEventListener('click', () => modal.remove())
  modal.addEventListener('click', e => { if (e.target === modal) modal.remove() })

  modal.querySelector('#council-profile-save').addEventListener('click', async () => {
    const btn = modal.querySelector('#council-profile-save')
    btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
    try {
      const photoFile = modal.querySelector('#council-profile-photo-file').files?.[0]
      if (photoFile) {
        const url = await uploadCouncilTeacherPhoto(teacher.id, photoFile)
        await updateMyPhoto(teacher.id, url)
        if (ctx.teacher && ctx.teacher.id === teacher.id) ctx.teacher.image_url = url
      }
      const sigFile = modal.querySelector('#council-signature-file').files?.[0]
      const sigSource = sigFile || (sig.isDrawn() ? await sig.toBlob() : null)
      if (sigSource) {
        const url = await uploadCouncilTeacherSignature(teacher.id, sigSource)
        await updateMySignature(teacher.id, url)
        if (ctx.teacher && ctx.teacher.id === teacher.id) ctx.teacher.signature_url = url
      }
      showToast('บันทึกแล้ว ✅', 'success')
      modal.remove()
      councilAdvisors = null; studentAffairsHeads = null; schoolDirectors = null
      render()
    } catch (err) {
      showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      btn.disabled = false; btn.textContent = 'บันทึก'
    }
  })
}

function renderMyCouncilProfileView() {
  if (!ctx.teacher) return `<p class="text-sm text-[var(--muted-2)] text-center py-16">หน้านี้ใช้ได้เฉพาะบัญชีครูเท่านั้น</p>`
  const t = ctx.teacher
  return `
    <div class="bg-[var(--surface)] rounded-2xl shadow-[0_4px_12px_rgba(23,32,42,0.07)] border border-[var(--line-soft)] p-5 text-center">
      <p class="text-sm font-bold text-[var(--ink-2)] mb-4">✍️ โปรไฟล์ของฉัน — ${esc(t.full_name)}</p>
      <div class="flex items-center justify-center gap-6 mb-4">
        <div>
          <p class="text-xs text-[var(--muted)] mb-1.5">รูปประจำตัว</p>
          ${t.image_url ? `<img src="${esc(t.image_url)}" class="w-16 h-20 rounded-[10px] object-cover border border-[var(--line)] mx-auto" />` : `<div class="w-16 h-20 rounded-[10px] bg-[var(--primary-soft)] text-[var(--primary-70)] grid place-items-center font-bold border border-[var(--line)] mx-auto">${esc((t.full_name || '?').charAt(0))}</div>`}
        </div>
        <div>
          <p class="text-xs text-[var(--muted)] mb-1.5">ลายเซ็น</p>
          ${t.signature_url ? `<img src="${esc(t.signature_url)}" class="h-20 max-w-[10rem] object-contain bg-white border border-[var(--line)] rounded-lg p-1 mx-auto" />` : `<div class="h-20 w-40 rounded-lg border border-dashed border-[var(--line)] flex items-center justify-center text-xs text-[var(--muted-2)] mx-auto">ยังไม่มีลายเซ็น</div>`}
        </div>
      </div>
      <button type="button" id="btn-edit-my-council-profile" class="px-6 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-bold">✏️ แก้ไขรูป/ลายเซ็น</button>
      <p class="text-[0.6875rem] text-[var(--muted-2)] mt-3">ลายเซ็นนี้จะถูกใช้ประทับอัตโนมัติเมื่อคุณอนุมัติเอกสารโครงการ ไม่ต้องวาดใหม่ทุกครั้ง</p>
    </div>`
}

function renderTermAdminView() {
  if (!(ctx.isAdmin || ctx.isCouncilAdvisor)) return ''
  const rows = councilTerms.map(t => `<div class="rounded-xl border border-[var(--line)] p-3 flex items-center gap-3">
    <div class="min-w-0 flex-1"><p class="text-sm font-bold text-[var(--ink)]">${esc(t.term_label)}</p><p class="text-xs text-[var(--muted)]">ปีการศึกษา ${t.academic_year} · ${esc(TERM_STATUS_LABEL[t.status] || t.status)}${t.duty_start_date ? ` · ${esc(t.duty_start_date)} ถึง ${esc(t.duty_end_date || 'ไม่ระบุ')}` : ''}</p></div>
    ${t.status === 'upcoming' && ctx.isAdmin ? `<button type="button" class="btn-activate-term px-3 py-2 rounded-xl bg-[var(--primary)] text-white text-xs font-bold" data-id="${t.id}">เริ่มวาระนี้</button>` : ''}
  </div>`).join('')
  const year = Number(ctx.cfg.academicYear) || new Date().getFullYear() + 543
  return `<div class="space-y-4">
    <div class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-5"><h2 class="font-bold text-[var(--ink)]">วาระสภานักเรียน</h2><p class="text-xs text-[var(--muted)] mt-1">การเริ่มวาระใหม่จะปิดวาระเดิม เก็บประวัติเดิม และเลื่อนรายชื่อ “ว่าที่สมาชิก” เป็นสมาชิกปัจจุบัน</p><div class="space-y-2 mt-4">${rows}</div></div>
    ${ctx.isAdmin ? `<form id="council-term-create-form" class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-5 space-y-3">
      <h3 class="text-sm font-bold text-[var(--ink)]">เพิ่มวาระใหม่</h3>
      <input name="label" required placeholder="เช่น วาระ 2/2569 – 1/2570" class="w-full border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]" />
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2"><input name="academic_year" type="number" required value="${year}" class="border border-[var(--line)] rounded-xl px-3 py-2 text-sm" /><select name="start_semester" class="border border-[var(--line)] rounded-xl px-3 py-2 text-sm"><option value="1">เริ่ม ภาคเรียน 1</option><option value="2" selected>เริ่ม ภาคเรียน 2</option></select><input name="start_year" type="number" required value="${year}" class="border border-[var(--line)] rounded-xl px-3 py-2 text-sm" /><select name="end_semester" class="border border-[var(--line)] rounded-xl px-3 py-2 text-sm"><option value="1" selected>สิ้นสุด ภาคเรียน 1</option><option value="2">สิ้นสุด ภาคเรียน 2</option></select><input name="end_year" type="number" required value="${year + 1}" class="border border-[var(--line)] rounded-xl px-3 py-2 text-sm" /><input name="duty_start_date" type="date" class="border border-[var(--line)] rounded-xl px-3 py-2 text-sm" /><input name="duty_end_date" type="date" class="border border-[var(--line)] rounded-xl px-3 py-2 text-sm" /></div>
      <button class="px-4 py-2.5 rounded-xl bg-[var(--primary)] text-white text-sm font-bold">สร้างวาระใหม่</button>
    </form>` : ''}
  </div>`
}

async function loadCandidateAdmin(gender) {
  const election = electionOf(gender)
  if (!election) { adminCandidatesByGender[gender] = []; campaignReviewsByGender[gender] = []; render(); return }
  ;[adminCandidatesByGender[gender], campaignReviewsByGender[gender]] = await Promise.all([
    getCandidatesForElectionAdmin(election.id).catch(() => []),
    getCouncilCampaignReviews(election.id).catch(() => []),
  ])
  render()
}

function renderCampaignReviewQueue(gender) {
  const reviews = campaignReviewsByGender[gender] || []
  return `<section class="rounded-2xl border border-[var(--gold-soft-line)] bg-[var(--surface)] p-5 space-y-3"><div><h3 class="text-sm font-bold text-[var(--ink)]">ตรวจบอร์ดหาเสียงที่ส่งมา</h3><p class="text-xs text-[var(--muted)] mt-1">ผู้สมัครแก้ไขร่างได้เอง ข้อมูลจะขึ้นบนบอร์ดสาธารณะหลังครูที่ปรึกษาหรือแอดมินอนุมัติ</p></div>${reviews.length ? reviews.map(r => `<article class="rounded-xl border border-[var(--line)] p-3 space-y-2"><p class="text-sm font-bold">${esc(r.full_name)} · หมายเลข ${esc(r.ballot_number)}</p>${r.slogan ? `<p class="text-sm font-bold text-[var(--primary)]">“${esc(r.slogan)}”</p>` : ''}${r.vision ? `<p class="text-xs whitespace-pre-line">${esc(r.vision)}</p>` : ''}${Array.isArray(r.policies) && r.policies.length ? `<ul class="text-xs list-disc list-inside">${r.policies.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}${r.campaign_video_url ? `<video class="w-full max-h-64 rounded-xl bg-black" controls playsinline src="${esc(r.campaign_video_url)}"></video>` : ''}<div class="flex flex-wrap gap-2"><button type="button" class="btn-review-campaign px-3 py-2 rounded-lg bg-[var(--ok)] text-white text-xs font-bold" data-id="${r.candidate_id}" data-approve="1">อนุมัติและเผยแพร่</button><button type="button" class="btn-review-campaign px-3 py-2 rounded-lg border border-[var(--bad-soft-line)] text-[var(--bad)] text-xs font-bold" data-id="${r.candidate_id}" data-approve="0">ขอให้แก้ไข</button></div></article>`).join('') : '<p class="text-xs text-[var(--muted)] text-center py-3">ยังไม่มีรายการส่งตรวจ</p>'}</section>`
}

function renderCandidateAdminView() {
  if (!(ctx.isAdmin || ctx.isCouncilAdvisor)) return ''
  const gender = candidateAdminGender
  const election = electionOf(gender)
  if (election && (adminCandidatesByGender[gender] === null || campaignReviewsByGender[gender] === null)) {
    loadCandidateAdmin(gender)
    return '<p class="text-sm text-[var(--muted)] text-center py-16">กำลังโหลดผู้สมัคร...</p>'
  }
  const list = adminCandidatesByGender[gender] || []
  const existingCandidateIds = new Set(list.map(c => Number(c.student_id)))
  const designateChairs = ctx.members.filter(m =>
    m.status === 'designate' &&
    Number(m.term_id) === Number(election?.term_id) &&
    m.council_positions?.gender === gender &&
    m.council_positions?.is_elected === true &&
    !existingCandidateIds.has(Number(m.student_id))
  )
  const localDate = value => toDatetimeLocal(value)
  return `<div class="space-y-4">
    <div class="flex gap-2">${['M','W'].map(g => `<button type="button" data-gender="${g}" class="candidate-admin-gender flex-1 py-2.5 rounded-full text-sm font-bold ${g === gender ? 'bg-[var(--primary)] text-white' : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]'}">นักเรียน${GENDER_LABEL[g]}</button>`).join('')}</div>
    ${!election ? `<div class="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 text-center"><p class="text-sm text-[var(--muted)]">ยังไม่มีรอบเลือกตั้งสำหรับวาระนี้</p><button type="button" id="btn-create-candidate-election" class="mt-3 px-4 py-2.5 rounded-xl bg-[var(--primary)] text-white text-sm font-bold">สร้างรอบเลือกตั้ง${GENDER_LABEL[gender]}</button></div>` : `
      <form id="candidate-election-settings" data-id="${election.id}" class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-5 space-y-3">
        <h3 class="text-sm font-bold text-[var(--ink)]">ตั้งค่าการเผยแพร่และรณรงค์</h3>
        <div class="grid sm:grid-cols-3 gap-2"><label class="text-xs text-[var(--muted)]">เริ่มแนะนำผู้สมัคร<input name="campaign_opens_at" type="datetime-local" value="${localDate(election.campaign_opens_at)}" class="mt-1 w-full border border-[var(--line)] rounded-xl px-2 py-2 text-sm" /></label><label class="text-xs text-[var(--muted)]">เปิดลงคะแนน<input name="opens_at" type="datetime-local" value="${localDate(election.opens_at)}" class="mt-1 w-full border border-[var(--line)] rounded-xl px-2 py-2 text-sm" /></label><label class="text-xs text-[var(--muted)]">ปิดเลือกตั้ง<input name="closes_at" type="datetime-local" value="${localDate(election.closes_at)}" class="mt-1 w-full border border-[var(--line)] rounded-xl px-2 py-2 text-sm" /></label></div>
        <div class="flex flex-wrap gap-2"><button type="button" class="candidate-setting-action px-3 py-2 rounded-xl border text-xs font-bold ${election.candidates_published ? 'border-[var(--bad-soft-line)] text-[var(--bad)]' : 'border-[var(--primary-45)] text-[var(--primary)]'}" data-field="candidates" data-value="${election.candidates_published ? '' : '1'}">${election.candidates_published ? 'ยกเลิกเผยแพร่รายชื่อ' : 'เผยแพร่รายชื่อผู้สมัคร'}</button><button type="button" class="candidate-setting-action px-3 py-2 rounded-xl border text-xs font-bold ${election.campaign_enabled ? 'border-[var(--bad-soft-line)] text-[var(--bad)]' : 'border-[var(--primary-45)] text-[var(--primary)]'}" data-field="campaign" data-value="${election.campaign_enabled ? '' : '1'}">${election.campaign_enabled ? 'ปิดหน้ารณรงค์' : 'เปิดหน้ารณรงค์'}</button><button class="px-4 py-2 rounded-xl bg-[var(--primary)] text-white text-xs font-bold">บันทึกวันเวลา</button></div>
      </form>
      <div class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-5"><div class="flex items-center justify-between gap-2"><h3 class="text-sm font-bold text-[var(--ink)]">รายชื่อว่าที่ประธาน${GENDER_LABEL[gender]}</h3><button type="button" class="btn-print-candidates px-3 py-2 rounded-xl border border-[var(--line)] text-xs font-bold" data-gender="${gender}">🖨️ พิมพ์</button></div>
        <div class="mt-3 rounded-xl border border-[var(--primary-45)] bg-[var(--primary-soft)] p-3 space-y-2"><p class="text-xs font-bold text-[var(--primary-dark)]">เพิ่มจากว่าที่ประธานใน roster</p><p class="text-[0.6875rem] text-[var(--muted)]">การเพิ่มโดยตรงจะข้ามขั้นตอนใบสมัครและสัมภาษณ์ ระบบจะเพิ่มเป็นผู้สมัครสถานะร่าง และยังไม่เผยแพร่จนกว่าจะเปลี่ยนสถานะ</p><div class="flex flex-col sm:flex-row gap-2"><select id="candidate-designate-select" class="min-w-0 flex-1 border border-[var(--line)] rounded-lg px-2.5 py-2 text-sm bg-[var(--surface)]" ${designateChairs.length ? '' : 'disabled'}><option value="">${designateChairs.length ? 'เลือกว่าที่ประธาน' : 'ไม่มีว่าที่ประธานที่เพิ่มได้'}</option>${designateChairs.map(m => `<option value="${m.student_id}">${esc(m.students?.full_name)} · ${esc(m.students?.student_code || '')} · ${esc(m.students?.main_room || '')}</option>`).join('')}</select><button type="button" id="btn-add-designate-candidate" class="px-3 py-2 rounded-lg bg-[var(--primary)] text-white text-xs font-bold" ${designateChairs.length ? '' : 'disabled'}>เพิ่มเป็นผู้สมัครร่าง</button></div></div>
        <div class="space-y-2 mt-3">${list.length ? list.map(c => `<form class="candidate-admin-row flex flex-wrap items-center gap-2 border border-[var(--line)] rounded-xl p-2.5" data-id="${c.id}"><div class="min-w-0 flex-1"><p class="text-sm font-bold truncate">${esc(c.students?.full_name)}</p><p class="text-xs text-[var(--muted)]">${esc(c.students?.student_code)} · ${esc(c.students?.main_room || '')}</p></div><label class="text-[0.6875rem] text-[var(--muted)]">หมายเลข<input name="ballot" type="number" min="1" required value="${c.ballot_number}" class="block w-20 border border-[var(--line)] rounded-lg px-2 py-1.5 text-sm" /></label><select name="status" class="border border-[var(--line)] rounded-lg px-2 py-1.5 text-sm"><option value="draft" ${c.status === 'draft' ? 'selected' : ''}>ร่าง</option><option value="published" ${c.status === 'published' ? 'selected' : ''}>เผยแพร่</option><option value="withdrawn" ${c.status === 'withdrawn' ? 'selected' : ''}>ถอนตัว</option><option value="elected" ${c.status === 'elected' ? 'selected' : ''}>ได้รับเลือก</option></select><button class="px-3 py-2 rounded-lg bg-[var(--primary)] text-white text-xs font-bold">บันทึก</button></form>`).join('') : '<p class="text-xs text-[var(--muted)] text-center py-8">ยังไม่มีผู้สมัคร ให้ตั้งจากผู้ผ่านสัมภาษณ์ในหน้าแต่งตั้งสมาชิก</p>'}</div></div>`}
    ${election ? renderCampaignReviewQueue(gender) : ''}
  </div>`
}

function printCandidateRoster(gender) {
  const term = selectedCouncilTerm(); const list = adminCandidatesByGender[gender] || candidatesByGender[gender] || []
  const rows = list.map((c, i) => `<tr><td>${i + 1}</td><td>${c.ballot_number}</td><td>${esc(c.students?.student_code)}</td><td>${esc(c.students?.full_name)}</td><td>${esc(c.students?.main_room || '')}</td><td>${esc(c.status || 'published')}</td><td></td></tr>`).join('')
  openHtmlPrintOverlay(`<!doctype html><html lang="th"><head><meta charset="utf-8"><title>รายชื่อผู้สมัครประธานสภานักเรียน</title><style>@page{size:A4;margin:12mm}body{font-family:Tahoma,sans-serif;color:#111}h1,p{text-align:center}table{width:100%;border-collapse:collapse;margin-top:16px}th,td{border:1px solid #444;padding:7px;font-size:12px}th{background:#eee}td:first-child,td:nth-child(2){text-align:center}</style></head><body><h1>บัญชีรายชื่อผู้สมัครประธานสภานักเรียน${GENDER_LABEL[gender]}</h1><p>${esc(term?.term_label || '')} · จำนวน ${list.length} คน</p><table><thead><tr><th>ลำดับ</th><th>หมายเลข</th><th>รหัส</th><th>ชื่อ–สกุล</th><th>ห้อง</th><th>สถานะ</th><th>หมายเหตุ</th></tr></thead><tbody>${rows}</tbody></table></body></html>`)
}

function printMemberRoster({ gender = '', positionId = '', status = '', room = '', groupBy = 'none', format = 'attendance', fontSize = 16, pageSize = 'portrait', members: sourceMembers = ctx.members, term = selectedCouncilTerm() } = {}) {
  fontSize = Math.min(18, Math.max(11, Number(fontSize) || 16))
  pageSize = pageSize === 'landscape' ? 'landscape' : 'portrait'
  const statusText = value => value === 'designate' ? 'ว่าที่สมาชิก' : value === 'ended' ? 'หมดวาระ' : value === 'active' ? 'ปฏิบัติหน้าที่' : value
  const methodText = { direct: 'แต่งตั้งตรง', interview: 'ผ่านสัมภาษณ์', election: 'เลือกตั้ง', external_import: 'นำเข้ารายชื่อ', chair_nomination: 'ประธานเสนอ', legacy: 'ข้อมูลเดิม' }
  const list = sourceMembers.filter(m =>
    (!gender || normalizeGender(m.council_positions?.gender) === gender || normalizeGender(m.students?.gender) === gender) &&
    (!positionId || String(m.position_id) === String(positionId)) &&
    (!status || m.status === status) &&
    (!room || String(m.students?.main_room || '').toLocaleLowerCase('th').includes(room.toLocaleLowerCase('th')))
  ).sort((a,b) => (a.council_positions?.gender || '').localeCompare(b.council_positions?.gender || '') || (a.council_positions?.sort_order || 99) - (b.council_positions?.sort_order || 99) || (a.students?.full_name || '').localeCompare(b.students?.full_name || '', 'th'))
  const groupKey = member => groupBy === 'gender' ? (member.council_positions?.gender || '')
    : groupBy === 'position' ? String(member.position_id)
      : groupBy === 'room' ? (member.students?.main_room || 'ไม่ระบุห้อง')
        : groupBy === 'gender_position' ? `${member.council_positions?.gender || ''}:${member.position_id}` : 'all'
  const groupLabel = member => groupBy === 'gender' ? `สภานักเรียน${GENDER_LABEL[member.council_positions?.gender] || ''}`
    : groupBy === 'position' ? (member.council_positions?.position_name || 'ไม่ระบุฝ่าย')
      : groupBy === 'room' ? `ห้อง ${member.students?.main_room || 'ไม่ระบุ'}`
        : groupBy === 'gender_position' ? `สภานักเรียน${GENDER_LABEL[member.council_positions?.gender] || ''} — ${member.council_positions?.position_name || 'ไม่ระบุฝ่าย'}` : ''
  const groups = new Map()
  list.forEach(member => { const key = groupKey(member); if (!groups.has(key)) groups.set(key, { label: groupLabel(member), members: [] }); groups.get(key).members.push(member) })
  let rowNo = 0
  const tableFor = group => {
    const register = format === 'register'
    const rows = group.members.map(m => { rowNo += 1; const roleLabel = m.position_role === 'head' ? 'หัวหน้าฝ่าย' : m.position_role === 'member' ? 'สมาชิกฝ่าย' : ''; return `<tr><td>${rowNo}</td><td>${esc(GENDER_LABEL[m.council_positions?.gender] || '')}</td><td>${esc(m.students?.student_code)}</td><td>${esc(m.students?.full_name)}</td><td>${esc(m.students?.main_room || '')}</td><td>${esc(m.council_positions?.position_name)}${roleLabel ? `<br><small>${roleLabel}</small>` : ''}</td><td>${esc(statusText(m.status))}</td>${register ? `<td>${esc(methodText[m.appointment_method] || m.appointment_method || '')}</td><td>${esc(m.appointment_order_ref || '')}</td>` : '<td></td><td></td>'}<td></td></tr>` }).join('')
    return `${group.label ? `<h2>${esc(group.label)} <small>(${group.members.length} คน)</small></h2>` : ''}<table><thead><tr><th>ลำดับ</th><th>เพศ</th><th>รหัส</th><th>ชื่อ–สกุล</th><th>ห้อง</th><th>ฝ่าย/บทบาท</th><th>สถานะ</th>${register ? '<th>ที่มา</th><th>เลขคำสั่ง/อ้างอิง</th>' : '<th>ลงชื่อ/เวลา</th><th>ผลการเข้าร่วม</th>'}<th>หมายเหตุ</th></tr></thead><tbody>${rows}</tbody></table>`
  }
  const filters = [gender ? `เพศ: ${GENDER_LABEL[gender]}` : '', positionId ? `ฝ่าย: ${ctx.positions.find(p => String(p.id) === String(positionId))?.position_name || ''}` : '', status ? `สถานะ: ${statusText(status)}` : '', room ? `ห้อง: ${room}` : ''].filter(Boolean).join(' · ')
  openHtmlPrintOverlay(`<!doctype html><html lang="th"><head><meta charset="utf-8"><title>ทะเบียนสมาชิกสภานักเรียน</title><style>@page{size:A4 ${pageSize};margin:9mm}body{font-family:Tahoma,sans-serif;color:#111}h1,p{text-align:center;margin:4px}h1{font-size:${fontSize + 4}pt}p{font-size:${fontSize}pt}h2{font-size:${fontSize + 1}pt;margin:18px 0 6px;break-after:avoid}h2 small{font-weight:normal}table{width:100%;border-collapse:collapse;margin-bottom:12px}th,td{border:1px solid #444;padding:6px;font-size:${fontSize}pt;line-height:1.35}th{background:#eee}thead{display:table-header-group}tr{break-inside:avoid}</style></head><body><h1>${format === 'attendance' ? 'ใบลงชื่อสมาชิกสภานักเรียน' : 'ทะเบียนสมาชิกสภานักเรียน'}</h1><p>${esc(term?.term_label || '')} · จำนวน ${list.length} คน</p>${filters ? `<p>${esc(filters)}</p>` : ''}${list.length ? [...groups.values()].map(tableFor).join('') : '<p style="margin-top:40px">ไม่พบรายชื่อตามตัวกรองที่เลือก</p>'}</body></html>`)
}

function renderPrintCenterView() {
  return `<div class="space-y-4"><div class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-5"><h2 class="font-bold text-[var(--ink)]">ศูนย์พิมพ์ใบรายชื่อสมาชิกสภานักเรียน</h2><p class="text-xs text-[var(--muted)] mt-1">เลือกวาระ เพศ ฝ่าย สถานะ ห้อง รูปแบบการจัดกลุ่ม และชนิดเอกสารก่อนพิมพ์</p><div class="grid grid-cols-2 lg:grid-cols-3 gap-2 mt-4">
    <select id="print-member-term" class="col-span-2 lg:col-span-3 border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]">${councilTerms.map(term => `<option value="${term.id}" ${String(term.id) === String(selectedCouncilTermId) ? 'selected' : ''}>${esc(term.term_label)}${term.status === 'active' ? ' — วาระปัจจุบัน' : ''}</option>`).join('')}</select>
    <select id="print-member-gender" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]"><option value="">ทุกเพศ</option><option value="M">นักเรียนชาย</option><option value="W">นักเรียนหญิง</option></select>
    <select id="print-member-position" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]"><option value="">ทุกฝ่าย/ตำแหน่ง</option>${ctx.positions.filter(p => !ctx.isCouncilAdvisor || ctx.isAdmin || (ctx.advisorPositionIds ?? []).map(Number).includes(Number(p.id))).map(p => `<option value="${p.id}">${esc(GENDER_LABEL[p.gender])} — ${esc(p.position_name)}</option>`).join('')}</select>
    <select id="print-member-status" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]"><option value="">ทุกสถานะ</option><option value="active">ปฏิบัติหน้าที่</option><option value="designate">ว่าที่สมาชิก</option><option value="ended">หมดวาระ</option></select>
    <input id="print-member-room" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]" placeholder="ทุกห้อง หรือพิมพ์ชื่อห้อง">
    <select id="print-member-group" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]"><option value="gender_position">แยกเพศและฝ่าย</option><option value="gender">แยกตามเพศ</option><option value="position">แยกตามฝ่าย</option><option value="room">แยกตามห้อง</option><option value="none" selected>รวมรายชื่อเดียว</option></select>
    <select id="print-member-format" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]"><option value="register">ทะเบียนสมาชิก/ข้อมูลแต่งตั้ง</option><option value="attendance" selected>ใบลงชื่อ/บันทึกการเข้าร่วม</option></select>
    <select id="print-member-font-size" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]"><option value="11">ตัวอักษร 11 pt</option><option value="12">ตัวอักษร 12 pt</option><option value="14">ตัวอักษร 14 pt</option><option value="16" selected>ตัวอักษร 16 pt</option><option value="18">ตัวอักษร 18 pt</option></select>
    <select id="print-member-page-size" class="border border-[var(--line)] rounded-xl px-3 py-2.5 text-sm bg-[var(--surface)]"><option value="landscape">A4 แนวนอน</option><option value="portrait" selected>A4 แนวตั้ง</option></select>
  </div><p id="print-member-format-help" class="text-xs text-[var(--muted)] mt-3">ใบลงชื่อ/บันทึกการเข้าร่วมจะเปิดหน้าจัดการหัวใบรายชื่อแบบเดียวกับกิจกรรม YLA ก่อนพิมพ์</p><button type="button" id="btn-print-members" class="w-full mt-3 rounded-xl bg-[var(--primary)] text-white px-4 py-3 text-sm font-bold">🖨️ สร้างใบลงชื่อจากรายชื่อวาระที่เลือก</button></div>
  ${ctx.isCouncilAdvisor && !ctx.isAdmin ? '' : `<div class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-5"><h3 class="text-sm font-bold text-[var(--ink)]">ใบรายชื่อผู้สมัครประธานสภา</h3><div class="grid sm:grid-cols-2 gap-3 mt-3">${['M','W'].map(g => `<button type="button" class="btn-print-candidates rounded-xl border border-[var(--primary-45)] p-4 text-left" data-gender="${g}"><span class="text-2xl">🗳️</span><p class="text-sm font-bold mt-2">ผู้สมัครประธาน${GENDER_LABEL[g]}</p><p class="text-xs text-[var(--muted)]">หมายเลข ชื่อ ห้อง และสถานะ</p></button>`).join('')}</div></div>`}</div>`
}

const COUNCIL_ATTENDANCE_ROSTER_SETTINGS_KEY = 'pp5-council-attendance-roster-settings-v1'

function openHistoricalCouncilAttendanceEditor(term, members) {
  let saved = {}
  try { saved = JSON.parse(localStorage.getItem(COUNCIL_ATTENDANCE_ROSTER_SETTINGS_KEY) || '{}') || {} } catch { saved = {} }
  const event = {
    id: null,
    title: 'กิจกรรมที่ผ่านมา',
    location: '',
    roster_title: saved.roster_title || `รายชื่อสมาชิกสภานักเรียน${term?.term_label ? ` ${term.term_label}` : ''} ที่เข้าร่วมกิจกรรม`,
    roster_subtitle: saved.roster_subtitle || `กิจกรรมที่ผ่านมา · ${term?.term_label || ''}`,
    roster_logo_url: saved.roster_logo_url || ctx.cfg?.council_logo_url || '',
    roster_font_size: saved.roster_font_size || 14,
    roster_font_family: saved.roster_font_family || 'tahoma',
    roster_title_font_family: saved.roster_title_font_family || 'tahoma',
    roster_title_weight: saved.roster_title_weight || 700,
    roster_row_height: saved.roster_row_height || 34,
    roster_page_size: saved.roster_page_size || 'portrait',
    roster_sort_order: saved.roster_sort_order || 'name_asc',
    roster_gender: saved.roster_gender || 'all',
    roster_columns: saved.roster_columns || null,
  }
  const participants = members.map(member => ({ student_id: member.student_id, students: member.students }))
  printYlaAttendanceRoster(event, { participants }, { persistSettings: false, settingsKey: COUNCIL_ATTENDANCE_ROSTER_SETTINGS_KEY })
}

const VIEW_RENDERERS = {
  overview: renderOverviewView,
  regulation: () => renderCouncilRegulationView(ctx, render),
  forms: () => renderCouncilResourceCenter({ kind: 'forms', esc, canOpenDocs: ctx.isAdmin || ctx.role === 'teacher' || ctx.isChair }),
  yla: renderYlaView,
  activityDocs: () => renderCouncilResourceCenter({ kind: 'activityDocs', esc }),
  endorse: renderEndorseView,
  apps: renderApplicationsAdminView,
  interview: renderInterviewView,
  appoint: renderAppointmentView,
  news: renderNewsView,
  activities: renderActivitiesView,
  eval: renderEvalView,
  dutyTracker: renderDailyDutyTracker,
  docs: renderDocsView,
  candidates: renderCandidatesView,
  myCampaign: renderMyCampaignView,
  roster: renderRosterView,
  savings: renderCouncilSavingsView,
  result: renderElectionView,
  settings: renderSettingsView,
  chairteam: renderChairTeamView,
  myduty: renderMyDutyView,
  mysummary: renderMySummaryView,
  assignments: renderAssignmentsView,
  peerEndorse: renderPeerEndorseView,
  perms: renderPermsView,
  myCouncilProfile: renderMyCouncilProfileView,
  dashboard: renderExecDashboardView,
  termAdmin: renderTermAdminView,
  candidateAdmin: renderCandidateAdminView,
  printCenter: renderPrintCenterView,
}

// เนื้อหาในแต่ละ subtab ของโฟลว์เต็มจอ ("สมัคร"/"เลือกตั้ง") — คนละชุดกับ VIEW_RENDERERS
// ของเมนูหลัก เพราะโฟลว์พวกนี้ไม่ได้อยู่ในเนวิเกชันหลัก
const FLOW_SUBTAB_RENDERERS = {
  apply: { new: renderApplyView, mine: renderMyApplicationsList },
  election: { status: renderElectionView },
}

function render() {
  if (fullscreenFlow) { renderFullscreenFlow(); return }

  setNavChromeVisible(true)

  const items = getNavItems()
  const allowedSubViews = isCouncilStaffView() ? new Set(['candidates', 'result', 'forms', 'activityDocs']) : new Set()
  if (!items.some(it => it.id === activeView) && !allowedSubViews.has(activeView)) setActiveView('overview')
  renderNav(items)
  renderPreviewBanner()

  if (activeView === 'ibadatScanner') {
    content.innerHTML = '<div class="py-16 text-center text-sm text-[var(--muted)]">กำลังเปิดหน้ามอบสิทธิ์สแกนเนอร์…</div>'
    openCouncilIbadatPrayerAdmin()
    return
  }

  if (activeView === 'prayerDuty') {
    content.innerHTML = '<div class="py-16 text-center text-sm text-[var(--muted)]">กำลังเปิดหน้าจัดเวรสแกนละหมาด…</div>'
    openCouncilPrayerDutyManager()
    return
  }

  // เนื้อหาเต็มพื้นที่ที่มีจริง (ไม่ล็อก max-width) — ตามที่ผู้ใช้ทักท้วงว่าจอใหญ่ยังมีขอบว่าง
  // เหลือมาก ระยะขอบ (padding) ไล่กว้างขึ้นตาม breakpoint แทน ให้เนื้อหาไม่ชิดขอบจอเกินไป
  const renderer = VIEW_RENDERERS[activeView] || renderOverviewView
  const staffHubTabs = isCouncilStaffView()
    ? (['candidateAdmin', 'candidates', 'result'].includes(activeView)
      ? renderStaffElectionHubTabs({ activeView, esc })
      : (['regulation', 'forms', 'activityDocs'].includes(activeView)
        ? renderStaffResourceHubTabs({ activeView, esc })
        : ''))
    : ''
  const viewChanged = lastRenderedView !== activeView
  lastRenderedView = activeView
  content.innerHTML = `<div class="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-4">${renderCouncilTermBar()}${staffHubTabs}${renderer()}</div>`
  if (viewChanged) content.scrollTop = 0
  wireContentEvents()
}

// ─── โฟลว์เต็มจอ "สมัคร"/"เลือกตั้ง" — แยกจากเนวิเกชันหลัก มีแท็บย่อยของตัวเอง ───────────
function renderFullscreenFlow() {
  setNavChromeVisible(false)

  const flow = FLOW_DEFS[fullscreenFlow]
  if (!flow.subtabs.some(t => t.id === flowSubtab)) flowSubtab = flow.subtabs[0].id
  document.getElementById('council-view-title').textContent = flow.title

  const renderer = FLOW_SUBTAB_RENDERERS[fullscreenFlow]?.[flowSubtab] ?? (() => '')

  content.innerHTML = `
    <div class="max-w-2xl mx-auto px-4 py-4">
      <div class="flex items-center gap-3 mb-4">
        <button type="button" id="btn-flow-close" title="กลับภาพรวม"
          class="w-8 h-8 rounded-full hover:bg-[var(--bg-2)] text-[var(--muted)] flex items-center justify-center flex-shrink-0 text-lg">←</button>
        <h2 class="text-base font-bold text-[var(--ink)]">${flow.title}</h2>
      </div>
      ${flow.subtabs.length > 1 ? `
      <div class="flex gap-2 mb-4 overflow-x-auto pb-1">
        ${flow.subtabs.map(t => `
          <button type="button" class="flow-subtab-btn flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold transition ${t.id === flowSubtab ? 'bg-[var(--primary)] text-white' : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--muted)]'}"
            data-subtab="${t.id}">${esc(t.label)}</button>`).join('')}
      </div>` : ''}
      <div>${renderer()}</div>
    </div>`

  document.getElementById('btn-flow-close').addEventListener('click', () => {
    fullscreenFlow = null; flowSubtab = null; resetApplyWizard(); render()
  })
  document.querySelectorAll('.flow-subtab-btn').forEach(btn => {
    btn.addEventListener('click', () => { flowSubtab = btn.dataset.subtab; render() })
  })
  wireContentEvents()
}

function wireContentEvents() {
  document.getElementById('council-term-switcher')?.addEventListener('change', e => switchCouncilTerm(e.target.value))
  document.querySelectorAll('.btn-open-role-preview').forEach(btn => btn.addEventListener('click', () => openCouncilRolePreviewPicker()))
  document.getElementById('btn-hub-scan-qr')?.addEventListener('click', () => openCouncilHubQrScanner())
  document.getElementById('btn-hub-show-qr')?.addEventListener('click', () => {
    if (ctx?.student) showMyCouncilQr(ctx.student)
  })
  document.getElementById('council-savings-retry')?.addEventListener('click', () => {
    councilSavingsLoadError = false
    councilSavingsSnapshot = null
    councilSavingsTermId = null
    loadCouncilSavingsSnapshot()
    render()
  })
  document.getElementById('council-savings-member-search')?.addEventListener('input', event => {
    councilSavingsMemberSearch = event.target.value
    councilSavingsSelectedMemberId = null
    const cursor = event.target.selectionStart
    render()
    const nextInput = document.getElementById('council-savings-member-search')
    nextInput?.focus()
    nextInput?.setSelectionRange(cursor, cursor)
  })
  document.querySelectorAll('[data-savings-select-member]').forEach(button => button.addEventListener('click', () => {
    councilSavingsSelectedMemberId = button.dataset.savingsSelectMember
    councilSavingsMemberSearch = ''
    render()
  }))
  document.getElementById('council-savings-clear-member')?.addEventListener('click', () => {
    councilSavingsSelectedMemberId = null
    councilSavingsMemberSearch = ''
    render()
  })
  document.getElementById('council-savings-scan')?.addEventListener('click', () => {
    const scanMembers = (ctx.members ?? []).filter(member => member.status === 'active')
    if (!scanMembers.length) { showToast('ไม่พบสมาชิกสภาในวาระนี้', 'warning'); return }
    openCouncilCheckinScanner({
      mode: 'lookup', activityTitle: 'สแกน QR เพื่อเลือกสมาชิกออมเงิน', members: scanMembers,
      faceScan: { purpose: 'council_savings', contextKind: 'council_term', contextKey: selectedCouncilTermId, students: scanMembers.map(member => member.students).filter(student => student?.id) },
      onLookupScanned: member => {
        councilSavingsSelectedMemberId = member.id
        councilSavingsMemberSearch = ''
        showToast(`เลือก ${member.students?.full_name ?? 'สมาชิก'} แล้ว`, 'success')
        render()
      },
    })
  })
  document.getElementById('council-savings-form')?.addEventListener('submit', async event => {
    event.preventDefault()
    if (councilSavingsBusy) return
    const form = event.currentTarget
    const membershipId = form.elements.membership_id.value
    if (!membershipId) { showToast('กรุณาค้นหาและเลือกสมาชิกก่อนบันทึก', 'warning'); return }
    councilSavingsBusy = true
    render()
    try {
      await recordCouncilSavingsDeposit({
        termId: selectedCouncilTermId,
        membershipId,
        amount: form.elements.amount.value,
        depositDate: form.elements.deposit_date.value,
        paymentMethod: form.elements.payment_method.value,
        note: form.elements.note.value.trim(),
      })
      councilSavingsSnapshot = await getCouncilSavingsOverview(selectedCouncilTermId)
      councilSavingsTermId = selectedCouncilTermId
      showToast('บันทึกเงินออมแล้ว', 'success')
    } catch (error) {
      showToast(getFriendlyErrorMessage(error), 'error')
    } finally {
      councilSavingsBusy = false
      render()
    }
  })
  document.getElementById('council-savings-search')?.addEventListener('input', event => {
    councilSavingsSearch = event.target.value
    const cursor = event.target.selectionStart
    render()
    const nextInput = document.getElementById('council-savings-search')
    nextInput?.focus()
    nextInput?.setSelectionRange(cursor, cursor)
  })
  document.querySelectorAll('.btn-reverse-savings').forEach(button => button.addEventListener('click', async () => {
    const reason = window.prompt('ระบุเหตุผลที่ยกเลิกรายการออมนี้')
    if (reason == null) return
    if (reason.trim().length < 3) { showToast('กรุณาระบุเหตุผลอย่างน้อย 3 ตัวอักษร', 'warning'); return }
    if (councilSavingsBusy) return
    councilSavingsBusy = true
    render()
    try {
      await reverseCouncilSavingsDeposit(button.dataset.id, reason.trim())
      councilSavingsSnapshot = await getCouncilSavingsOverview(selectedCouncilTermId)
      councilSavingsTermId = selectedCouncilTermId
      showToast('ยกเลิกรายการและเก็บประวัติไว้แล้ว', 'success')
    } catch (error) {
      showToast(getFriendlyErrorMessage(error), 'error')
    } finally {
      councilSavingsBusy = false
      render()
    }
  }))
  document.getElementById('council-duty-print-monthly')?.addEventListener('click', printCouncilMonthlyDutyRoster)
  document.getElementById('council-duty-type')?.addEventListener('change', event => { dailyDutyType = event.target.value; render() })
  document.querySelectorAll('.council-duty-view').forEach(button => button.addEventListener('click', () => { dutyCalendarMode = button.dataset.view; render() }))
  document.getElementById('council-duty-month-prev')?.addEventListener('click', () => {
    const current = dateFromKey(`${dutyCalendarMonth}-01`)
    current.setMonth(current.getMonth() - 1)
    dutyCalendarMonth = localDateString(current).slice(0, 7)
    dailyDutyDate = `${dutyCalendarMonth}-01`
    render()
  })
  document.getElementById('council-duty-month-next')?.addEventListener('click', () => {
    const current = dateFromKey(`${dutyCalendarMonth}-01`)
    current.setMonth(current.getMonth() + 1)
    dutyCalendarMonth = localDateString(current).slice(0, 7)
    dailyDutyDate = `${dutyCalendarMonth}-01`
    render()
  })
  document.querySelectorAll('[data-duty-open-date]').forEach(button => button.addEventListener('click', () => {
    dailyDutyDate = button.dataset.dutyOpenDate
    openCouncilAttendanceDay(dailyDutyDate)
  }))
  document.querySelectorAll('.council-duty-term-month').forEach(button => button.addEventListener('click', () => {
    dutyCalendarMonth = button.dataset.month
    dailyDutyDate = `${dutyCalendarMonth}-01`
    dutyCalendarMode = 'month'
    render()
  }))

  document.getElementById('campaign-video-file')?.addEventListener('change', async e => {
    const input = e.target, file = input.files?.[0], form = input.closest('form')
    const status = document.getElementById('campaign-video-status')
    if (!file || !form) return
    if (file.size > 50 * 1024 * 1024) { input.value = ''; showToast('วิดีโอต้องมีขนาดไม่เกิน 50 MB', 'warning'); return }
    if (!['video/mp4', 'video/webm', 'video/quicktime', 'video/ogg'].includes(file.type)) { input.value = ''; showToast('รองรับวิดีโอ MP4, WebM, MOV หรือ OGG', 'warning'); return }
    const duration = await new Promise(resolve => {
      const probe = document.createElement('video'); probe.preload = 'metadata'
      probe.onloadedmetadata = () => { URL.revokeObjectURL(probe.src); resolve(probe.duration) }
      probe.onerror = () => resolve(null)
      probe.src = URL.createObjectURL(file)
    })
    if (duration != null && duration > 60) { input.value = ''; showToast('วิดีโอต้องยาวไม่เกิน 60 วินาที', 'warning'); return }
    campaignVideoBusy = true; input.disabled = true
    if (status) status.textContent = 'กำลังอัปโหลดวิดีโอ…'
    try {
      form.campaign_video_url.value = await uploadCouncilCampaignVideo({ candidateId: Number(form.dataset.candidateId), file })
      if (status) status.textContent = 'อัปโหลดแล้ว · วิดีโอจะแสดงบนบอร์ดหลังอนุมัติ'
    } catch (err) {
      input.value = ''
      if (status) status.textContent = 'อัปโหลดไม่สำเร็จ'
      showToast('อัปโหลดวิดีโอไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
    } finally { campaignVideoBusy = false; input.disabled = false }
  })

  document.getElementById('my-campaign-form')?.addEventListener('submit', async e => {
    e.preventDefault()
    if (campaignVideoBusy) { showToast('รออัปโหลดวิดีโอให้เสร็จก่อน', 'warning'); return }
    const form = e.currentTarget, submit = e.submitter?.dataset.submit === '1'
    const btn = e.submitter; if (btn) { btn.disabled = true; btn.textContent = 'กำลังบันทึก…' }
    try {
      const policies = form.policies.value.split('\n').map(x => x.trim()).filter(Boolean)
      const experience = form.experience.value.split('\n').map(x => x.trim()).filter(Boolean)
      if (policies.length > 12 || experience.length > 12) throw new Error('นโยบายและผลงานใส่ได้อย่างละไม่เกิน 12 ข้อ')
      await saveMyCouncilCampaign({ slogan: form.slogan.value.trim(), vision: form.vision.value.trim(), policies, experience, campaignVideoUrl: form.campaign_video_url.value, submit })
      myCouncilCampaign = await getMyCouncilCampaign()
      showToast(submit ? 'ส่งบอร์ดหาเสียงให้ตรวจแล้ว ✅' : 'บันทึกร่างแล้ว ✅', 'success')
      render()
    } catch (err) {
      showToast('บันทึกไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
      if (btn) { btn.disabled = false; btn.textContent = submit ? 'ส่งให้ครูตรวจและเผยแพร่' : 'บันทึกร่าง' }
    }
  })

  document.getElementById('council-term-create-form')?.addEventListener('submit', async e => {
    e.preventDefault(); const f = e.target; const btn = f.querySelector('button[type="submit"]'); btn.disabled = true
    try {
      await createCouncilTerm({ label: f.label.value.trim(), academicYear: f.academic_year.value, startSemester: f.start_semester.value, startYear: f.start_year.value, endSemester: f.end_semester.value, endYear: f.end_year.value, dutyStartDate: f.duty_start_date.value, dutyEndDate: f.duty_end_date.value })
      councilTerms = await getCouncilTerms(); showToast('สร้างวาระใหม่แล้ว ✅', 'success'); render()
    } catch (err) { showToast('สร้างวาระไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error'); btn.disabled = false }
  })
  document.querySelectorAll('.btn-activate-term').forEach(btn => btn.addEventListener('click', async () => {
    try {
      const preview = await previewCouncilTermActivation(Number(btn.dataset.id))
      const oldCount = preview?.active_members_to_end ?? preview?.ended_members ?? 0
      const newCount = preview?.designates_to_activate ?? preview?.activated_members ?? 0
      if (!confirm(`ยืนยันเริ่มวาระใหม่?\n\nสมาชิกวาระเดิมที่จะหมดวาระ: ${oldCount} คน\nว่าที่สมาชิกที่จะเริ่มปฏิบัติหน้าที่: ${newCount} คน\n\nข้อมูลวาระเดิมจะยังคงอยู่ในประวัติ`)) return
      await activateCouncilTerm(Number(btn.dataset.id)); councilTerms = await getCouncilTerms(); selectedCouncilTermId = null; await switchCouncilTerm(btn.dataset.id); showToast('เริ่มวาระใหม่แล้ว ✅', 'success')
    } catch (err) { showToast('เริ่มวาระไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error') }
  }))

  document.querySelectorAll('.candidate-admin-gender').forEach(btn => btn.addEventListener('click', () => { candidateAdminGender = btn.dataset.gender; render() }))
  document.getElementById('btn-create-candidate-election')?.addEventListener('click', async () => {
    try { await ensureElectionConfig({ gender: candidateAdminGender, academicYear: electionYear, termId: selectedCouncilTermId }); ctx.elections = await getCouncilElectionConfigs(null, selectedCouncilTermId); adminCandidatesByGender[candidateAdminGender] = null; render() }
    catch (err) { showToast('สร้างรอบเลือกตั้งไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error') }
  })
  const candidateSettings = document.getElementById('candidate-election-settings')
  const saveCandidateSettings = async overrides => {
    const f = candidateSettings; if (!f) return
    const current = electionOf(candidateAdminGender)
    await updateElectionCampaignSettings({ electionConfigId: Number(f.dataset.id), opensAt: f.opens_at.value ? new Date(f.opens_at.value).toISOString() : null, closesAt: f.closes_at.value ? new Date(f.closes_at.value).toISOString() : null, campaignOpensAt: f.campaign_opens_at.value ? new Date(f.campaign_opens_at.value).toISOString() : null, campaignEnabled: overrides?.campaignEnabled ?? current.campaign_enabled, candidatesPublished: overrides?.candidatesPublished ?? current.candidates_published })
    ctx.elections = await getCouncilElectionConfigs(null, selectedCouncilTermId); showToast('บันทึกการตั้งค่าเลือกตั้งแล้ว ✅', 'success'); render()
  }
  candidateSettings?.addEventListener('submit', async e => { e.preventDefault(); try { await saveCandidateSettings() } catch (err) { showToast('บันทึกไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error') } })
  document.querySelectorAll('.candidate-setting-action').forEach(btn => btn.addEventListener('click', async () => {
    try { await saveCandidateSettings(btn.dataset.field === 'campaign' ? { campaignEnabled: btn.dataset.value === '1' } : { candidatesPublished: btn.dataset.value === '1' }) } catch (err) { showToast('บันทึกไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error') }
  }))
  document.querySelectorAll('.candidate-admin-row').forEach(form => form.addEventListener('submit', async e => {
    e.preventDefault(); const f = e.target
    try { await updateCouncilCandidateAdmin({ candidateId: Number(f.dataset.id), ballotNumber: f.ballot.value, status: f.status.value }); adminCandidatesByGender[candidateAdminGender] = await getCandidatesForElectionAdmin(electionOf(candidateAdminGender).id); delete candidatesByGender[candidateAdminGender]; showToast('บันทึกผู้สมัครแล้ว ✅', 'success'); render() }
    catch (err) { showToast('บันทึกไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error') }
  }))
  document.querySelectorAll('.btn-review-campaign').forEach(btn => btn.addEventListener('click', async () => {
    const approve = btn.dataset.approve === '1'
    const comment = approve ? null : prompt('แจ้งข้อเสนอแนะให้ผู้สมัครแก้ไข (ใส่หรือเว้นว่างได้)')
    if (!approve && comment === null) return
    btn.disabled = true
    try {
      await reviewCouncilCampaign({ candidateId: Number(btn.dataset.id), approve, comment })
      const election = electionOf(candidateAdminGender)
      ;[adminCandidatesByGender[candidateAdminGender], campaignReviewsByGender[candidateAdminGender]] = await Promise.all([
        getCandidatesForElectionAdmin(election.id), getCouncilCampaignReviews(election.id),
      ])
      delete candidatesByGender[candidateAdminGender]
      showToast(approve ? 'อนุมัติและเผยแพร่บอร์ดแล้ว ✅' : 'ส่งข้อเสนอแนะกลับให้ผู้สมัครแล้ว', 'success')
      render()
    } catch (err) {
      showToast('ดำเนินการไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
      btn.disabled = false
    }
  }))
  document.getElementById('btn-add-designate-candidate')?.addEventListener('click', async e => {
    const button = e.currentTarget
    const studentId = Number(document.getElementById('candidate-designate-select')?.value)
    const election = electionOf(candidateAdminGender)
    const student = ctx.members.find(m => Number(m.student_id) === studentId && m.status === 'designate' &&
      Number(m.term_id) === Number(election?.term_id) && m.council_positions?.gender === candidateAdminGender &&
      m.council_positions?.is_elected === true)?.students
    if (!studentId || !election) { showToast('กรุณาเลือกว่าที่ประธาน', 'warning'); return }
    if (!confirm(`เพิ่ม ${student?.full_name || 'นักเรียนคนนี้'} เป็นผู้สมัครประธาน${GENDER_LABEL[candidateAdminGender]} สถานะร่างหรือไม่? การเพิ่มโดยตรงจะข้ามขั้นตอนใบสมัครและสัมภาษณ์`)) return
    button.disabled = true
    try {
      await addDesignateCouncilCandidate({ electionConfigId: election.id, studentId })
      adminCandidatesByGender[candidateAdminGender] = await getCandidatesForElectionAdmin(election.id)
      delete candidatesByGender[candidateAdminGender]
      showToast('เพิ่มเป็นผู้สมัครสถานะร่างแล้ว ✅', 'success')
      render()
    } catch (err) {
      showToast('เพิ่มผู้สมัครไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
      button.disabled = false
    }
  })
  document.querySelectorAll('.btn-print-candidates').forEach(btn => btn.addEventListener('click', async () => {
    const gender = btn.dataset.gender; const election = electionOf(gender)
    if (election && adminCandidatesByGender[gender] === null) adminCandidatesByGender[gender] = await getCandidatesForElectionAdmin(election.id).catch(() => [])
    printCandidateRoster(gender)
  }))
  const printFormat = document.getElementById('print-member-format')
  const printButton = document.getElementById('btn-print-members')
  const updatePrintFormatHint = () => {
    const attendance = printFormat?.value !== 'register'
    const help = document.getElementById('print-member-format-help')
    if (help) help.textContent = attendance
      ? 'ใบลงชื่อจะดึงสมาชิกจากวาระที่เลือก แล้วเปิดตัวจัดการหัวใบแบบเดียวกับกิจกรรม YLA'
      : 'ทะเบียนสมาชิกจะแสดงข้อมูลของวาระที่เลือกตามตัวกรอง'
    if (printButton) printButton.textContent = attendance ? '🖨️ สร้างใบลงชื่อจากรายชื่อวาระที่เลือก' : '🖨️ พิมพ์ทะเบียนสมาชิกตามตัวกรอง'
  }
  printFormat?.addEventListener('change', updatePrintFormatHint)
  printButton?.addEventListener('click', async () => {
    if (printButton.disabled) return
    const term = councilTerms.find(item => String(item.id) === String(document.getElementById('print-member-term')?.value))
    if (!term) { showToast('ไม่พบวาระที่เลือก กรุณาโหลดหน้าใหม่แล้วลองอีกครั้ง', 'warning'); return }
    const filters = {
      gender: document.getElementById('print-member-gender')?.value || '',
      positionId: document.getElementById('print-member-position')?.value || '',
      status: document.getElementById('print-member-status')?.value || '',
      room: document.getElementById('print-member-room')?.value?.trim() || '',
      groupBy: document.getElementById('print-member-group')?.value || 'none',
      format: printFormat?.value || 'attendance',
      fontSize: document.getElementById('print-member-font-size')?.value || 16,
      pageSize: document.getElementById('print-member-page-size')?.value || 'portrait',
    }
    printButton.disabled = true
    printButton.textContent = 'กำลังโหลดรายชื่อวาระที่เลือก…'
    try {
      const members = membersVisibleToCouncilAdvisor(await getCouncilMembers(null, Number(term.id)))
      const filteredMembers = members.filter(member =>
        (!filters.gender || normalizeGender(member.council_positions?.gender) === filters.gender || normalizeGender(member.students?.gender) === filters.gender) &&
        (!filters.positionId || String(member.position_id) === String(filters.positionId)) &&
        (!filters.status || member.status === filters.status) &&
        (!filters.room || String(member.students?.main_room || '').toLocaleLowerCase('th').includes(filters.room.toLocaleLowerCase('th')))
      )
      if (filters.format === 'attendance') openHistoricalCouncilAttendanceEditor(term, filteredMembers)
      else printMemberRoster({ ...filters, members: filteredMembers, term })
    } catch (err) {
      showToast('โหลดรายชื่อสมาชิกไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
    } finally {
      printButton.disabled = false
      updatePrintFormatHint()
    }
  })

  wireCouncilRegulationEvents(ctx, render)
  wireCouncilResourceEvents({
    esc,
    onKindChange: kind => {
      const view = kind === 'forms' || kind === 'yla' || kind === 'activityDocs' ? kind : 'forms'
      setActiveView(view)
      render()
    },
  })
  wireYlaEvents()
  document.querySelectorAll('.flow-entry-btn').forEach(btn => {
    btn.addEventListener('click', () => { fullscreenFlow = btn.dataset.flow; flowSubtab = null; render() })
  })
  document.querySelectorAll('.goto-view').forEach(btn => {
    btn.addEventListener('click', () => { setActiveView(btn.dataset.view); render() })
  })
  document.querySelectorAll('.roster-gender-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      rosterGenderTab = btn.dataset.gender
      rosterDepartmentId = 'all'
      render()
    })
  })
  document.getElementById('roster-search')?.addEventListener('input', e => {
    rosterSearch = e.target.value
    const cursor = e.target.selectionStart
    render()
    const nextSearch = document.getElementById('roster-search')
    nextSearch?.focus()
    nextSearch?.setSelectionRange(cursor, cursor)
  })
  document.querySelectorAll('.roster-department-tab').forEach(btn => btn.addEventListener('click', () => {
    rosterDepartmentId = btn.dataset.department || 'all'
    render()
  }))
  document.querySelectorAll('.btn-assign-council-officer').forEach(btn => {
    btn.addEventListener('click', () => openCouncilOfficerModal(btn.dataset.role, btn.dataset.gender))
  })
  document.querySelectorAll('.btn-clear-council-officer').forEach(btn => {
    btn.addEventListener('click', async () => {
      const role = btn.dataset.role
      const gender = btn.dataset.gender
      if (!confirm(`ถอดผู้ดำรงตำแหน่ง${btn.dataset.name}หรือไม่?`)) return
      btn.disabled = true
      try {
        await assignCouncilOfficer({ termId: selectedCouncilTermId, role, gender, studentId: null })
        ctx.members = await getCouncilMembers(null, selectedCouncilTermId).catch(() => ctx.members)
        ctx.officers = await getCouncilOfficerAssignments(selectedCouncilTermId).catch(() => ctx.officers)
        showToast('ถอดผู้ดำรงตำแหน่งแล้ว', 'success')
        render()
      } catch (error) {
        showToast('ถอดตำแหน่งไม่สำเร็จ: ' + getFriendlyErrorMessage(error), 'error')
        btn.disabled = false
      }
    })
  })
  document.querySelectorAll('.btn-add-council-member-gender').forEach(btn => {
    btn.addEventListener('click', () => openMemberModal({ mode: 'add', gender: btn.dataset.gender }))
  })
  document.querySelectorAll('.btn-view-my-app-detail').forEach(btn => {
    btn.addEventListener('click', () => { myAppDetailId = Number(btn.dataset.id); render() })
  })
  document.getElementById('btn-my-app-detail-close')?.addEventListener('click', () => { myAppDetailId = null; render() })
  document.getElementById('my-app-detail-backdrop')?.addEventListener('click', e => {
    if (e.target.id === 'my-app-detail-backdrop') { myAppDetailId = null; render() }
  })
  document.getElementById('btn-pick-my-app-endorser')?.addEventListener('click', e => {
    openPeerEndorserPickerModal(Number(e.target.dataset.appId), e.target.dataset.gender)
  })
  document.getElementById('btn-add-council-member')?.addEventListener('click', () => {
    openMemberModal({ mode: 'add', gender: rosterGenderTab })
  })
  document.querySelectorAll('.btn-edit-council-member').forEach(btn => {
    btn.addEventListener('click', () => {
      const m = ctx.members.find(x => x.id === Number(btn.dataset.id))
      if (m) openMemberModal({ mode: 'edit', gender: m.council_positions?.gender, member: m })
    })
  })
  document.querySelectorAll('.btn-remove-council-member').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!confirm('ลบสมาชิกสภาคนนี้ออกจากทำเนียบ? (จะเก็บประวัติไว้ ไม่ได้ลบข้อมูลทิ้งถาวร)')) return
      try {
        await removeCouncilMember(Number(btn.dataset.id))
        showToast('ลบแล้ว ✅', 'success')
        ctx.members = await getCouncilMembers(null, selectedCouncilTermId).catch(() => ctx.members)
        render()
      } catch (err) {
        showToast('ลบไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      }
    })
  })
  document.querySelectorAll('.btn-toggle-can-create').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = Number(btn.dataset.id), value = btn.dataset.value === '1'
      btn.disabled = true
      try {
        await setMemberCanCreateActivities(id, value)
        const m = ctx.members.find(x => x.id === id)
        if (m) m.can_create_activities = value
        const mine = ctx.membership.find(x => x.id === id)
        if (mine) mine.can_create_activities = value
        showToast(value ? 'ให้สิทธิ์สร้างกิจกรรมแล้ว ✅' : 'ถอนสิทธิ์แล้ว ✅', 'success')
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false
      }
    })
  })
  document.querySelectorAll('.btn-toggle-attendance-manager').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = Number(btn.dataset.id), value = btn.dataset.value === '1'
      btn.disabled = true
      try {
        await setMemberCanManageAttendance(id, value)
        const member = ctx.members.find(item => Number(item.id) === id)
        if (member) member.can_manage_attendance = value
        const mine = ctx.membership.find(item => Number(item.id) === id)
        if (mine) mine.can_manage_attendance = value
        showToast(value ? 'มอบสิทธิ์รับผิดชอบเช็คชื่อแล้ว ✅' : 'ถอนสิทธิ์รับผิดชอบเช็คชื่อแล้ว ✅', 'success')
        render()
      } catch (error) {
        showToast('บันทึกสิทธิ์ไม่สำเร็จ: ' + getFriendlyErrorMessage(error), 'error')
        btn.disabled = false
      }
    })
  })
  document.querySelectorAll('.btn-peer-endorse').forEach(btn => {
    btn.addEventListener('click', () => handlePeerEndorsement(btn.dataset.id))
  })
  document.getElementById('btn-open-apply')?.addEventListener('click', () => {
    if (!isStudentEligibleByGrade(ctx.student)) {
      showToast(councilEligibilityMessage(ctx.student), 'warning')
      return
    }
    showApplyForm = true
    const draft = loadApplyDraft()
    applyDraftPrompt = (draft && draft.step > 1) ? draft : null
    if (!applyDraftPrompt) applyCertificates = newBlankCertificateSlots(minApplyCertificates())
    render()
  })
  document.getElementById('btn-cancel-apply')?.addEventListener('click', () => {
    resetApplyWizard()
    applyDraftPrompt = null
    render()
  })
  document.getElementById('btn-apply-draft-resume')?.addEventListener('click', () => {
    applyData = { ...applyData, ...applyDraftPrompt.data }
    applyStep = applyDraftPrompt.step
    const titles = applyDraftPrompt.certTitles || []
    applyCertificates = titles.length
      ? titles.map(title => ({ file: null, title: title || '', previewUrl: null, isPdf: false }))
      : newBlankCertificateSlots(minApplyCertificates())
    applyDraftPrompt = null
    render()
  })
  document.getElementById('btn-apply-draft-discard')?.addEventListener('click', () => {
    clearApplyDraft()
    resetApplyWizard()
    applyDraftPrompt = null
    showApplyForm = true
    render()
  })
  document.getElementById('btn-apply-back')?.addEventListener('click', () => {
    applyStep = Math.max(1, applyStep - 1)
    saveApplyDraft()
    render()
  })
  document.getElementById('apply-step1-form')?.addEventListener('submit', e => {
    e.preventDefault()
    const positionId = e.target.positionId.value
    if (!positionId) { showToast('กรุณาเลือกตำแหน่ง', 'warning'); return }
    applyData.positionId = positionId
    applyStep = 2
    saveApplyDraft()
    render()
  })
  document.getElementById('apply-step2-form')?.addEventListener('submit', e => {
    e.preventDefault()
    const f = e.target
    const gpaGeneral = f.gpaGeneral.value
    const gpaReligious = f.gpaReligious.value
    const motivation = f.motivation.value.trim()
    const gGeneral = Number(gpaGeneral), gReligious = Number(gpaReligious)
    if (!gpaGeneral || !gpaReligious || gGeneral < 0 || gGeneral > 4 || gReligious < 0 || gReligious > 4) {
      showToast('กรอกเกรดเฉลี่ยให้ถูกต้อง (0.00–4.00)', 'warning'); return
    }
    const minGpa = Number(ctx.cfg.council_min_gpa || 2.5)
    const minGpaRel = Number(ctx.cfg.council_min_gpa_religious || 2.5)
    if (gGeneral < minGpa || gReligious < minGpaRel) {
      showToast(`เกรดเฉลี่ยไม่ถึงเกณฑ์ขั้นต่ำ (สามัญ ≥ ${minGpa}, ศาสนา ≥ ${minGpaRel})`, 'warning'); return
    }
    if (motivation.length < 10) { showToast('กรุณากรอกแรงจูงใจอย่างน้อย 10 ตัวอักษร', 'warning'); return }
    applyData.gpaGeneral = gpaGeneral
    applyData.gpaReligious = gpaReligious
    applyData.motivation = motivation
    applyStep = 3
    saveApplyDraft()
    render()
  })
  document.getElementById('apply-photo')?.addEventListener('change', e => {
    const file = e.target.files?.[0] ?? null
    applyPhotoFile = file
    if (applyPhotoPreviewUrl) URL.revokeObjectURL(applyPhotoPreviewUrl)
    applyPhotoPreviewUrl = file ? URL.createObjectURL(file) : null
    render()
  })
  document.getElementById('btn-apply-step3-next')?.addEventListener('click', () => {
    if (!applyPhotoFile) { showToast('กรุณาแนบรูปถ่าย', 'warning'); return }
    applyStep = 4
    saveApplyDraft()
    render()
  })
  document.getElementById('apply-step4-form')?.addEventListener('submit', e => {
    e.preventDefault()
    const videoUrl = e.target.videoUrl.value.trim()
    if (!/^https?:\/\//.test(videoUrl)) { showToast('กรุณาใส่ลิงก์วิดีโอที่ถูกต้อง (ขึ้นต้นด้วย http:// หรือ https://)', 'warning'); return }
    applyData.videoUrl = videoUrl
    applyStep = 5
    saveApplyDraft()
    render()
  })
  document.querySelectorAll('.cert-title-input').forEach(el => {
    el.addEventListener('input', () => { applyCertificates[+el.dataset.idx].title = el.value; saveApplyDraft() })
  })
  document.querySelectorAll('.cert-file-input').forEach(el => {
    el.addEventListener('change', e => {
      const idx = +el.dataset.idx
      const file = e.target.files?.[0] ?? null
      const c = applyCertificates[idx]
      if (c.previewUrl) URL.revokeObjectURL(c.previewUrl)
      c.file = file
      c.isPdf = file?.type === 'application/pdf'
      c.previewUrl = file && !c.isPdf ? URL.createObjectURL(file) : null
      render()
    })
  })
  document.getElementById('btn-add-cert')?.addEventListener('click', () => {
    applyCertificates.push(...newBlankCertificateSlots(1))
    saveApplyDraft()
    render()
  })
  document.querySelectorAll('.btn-remove-cert').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = +btn.dataset.idx
      const c = applyCertificates[idx]
      if (c.previewUrl) URL.revokeObjectURL(c.previewUrl)
      applyCertificates.splice(idx, 1)
      saveApplyDraft()
      render()
    })
  })
  document.getElementById('btn-apply-step5-next')?.addEventListener('click', () => {
    const validCount = applyCertificates.filter(c => c.file && c.title.trim()).length
    const minCerts = minApplyCertificates()
    if (validCount < minCerts) { showToast(`กรุณาแนบเกียรติบัตร/รางวัลอย่างน้อย ${minCerts} รายการ (พร้อมชื่อรางวัล)`, 'warning'); return }
    if (applyRequiresPeerEndorserStep()) { applyStep = 6 } else { showApplyConfirm = true }
    saveApplyDraft()
    render()
  })
  document.querySelectorAll('.btn-pick-peer-endorser').forEach(btn => {
    btn.addEventListener('click', () => {
      applyData.peerEndorserId = btn.dataset.id
      saveApplyDraft()
      render()
    })
  })
  document.getElementById('btn-apply-step6-next')?.addEventListener('click', () => {
    if (!applyData.peerEndorserId) { showToast('กรุณาเลือกพี่สภาที่ต้องการให้รับรอง', 'warning'); return }
    showApplyConfirm = true
    saveApplyDraft()
    render()
  })
  document.getElementById('btn-apply-edit')?.addEventListener('click', () => {
    showApplyConfirm = false
    render()
  })
  document.getElementById('apply-confirm-backdrop')?.addEventListener('click', e => {
    if (e.target.id === 'apply-confirm-backdrop') { showApplyConfirm = false; render() }
  })
  document.getElementById('btn-apply-confirm-submit')?.addEventListener('click', async () => {
    if (!isStudentEligibleByGrade(ctx.student)) {
      showToast(councilEligibilityMessage(ctx.student), 'error')
      return
    }
    const btn = document.getElementById('btn-apply-confirm-submit')
    btn.disabled = true; btn.textContent = 'กำลังส่ง...'
    try {
      let photoUrl = null
      if (applyPhotoFile) photoUrl = await uploadCouncilApplicationPhoto(ctx.student.id, applyPhotoFile)
      const validCerts = applyCertificates.filter(c => c.file && c.title.trim())
      const certificates = await Promise.all(validCerts.map(async c => ({
        title: c.title.trim(),
        url: await uploadCouncilCertificate(ctx.student.id, c.file),
      })))
      await submitCouncilApplication({
        termId: selectedCouncilTermId,
        studentId: ctx.student.id,
        positionId: Number(applyData.positionId),
        motivation: applyData.motivation,
        photoUrl,
        gpaGeneral: Number(applyData.gpaGeneral),
        gpaReligious: Number(applyData.gpaReligious),
        introVideoUrl: applyData.videoUrl,
        certificates,
        requestedPeerEndorserId: applyData.peerEndorserId ? Number(applyData.peerEndorserId) : null,
      })
      showToast('ส่งใบสมัครสำเร็จ ✅', 'success')
      clearApplyDraft()
      resetApplyWizard()
      await refreshMyApplications()
      flowSubtab = 'mine'
      render()
    } catch (err) {
      showToast('ส่งใบสมัครไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      btn.disabled = false; btn.textContent = '✅ ยืนยันการสมัคร'
    }
  })

  document.querySelectorAll('.endorse-phrase-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const ta = document.querySelector(`.endorse-comment[data-id="${chip.dataset.target}"]`)
      if (!ta) return
      const cur = ta.value.trim()
      ta.value = cur ? cur + ' ' + chip.dataset.phrase : chip.dataset.phrase
      ta.focus()
    })
  })
  document.querySelectorAll('.btn-endorse-confirm').forEach(btn => {
    btn.addEventListener('click', () => handleEndorsement(btn.dataset.id, 'confirm'))
  })
  document.querySelectorAll('.btn-endorse-decline').forEach(btn => {
    btn.addEventListener('click', () => handleEndorsement(btn.dataset.id, 'decline'))
  })

  wireApplicationsAdminEvents()
  wireCouncilWorkflowTabEvents()
  wireElectionEvents()
  wireActivitiesEvents()
  wireNewsEvents()
  wireEvalEvents()
  wireDocsEvents()
  wireSettingsEvents()
  wireChairTeamEvents()
  wireMyDutyEvents()
  wireAssignmentsEvents()
  wirePermsEvents()
}

function wireCouncilWorkflowTabEvents() {
  document.querySelectorAll('.interview-gender-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => { interviewGenderTab = btn.dataset.gender; render() })
  })
  document.querySelectorAll('.interview-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => { interviewFilter = btn.dataset.filter; render() })
  })
  document.getElementById('interview-search')?.addEventListener('change', e => { interviewSearch = e.target.value; render() })
  document.querySelector('.interview-clear-search')?.addEventListener('click', () => { interviewSearch = ''; render() })

  document.querySelectorAll('.appointment-gender-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => { appointmentGenderTab = btn.dataset.gender; render() })
  })
  document.querySelectorAll('.appointment-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => { appointmentFilter = btn.dataset.filter; render() })
  })
  document.getElementById('appointment-search')?.addEventListener('change', e => { appointmentSearch = e.target.value; render() })
  document.querySelector('.appointment-clear-search')?.addEventListener('click', () => { appointmentSearch = ''; render() })
}

// ─── มอบสิทธิ์ครูที่ปรึกษาสภานักเรียน ──────────────────────────────────────────────────
function wirePermsEvents() {
  document.querySelectorAll('.perms-add-form').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault()
      const f = e.target
      const positionValue = f.dataset.position
      const text = f.teacherText.value.trim()
      const m = text.match(/· รหัส (\d+)$/)
      if (!m) { showToast('กรุณาเลือกชื่อครูจากรายการที่แสดง', 'warning'); return }
      const teacherId = Number(m[1])
      const rosters = { council_advisor: councilAdvisors, student_affairs_head: studentAffairsHeads, school_director: schoolDirectors }
      if (rosters[positionValue]?.some(t => t.id === teacherId)) { showToast('ครูคนนี้อยู่ในรายชื่อนี้แล้ว', 'warning'); return }
      const btn = f.querySelector('button[type="submit"]')
      btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
      try {
        await addTeacherPosition(teacherId, positionValue)
        showToast('เพิ่มแล้ว ✅', 'success')
        councilAdvisors = null; studentAffairsHeads = null; schoolDirectors = null
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false; btn.textContent = 'เพิ่ม'
      }
    })
  })

  document.querySelectorAll('.btn-remove-teacher-position').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!confirm('ถอดถอนออกจากรายชื่อนี้?')) return
      try {
        await removeTeacherPosition(Number(btn.dataset.id), btn.dataset.position)
        councilAdvisors = null; studentAffairsHeads = null; schoolDirectors = null
        render()
      } catch (err) {
        showToast('ถอดถอนไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      }
    })
  })

  document.querySelectorAll('.btn-toggle-advisor-depts').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id)
      editingAdvisorDeptId = editingAdvisorDeptId === id ? null : id
      render()
    })
  })

  document.querySelectorAll('.advisor-dept-form').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault()
      const teacherId = Number(form.dataset.teacherId)
      const positionIds = ctx.positions.filter(p => form[`pos_${p.id}`]?.checked).map(p => p.id)
      const btn = form.querySelector('button[type="submit"]')
      btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
      try {
        await setAdvisorPositions(teacherId, positionIds)
        advisorDeptCache[teacherId] = positionIds
        showToast('บันทึกฝ่ายที่ดูแลแล้ว ✅', 'success')
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false; btn.textContent = 'บันทึกฝ่าย'
      }
    })
  })

  document.querySelectorAll('.btn-edit-council-profile').forEach(btn => {
    btn.addEventListener('click', () => {
      openCouncilProfileModal({
        id: Number(btn.dataset.id), full_name: btn.dataset.name,
        image_url: btn.dataset.image || null, signature_url: btn.dataset.signature || null,
      })
    })
  })

  document.getElementById('btn-edit-my-council-profile')?.addEventListener('click', () => {
    if (ctx.teacher) openCouncilProfileModal(ctx.teacher)
  })
}

// ─── หน้าที่/งานของฉัน (สมาชิกสภา) ──────────────────────────────────────────────────
function wireMyDutyEvents() {
  document.querySelectorAll('.myduty-subtab-btn').forEach(btn => {
    btn.addEventListener('click', () => { myDutySubtab = btn.dataset.tab; render() })
  })

  document.getElementById('routine-add-form')?.addEventListener('submit', async e => {
    e.preventDefault()
    if (isRolePreviewActive()) { showToast('โหมดจำลอง: ไม่บันทึกรูทีนลงฐานข้อมูลจริง', 'info'); return }
    const f = e.target
    const task = f.task.value.trim()
    if (!task) { showToast('กรุณากรอกงานที่ต้องทำ', 'warning'); return }
    const member = ctx.membership[0]
    try {
      await addRoutine({
        memberId: member.id, dayOfWeek: f.dayOfWeek.value === '' ? null : Number(f.dayOfWeek.value),
        timeRange: f.timeRange.value.trim(), task, location: f.location.value.trim(),
      })
      myRoutines = null
      render()
    } catch (err) {
      showToast('เพิ่มไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
    }
  })

  document.querySelectorAll('.btn-remove-routine').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (isRolePreviewActive()) { showToast('โหมดจำลอง: ไม่ลบรูทีนในฐานข้อมูลจริง', 'info'); return }
      if (!confirm('ลบรูทีนนี้?')) return
      try { await removeRoutine(Number(btn.dataset.id)); myRoutines = null; render() }
      catch (err) { showToast('ลบไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error') }
    })
  })

  document.querySelectorAll('.routine-check').forEach(chk => {
    chk.addEventListener('change', async () => {
      const routineId = Number(chk.dataset.id)
      const done = chk.checked
      if (isRolePreviewActive()) {
        if (done) myRoutineLogDone.add(routineId); else myRoutineLogDone.delete(routineId)
        showToast('โหมดจำลอง: อัปเดตเฉพาะหน้าจอตัวอย่าง', 'info')
        render()
        return
      }
      chk.disabled = true
      try {
        await toggleRoutineLog({ routineId, weekStart: currentWeekStart(), done })
        if (done) myRoutineLogDone.add(routineId); else myRoutineLogDone.delete(routineId)
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        chk.checked = !done; chk.disabled = false
      }
    })
  })

  document.querySelectorAll('.assignment-check').forEach(chk => {
    chk.addEventListener('change', async () => {
      const id = Number(chk.dataset.id)
      const status = chk.checked ? 'done' : 'open'
      if (isRolePreviewActive()) {
        const a = myAssignments.find(x => x.id === id)
        if (a) a.status = status
        showToast('โหมดจำลอง: อัปเดตเฉพาะหน้าจอตัวอย่าง', 'info')
        render()
        return
      }
      chk.disabled = true
      try {
        await updateAssignmentStatus(id, status)
        const a = myAssignments.find(x => x.id === id)
        if (a) a.status = status
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        chk.checked = !chk.checked; chk.disabled = false
      }
    })
  })

  document.getElementById('btn-show-my-council-qr')?.addEventListener('click', () => {
    if (ctx.student) showMyCouncilQr(ctx.student)
  })
}

// ─── มอบหมายงาน (ประธาน) ────────────────────────────────────────────────────────
function wireAssignmentsEvents() {
  document.getElementById('assignment-form')?.addEventListener('submit', async e => {
    e.preventDefault()
    const f = e.target
    const memberId = Number(f.memberId.value)
    const task = f.task.value.trim()
    if (!memberId || !task) { showToast('กรุณาเลือกผู้รับมอบหมายและกรอกรายละเอียดงาน', 'warning'); return }
    const btn = f.querySelector('button[type="submit"]')
    btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
    try {
      await createAssignment({ memberId, task, dueDate: f.dueDate.value || null, assignedByStudentId: ctx.student.id })
      showToast('มอบหมายงานแล้ว ✅', 'success')
      const gender = normalizeGender(ctx.student.gender)
      delete assignmentsByGender[gender]
      render()
    } catch (err) {
      showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      btn.disabled = false; btn.textContent = 'มอบหมายงาน'
    }
  })

  document.querySelectorAll('.btn-delete-assignment').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!confirm('ลบงานที่มอบหมายนี้?')) return
      try {
        await deleteAssignment(Number(btn.dataset.id))
        const gender = normalizeGender(ctx.student.gender)
        delete assignmentsByGender[gender]
        render()
      } catch (err) {
        showToast('ลบไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      }
    })
  })
}

// ─── เสนอคณะทำงาน (ประธาน) → แต่งตั้ง (ครูที่ปรึกษาสภา) ──────────────────────────────────
function wireChairTeamEvents() {
  const gender = normalizeGender(ctx.student?.gender)
  document.querySelectorAll('.btn-team-step').forEach(button => button.addEventListener('click', () => {
    teamStepByGender[gender] = Number(button.dataset.position)
    render()
  }))
  const openPicker = (positionId, mode) => {
    const position = ctx.positions.find(item => Number(item.id) === Number(positionId))
    const allCandidates = nomineesByGender[gender] || []
    const candidates = allCandidates.filter(nominee => nominee.nominee_source === 'member' || Number(nominee.position_id) === Number(positionId))
    const draft = teamDraftByGender[gender]?.[positionId]
    if (!position || !draft) return
    const usedStudentIds = Object.entries(teamDraftByGender[gender] || {})
      .filter(([id]) => Number(id) !== Number(positionId))
      .flatMap(([, selected]) => [selected.headKey, ...(selected.memberKeys || [])])
      .map(key => allCandidates.find(nominee => nominee.nominee_key === key)?.student_id)
      .filter(Boolean)
    openTeamNomineePicker({
      gender, position,
      candidates: candidates.filter(nominee => mode !== 'member' || nominee.nominee_key !== draft.headKey),
      mode,
      selectedKeys: mode === 'head' ? (draft.headKey ? [draft.headKey] : []) : draft.memberKeys,
      usedStudentIds,
    })
  }
  document.querySelectorAll('.btn-pick-team-head').forEach(button => button.addEventListener('click', () => openPicker(button.dataset.position, 'head')))
  document.querySelectorAll('.btn-add-team-members').forEach(button => button.addEventListener('click', () => openPicker(button.dataset.position, 'member')))
  document.querySelectorAll('.btn-remove-team-member').forEach(button => button.addEventListener('click', () => {
    const positionId = teamStepByGender[gender]
    const draft = teamDraftByGender[gender]?.[positionId]
    if (!draft) return
    draft.memberKeys = draft.memberKeys.filter(key => key !== button.dataset.key)
    render()
  }))
  document.getElementById('btn-submit-council-team')?.addEventListener('click', async buttonEvent => {
    const btn = buttonEvent.currentTarget
    const gender = normalizeGender(ctx.student?.gender)
    const teams = []
    const selectedStudents = new Set()
    const nomineeByKey = new Map((nomineesByGender[gender] || []).map(nominee => [nominee.nominee_key, nominee]))
    for (const position of ctx.positions.filter(p => p.gender === gender && p.is_active && !p.is_elected && p.position_name.startsWith('ฝ่าย') && p.position_name !== UNASSIGNED_POSITION_NAME)) {
      const departmentDraft = teamDraftByGender[gender]?.[position.id] || {}
      const headKey = departmentDraft.headKey || ''
      const memberKeys = departmentDraft.memberKeys || []
      const head = nomineeByKey.get(headKey)
      const members = memberKeys.map(key => nomineeByKey.get(key)).filter(Boolean)
      if (!head || members.length < 1) {
        showToast(`กรุณาเลือกหัวหน้าและสมาชิกอย่างน้อย 1 คนใน${position.position_name}`, 'warning')
        return
      }
      const selected = [head, ...members]
      const selectedIds = selected.map(nominee => Number(nominee.student_id))
      if (new Set(selectedIds).size !== selectedIds.length || selectedIds.some(id => selectedStudents.has(id)) || members.length + 1 > Number(position.seats_count)) {
        showToast(`ตรวจสอบรายชื่อหรือจำนวนคนของ${position.position_name}`, 'warning')
        return
      }
      selectedIds.forEach(id => selectedStudents.add(id))
      const asReference = nominee => nominee.nominee_source === 'member'
        ? { member_id: Number(nominee.id) }
        : { application_id: Number(nominee.id) }
      teams.push({ positionId: position.id, headNominee: asReference(head), memberNominees: members.map(asReference) })
    }
    if (!teams.length) { showToast('ไม่พบฝ่ายที่สามารถเสนอได้', 'warning'); return }
    const summary = teams.map(team => {
      const position = ctx.positions.find(item => Number(item.id) === Number(team.positionId))
      const draft = teamDraftByGender[gender]?.[team.positionId]
      const headName = nomineeByKey.get(draft.headKey)?.students?.full_name ?? 'หัวหน้า'
      const memberNames = draft.memberKeys.map(key => nomineeByKey.get(key)?.students?.full_name).filter(Boolean).join(', ')
      return `${position?.position_name}: ${headName} (หัวหน้า) + ${memberNames}`
    }).join('\n')
    if (!confirm(`ยืนยันส่งรายชื่อคณะทำงานสภา${GENDER_LABEL[gender]}ให้ครูที่ปรึกษาตรวจสอบหรือไม่?\n\n${summary}`)) return
    btn.disabled = true; btn.textContent = 'กำลังส่งข้อเสนอ…'
    try {
      await submitCouncilTeamProposal({ termId: selectedCouncilTermId, gender, teams })
      showToast('ส่งคณะทำงานครบทุกฝ่ายให้ครูที่ปรึกษาตรวจสอบแล้ว ✅', 'success')
      delete teamDraftByGender[gender]
      delete teamStepByGender[gender]
      delete teamProposalsByGender[gender]
      await loadChairTeamData(gender)
    } catch (err) {
      showToast('ส่งข้อเสนอไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
      btn.disabled = false; btn.textContent = 'ยืนยันรายชื่อและส่งให้ครูตรวจสอบ'
    }
  })
  document.querySelectorAll('.btn-decide-team').forEach(btn => btn.addEventListener('click', async () => {
    const card = btn.closest('[data-team-proposal-card]')
    const approve = btn.dataset.approve === 'true'
    const comment = card?.querySelector('.team-proposal-comment')?.value.trim() ?? ''
    if (!approve && !comment) { showToast('กรุณาระบุเหตุผลที่ส่งกลับแก้ไข', 'warning'); return }
    card?.querySelectorAll('button').forEach(button => { button.disabled = true })
    try {
      await decideCouncilTeamProposal({ proposalId: btn.dataset.id, approve, comment })
      if (approve) ctx.members = await getCouncilMembers(null, selectedCouncilTermId).catch(() => ctx.members)
      delete teamProposalsByGender.M; delete teamProposalsByGender.W
      delete pendingNomsByGender.M; delete pendingNomsByGender.W
      await Promise.all([loadChairTeamData('M'), loadChairTeamData('W')])
      showToast(approve ? 'อนุมัติและแต่งตั้งคณะทำงานทั้งชุดแล้ว ✅' : 'ส่งข้อเสนอคณะทำงานกลับไปแก้ไขแล้ว', 'success')
    } catch (err) {
      showToast('บันทึกผลตรวจสอบไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
      card?.querySelectorAll('button').forEach(button => { button.disabled = false })
    }
  }))

  document.getElementById('nominate-form')?.addEventListener('submit', async e => {
    e.preventDefault()
    const f = e.target
    const positionId = Number(f.positionId.value)
    const applicationId = Number(f.applicationId.value)
    if (!positionId || !applicationId) { showToast('กรุณาเลือกตำแหน่งและผู้สมัคร', 'warning'); return }
    const btn = f.querySelector('button[type="submit"]')
    btn.disabled = true; btn.textContent = 'กำลังเสนอ...'
    try {
      await proposeNomination({ applicationId, positionId, proposedByStudentId: ctx.student.id })
      showToast('เสนอคณะทำงานแล้ว รอครูที่ปรึกษาสภาอนุมัติ ✅', 'success')
      const gender = normalizeGender(ctx.student.gender)
      delete pendingNomsByGender[gender]
      delete nomineesByGender[gender]
      render()
    } catch (err) {
      showToast('เสนอไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      btn.disabled = false; btn.textContent = 'เสนอต่อครูที่ปรึกษาสภา'
    }
  })

  document.querySelectorAll('.btn-decide-nomination').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = Number(btn.dataset.id)
      const approve = btn.dataset.approve === 'true'
      const comment = document.querySelector(`.nom-comment[data-id="${id}"]`)?.value.trim() ?? ''
      if (!approve && !comment) { showToast('กรุณาระบุเหตุผลที่ไม่อนุมัติ', 'warning'); return }
      const card = btn.closest('[data-nom-card]')
      card?.querySelectorAll('button').forEach(b => { b.disabled = true })
      try {
        await decideNomination({ nominationId: id, approve, teacherId: ctx.teacher?.id ?? null, comment })
        showToast(approve ? 'อนุมัติแล้ว ✅' : 'ไม่อนุมัติแล้ว', 'success')
        delete openPositionsByGender.M; delete openPositionsByGender.W
        delete nomineesByGender.M; delete nomineesByGender.W
        delete pendingNomsByGender.M; delete pendingNomsByGender.W
        ctx.members = await getCouncilMembers(null, selectedCouncilTermId).catch(() => ctx.members)
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        card?.querySelectorAll('button').forEach(b => { b.disabled = false })
      }
    })
  })
}

// ─── หน้าตั้งค่า (Phase 2) ──────────────────────────────────────────────────────
function wireSettingsEvents() {
  document.querySelectorAll('.settings-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => { settingsTab = btn.dataset.tab; render() })
  })

  document.querySelectorAll('.council-duty-asr-setting').forEach(btn => btn.addEventListener('click', () => {
    const selected = btn.dataset.value === 'true' ? 'true' : 'false'
    const form = document.getElementById('settings-general-form')
    if (form?.elements.council_duty_asr_counts_for_evaluation) form.elements.council_duty_asr_counts_for_evaluation.value = selected
    document.querySelectorAll('.council-duty-asr-setting').forEach(option => {
      const active = option.dataset.value === selected
      option.className = `council-duty-asr-setting rounded-lg px-3 py-2 text-xs font-bold ${active ? 'bg-[var(--primary)] text-white' : 'border border-[var(--line)] text-[var(--ink-2)]'}`
    })
  }))

  document.getElementById('settings-general-form')?.addEventListener('submit', async e => {
    e.preventDefault()
    const f = e.target
    const btn = f.querySelector('button[type="submit"]')
    btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
    try {
      const updates = {
        council_name: f.council_name.value.trim(),
        council_logo_url: f.council_logo_url.value.trim(),
        council_theme_side_m: f.council_theme_side_m.value,
        council_theme_side_w: f.council_theme_side_w.value,
        council_term_start_semester: f.council_term_start_semester.value.trim(),
        council_term_start_year: f.council_term_start_year.value.trim(),
        council_term_end_semester: f.council_term_end_semester.value.trim(),
        council_term_end_year: f.council_term_end_year.value.trim(),
        council_min_gpa: f.council_min_gpa.value,
        council_min_gpa_religious: f.council_min_gpa_religious.value,
        council_eligible_grade_levels: f.council_eligible_grade_levels.value.trim(),
        council_min_certificates: f.council_min_certificates.value,
        council_min_attendance_pct: f.council_min_attendance_pct.value,
        council_duty_asr_counts_for_evaluation: f.council_duty_asr_counts_for_evaluation.value,
        council_require_teacher_endorsement: f.council_require_teacher_endorsement.checked ? 'true' : 'false',
        council_require_peer_endorsement: f.council_require_peer_endorsement.checked ? 'true' : 'false',
        council_apply_opens_at: f.council_apply_opens_at.value ? new Date(f.council_apply_opens_at.value).toISOString() : '',
        council_apply_closes_at: f.council_apply_closes_at.value ? new Date(f.council_apply_closes_at.value).toISOString() : '',
        council_featured_phase: f.council_featured_phase.value,
        council_visible_to_all: f.council_visible_to_all.checked ? 'true' : 'false',
        council_test_student_codes: f.council_test_student_codes.value.trim(),
        council_election_thank_you_message: f.council_election_thank_you_message.value.trim(),
        council_signer_advisor_name: f.council_signer_advisor_name.value.trim(),
        council_signer_director_name: f.council_signer_director_name.value.trim(),
      }
      await updateCouncilConfig(updates)
      ctx.cfg = { ...ctx.cfg, ...updates }
      if (ctx.isAdmin || ctx.isCouncilAdvisor) {
        const { start, end } = councilTermDateRange()
        const dutyRows = await getCouncilDailyDutyCalendar(selectedCouncilTermId, start, end).catch(() => [])
        dutySummaryByMember = summarizeCouncilDutyRows(dutyRows)
      }
      applyBranding(ctx.cfg)
      showToast('บันทึกการตั้งค่าแล้ว ✅', 'success')
      render()
    } catch (err) {
      showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      btn.disabled = false; btn.textContent = '💾 บันทึกการตั้งค่า'
    }
  })

  document.querySelectorAll('.position-row-form').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault()
      const id = Number(form.dataset.id)
      const name = form.position_name.value.trim()
      const seats = Number(form.seats_count.value)
      if (!name || !seats) { showToast('กรอกชื่อและจำนวนที่นั่งให้ครบ', 'warning'); return }
      try {
        await updateCouncilPosition(id, { position_name: name, seats_count: seats })
        ctx.positions = await getCouncilPositions()
        showToast('บันทึกแล้ว ✅', 'success')
        render()
      } catch (err) { showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error') }
    })
  })

  document.querySelectorAll('.btn-delete-position').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!confirm('ลบตำแหน่งนี้? (ประวัติสมาชิก/ใบสมัครเดิมจะยังอยู่)')) return
      try {
        await deleteCouncilPosition(Number(btn.dataset.id))
        ctx.positions = await getCouncilPositions()
        render()
      } catch (err) { showToast('ลบไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error') }
    })
  })

  document.querySelectorAll('.position-add-form').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault()
      const gender = form.dataset.gender
      const name = form.position_name.value.trim()
      const seats = Number(form.seats_count.value) || 1
      if (!name) { showToast('กรอกชื่อตำแหน่ง', 'warning'); return }
      try {
        await createCouncilPosition({ gender, positionName: name, seatsCount: seats, isElected: false, sortOrder: 999 })
        ctx.positions = await getCouncilPositions()
        showToast('เพิ่มตำแหน่งแล้ว ✅', 'success')
        render()
      } catch (err) { showToast('เพิ่มไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error') }
    })
  })

  document.getElementById('interview-criterion-form')?.addEventListener('submit', async e => {
    e.preventDefault()
    const f = e.target
    const name = f.name.value.trim()
    const weight = Number(f.weight.value)
    if (!name || !weight) { showToast('กรอกชื่อหัวข้อและคะแนนให้ครบ', 'warning'); return }
    try {
      await addInterviewCriterion({ name, weight })
      interviewCriteria = null
      render()
    } catch (err) { showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error') }
  })
  document.querySelectorAll('.btn-remove-interview-criterion').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!confirm('ลบหัวข้อนี้ออกจากเกณฑ์สัมภาษณ์?')) return
      try { await removeInterviewCriterion(Number(btn.dataset.id)); interviewCriteria = null; render() }
      catch (err) { showToast('ลบไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error') }
    })
  })

  document.getElementById('settings-video-form')?.addEventListener('submit', async e => {
    e.preventDefault()
    const f = e.target
    const minutes = f.council_video_max_minutes.value.trim()
    const brief = f.council_video_brief.value.split('\n').map(s => s.trim()).filter(Boolean)
    try {
      const updates = { council_video_max_minutes: minutes, council_video_brief: JSON.stringify(brief) }
      await updateCouncilConfig(updates)
      ctx.cfg = { ...ctx.cfg, ...updates }
      showToast('บันทึกแล้ว ✅', 'success')
      render()
    } catch (err) { showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error') }
  })

  document.getElementById('settings-doc-options-form')?.addEventListener('submit', async e => {
    e.preventDefault()
    const f = e.target
    const toList = raw => raw.split('\n').map(s => s.trim()).filter(Boolean)
    try {
      const updates = {
        council_doc_plan_areas: JSON.stringify(toList(f.council_doc_plan_areas.value)),
        council_doc_project_types: JSON.stringify(toList(f.council_doc_project_types.value)),
        council_doc_school_strategies: JSON.stringify(toList(f.council_doc_school_strategies.value)),
        council_doc_education_standards: JSON.stringify(toList(f.council_doc_education_standards.value)),
      }
      await updateCouncilConfig(updates)
      ctx.cfg = { ...ctx.cfg, ...updates }
      showToast('บันทึกแล้ว ✅', 'success')
      render()
    } catch (err) { showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error') }
  })

  document.getElementById('phrase-form')?.addEventListener('submit', async e => {
    e.preventDefault()
    const f = e.target
    const phrase = f.phrase.value.trim()
    if (!phrase) return
    try {
      await addEndorsementPhrase({ phrase, sortOrder: endorsementPhrasesAdmin?.length ?? 0 })
      endorsementPhrasesAdmin = null
      render()
    } catch (err) { showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error') }
  })
  document.querySelectorAll('.btn-remove-phrase').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!confirm('ลบข้อความนี้?')) return
      try { await removeEndorsementPhrase(Number(btn.dataset.id)); endorsementPhrasesAdmin = null; render() }
      catch (err) { showToast('ลบไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error') }
    })
  })

  document.querySelectorAll('.cert-template-type-radio').forEach(radio => {
    radio.addEventListener('change', () => {
      const isCustom = document.querySelector('input[name="template_type"]:checked')?.value === 'custom'
      document.getElementById('cert-template-preset-select')?.classList.toggle('hidden', isCustom)
      document.getElementById('cert-template-file-input')?.classList.toggle('hidden', !isCustom)
    })
  })
  document.getElementById('cert-template-form')?.addEventListener('submit', async e => {
    e.preventDefault()
    const f = e.target
    const name = f.name.value.trim()
    if (!name) return
    const isCustom = f.template_type.value === 'custom'
    const btn = f.querySelector('button[type="submit"]')
    btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
    try {
      let backgroundImageUrl = null
      if (isCustom) {
        const file = f.background_image.files?.[0]
        if (!file) { showToast('กรุณาอัปโหลดรูปพื้นหลังเทมเพลต', 'warning'); btn.disabled = false; btn.textContent = 'เพิ่มเทมเพลต'; return }
        backgroundImageUrl = await uploadCertificateTemplateImage(file)
      }
      const presetKey = isCustom ? null : f.preset_key.value
      const layout = defaultLayoutFor(isCustom ? 'custom' : presetKey)
      if (isCustom) layout.background = { type: 'image', imageUrl: backgroundImageUrl }
      await createCertificateTemplate({
        name, type: isCustom ? 'custom' : 'preset',
        presetKey, backgroundImageUrl, layout, createdByTeacherId: ctx.teacher?.id ?? null,
      })
      showToast('เพิ่มเทมเพลตแล้ว ✅', 'success')
      certTemplates = null
      render()
    } catch (err) {
      showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      btn.disabled = false; btn.textContent = 'เพิ่มเทมเพลต'
    }
  })
  document.querySelectorAll('.btn-remove-cert-template').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!confirm('ลบเทมเพลตนี้?')) return
      try { await deleteCertificateTemplate(Number(btn.dataset.id)); certTemplates = null; render() }
      catch (err) { showToast('ลบไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error') }
    })
  })
  document.querySelectorAll('.btn-design-cert-template').forEach(btn => {
    btn.addEventListener('click', () => {
      const template = certTemplates?.find(t => t.id === Number(btn.dataset.id))
      if (!template) return
      openCertificateLayoutEditor({
        template,
        previewVariables: { reason: 'เข้าร่วมกิจกรรมตัวอย่างจนสำเร็จ' },
        placeholderTokens: [{ token: '{{reason}}', label: 'เหตุผล/รายละเอียด' }],
        onSave: async (layout, backgroundImageUrl) => {
          await updateCertificateTemplateLayout({ id: template.id, layout, backgroundImageUrl })
          showToast('บันทึกดีไซน์แล้ว ✅', 'success')
          certTemplates = null
          render()
        },
      })
    })
  })

  document.querySelectorAll('.module-toggle').forEach(chk => {
    chk.addEventListener('change', async () => {
      const modules = getModulesConfig()
      modules[chk.dataset.key] = chk.checked
      try {
        await updateCouncilConfig({ council_modules: JSON.stringify(modules) })
        ctx.cfg = { ...ctx.cfg, council_modules: JSON.stringify(modules) }
        showToast(chk.checked ? 'เปิดใช้งานแล้ว' : 'ปิดใช้งานแล้ว', 'success')
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        chk.checked = !chk.checked
      }
    })
  })
}

// ─── เอกสารขออนุมัติโครงการ/กิจกรรม ─────────────────────────────────────────────
function wireDocsEvents() {
  document.querySelectorAll('.btn-new-doc').forEach(btn => {
    btn.addEventListener('click', () => { docFormKey = btn.dataset.formKey || 'FORM_09_1_PROJECT_PROPOSAL'; docEditingId = 'new'; render() })
  })
  document.getElementById('btn-doc-form-back')?.addEventListener('click', () => { docEditingId = null; render() })
  document.getElementById('btn-doc-form-cancel')?.addEventListener('click', () => { docEditingId = null; render() })

  document.querySelectorAll('.btn-edit-doc').forEach(btn => {
    btn.addEventListener('click', () => { docEditingId = Number(btn.dataset.id); render() })
  })

  document.getElementById('btn-doc-ai-import-open')?.addEventListener('click', () => openDocAiImportModal())

  document.querySelectorAll('.doc-responsible-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const ta = document.querySelector('textarea[name="responsiblePersons"]')
      if (!ta) return
      const lines = ta.value.split('\n').map(s => s.trim()).filter(Boolean)
      if (!lines.includes(chip.dataset.name)) lines.push(chip.dataset.name)
      ta.value = lines.join('\n')
    })
  })

  document.getElementById('doc-form')?.addEventListener('submit', async e => {
    e.preventDefault()
    const f = e.target
    const title = f.title.value.trim()
    if (!title) { showToast('กรุณากรอกชื่อโครงการ', 'warning'); return }
    const origin = f.dataset.origin
    const positionId = f.positionId.value ? Number(f.positionId.value) : null
    if (origin === 'council' && !positionId) { showToast('กรุณาเลือกฝ่ายที่รับผิดชอบ (ใช้ส่งให้ครูที่ปรึกษาประจำฝ่ายตรวจ)', 'warning'); return }

    const fields = {
      title,
      planArea: f.planArea.value.trim(),
      projectType: f.projectType.value.trim(),
      schoolStrategy: f.schoolStrategy.value.trim(),
      educationStandard: f.educationStandard.value.trim(),
      responsiblePersons: parseList(f.responsiblePersons.value),
      positionId,
      rationale: f.rationale.value.trim(),
      objectives: parseList(f.objectives.value),
      goalsQuantitative: parseList(f.goalsQuantitative.value),
      goalsQualitative: parseList(f.goalsQualitative.value),
      workSteps: parseRows(f.workSteps.value, 4),
      durationText: f.durationText.value.trim(),
      locationText: f.locationText.value.trim(),
      budgetItems: parseRows(f.budgetItems.value, 2),
      stakeholders: parseRows(f.stakeholders.value, 2),
      evaluationItems: parseRows(f.evaluationItems.value, 4),
      expectedResults: parseList(f.expectedResults.value),
    }

    const btn = f.querySelector('button[type="submit"]')
    btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
    try {
      if (docEditingId === 'new') {
        await createDocument({
          ...fields, formKey: f.dataset.formKey || 'FORM_09_1_PROJECT_PROPOSAL', formVersion: 1, origin, academicYear: electionYear, termId: selectedCouncilTermId,
          createdByStudentId: origin === 'council' && ctx.student ? ctx.student.id : null,
          createdByTeacherId: origin === 'teacher' && ctx.teacher ? ctx.teacher.id : null,
        })
      } else {
        await updateDocumentDraft(docEditingId, fields)
      }
      showToast('บันทึกร่างแล้ว ✅', 'success')
      docs = null
      docEditingId = null
      render()
    } catch (err) {
      showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      btn.disabled = false; btn.textContent = '💾 บันทึกร่าง'
    }
  })

  document.querySelectorAll('.btn-submit-doc').forEach(btn => {
    btn.addEventListener('click', async () => {
      btn.disabled = true
      try {
        await submitDocument(Number(btn.dataset.id))
        docs = null
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false
      }
    })
  })

  document.querySelectorAll('.btn-new-doc-revision').forEach(btn => {
    btn.addEventListener('click', async () => {
      btn.disabled = true
      try {
        await createDocumentRevision(Number(btn.dataset.id), {
          createdByStudentId: ctx.student?.id ?? null,
          createdByTeacherId: ctx.teacher?.id ?? null,
        })
        showToast('สร้างฉบับแก้ไขแล้ว ✅', 'success')
        docs = null
        render()
      } catch (err) {
        showToast('สร้างฉบับแก้ไขไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false
      }
    })
  })

  document.querySelectorAll('.btn-approve-doc, .btn-reject-doc').forEach(btn => {
    btn.addEventListener('click', async () => {
      const approve = btn.classList.contains('btn-approve-doc')
      const id = Number(btn.dataset.id)
      const d = docs.find(x => x.id === id)
      if (!d) return
      const comment = prompt(approve ? 'ความเห็นประกอบ (ถ้ามี)' : 'เหตุผลที่ไม่อนุมัติ (จำเป็นต้องระบุ)') ?? ''
      if (!approve && !comment.trim()) { showToast('กรุณาระบุเหตุผลที่ไม่อนุมัติ', 'warning'); return }
      btn.disabled = true
      try {
        const teacherId = ctx.teacher?.id ?? null
        if (d.status === 'pending_advisor') {
          await decideAsAdvisor({ id, approve, teacherId, comment: comment.trim() })
        } else if (d.status === 'pending_dept_head') {
          await decideAsDeptHead({ id, approve, teacherId, comment: comment.trim(), signatureUrl: ctx.teacher?.signature_url ?? null })
        } else if (d.status === 'pending_director') {
          await decideAsDirector({ id, approve, teacherId, comment: comment.trim(), signatureUrl: ctx.teacher?.signature_url ?? null })
        }
        showToast(approve ? 'อนุมัติแล้ว ✅' : 'ตีกลับให้แก้ไขแล้ว', 'success')
        docs = null
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false
      }
    })
  })

  document.querySelectorAll('.btn-print-doc').forEach(btn => {
    btn.addEventListener('click', () => {
      const d = docs.find(x => x.id === Number(btn.dataset.id))
      if (d) openDocumentPrint(d)
    })
  })

  document.querySelectorAll('.btn-view-doc-detail').forEach(btn => {
    btn.addEventListener('click', () => { docDetailId = Number(btn.dataset.id); render() })
  })
  document.getElementById('btn-doc-detail-close')?.addEventListener('click', () => { docDetailId = null; render() })
  document.getElementById('btn-doc-detail-print')?.addEventListener('click', () => {
    const d = docs.find(x => x.id === docDetailId)
    if (d) openDocumentPrint(d)
  })
}

// ─── ประเมินผลปฏิบัติหน้าที่ + เกียรติบัตร ─────────────────────────────────────────
function wireEvalEvents() {
  document.getElementById('criterion-form')?.addEventListener('submit', async e => {
    e.preventDefault()
    const f = e.target
    const name = f.name.value.trim()
    const weight = Number(f.weight.value)
    if (!name || !weight) { showToast('กรอกชื่อเกณฑ์และคะแนนให้ครบ', 'warning'); return }
    try {
      await addCriterion({ name, weight })
      evalCriteria = null
      render()
    } catch (err) {
      showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
    }
  })

  document.querySelectorAll('.btn-remove-criterion').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!confirm('ลบเกณฑ์นี้ออกจากการประเมิน?')) return
      try {
        await removeCriterion(Number(btn.dataset.id))
        evalCriteria = null
        render()
      } catch (err) {
        showToast('ลบไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      }
    })
  })

  document.querySelectorAll('.btn-toggle-eval').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id)
      evalOpenMemberId = evalOpenMemberId === id ? null : id
      render()
    })
  })

  document.querySelectorAll('.eval-score-form').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault()
      const memberId = Number(form.dataset.memberId)
      const decision = form.decision.value
      if (!decision) { showToast('กรุณาเลือกสรุปผล', 'warning'); return }
      const scores = {}
      let total = 0
      evalCriteria.forEach(c => {
        const v = form[`c_${c.id}`]?.value
        if (v !== '' && v != null) { scores[c.id] = Number(v); total += Number(v) }
      })
      const maxScore = evalCriteria.reduce((t, c) => t + Number(c.weight), 0)
      const btn = form.querySelector('button[type="submit"]')
      btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
      try {
        await saveEvaluation({
          memberId, academicYear: electionYear, termId: selectedCouncilTermId, scores, totalScore: total, maxScore, decision,
          comment: form.comment.value.trim(), evaluatorTeacherId: ctx.role === 'teacher' && ctx.teacher ? ctx.teacher.id : null,
        })
        showToast('บันทึกผลประเมินแล้ว ✅', 'success')
        evaluations = null
        evalOpenMemberId = null
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false; btn.textContent = 'บันทึกผลประเมิน'
      }
    })
  })

  document.querySelectorAll('.btn-issue-cert').forEach(btn => {
    btn.addEventListener('click', async () => {
      const memberId = Number(btn.dataset.memberId)
      const member = ctx.members.find(m => m.id === memberId)
      const ev = evaluations[memberId]
      if (!member || !ev) return
      btn.disabled = true; btn.textContent = 'กำลังออก...'
      try {
        const certNo = `${electionYear}-${String(ev.id).padStart(4, '0')}`
        await issueCertificate({ evaluationId: ev.id, certificateNo: certNo })
        ev.certificate_no = certNo
        ev.certificate_issued_at = new Date().toISOString()
        openCertificatePrint(member, ev)
        render()
      } catch (err) {
        showToast('ออกเกียรติบัตรไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false; btn.textContent = '🏅 ออกเกียรติบัตร'
      }
    })
  })

  document.querySelectorAll('.btn-view-cert').forEach(btn => {
    btn.addEventListener('click', () => {
      const memberId = Number(btn.dataset.memberId)
      const member = ctx.members.find(m => m.id === memberId)
      const ev = evaluations[memberId]
      if (member && ev) openCertificatePrint(member, ev)
    })
  })
}

// ─── กิจกรรมประจำปี ────────────────────────────────────────────────────────────
function wireActivitiesEvents() {
  document.getElementById('activity-form')?.addEventListener('submit', async e => {
    e.preventDefault()
    const f = e.target
    const title = f.title.value.trim()
    if (!title) { showToast('กรุณากรอกชื่อกิจกรรม', 'warning'); return }
    const btn = f.querySelector('button[type="submit"]')
    btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
    try {
      await createActivity({
        title, detail: f.detail.value.trim(), gender: f.gender.value || null,
        activityDate: f.activity_date.value || null, location: f.location.value.trim(), budget: f.budget.value ? Number(f.budget.value) : null,
        ownerText: f.owner_text.value.trim(), academicYear: electionYear, termId: selectedCouncilTermId,
        openToGeneral: f.open_to_general.checked, ownerMemberId: f.owner_member_id.value ? Number(f.owner_member_id.value) : null,
        countsForEvaluation: f.counts_for_evaluation.checked,
      })
      showToast('สร้างกิจกรรมแล้ว ✅', 'success')
      activities = null
      render()
    } catch (err) {
      showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      btn.disabled = false; btn.textContent = 'สร้างกิจกรรม'
    }
  })

  document.querySelectorAll('.activity-details-form').forEach(form => form.addEventListener('submit', async e => {
    e.preventDefault()
    const button = form.querySelector('button[type="submit"]')
    button.disabled = true; button.textContent = 'กำลังบันทึก...'
    try {
      await updateActivityDetails(Number(form.dataset.activityId), {
        title: form.title.value, detail: form.detail.value,
        activityDate: form.activity_date.value, location: form.location.value,
      })
      showToast('บันทึกรายละเอียดกิจกรรมแล้ว ✅', 'success')
      activities = null; render()
    } catch (err) {
      showToast('บันทึกกิจกรรมไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
      button.disabled = false; button.textContent = 'บันทึกรายละเอียดกิจกรรม'
    }
  }))

  document.querySelectorAll('.btn-open-yla-from-activities').forEach(button => button.addEventListener('click', () => {
    ylaSelectedEventId = Number(button.dataset.eventId)
    ylaDetail = null
    setActiveView('yla')
    render()
  }))

  document.querySelectorAll('.btn-activity-next').forEach(btn => {
    btn.addEventListener('click', async () => {
      btn.disabled = true
      try {
        await updateActivityStatus(Number(btn.dataset.id), btn.dataset.next)
        activities = null
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false
      }
    })
  })

  document.querySelectorAll('.btn-activity-cancel').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!confirm('ยืนยันยกเลิกกิจกรรมนี้?')) return
      btn.disabled = true
      try {
        await updateActivityStatus(Number(btn.dataset.id), 'cancelled')
        activities = null
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false
      }
    })
  })

  document.querySelectorAll('.btn-activity-show-qr').forEach(btn => {
    btn.addEventListener('click', () => {
      const activityId = Number(btn.dataset.id)
      const activity = activities?.find(item => Number(item.id) === activityId)
      if (!canCreateActivityCheckinQr(activity)) return
      const members = activityQrMembers(activity)
      if (!members.length) {
        showToast('ไม่พบสมาชิกที่มีสิทธิ์เช็คอินกิจกรรมนี้', 'warning')
        return
      }
      openCouncilDailyDutyQr({
        mode: 'activity', activityId, activityTitle: activity.title,
        dutyDate: activity.activity_date,
        membershipIds: members.map(member => Number(member.id)),
        onClose: scans => {
          const checked = attendanceByActivity[activityId] ||= new Set()
          for (const scan of scans) if (scan.student_id) checked.add(Number(scan.student_id))
          render()
        },
      }).catch(error => showToast(getFriendlyErrorMessage(error), 'error'))
    })
  })

  document.querySelectorAll('.btn-activity-attendance').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id)
      if (attendanceByActivity[id] === undefined) loadAttendance(id)
    })
  })

  // สแกน QR เช็คอิน (สเปคข้อ 8.8 "ทางเลือกสแกน QR จุดลงทะเบียนด้วย html5-qrcode") — ใช้ QR
  // ใบเดียวกับปุ่ม "แสดง QR" ในแท็บ "งานของฉัน" ของสมาชิก
  document.querySelectorAll('.btn-activity-scan').forEach(btn => {
    btn.addEventListener('click', async () => {
      const activityId = Number(btn.dataset.id)
      if (attendanceByActivity[activityId] === undefined) await loadAttendance(activityId)
      const activity = activities.find(a => a.id === activityId)
      const eligibleMembers = ctx.members.filter(m => !activity?.gender || m.council_positions?.gender === activity.gender)
      openCouncilCheckinScanner({
        activityId, activityTitle: btn.dataset.title, openToGeneral: !!btn.dataset.openGeneral,
        members: eligibleMembers, alreadyChecked: attendanceByActivity[activityId],
        faceScan: { purpose: 'council_attendance', contextKind: 'council_term', contextKey: selectedCouncilTermId },
        onCheckedIn: studentId => { attendanceByActivity[activityId]?.add(studentId); render() },
        onUndo: studentId => { attendanceByActivity[activityId]?.delete(studentId); render() },
      })
    })
  })

  document.querySelectorAll('.btn-checkin').forEach(btn => {
    btn.addEventListener('click', async () => {
      const activityId = Number(btn.dataset.activityId)
      const studentId = Number(btn.dataset.studentId)
      btn.disabled = true
      try {
        await checkInAttendance({ activityId, studentId })
        attendanceByActivity[activityId]?.add(studentId)
        render()
      } catch (err) {
        showToast('เช็คชื่อไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false
      }
    })
  })

  document.querySelectorAll('.btn-activity-cert-manage').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id)
      certManageActivityId = certManageActivityId === id ? null : id
      render()
    })
  })

  document.querySelectorAll('.cert-rule-form').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault()
      const f = e.target
      const activityId = Number(f.dataset.activityId)
      const btn = f.querySelector('button[type="submit"]')
      btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
      try {
        await upsertCertificateRule({
          activityId,
          templateId: f.template_id.value ? Number(f.template_id.value) : null,
          minAttendanceCount: f.min_attendance_count.value ? Number(f.min_attendance_count.value) : null,
          requiredDates: parseList(f.required_dates.value),
          notes: f.notes.value.trim(),
        })
        showToast('บันทึกเงื่อนไขแล้ว ✅', 'success')
        delete certRuleByActivity[activityId]
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false; btn.textContent = 'บันทึกเงื่อนไข'
      }
    })
  })

  document.querySelectorAll('.btn-cert-override').forEach(btn => {
    btn.addEventListener('click', async () => {
      const activityId = Number(btn.dataset.activityId)
      const studentId = Number(btn.dataset.studentId)
      const decision = btn.dataset.decision || null
      btn.disabled = true
      try {
        await setCertificateOverride({
          activityId, studentId, decision,
          decidedByTeacherId: ctx.teacher?.id ?? null, decidedByMemberId: ctx.membership[0]?.id ?? null,
        })
        delete certOverridesByActivity[activityId]
        loadCertManageData(activityId)
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false
      }
    })
  })

  document.querySelectorAll('.btn-cert-issue').forEach(btn => {
    btn.addEventListener('click', async () => {
      const activityId = Number(btn.dataset.activityId)
      const studentId = Number(btn.dataset.studentId)
      const activity = activities.find(a => a.id === activityId)
      const rule = certRuleByActivity[activityId]
      const detail = certAttendanceDetailByActivity[activityId] ?? []
      const student = detail.find(r => r.student_id === studentId)?.students
      if (!rule?.template_id) { showToast('กรุณาเลือกเทมเพลตเกียรติบัตรก่อน', 'warning'); return }
      btn.disabled = true; btn.textContent = 'กำลังออก...'
      try {
        const cert = await issueCentralCertificate({
          templateId: rule.template_id, recipientType: 'student', studentId, recipientName: student?.full_name ?? '—',
          variables: { reason: `เข้าร่วมกิจกรรม "${activity?.title ?? ''}" ของสภานักเรียนจนสำเร็จ` },
          title: activity?.title ?? null, issuedByTeacherId: ctx.teacher?.id ?? null,
          sourceSystem: 'council_activity', sourceRefId: activityId,
        })
        certIssuedByActivity[activityId] = { ...(certIssuedByActivity[activityId] ?? {}), [studentId]: cert }
        render()
      } catch (err) {
        showToast('ออกเกียรติบัตรไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false; btn.textContent = '🏅 ออกเกียรติบัตร'
      }
    })
  })

  document.querySelectorAll('.btn-cert-view').forEach(btn => {
    btn.addEventListener('click', () => {
      const activityId = Number(btn.dataset.activityId)
      const studentId = Number(btn.dataset.studentId)
      const certRow = certIssuedByActivity[activityId]?.[studentId]
      if (!certRow) return
      openCentralCertificatePrint({
        layout: certRow.layout_snapshot,
        variables: { name: certRow.recipient_name ?? '', date: new Date(certRow.issued_at).toLocaleDateString('th-TH', { dateStyle: 'long' }), no: certRow.certificate_no, ...certRow.variables },
        docTitle: certRow.title,
      }, showToast)
    })
  })
}

// ─── ประกาศสภานักเรียน ─────────────────────────────────────────────────────────
function wireNewsEvents() {
  document.getElementById('btn-open-ann-form')?.addEventListener('click', () => { showAnnForm = true; render() })
  document.getElementById('btn-cancel-ann')?.addEventListener('click', () => { showAnnForm = false; render() })

  document.querySelectorAll('.ann-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => { annFilter = btn.dataset.filter; render() })
  })

  document.getElementById('announcement-form')?.addEventListener('submit', async e => {
    e.preventDefault()
    const f = e.target
    const title = f.title.value.trim()
    if (!title) { showToast('กรุณากรอกหัวเรื่องประกาศ', 'warning'); return }
    const btn = f.querySelector('button[type="submit"]')
    btn.disabled = true; btn.textContent = 'กำลังเผยแพร่...'
    try {
      await postAnnouncement({
        type: f.type.value, audience: f.audience.value, title, body: f.body.value.trim(),
        pinned: f.pinned.checked,
        postedByTeacherId: ctx.role === 'teacher' && ctx.teacher ? ctx.teacher.id : null,
        postedByStudentId: ctx.isChair && ctx.student ? ctx.student.id : null,
      })
      showToast('เผยแพร่ประกาศแล้ว 📣', 'success')
      showAnnForm = false
      announcements = null
      render()
    } catch (err) {
      showToast('เผยแพร่ไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      btn.disabled = false; btn.textContent = 'เผยแพร่ประกาศ'
    }
  })

  document.querySelectorAll('.btn-ack-ann').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = Number(btn.dataset.id)
      if (isRolePreviewActive()) {
        myAcks?.add(id)
        showToast('โหมดจำลอง: รับทราบเฉพาะหน้าจอตัวอย่าง (ไม่บันทึกลงฐานข้อมูล)', 'info')
        render()
        return
      }
      btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
      try {
        await ackAnnouncement({ announcementId: id, studentId: ctx.student.id })
        myAcks?.add(id)
        if (annAckCounts) annAckCounts[id] = (annAckCounts[id] ?? 0) + 1
        showToast('รับทราบแล้ว', 'success')
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false; btn.textContent = 'รับทราบ'
      }
    })
  })
}

// ─── จัดการใบสมัคร (แอดมิน) — นัดสัมภาษณ์ / ให้คะแนน / ตั้งผู้สมัคร / แต่งตั้ง ───────────
function wireApplicationsAdminEvents() {
  document.getElementById('apps-print-roster')?.addEventListener('click', printCouncilApplications)
  document.querySelectorAll('.apps-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => { appsFilter = btn.dataset.filter; render() })
  })
  document.querySelectorAll('.apps-gender-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => { appsGenderTab = btn.dataset.gender; appsPositionFilter = ''; render() })
  })
  document.getElementById('apps-grade-filter')?.addEventListener('change', e => { appsGradeFilter = e.target.value; render() })
  document.getElementById('apps-position-filter')?.addEventListener('change', e => { appsPositionFilter = e.target.value; render() })
  document.getElementById('apps-advisor-endorse-filter')?.addEventListener('change', e => { appsAdvisorEndorseFilter = e.target.value; render() })
  document.getElementById('apps-peer-endorse-filter')?.addEventListener('change', e => { appsPeerEndorseFilter = e.target.value; render() })

  document.querySelectorAll('.btn-view-app-detail').forEach(btn => {
    btn.addEventListener('click', () => { adminAppDetailId = Number(btn.dataset.id); render() })
  })
  document.getElementById('btn-admin-app-detail-close')?.addEventListener('click', () => { adminAppDetailId = null; render() })
  document.getElementById('admin-app-detail-backdrop')?.addEventListener('click', e => {
    if (e.target.id === 'admin-app-detail-backdrop') { adminAppDetailId = null; render() }
  })
  document.getElementById('btn-delete-council-application')?.addEventListener('click', e => {
    councilDeleteApplicationId = Number(e.currentTarget.dataset.id)
    render()
  })
  document.getElementById('btn-cancel-council-delete')?.addEventListener('click', () => {
    councilDeleteApplicationId = null
    render()
  })
  document.getElementById('council-delete-backdrop')?.addEventListener('click', e => {
    if (e.target.id === 'council-delete-backdrop') { councilDeleteApplicationId = null; render() }
  })
  document.getElementById('btn-confirm-council-delete')?.addEventListener('click', async () => {
    const reason = document.getElementById('council-delete-reason')?.value.trim()
    if (!reason) { showToast('กรุณากรอกเหตุผลการลบ', 'warning'); return }
    const btn = document.getElementById('btn-confirm-council-delete')
    btn.disabled = true
    btn.textContent = 'กำลังลบ...'
    try {
      await deleteCouncilApplication(councilDeleteApplicationId, reason)
      showToast('ลบใบสมัครแบบเก็บประวัติแล้ว ✅', 'success')
      councilDeleteApplicationId = null
      adminAppDetailId = null
      adminApps = null
      render()
    } catch (err) {
      showToast('ลบใบสมัครไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
      btn.disabled = false
      btn.textContent = 'ยืนยันลบ'
    }
  })

  document.querySelectorAll('.schedule-form').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault()
      const appId = Number(form.dataset.appId)
      const ivId = form.dataset.ivId ? Number(form.dataset.ivId) : null
      const scheduledAt = form.scheduled_at.value
      const location = form.location.value.trim()
      if (!scheduledAt) { showToast('กรุณาระบุวันเวลานัดสัมภาษณ์', 'warning'); return }

      const interviewerText = form.interviewerText.value.trim()
      let interviewerTeacherId = null
      if (interviewerText) {
        const m = interviewerText.match(/· รหัส (\d+)$/)
        if (!m) { showToast('กรุณาเลือกชื่อครูจากรายการที่แสดง (หรือเว้นว่างไว้ถ้ายังไม่ระบุ)', 'warning'); return }
        interviewerTeacherId = Number(m[1])
      }

      const btn = form.querySelector('button[type="submit"]')
      btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
      try {
        const scheduledAtIso = new Date(scheduledAt).toISOString()
        await scheduleCouncilInterview({ applicationId: appId, existingInterviewId: ivId, scheduledAt: scheduledAtIso, location, interviewerTeacherId })
        showToast('นัดสัมภาษณ์แล้ว ✅', 'success')
        // ส่ง push แจ้งนักเรียน (ของเสริม ไม่บล็อกการบันทึกหลัก) — reuse pattern Edge Function
        // 'send-push' เดียวกับที่ใช้แจ้งผลคำร้องขอสอบ (js/teacher-views-grades.js)
        const profileId = form.dataset.profileId
        if (profileId) {
          const when = new Date(scheduledAtIso).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' })
          supabase.functions.invoke('send-push', {
            body: {
              title: '🗓️ นัดสัมภาษณ์สภานักเรียน',
              body: `${form.dataset.positionName || ''} — ${when}${location ? ' · ' + location : ''}`,
              url: 'council.html', profileIds: [profileId],
            },
          }).catch(() => { /* เงียบไว้ ไม่กระทบผู้ใช้ */ })
        }
        adminApps = null
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false; btn.textContent = 'บันทึกนัดสัมภาษณ์'
      }
    })
  })

  // อัปเดตคะแนนรวมสดทุกครั้งที่แก้ตัวเลขรายหัวข้อ (สเปคข้อ 8.5 "แสดงคะแนนรวมสด")
  document.querySelectorAll('.score-form').forEach(form => {
    const maxWeight = Number(form.dataset.maxWeight)
    const passThreshold = Number(form.dataset.passThreshold)
    const totalEl = form.querySelector('.score-total-display')
    const recalc = () => {
      let total = 0
      form.querySelectorAll('.score-input').forEach(inp => { if (inp.value !== '') total += Number(inp.value) })
      if (totalEl) totalEl.textContent = `${total} / ${maxWeight} · ต้อง ≥ ${passThreshold} จึงผ่าน`
    }
    form.querySelectorAll('.score-input').forEach(inp => inp.addEventListener('input', recalc))

    form.addEventListener('submit', async e => {
      e.preventDefault()
      const appId = Number(form.dataset.appId)
      const ivId = form.dataset.ivId ? Number(form.dataset.ivId) : null
      if (!ivId) { showToast('ไม่พบข้อมูลการนัดสัมภาษณ์', 'error'); return }
      const scores = {}
      let total = 0
      form.querySelectorAll('.score-input').forEach(inp => {
        if (inp.value !== '') { scores[inp.dataset.criterionId] = Number(inp.value); total += Number(inp.value) }
      })
      // ตัดสินอัตโนมัติที่ครึ่งหนึ่งของคะแนนเต็ม (สเปคข้อ 8.5) ไม่มีการเลือก ผ่าน/ไม่ผ่าน เอง
      const result = total >= passThreshold ? 'pass' : 'fail'
      const comment = form.comment.value.trim()
      const btn = form.querySelector('button[type="submit"]')
      btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
      try {
        await saveCouncilInterviewScore({ interviewId: ivId, applicationId: appId, score: total, scores, result, comment })
        showToast(`บันทึกผลสัมภาษณ์แล้ว ✅ (${result === 'pass' ? 'ผ่าน' : 'ไม่ผ่าน'})`, 'success')
        adminApps = null
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false; btn.textContent = 'บันทึกผล'
      }
    })
  })

  document.querySelectorAll('.btn-promote-candidate').forEach(btn => {
    btn.addEventListener('click', async () => {
      const appId = Number(btn.dataset.appId)
      const app = adminApps?.find(a => a.id === appId)
      if (!app) return
      btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
      try {
        const econf = await ensureElectionConfig({ gender: app.council_positions.gender, academicYear: electionYear, termId: selectedCouncilTermId })
        await promoteToCandidate({
          applicationId: appId, studentId: app.students.id, electionConfigId: econf.id,
          campaignStatement: app.motivation, photoUrl: app.photo_url,
        })
        showToast('ตั้งเป็นผู้สมัครเลือกตั้งแล้ว 🗳️', 'success')
        delete candidatesByGender[app.council_positions.gender]
        adminCandidatesByGender[app.council_positions.gender] = null
        ctx.elections = await getCouncilElectionConfigs(null, selectedCouncilTermId).catch(() => ctx.elections)
        adminApps = null
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false; btn.textContent = '🗳️ ตั้งเป็นผู้สมัครเลือกตั้ง'
      }
    })
  })

  document.querySelectorAll('.btn-appoint-member').forEach(btn => {
    btn.addEventListener('click', async () => {
      const appId = Number(btn.dataset.appId)
      const app = adminApps?.find(a => a.id === appId)
      if (!app) return
      if (!confirm(`ยืนยันแต่งตั้ง ${app.students?.full_name ?? ''} เป็น ${app.council_positions?.position_name ?? ''}?`)) return
      btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
      try {
        await appointMember({ applicationId: appId, positionId: app.position_id, studentId: app.students.id, academicYear: electionYear, appointedByTeacherId: ctx.teacher?.id })
        showToast('แต่งตั้งสำเร็จ ✅', 'success')
        adminApps = null
        ctx.members = await getCouncilMembers(null, selectedCouncilTermId).catch(() => ctx.members)
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false; btn.textContent = '✅ แต่งตั้งเข้าตำแหน่ง'
      }
    })
  })
}

// ─── การเลือกตั้ง — เปิดใช้งาน / ตั้งช่วงเวลา / โหวต / ประกาศผล ──────────────────────────
function wireElectionEvents() {
  document.querySelectorAll('.btn-create-election').forEach(btn => {
    btn.addEventListener('click', async () => {
      btn.disabled = true
      try {
        const e = await ensureElectionConfig({ gender: btn.dataset.gender, academicYear: electionYear, termId: selectedCouncilTermId })
        ctx.elections = [...ctx.elections.filter(x => x.id !== e.id), e]
        render()
      } catch (err) {
        showToast('เปิดใช้งานไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false
      }
    })
  })

  document.querySelectorAll('.election-window-form').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault()
      const id = Number(form.dataset.electionId)
      const opensAt = form.opens_at.value ? new Date(form.opens_at.value).toISOString() : null
      const closesAt = form.closes_at.value ? new Date(form.closes_at.value).toISOString() : null
      const btn = form.querySelector('button[type="submit"]')
      btn.disabled = true
      try {
        await updateElectionWindow({ electionConfigId: id, opensAt, closesAt })
        ctx.elections = await getCouncilElectionConfigs(null, selectedCouncilTermId).catch(() => ctx.elections)
        showToast('บันทึกช่วงเวลาแล้ว', 'success')
        render()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false
      }
    })
  })

  document.querySelectorAll('.btn-publish-results').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!confirm('ยืนยันประกาศผลและแต่งตั้งผู้ชนะเป็นประธานสภา? การกระทำนี้ย้อนกลับไม่ได้')) return
      btn.disabled = true; btn.textContent = 'กำลังประกาศผล...'
      try {
        await publishElectionResults({ electionConfigId: Number(btn.dataset.electionId), gender: btn.dataset.gender, academicYear: electionYear })
        showToast('ประกาศผลแล้ว 🎉', 'success')
        ctx.elections = await getCouncilElectionConfigs(null, selectedCouncilTermId).catch(() => ctx.elections)
        ctx.members = await getCouncilMembers(null, selectedCouncilTermId).catch(() => ctx.members)
        render()
      } catch (err) {
        showToast('ประกาศผลไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false; btn.textContent = '📢 ประกาศผล+แต่งตั้ง'
      }
    })
  })

  // ─── โปรไฟล์ผู้สมัครเต็มรูปแบบ (สเปคข้อ 8.11) ───────────────────────────────────
  document.querySelectorAll('.candidate-card-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      candidateProfileOpen = { gender: btn.dataset.gender, id: Number(btn.dataset.id) }
      candidateEditMode = false
      render()
    })
  })
  document.getElementById('btn-candidate-modal-close')?.addEventListener('click', () => {
    candidateProfileOpen = null; candidateEditMode = false; render()
  })
  document.getElementById('candidate-modal-backdrop')?.addEventListener('click', e => {
    if (e.target.id === 'candidate-modal-backdrop') { candidateProfileOpen = null; candidateEditMode = false; render() }
  })
  document.getElementById('btn-candidate-edit')?.addEventListener('click', () => { candidateEditMode = true; render() })
  document.getElementById('btn-candidate-cancel-edit')?.addEventListener('click', () => { candidateEditMode = false; render() })
  document.getElementById('candidate-edit-form')?.addEventListener('submit', async e => {
    e.preventDefault()
    const f = e.target
    const candidateId = Number(f.dataset.candidateId)
    const slogan = f.slogan.value.trim()
    const vision = f.vision.value.trim()
    const policies = f.policies.value.split('\n').map(s => s.trim()).filter(Boolean)
    const experience = f.experience.value.split('\n').map(s => s.trim()).filter(Boolean)
    const btn = f.querySelector('button[type="submit"]')
    btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
    try {
      await updateCandidateProfile({ candidateId, slogan, vision, policies, experience })
      const { gender } = candidateProfileOpen
      candidatesByGender[gender] = await getCandidatesForElection(electionOf(gender).id).catch(() => candidatesByGender[gender])
      candidateEditMode = false
      showToast('บันทึกโปรไฟล์ผู้สมัครแล้ว ✅', 'success')
      render()
    } catch (err) {
      showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      btn.disabled = false; btn.textContent = 'บันทึก'
    }
  })
}

// ─── โหมดมืด — วน 3 สถานะ ตามระบบ → สว่าง → มืด, เก็บ localStorage['council_theme'] ─────
// เรียกทันทีตอนโหลดสคริปต์ (ก่อน init() ที่ต้อง await auth) กันจอกะพริบสว่างก่อนสลับมืด
const THEME_LABEL = { auto: 'ตามระบบ', light: 'สว่าง', dark: 'มืด' }
const THEME_ICON_SVG = { auto: 'contrast', light: 'sun', dark: 'moon' }
function applyCouncilTheme(mode) {
  const dark = mode === 'dark' || (mode === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.toggleAttribute('data-dark', dark)
  const icon = document.getElementById('council-theme-icon')
  const label = document.getElementById('council-theme-label')
  if (icon) icon.innerHTML = councilIcon(THEME_ICON_SVG[mode] || 'contrast', 'w-4 h-4')
  if (label) label.textContent = THEME_LABEL[mode]
  updateCouncilThemeColorMeta()
}
function initTheme() {
  const saved = localStorage.getItem('council_theme') || 'auto'
  applyCouncilTheme(saved)
  document.getElementById('council-theme-toggle')?.addEventListener('click', () => {
    const cur = localStorage.getItem('council_theme') || 'auto'
    const next = cur === 'auto' ? 'light' : cur === 'light' ? 'dark' : 'auto'
    localStorage.setItem('council_theme', next)
    applyCouncilTheme(next)
  })
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if ((localStorage.getItem('council_theme') || 'auto') === 'auto') applyCouncilTheme('auto')
  })
}
initTheme()

init()
