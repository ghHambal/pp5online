import { renderStudentImageReviews } from './assignment-review-view.js'
import { getClassScoreRounding, getLifeSkillColumns } from './api.js'
import { isBonus, isFinal, isGradeColumn, roundKey, displayScore, scoreForGrade, effectiveScore } from './score-display.js'
import {
  getMyEnrolledClasses, getMyScores, getMyAttendance,
  getMyExamRequests, submitExamRequest, cancelExamRequest,
  getMissedExamCount,
  getTeacherFullSchedule, getSchoolPeriods, getScoreColumnsForClass,
  getMyLifeSkillScores, getMyReadingScores, getMyPrayerRecords,
  getStudentDailySchedule, getStudentAllAnnouncements, getStudentGPA,
  getClassSchedulesByIds, getStudentWeeklySchedule,
  getScannerRoster, saveScannedPrayerRecords,
  getMyScannedPrayerHistory, findStudentByCode,
  getMonthlyManualPrayerEntryCount,
  getStudentClassroomRole,
  getMyActiveLeavePermission, getMyLeaveHistory,
  getStudentRoomLeaveCapacity, getMyPendingRoomLeaveRequests,
  submitMyRoomLeaveRequest, cancelMyRoomLeaveRequest,
  getMyStudentProfilePreferences, getCachedMyStudentProfilePreferences, isMyStudentProfilePreferencesCacheFresh,
  getCachedMyStudentProfileImage, cacheMyStudentProfileImage, saveMyStudentProfilePreferences,
  uploadMyStudentProfileImage, deleteMyStudentProfileImage,
  updateStudentEmail, getMyClassAssignments, getMyAllAssignments, submitAssignment, getClassSyllabus,
  requestSubjectGroupChange, getMySubjectGroupRequests,
} from './student-api.js'
import { getFriendlyErrorMessage } from './ui.js'
import { getMyStudentLeaveRequests, submitStudentLeaveRequest } from './student-leave-api.js'
import { openStudentLeaveProofPreview } from './student-leave-proof-viewer.js'
import { submitStudentPasswordResetRequest } from './student-password-reset-api.js'
import { getThemeConfig } from './theme.js'
import { getSystemConfig, getAcademicTerms, getMyOpenQrReissueRequest, submitQrReissueRequest, notifyQrReissueManagers, notifySubjectGroupAdmins } from './api.js'
import { isLifeSkillGroup } from './skill-groups.js'
import { _htmlEsc, _readingGrade, applyReadingGradesFromConfig, _currentWeek, _dateInputValue, renderIconTile } from './teacher-views-utils.js'
import { getQuizzesForStudentClass, rpcStartAttempt, getLatestQuizAttempt, getMyQuizFinalizations } from './quiz-api.js'
import { formatLeaveCountdown } from './leave-time.js'
import { uploadAssignmentFile } from './storage.js'
import { APP_VERSION } from './version.js?v=10.22.1296'
import { supabase } from './supabase.js'
import QRCode from 'qrcode'
import { getRegradeConfig } from './regrade-api.js'
import { openMyCertificatesModal } from './student-certificates-modal.js'
import { startPrayerCamera } from './prayer-camera.js?v=10.22.1289'
import { openStudentAttendanceQrScanner } from './student-council-qr-scanner.js?v=10.22.1230'
import { PRAYER_FACE_MATCH_MODE_KEY, getPrayerFaceEmbeddings, getPrayerFaceModel, loadPrayerFaceMatchTemplates, matchPrayerFaceEmbeddingsLocally, matchRecentPrayerFaceTracks, preparePrayerFaceLiveness, renderPrayerFaceOverlays, startPrayerFaceCamera, stopPrayerFaceCamera } from './prayer-face.js?v=10.22.1289'
import { assertScanMethodEnabled } from './scan-methods.js'
import { academicTermKey, collectAcademicTerms, renderAcademicTermOptions } from './academic-term-switcher.js'
import { renderRegradeMenuCta, startRegradeMenuCountdowns } from './regrade-menu-window.js'

const _roomDisplay = (name) => (name ?? '').replace(/\/\d+/, '').trim()

// งานที่ต้องทำ = ยังไม่เคยส่ง หรือ เคยส่งแต่ถูกครูตีกลับให้แก้ไข (ทั้งคู่ถือว่า "ค้างอยู่" ไม่ใช่เสร็จแล้ว)
const _assignmentNeedsAction = a => !a.mySubmission || a.mySubmission.status === 'rejected'

const _esc = value => String(value ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')

// ─── Helpers ──────────────────────────────────────────────────────────────────
function setContent(html, navigationToken) {
  if (navigationToken !== undefined && navigationToken !== window._pp5StudentNavigationToken) return
  const container = document.getElementById('stu-content') || document.getElementById('main-content')
  if (container) {
    container.innerHTML = `<div class="w-full max-w-2xl mx-auto px-4 sm:px-6 py-4 pb-6 animate-fade">${html}</div>`
  }
}

function showToast(msg, type = 'info') {
  const colors = { success:'bg-emerald-500', error:'bg-red-500', warning:'bg-amber-500', info:'bg-indigo-500' }
  const t = document.createElement('div')
  t.className = `fixed top-4 left-1/2 -translate-x-1/2 z-[999] px-4 py-2.5 rounded-xl text-white text-sm
                 font-medium shadow-lg ${colors[type]??colors.info} transition-all`
  t.textContent = msg
  document.body.appendChild(t)
  setTimeout(() => t.remove(), 2800)
}

const ATT_LABELS = { present:'ม', absent:'ข', late:'ส', sick:'ป', excused:'ก' }
const ATT_COLORS = {
  present:'bg-emerald-50 text-emerald-700',
  absent:'bg-red-50 text-red-600',
  late:'bg-amber-50 text-amber-700',
  sick:'bg-blue-50 text-blue-600',
  excused:'bg-purple-50 text-purple-600',
}
const STATUS_BADGE = {
  pending:  { label:'รอดำเนินการ', cls:'bg-amber-50 text-amber-700 border-amber-200' },
  approved: { label:'อนุมัติแล้ว',  cls:'bg-emerald-50 text-emerald-700 border-emerald-200' },
  rejected: { label:'ปฏิเสธ',       cls:'bg-red-50 text-red-600 border-red-200' },
}
const DAY_TH = ['อา','จ','อ','พ','พฤ','ศ','ส']
const PRAYER_SCORE = {
  pray: { label: '/', score: 2, cls: 'bg-emerald-50 text-emerald-700 border-emerald-100', title: 'ละหมาด' },
  absent: { label: 'X', score: 0, cls: 'bg-red-50 text-red-600 border-red-100', title: 'ขาดละหมาด' },
  usor: { label: 'U', score: 2, cls: 'bg-purple-50 text-purple-600 border-purple-100', title: 'อูโซร' },
  followed: { label: '-', score: 1, cls: 'bg-blue-50 text-blue-600 border-blue-100', title: 'ติดตามแล้ว' },
  avoid: { label: 'N', score: -1, cls: 'bg-orange-50 text-orange-600 border-orange-100', title: 'หลีกเลี่ยง' },
}
const PRAYER_SCAN_LOCATIONS = [
  { id: 'musolla_male', label: 'มูซอลลาชาย', detail: 'ม.1 - ม.5 ชาย', icon: '🕌', genders: ['ชาย'] },
  { id: 'masjid_kuwait', label: 'มัสยิดคูเวต', detail: 'ม.6, ปวช. ชาย', icon: '🕌', genders: ['ชาย'] },
  { id: 'musolla_female_1', label: 'มูซอลลาหญิง 1', detail: 'โรงอาหาร', icon: '🕌', genders: ['หญิง'] },
  { id: 'musolla_female_2', label: 'มูซอลลาหญิง 2', detail: 'อาคาร 5', icon: '🕌', genders: ['หญิง'] },
]

function _prayerScannerLocationChoices(scanner) {
  if (scanner?.teacher_code) return PRAYER_SCAN_LOCATIONS
  const gender = String(scanner?.gender || '').trim()
  const choices = PRAYER_SCAN_LOCATIONS.filter(loc => loc.genders.includes(gender))
  return choices.length ? choices : PRAYER_SCAN_LOCATIONS
}

function _studentMainRoomLevel(student) {
  const room = String(student?.main_room || '').replace(/\s+/g, '').trim()
  if (!room) return { grade: null, isVoc: false }
  const gradeMatch = room.match(/^ม\.?([1-6])/)
  return {
    grade: gradeMatch ? parseInt(gradeMatch[1], 10) : null,
    isVoc: room.startsWith('ปวช')
  }
}

function _malePrayerLocationError(student, locationId) {
  if (String(student?.gender || '').trim() !== 'ชาย') return ''

  const { grade, isVoc } = _studentMainRoomLevel(student)
  const isJuniorMaleLocation = locationId === 'musolla_male'
  const isSeniorMaleLocation = locationId === 'masjid_kuwait'
  if (!isJuniorMaleLocation && !isSeniorMaleLocation) return ''

  if (isSeniorMaleLocation && !(grade === 6 || isVoc)) {
    return 'นักเรียนชาย ม.1 - ม.5 ต้องสแกนที่มูซอลลาชาย ไม่สามารถบันทึกที่มัสยิดคูเวตได้'
  }

  if (isJuniorMaleLocation && !(grade >= 1 && grade <= 5)) {
    return 'นักเรียนชาย ม.6 และ ปวช. ต้องสแกนที่มัสยิดคูเวต ไม่สามารถบันทึกที่มูซอลลาชายได้'
  }

  return ''
}

function _hexToRgb(hex) {
  const safe = /^#[0-9a-f]{6}$/i.test(String(hex ?? '')) ? hex : '#059669'
  const h = safe.slice(1)
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  }
}

function _rgbToHex({ r, g, b }) {
  return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('')
}

function _mixHex(hex, target, amount) {
  const a = _hexToRgb(hex)
  const b = _hexToRgb(target)
  return _rgbToHex({
    r: a.r + (b.r - a.r) * amount,
    g: a.g + (b.g - a.g) * amount,
    b: a.b + (b.b - a.b) * amount,
  })
}

function _fmtDate(d) {
  if (!d) return '—'
  const dt = new Date(d)
  return `${dt.getDate()}/${dt.getMonth()+1}/${dt.getFullYear()+543}`
}

function _daysUntilLabel(value) {
  if (!value) return ''
  const target = new Date(value)
  const today = new Date()
  target.setHours(0,0,0,0)
  today.setHours(0,0,0,0)
  const diff = Math.round((target - today) / 86400000)
  if (diff > 1) return `อีก ${diff} วัน`
  if (diff === 1) return 'พรุ่งนี้'
  if (diff === 0) return 'วันนี้'
  if (diff === -1) return 'เมื่อวาน'
  return `ผ่านมาแล้ว ${Math.abs(diff)} วัน`
}

function _gradeColor(pct) {
  if (pct >= 80) return 'text-emerald-700'
  if (pct >= 65) return 'text-blue-600'
  if (pct >= 50) return 'text-amber-600'
  return 'text-red-500'
}

// ─── Subject color helper ──────────────────────────────────────────────────────
function _subjectColorCls(cls) {
  const sg  = cls.master_subjects?.subject_group ?? ''
  const sk  = cls.skill_group ?? ''
  const cat = cls.master_subjects?.teachers?.category ?? ''
  if (cat === 'ศาสนา' || sg === 'AGM' || sg === 'AGMVOC')
    return { bg:'bg-amber-50', border:'border-amber-200', text:'text-amber-800', tag:'bg-amber-100 text-amber-700', accent:'border-l-amber-400' }
  if (sg === 'ACDMVOC' || sk === 'สามัญปวช')
    return { bg:'bg-purple-50', border:'border-purple-200', text:'text-purple-800', tag:'bg-purple-100 text-purple-700', accent:'border-l-purple-400' }
  if (sk === 'ภาษา')
    return { bg:'bg-blue-50', border:'border-blue-200', text:'text-blue-800', tag:'bg-blue-100 text-blue-700', accent:'border-l-blue-400' }
  if (isLifeSkillGroup(sk))
    return { bg:'bg-emerald-50', border:'border-emerald-200', text:'text-emerald-800', tag:'bg-emerald-100 text-emerald-700', accent:'border-l-emerald-400' }
  if (sk === 'วิชาการ')
    return { bg:'bg-orange-50', border:'border-orange-200', text:'text-orange-800', tag:'bg-orange-100 text-orange-700', accent:'border-l-orange-400' }
  return { bg:'bg-gray-50', border:'border-gray-200', text:'text-gray-800', tag:'bg-gray-100 text-gray-600', accent:'border-l-gray-300' }
}

function _subjectGroupMeta(cls, cfg = {}) {
  const sg = cls.master_subjects?.subject_group ?? ''
  const sk = cls.skill_group ?? ''
  const cat = cls.master_subjects?.teachers?.category ?? ''
  const color = (() => {
    if (cat === 'ศาสนา' || sg === 'AGM' || sg === 'AGMVOC') return cfg.teacherReligionColor || '#b45309'
    if (sg === 'ACDMVOC' || sk === 'สามัญปวช') return cfg.teacherVocColor || '#7c3aed'
    if (sk === 'ภาษา') return cfg.teacherLanguageColor || '#2563eb'
    if (isLifeSkillGroup(sk)) return cfg.teacherLifeColor || '#059669'
    if (sk === 'วิชาการ') return cfg.teacherAcademicColor || '#ea580c'
    return cfg.teacherDefaultColor || '#059669'
  })()
  const label = (() => {
    if (cat === 'ศาสนา' || sg === 'AGM' || sg === 'AGMVOC') return sg === 'AGMVOC' ? 'กลุ่มวิชาศาสนา ปวช' : 'กลุ่มวิชาศาสนา'
    if (sg === 'ACDMVOC' || sk === 'สามัญปวช') return 'กลุ่มสามัญ ปวช'
    if (sk) return `กลุ่มทักษะ: ${sk}`
    return 'กลุ่มวิชาสามัญ'
  })()
  const short = label.replace('กลุ่มทักษะ: ', '')
  return {
    color,
    label,
    short,
    bg: _mixHex(color, '#ffffff', 0.9),
    badgeBg: _mixHex(color, '#ffffff', 0.86),
    border: _mixHex(color, '#ffffff', 0.35),
    text: _mixHex(color, '#000000', 0.35),
  }
}

// ─── Week date helpers ────────────────────────────────────────────────────────
function _getWeekDates(weekOffset = 0) {
  const today = new Date()
  const dow = today.getDay() // 0=Sun
  const monday = new Date(today)
  monday.setDate(today.getDate() - (dow === 0 ? 6 : dow - 1))
  monday.setDate(monday.getDate() + (weekOffset * 7))
  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() - 1)
  const dates = {}
  dates[0] = sunday
  for (let i = 1; i <= 7; i++) {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i - 1)
    dates[i] = d
  }
  return dates
}

function _fmtDateTH(d) {
  return `${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()+543}`
}

const DEFAULT_PRAYER_SCAN_START = '12:20'
const DEFAULT_PRAYER_SCAN_END = '12:50'
const DEFAULT_PRAYER_SCAN_EXTENDED_END = '13:05'
const PRAYER_SCAN_WARNING_SECONDS = 60

function _timeToMinutes(value, fallback) {
  const text = String(value || fallback || '').trim()
  const match = text.match(/^(\d{1,2}):(\d{2})$/)
  if (!match) return _timeToMinutes(fallback, DEFAULT_PRAYER_SCAN_START)
  const hours = Math.max(0, Math.min(23, parseInt(match[1], 10)))
  const minutes = Math.max(0, Math.min(59, parseInt(match[2], 10)))
  return hours * 60 + minutes
}

function _minutesToTime(value) {
  const minutes = ((value % 1440) + 1440) % 1440
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
}

function _scannerCodeList(value) {
  return String(value || '')
    .split(/[\s,]+/)
    .map(c => c.trim())
    .filter(Boolean)
}

function _configFlag(value, fallback = false) {
  if (value === undefined || value === null || value === '') return fallback
  return ['1', 'true', 'yes', 'on'].includes(String(value).trim().toLowerCase())
}

function _sameRoomGuardEnabledForGender(gender, cfg = {}) {
  return String(gender || '').trim() === 'หญิง'
    ? _configFlag(cfg.prayerSameRoomGuardFemaleEnabled, false)
    : _configFlag(cfg.prayerSameRoomGuardMaleEnabled, true)
}

function _sameRoomValue(value) {
  return String(value || '').replace(/\s+/g, '').trim()
}

function _isExtendedPrayerScanner(user, cfg = {}) {
  if (!user?.student_code) return false
  return _scannerCodeList(cfg.prayerExtendedScannerStudents).includes(String(user.student_code).trim())
}

function _hasScannerPermissionForToday(student, cfg = {}) {
  if (!student?.student_code || !student.can_scan_prayer) return false

  const studentCode = String(student.student_code).trim()
  const sunList = _scannerCodeList(cfg.prayerScannerSun)
  const monList = _scannerCodeList(cfg.prayerScannerMon)
  const tueList = _scannerCodeList(cfg.prayerScannerTue)
  const wedList = _scannerCodeList(cfg.prayerScannerWed)
  const thuList = _scannerCodeList(cfg.prayerScannerThu)

  const isAssignedToAnyDay = sunList.includes(studentCode) ||
                             monList.includes(studentCode) ||
                             tueList.includes(studentCode) ||
                             wedList.includes(studentCode) ||
                             thuList.includes(studentCode)

  if (!isAssignedToAnyDay) return true

  const todayIndex = new Date().getDay()
  if (todayIndex === 0 && sunList.includes(studentCode)) return true
  if (todayIndex === 1 && monList.includes(studentCode)) return true
  if (todayIndex === 2 && tueList.includes(studentCode)) return true
  if (todayIndex === 3 && wedList.includes(studentCode)) return true
  if (todayIndex === 4 && thuList.includes(studentCode)) return true

  return false
}

function _prayerScanWindow(cfg = {}, extended = false) {
  const dayKeys = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu']
  const dayKey = dayKeys[new Date().getDay()]
  const dayStart = dayKey ? cfg[`prayerScan${dayKey}StartTime`] : null
  const dayEnd = dayKey ? cfg[`prayerScan${dayKey}EndTime`] : null
  if (dayStart && dayEnd) {
    const start = _timeToMinutes(dayStart, DEFAULT_PRAYER_SCAN_START)
    const end = _timeToMinutes(dayEnd, DEFAULT_PRAYER_SCAN_END)
    return { start, end, startLabel: _minutesToTime(start), endLabel: _minutesToTime(end) }
  }
  const start = _timeToMinutes(cfg.prayerScanStartTime, DEFAULT_PRAYER_SCAN_START)
  const normalEnd = _timeToMinutes(cfg.prayerScanEndTime, DEFAULT_PRAYER_SCAN_END)
  const extendedEnd = _timeToMinutes(cfg.prayerScanExtendedEndTime, DEFAULT_PRAYER_SCAN_EXTENDED_END)
  const end = extended ? extendedEnd : normalEnd
  return { start, end, startLabel: _minutesToTime(start), endLabel: _minutesToTime(end) }
}

function _isPrayerTimeWindow(cfg = {}, extended = false) {
  const now = new Date()
  const hours = now.getHours()
  const minutes = now.getMinutes()
  const timeVal = hours * 60 + minutes
  const { start, end } = _prayerScanWindow(cfg, extended)
  if (end < start) return timeVal >= start || timeVal <= end
  return timeVal >= start && timeVal <= end
}

function _prayerScanRemainingSeconds(cfg = {}, extended = false) {
  const now = new Date()
  const current = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()
  const { start, end } = _prayerScanWindow(cfg, extended)
  const startSec = start * 60
  let endSec = end * 60
  let curSec = current
  if (end < start && curSec < startSec) curSec += 86400
  if (end < start) endSec += 86400
  return Math.max(0, endSec - curSec)
}

function _fmtRemaining(seconds) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

function _localDateValue(d) {
  let y = d.getFullYear()
  
  // ป้องกันปัญหานาฬิกา/ปฏิทินในเครื่องผู้ใช้งานคลาดเคลื่อน (เช่น เป็นปี พ.ศ. หรือกรณีปี 2826)
  // ดึงปีการศึกษาจาก systemConfig มาคำนวณหาปี ค.ศ. คริสต์ศักราชที่ถูกต้อง
  const academicYearBE = window._pp5SystemCfg?.academicYear || window._pp5SystemCfg?.academic_year || 2569
  const currentGregorianYear = parseInt(academicYearBE) - 543
  
  if (y > 2030 || y < 2024) {
    y = currentGregorianYear
  }
  
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}


function _generatePrayerWeeks(startValue, records = []) {
  const firstRecord = records.map(r => r.check_date).filter(Boolean).sort()[0]
  const base = startValue || firstRecord || new Date().toISOString().slice(0, 10)
  const start = new Date(base)
  start.setHours(0,0,0,0)
  const diff = start.getDay()
  if (diff) start.setDate(start.getDate() - diff)
  return Array.from({ length: 20 }, (_, wi) => {
    const days = Array.from({ length: 5 }, (_, di) => {
      const date = new Date(start)
      date.setDate(start.getDate() + (wi * 7) + di)
      return { date, ds: _localDateValue(date), day: DAY_TH[di] }
    })
    return { n: wi + 1, days }
  })
}

function _scoreRows(columns, scores) {
  const map = Object.fromEntries((scores ?? []).map(s => [s.column_id, s.score]))
  return (columns ?? []).map(c => ({ ...c, score: map[c.id] ?? null }))
}

// ─── Overview ─────────────────────────────────────────────────────────────────
export async function renderStudentOverview(student, navigationToken) {
  setContent(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`, navigationToken)

  const [classes, requests, dailySched, allAnns, gpaData, cfg, classroomRole, myAssignments, terms, asrAccess, tfbAccess] = await Promise.all([
    getMyEnrolledClasses(student.id).catch(()=>[]),
    getMyExamRequests(student.id).catch(()=>[]),
    getStudentDailySchedule(student.id).catch(()=>({ linked:[], unlinked:[] })),
    getStudentAllAnnouncements(student.id).catch(()=>[]),
    getStudentGPA(student.id).catch(error => {
      console.error('[student GPA] โหลดเกรดเฉลี่ยไม่สำเร็จ', error)
      return { samai: [], sasana: [], error: getFriendlyErrorMessage(error) }
    }),
    getSystemConfig().catch(()=>({})),
    getStudentClassroomRole(student.main_room).catch(()=>null),
    getMyAllAssignments(student.id).catch(()=>[]),
    window._pp5StudentAcademicTerms?.length ? Promise.resolve(window._pp5StudentAcademicTerms) : getAcademicTerms().catch(() => []),
    supabase.rpc('asr_prayer_my_access').then(({ data, error }) => error ? null : data).catch(() => null),
    supabase.rpc('tfb_my_access').then(({ data, error }) => error ? null : data).catch(() => null),
  ])
  window._pp5AsrPrayerAccess = asrAccess
  window._pp5TfbAccess = tfbAccess
  const tfbShowEntry = !!(tfbAccess?.student_visible || tfbAccess?.has_complaints)
  const termRows = collectAcademicTerms(terms, cfg)
  const currentTermKey = academicTermKey({
    academic_year: Number(cfg.academicYear ?? cfg.academic_year ?? 2568),
    semester: Number(cfg.semester ?? 1),
  })
  let selectedTermKey = currentTermKey
  try {
    const saved = localStorage.getItem(`pp5_student_score_term_${student?.id}`)
    if (termRows.some(term => academicTermKey(term) === saved)) selectedTermKey = saved
  } catch {}
  const pendingAssignments = myAssignments.filter(_assignmentNeedsAction)
    .sort((x, y) => (x.due_at ? new Date(x.due_at).getTime() : Infinity) - (y.due_at ? new Date(y.due_at).getTime() : Infinity))
  const pending = requests.filter(r => r.status === 'pending')
  const recent  = requests.slice(0, 3)
  const hasExtendedScanWindow = _isExtendedPrayerScanner(student, cfg)

  // แบบทดสอบที่เข้าได้ตอนนี้: แบบที่ครูเปิดสอบทั้งห้อง หรือสิทธิ์สอบชดเชย
  // เฉพาะรายคนที่ยังอยู่ในช่วงเวลาที่กำหนด (รวม attempt ที่เริ่มแล้วและกำลังทำต่อ)
  const quizzesByClass = await Promise.all(
    classes.map(c => getQuizzesForStudentClass(c.id, student.id).catch(() => []))
  )
  const _quizCandidates = classes.flatMap((c, i) => (quizzesByClass[i] ?? []).map(q => ({ ...q, _class: c })))
  const _finalizedQuizIds = await getMyQuizFinalizations(_quizCandidates.map(q => q.id), student.id).catch(() => new Set())
  const liveQuizzes = _quizCandidates
    .filter(q => {
      const inProgress = q.attempts.some(a => a.status === 'in_progress')
      const makeupWindowOpen = q.status === 'closed' && q.makeupAccess
        && Date.now() >= new Date(q.makeupAccess.opened_at).getTime()
        && Date.now() <= new Date(q.makeupAccess.closes_at).getTime()
      if (q.status !== 'started' && !(q.status === 'closed' && (makeupWindowOpen || inProgress))) return false
      if (_finalizedQuizIds.has(q.id)) return false // นักเรียนกดยืนยันจบเองไปแล้ว ไม่ต้องโชว์การ์ดค้าง
      const finishedCount = q.attempts.filter(a => a.status === 'submitted' || a.status === 'terminated_violation').length
      const lockedAttempt = q.attempts.length && q.attempts[q.attempts.length - 1].status === 'terminated_violation'
      return !lockedAttempt && finishedCount < q.max_attempts
    })

  const isHead = classroomRole && Number(classroomRole.head_student_id) === Number(student.id)
  const isVice = classroomRole && Number(classroomRole.vice_head_student_id) === Number(student.id)

  // ปุ่มเมนูสภานักเรียนโชว์ถ้าเปิดให้ทุกคนเห็น หรือรหัสนักเรียนคนนี้อยู่ในรายชื่อทดสอบที่แอดมินตั้งไว้
  // (council_test_student_codes) — ให้ทดสอบระบบจริงได้แม้ปิดปุ่มไว้สำหรับนักเรียนทั่วไป
  const councilTestCodes = (cfg.council_test_student_codes || '').split(/[\s,]+/).map(c => c.trim()).filter(Boolean)
  const councilVisible = cfg.council_visible_to_all !== 'false' || councilTestCodes.includes(student.student_code)
  // ให้ RPC เป็นผู้ตัดสินสิทธิ์จริง เพราะระบบค่ายเลือกได้ว่าจะเปิดให้ทั้งโรง
  // หรือเฉพาะนักเรียนที่ถูกเพิ่มในรายชื่อผู้เข้าร่วม
  let terangganuVisible = false
  try {
    const { data: campAccess, error: campAccessError } = await supabase.rpc('get_terangganu_access')
    if (!campAccessError) terangganuVisible = campAccess?.visible === true && campAccess?.student_allowed === true
  } catch (_) {
    terangganuVisible = false
  }

  let regradeWorkCount = 0
  let regradeCfg = {}
  try {
    const [loadedRegradeCfg, regradeCountRes] = await Promise.all([
      getRegradeConfig(),
      Promise.resolve(supabase.from('regrade_subjects').select('id', { count: 'exact', head: true })
        .eq('student_id', student.id).eq('status', 'กำลังดำเนินการปรับแก้')).catch(() => ({ count: 0 })),
    ])
    regradeCfg = loadedRegradeCfg || {}
    regradeWorkCount = Number(regradeCountRes?.count) || 0
  } catch (_) {
    regradeWorkCount = 0
  }
  const regradeCtaHtml = renderRegradeMenuCta(regradeCfg, 'student', { badge: regradeWorkCount })

  // ปุ่มกีฬาสี — เดิมอยู่แถบเมนูล่างถาวร (student.js _loadSportsVisibility/_sportsVisibility ถูกลบไปแล้ว
  // เพราะไม่มีจุดใช้อื่นเหลืออยู่) ย้ายมารวมกับกลุ่ม "ระบบอื่น ๆ" แทน เช็ค settings key เดียวกันตรงๆ ที่นี่
  // ค่าเริ่มต้นเปิดไว้ก่อนถ้ายังไม่เคยตั้งค่าแถวนี้ในระบบ
  let sportsVisible = true
  try {
    const { data: sportsVisData } = await supabase.from('settings').select('value').eq('key', 'sports_visibility').maybeSingle()
    if (sportsVisData?.value) sportsVisible = sportsVisData.value.enabled !== false && sportsVisData.value.student_menu !== false
  } catch (_) {
    sportsVisible = true
  }

  // ปุ่มฟุตซอล — เดิมอยู่แถบเมนูล่างถาวรเช่นกัน (เห็นเฉพาะคนลงทะเบียนทีม) ย้ายมารวมกับกลุ่ม "ระบบอื่น ๆ"
  // เหมือนกีฬาสี — _futsalRegistered ใน student.js ยังเก็บไว้ (มีจุดใช้อื่นอยู่ กรองประกาศเฉพาะนักฟุตซอล)
  // ที่นี่เช็คตรงจากตาราง azfutsal_players เองแยกต่างหาก
  let futsalVisible = false
  try {
    const { data: futsalData } = await supabase.from('azfutsal_players').select('id').eq('student_id', student.id).maybeSingle()
    futsalVisible = !!futsalData
  } catch (_) {
    futsalVisible = false
  }

  // ปุ่มเช็คชื่อแทนครู — เช็คว่ามีห้องไหนมอบหมายให้ตัวเองจริงไหม (ตาราง attendance_delegates —
  // ครูเลือกใครก็ได้ ไม่จำกัดแค่หัวหน้า/รองหัวหน้าห้อง จึงเช็คตรงจากตารางนี้ ไม่ใช่ isHead/isVice
  // อีกต่อไป) ไม่เช็คว่า "กำลังสอนอยู่ตอนนี้ไหม" ที่นี่ ให้หน้าเป้าหมาย (renderStudentAttendanceDelegate)
  // เป็นคนกรองอีกที เพื่อให้ query จุดนี้เบาที่สุด
  let attendanceDelegateVisible = false
  try {
    const { data: adData } = await supabase.from('attendance_delegates')
      .select('id, classes!inner(attendance_delegate_enabled)')
      .eq('student_id', student.id).eq('classes.attendance_delegate_enabled', true).limit(1)
    attendanceDelegateVisible = !!adData?.length
  } catch (_) {
    attendanceDelegateVisible = false
  }

  const overviewTermBar = `<section class="mb-4 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-white p-4 shadow-sm">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="min-w-0">
        <h2 class="text-sm font-bold text-indigo-900">🗓️ ภาคเรียนที่กำลังดู</h2>
        <p class="mt-1 text-xs text-indigo-700">ข้อมูลการเรียน งาน และกิจกรรมในหน้าภาพรวมเป็นภาคเรียนปัจจุบัน หากเลือกย้อนหลัง ระบบจะเปิดหน้าคะแนนของเทอมนั้น</p>
      </div>
      <label class="flex items-center gap-2 text-xs font-semibold text-indigo-700 whitespace-nowrap">
        <span>เลือกภาคเรียน</span>
        <select id="student-overview-term-switcher" aria-label="เลือกภาคเรียนจากหน้าภาพรวม"
          class="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm font-bold text-indigo-700 outline-none focus:ring-2 focus:ring-indigo-200">
          ${renderAcademicTermOptions(termRows, selectedTermKey, currentTermKey)}
        </select>
      </label>
    </div>
  </section>`

  setContent(`
    ${overviewTermBar}
    <!-- Profile card -->
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 sm:p-6 mb-4 flex items-center gap-4 sm:gap-6">
      <div class="w-14 h-20 rounded-t-2xl rounded-b-lg overflow-hidden flex-shrink-0 bg-gradient-to-tr from-emerald-400 to-teal-400
                  flex items-center justify-center text-white text-2xl font-bold shadow">
        ${student.image_url
          ? `<img src="${student.image_url}" class="w-full h-full object-cover object-top"/>`
          : (student.full_name??'น').charAt(0)}
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 flex-wrap">
          <p class="font-bold text-gray-800 text-base truncate">${student.full_name}</p>
          ${isHead ? `
            <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
              👑 หัวหน้าห้อง
            </span>
          ` : ''}
          ${isVice ? `
            <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
              🥈 รองหัวหน้าห้อง
            </span>
          ` : ''}
        </div>
        <p class="text-xs text-gray-400 mt-0.5 truncate">รหัส ${student.student_code} · ${_roomDisplay(student.main_room??'—')}</p>
      </div>
    </div>

    ${regradeCtaHtml ? `<div class="mb-4">${regradeCtaHtml}</div>` : ''}

    ${tfbShowEntry ? `
    <button type="button" onclick="window._stuOpenTeacherFeedback()"
      class="mb-4 w-full text-left flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 active:scale-[0.99] transition hover:border-emerald-300">
      <span class="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style="background:#ECFDF5;color:#0D7A5F" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>
      </span>
      <span class="flex-1 min-w-0">
        <span class="flex items-center gap-2">
          <span class="font-bold text-sm text-slate-900 truncate">${tfbAccess?.student_visible ? 'ประเมินการสอนและแจ้งเรื่อง' : 'ติดตามเรื่องที่แจ้งไว้'}</span>
          ${tfbAccess?.is_test_student ? `<span class="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold" style="background:#ECFDF5;color:#065F46">ทดสอบ</span>` : ''}
        </span>
        <span class="block text-xs text-slate-500 mt-0.5 truncate">${tfbAccess?.student_visible ? 'ประเมินรายวิชาหรือแจ้งเรื่องอย่างเป็นส่วนตัว' : 'ดูความคืบหน้าของเรื่องร้องเรียน'}</span>
      </span>
      <svg class="w-5 h-5 text-slate-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
    </button>` : ''}

    <!-- ระบบอื่น ๆ — กริดไอคอนแอปเลื่อนแนวนอนได้ถ้ามีมากกว่าที่จอแสดงพอดี (sportsVisible/councilVisible/
         terangganuVisible/can_scan_prayer ล้วนเปิด-ปิดแยกอิสระ รวมกันอาจเกิน 4 ช่องได้)
         — เกียรติบัตรแสดงเสมอ ส่วนที่เหลือ conditional เหมือนเดิมทุกประการ แค่เปลี่ยนรูปแบบจากแบนเนอร์
         เต็มแถว/แถบเมนูล่างถาวร (กีฬาสี) มาเป็นไอคอน -->
    <div class="mb-4">
      <p class="text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-2 px-0.5">ระบบอื่น ๆ</p>
      ${[sportsVisible, futsalVisible, councilVisible, terangganuVisible, student.can_scan_prayer, attendanceDelegateVisible, tfbShowEntry, asrAccess?.can_manage, asrAccess?.can_view_all, (asrAccess?.assignments ?? []).length > 0].filter(Boolean).length + 1 > 5
        ? `<p class="text-[10px] text-gray-400 mb-1.5 px-0.5">👉 เลื่อนซ้าย-ขวาเพื่อดูระบบทั้งหมด</p>` : ''}
      <div class="flex gap-3 overflow-x-auto pb-1">
        ${renderIconTile({ id:'btn-stu-my-certificates', emoji:'🎖️', label:'เกียรติบัตร<br>ของฉัน', from:'#FCE7A8', to:'#E3B657' }, cfg.iconTileStyle)}
        ${tfbShowEntry ? renderIconTile({ id:'student-teacher-feedback-tile', emoji:'🛡️', label:'ประเมิน/<br>ร้องเรียน', from:'#C7D2FE', to:'#4338CA', onclick:`window._stuOpenTeacherFeedback()` }, cfg.iconTileStyle) : ''}
        ${sportsVisible ? renderIconTile({ emoji:'🏆', label:'กีฬาสี', from:'#FDD9B5', to:'#E8865C', onclick:`window._stuNav('sports')` }, cfg.iconTileStyle) : ''}
        ${futsalVisible ? renderIconTile({ emoji:'⚽', label:'ฟุตซอล', from:'#C6E6FA', to:'#4F9BD6', onclick:`window._stuNav('futsal')` }, cfg.iconTileStyle) : ''}
        ${councilVisible ? renderIconTile({ emoji:'🏛️', label:'สภา<br>นักเรียน', from:'#E2D3F5', to:'#9663D1', onclick:`window.location.href='council.html'` }, cfg.iconTileStyle) : ''}
        ${terangganuVisible ? renderIconTile({ emoji:'⚜️', label:'ค่าย<br>TERANGGANU', from:'#B7ECDB', to:'#3F9C7E', onclick:`window.location.href='terangganu.html'` }, cfg.iconTileStyle) : ''}
        ${student.can_scan_prayer ? renderIconTile({ emoji:'🗂️', label:'ประวัติ<br>การสแกน', from:'#B7ECDB', to:'#5FBFA3', onclick:`window._stuNav('prayer_scan_history')` }, cfg.iconTileStyle) : ''}
        ${(asrAccess?.can_manage || asrAccess?.can_view_all || (asrAccess?.assignments ?? []).length > 0) ? renderIconTile({ emoji:'🕌', label:'ละหมาด<br>อัซรี', from:'#CDEEDB', to:'#48A77E', onclick:`window._stuNav('asr_prayer')` }, cfg.iconTileStyle) : ''}
        ${attendanceDelegateVisible ? renderIconTile({ id:'student-attendance-delegate-tile', emoji:'✅', label:'เช็คชื่อ<br>แทนครู', from:'#CDEBD6', to:'#4CA778', onclick:`window._stuNav('attendance_delegate')` }, cfg.iconTileStyle) : ''}
      </div>
    </div>

    <!-- Scanner Access Banner — เร่งด่วน/ตามช่วงเวลาจริง จึงยังคงเป็นแบนเนอร์เด่นเหมือนเดิม ไม่ยุบเป็นไอคอน -->
    ${_hasScannerPermissionForToday(student, cfg) && _isPrayerTimeWindow(cfg, hasExtendedScanWindow) ? `
    <div class="relative overflow-hidden bg-gradient-to-r from-teal-600 to-emerald-600 rounded-2xl border border-emerald-500/20 shadow-md p-4 sm:p-5 mb-4 text-white flex items-center justify-between gap-4">
      <div class="absolute -right-6 -bottom-6 text-7xl opacity-10 select-none">🕌</div>
      <div class="min-w-0 z-10">
        <h4 class="font-bold text-sm sm:text-base">🕌 ระบบเช็คชื่อละหมาด (สภานักเรียน)</h4>
        <p class="text-xs text-emerald-100 mt-1">นักเรียนได้รับสิทธิ์ให้ทำหน้าที่สแกนเนอร์ บันทึกเวลาละหมาด</p>
      </div>
      <button onclick="window._stuNav('prayer_scanner')" class="relative z-10 px-4 py-2 bg-white text-emerald-700 font-bold text-xs sm:text-sm rounded-xl hover:bg-emerald-50 active:scale-95 transition-all shadow flex-shrink-0">
        เข้าสู่ระบบสแกน →
      </button>
    </div>
    ` : ''}

    <!-- แบบทดสอบที่เปิดสอบอยู่ตอนนี้ (ครูกดเริ่มแล้ว) -->
    ${liveQuizzes.map(q => {
      const inProgress = q.attempts.some(a => a.status === 'in_progress')
      return `
      <div class="relative overflow-hidden rounded-2xl border shadow-md p-4 sm:p-5 mb-4 text-white flex items-center justify-between gap-4"
        style="background:linear-gradient(135deg,#4f46e5,#7c3aed);border-color:rgba(99,102,241,.3)">
        <div class="absolute -right-6 -bottom-6 text-7xl opacity-10 select-none">📝</div>
        <div class="min-w-0 z-10">
          <h4 class="font-bold text-sm sm:text-base">📝 ${inProgress ? 'กำลังทำแบบทดสอบอยู่' : 'มีแบบทดสอบเปิดสอบอยู่ตอนนี้'}</h4>
          <p class="text-xs text-indigo-100 mt-1 truncate">${_esc(q.title)} · ${_esc(q._class?.master_subjects?.subject_name ?? '')}</p>
        </div>
        <button onclick="window._stuStartQuiz('${q.id}')" class="relative z-10 px-4 py-2 bg-white text-indigo-700 font-bold text-xs sm:text-sm rounded-xl hover:bg-indigo-50 active:scale-95 transition-all shadow flex-shrink-0">
          ${inProgress ? 'ทำต่อ →' : 'เข้าสอบ →'}
        </button>
      </div>`
    }).join('')}

    <!-- Stats row — คลิกได้แล้ว ลิงก์ไปหน้าที่เกี่ยวข้องโดยตรง -->
    <div class="grid grid-cols-3 gap-2 sm:gap-3 mb-4">
      <button type="button" onclick="window._stuNav('subjects')" class="bg-white rounded-xl border border-gray-200 shadow-md p-2.5 sm:p-4 text-center relative active:scale-95 transition-transform">
        <span class="absolute top-1.5 right-2 text-gray-300 text-xs">›</span>
        <p class="text-xl sm:text-3xl font-bold text-emerald-600">${classes.length}</p>
        <p class="text-[9px] sm:text-xs text-gray-400 mt-0.5 leading-tight">รายวิชา</p>
      </button>
      <button type="button" onclick="window._stuNav('requests')" class="bg-white rounded-xl border border-gray-200 shadow-md p-2.5 sm:p-4 text-center relative active:scale-95 transition-transform">
        <span class="absolute top-1.5 right-2 text-gray-300 text-xs">›</span>
        <p class="text-xl sm:text-3xl font-bold text-amber-600">${pending.length}</p>
        <p class="text-[9px] sm:text-xs text-gray-400 mt-0.5 leading-tight">คำร้อง<br>รอดำเนินการ</p>
      </button>
      <button type="button" onclick="window._stuNav('requests')" class="bg-white rounded-xl border border-gray-200 shadow-md p-2.5 sm:p-4 text-center relative active:scale-95 transition-transform">
        <span class="absolute top-1.5 right-2 text-gray-300 text-xs">›</span>
        <p class="text-xl sm:text-3xl font-bold text-blue-600">${requests.length}</p>
        <p class="text-[9px] sm:text-xs text-gray-400 mt-0.5 leading-tight">คำร้อง<br>ทั้งหมด</p>
      </button>
    </div>

    <!-- Quick actions — ย้ายมาอยู่ใต้การ์ดตัวเลขทันที (เดิมอยู่ล่างสุดของหน้า) — 4 ปุ่มใน grid เดียว -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
      <button onclick="window._stuNav('subjects')"
        class="relative overflow-hidden rounded-2xl p-4 text-left shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150"
        style="background:linear-gradient(135deg,#059669,#047857)">
        <div class="absolute inset-0 bg-white opacity-[0.07] rounded-2xl"></div>
        <div class="absolute top-0 left-0 right-0 h-px bg-white opacity-30 rounded-t-2xl"></div>
        <p class="text-xl mb-2 relative">📚</p>
        <p class="font-bold text-sm text-white relative">รายวิชาของฉัน</p>
        <p class="text-[10px] text-emerald-200 mt-0.5 relative">${classes.length} วิชา</p>
      </button>
      <button onclick="window._stuNav('scores')"
        class="relative overflow-hidden rounded-2xl p-4 text-left shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150"
        style="background:linear-gradient(135deg,#4f46e5,#4338ca)">
        <div class="absolute inset-0 bg-white opacity-[0.07] rounded-2xl"></div>
        <div class="absolute top-0 left-0 right-0 h-px bg-white opacity-30 rounded-t-2xl"></div>
        <p class="text-xl mb-2 relative">📊</p>
        <p class="font-bold text-sm text-white relative">คะแนนของฉัน</p>
        <p class="text-[10px] text-indigo-200 mt-0.5 relative">ทักษะ / ละหมาด</p>
      </button>
      ${(() => {
        const SEEN_KEY = `stu_ann_seen_${student.id}`
        const seen = new Set(JSON.parse(localStorage.getItem(SEEN_KEY) ?? '[]'))
        const unreadCount = allAnns.filter(a => !seen.has(a.id)).length
        return `<button id="btn-stu-anns"
          class="relative overflow-hidden rounded-2xl p-4 text-left shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150"
          style="background:linear-gradient(135deg,#d97706,#b45309)">
          <div class="absolute inset-0 bg-white opacity-[0.07] rounded-2xl"></div>
          <div class="absolute top-0 left-0 right-0 h-px bg-white opacity-30 rounded-t-2xl"></div>
          <p class="text-xl mb-2 relative">📢</p>
          <p class="font-bold text-sm text-white relative">ประกาศของฉัน</p>
          <p class="text-[10px] text-amber-200 mt-0.5 relative">${allAnns.length} รายการ</p>
          ${unreadCount > 0
            ? `<span class="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center shadow-md">${unreadCount}</span>`
            : ''}
        </button>`
      })()}
      <button id="btn-stu-gpa"
        class="relative overflow-hidden rounded-2xl p-4 text-left shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150"
        style="background:linear-gradient(135deg,#7c3aed,#6d28d9)">
        <div class="absolute inset-0 bg-white opacity-[0.07] rounded-2xl"></div>
        <div class="absolute top-0 left-0 right-0 h-px bg-white opacity-30 rounded-t-2xl"></div>
        <p class="text-xl mb-2 relative">🎓</p>
        <p class="font-bold text-sm text-white relative">เกรดเฉลี่ย</p>
        <p class="text-[10px] text-purple-200 mt-0.5 relative">GPA ภาคเรียนนี้</p>
      </button>
    </div>

    <!-- ปุ่มภาระงานของฉัน — แสดงตลอด ไม่ใช่แค่ตอนมีงานค้าง (หาเจอง่าย เข้าถึงได้ทุกครั้ง) -->
    ${(() => {
      const hasPending = pendingAssignments.length > 0
      const nearest = pendingAssignments[0]
      const nearestDue = nearest?.due_at ? new Date(nearest.due_at).toLocaleString('th-TH', { day:'numeric', month:'short', hour:'2-digit', minute:'2-digit' }) : null
      return `<button onclick="window._stuNav('assignments')"
        class="relative overflow-hidden rounded-2xl p-4 text-left shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150 w-full mb-4 flex items-center gap-3"
        style="background:linear-gradient(135deg,${hasPending ? '#dc2626,#b91c1c' : '#059669,#047857'})">
        <div class="absolute inset-0 bg-white opacity-[0.07] rounded-2xl"></div>
        <div class="absolute top-0 left-0 right-0 h-px bg-white opacity-30 rounded-t-2xl"></div>
        <p class="text-2xl relative flex-shrink-0">📝</p>
        <div class="relative min-w-0 flex-1">
          <p class="font-bold text-sm text-white">ภาระงานของฉัน</p>
          <p class="text-[11px] ${hasPending ? 'text-red-200' : 'text-emerald-200'} mt-0.5 truncate">${hasPending ? `ค้างอยู่ ${pendingAssignments.length} ชิ้น · ใกล้สุด: ${_esc(nearest.title)}${nearestDue ? ` (${nearestDue})` : ''}` : 'ไม่มีงานค้าง 🎉'}</p>
        </div>
        <p class="relative text-white text-lg flex-shrink-0">→</p>
      </button>`
    })()}

    <!-- รูทีนของวัน -->
    ${(() => {
      const _DAYS_TH = ['อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์']
      const todayName = _DAYS_TH[new Date().getDay()]
      const now = new Date()
      const nowSec = now.getHours()*3600 + now.getMinutes()*60 + now.getSeconds()
      const _toSec = t => { if(!t) return null; const [h,m] = t.split(':').map(Number); return h*3600+m*60 }

      const periodRows = dailySched.linked.map(({ cls, sched, period }) => {
        const ms = cls?.master_subjects
        const startSec = _toSec(period?.start_time)
        const endSec   = _toSec(period?.end_time)
        const isNow = startSec != null && endSec != null && nowSec >= startSec && nowSec < endSec
        const isDone = endSec != null && nowSec >= endSec
        const statusIcon = isNow ? '🟢' : isDone ? '✅' : '⬜'
        const timeStr = period ? `${period.start_time?.slice(0,5)}–${period.end_time?.slice(0,5)}` : `คาบ ${sched.period_no}`
        return `<div class="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
          <span class="text-base flex-shrink-0">${statusIcon}</span>
          <div class="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0 text-xs font-bold text-emerald-700">${sched.period_no}</div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800 truncate">${ms?.subject_name ?? sched.subject_name ?? '—'}</p>
            <p class="text-[11px] text-gray-400">${timeStr} · ${cls?.class_name ?? ''}</p>
          </div>
          ${isNow ? `<span id="stu-period-countdown" class="text-xs font-bold text-emerald-600 tabular-nums flex-shrink-0">—</span>` : ''}
        </div>`
      }).join('')

      // ── deadline section ─────────────────────────────────────────
      const upcomingDeadlines = allAnns
        .filter(a => a.ann_type === 'deadline' && a.deadline_at && new Date(a.deadline_at) > now)
        .sort((a, b) => new Date(a.deadline_at) - new Date(b.deadline_at))
        .slice(0, 5)

      const _dlCountdown = iso => {
        const diff = new Date(iso) - now
        const mins = Math.floor(diff / 60000)
        if (mins < 60) return `<span class="text-red-600 font-bold text-[10px]">🔴 อีก ${mins} น.</span>`
        const h = Math.floor(mins / 60)
        if (h < 24) return `<span class="text-orange-500 font-semibold text-[10px]">🟠 อีก ${h} ชม. ${mins%60} น.</span>`
        return `<span class="text-amber-600 text-[10px]">📅 อีก ${Math.floor(h/24)} วัน</span>`
      }

      const deadlineRows = upcomingDeadlines.map(a => {
        const ms = a.cls?.master_subjects
        return `<div class="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
          <span class="text-base flex-shrink-0">⏰</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800 truncate">${a.title ?? ''}</p>
            <p class="text-[10px] text-gray-400 truncate">${ms?.subject_name ?? ''} · ${a.cls?.class_name ?? ''}</p>
          </div>
          <div class="flex-shrink-0">${_dlCountdown(a.deadline_at)}</div>
        </div>`
      }).join('')

      return `
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md mb-4 overflow-hidden">
        <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0 flex-wrap">
            <span class="text-sm font-bold text-gray-700 whitespace-nowrap">📅 ${todayName}</span>
            <span class="text-xs font-medium text-gray-500 whitespace-nowrap bg-gray-100 px-2 py-0.5 rounded-full">${now.toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'2-digit'})}</span>
            <span id="stu-live-clock"
              class="text-sm font-mono font-bold tabular-nums whitespace-nowrap px-2 py-0.5 rounded-lg"
              style="background:var(--theme-primary-soft,#d1fae5);color:var(--theme-primary,#059669)"></span>
          </div>
          <button id="btn-stu-timetable" class="text-[10px] text-teal-600 font-semibold hover:text-teal-800 transition flex items-center gap-0.5 flex-shrink-0">📋 ตารางเรียน →</button>
        </div>
        ${periodRows ? `
        <div class="px-3 py-1.5 bg-emerald-50 border-b border-emerald-100">
          <p class="text-[10px] font-semibold text-emerald-600 uppercase tracking-wide">🕐 คาบเรียน</p>
        </div>
        <div class="px-4">${periodRows}</div>` :
        `<div class="px-4"><p class="text-xs text-gray-400 text-center py-4">ไม่มีคาบเรียนวันนี้</p></div>`}
        ${deadlineRows ? `
        <div class="px-3 py-1.5 bg-amber-50 border-t border-amber-100 border-b border-amber-100">
          <p class="text-[10px] font-semibold text-amber-600 uppercase tracking-wide">⏰ กำหนดการ</p>
        </div>
        <div class="px-4">${deadlineRows}</div>` : ''}
      </div>`
    })()}


    <!-- Recent requests -->
    ${recent.length > 0 ? `
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <h3 class="font-semibold text-gray-700 text-sm">📋 คำร้องล่าสุด</h3>
        <button onclick="window._stuNav('requests')" class="text-xs text-emerald-600 font-medium">ดูทั้งหมด →</button>
      </div>
      <div class="divide-y divide-gray-50">
        ${recent.map(r => {
          const s = STATUS_BADGE[r.status] ?? STATUS_BADGE.pending
          const cls = r.classes
          return `<div class="px-4 py-3">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="text-xs font-semibold text-gray-800 truncate">${cls?.master_subjects?.subject_name ?? '—'}</p>
                <p class="text-[11px] text-gray-400 mt-0.5">${r.request_type} · ${_fmtDate(r.requested_date)}</p>
              </div>
              <span class="flex-shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full border ${s.cls}">${s.label}</span>
            </div>
          </div>`
        }).join('')}
      </div>
    </div>` : `
    <div class="text-center py-8 text-gray-300">
      <p class="text-3xl mb-2">📭</p>
      <p class="text-sm">ยังไม่มีคำร้อง</p>
    </div>`}
  `, navigationToken)
  startRegradeMenuCountdowns()

  // ── live clock ───────────────────────────────────────────────────────────
  const _clockEl = document.getElementById('stu-live-clock')
  if (_clockEl) {
    const _updateClock = () => {
      const t = new Date()
      _clockEl.textContent = `${String(t.getHours()).padStart(2,'0')}:${String(t.getMinutes()).padStart(2,'0')}:${String(t.getSeconds()).padStart(2,'0')}`
    }
    _updateClock()
    const _clockIv = setInterval(() => {
      if (!document.getElementById('stu-live-clock')) { clearInterval(_clockIv); return }
      _updateClock()
    }, 1000)
  }

  // ── helper: full-screen popup ─────────────────────────────────────────────
  const _openFullPopup = (titleHtml, bodyHtml) => {
    const pop = document.createElement('div')
    pop.className = 'stu-fullpop fixed inset-0 z-[400] bg-white flex flex-col'
    pop.innerHTML = `
    <div class="flex items-center gap-3 px-4 py-4 border-b border-gray-100 flex-shrink-0">
      <button id="stu-popup-back" class="text-emerald-600 font-medium text-sm">← กลับ</button>
      <h3 class="font-bold text-gray-800 flex-1">${titleHtml}</h3>
    </div>
    <div class="flex-1 overflow-y-auto px-4 py-4">${bodyHtml}</div>`
    document.body.appendChild(pop)
    pop.querySelector('#stu-popup-back').addEventListener('click', () => pop.remove())
    return pop
  }

  // ── Period countdown (HH:MM:SS) ───────────────────────────────────────────
  const _activePeriod = dailySched.linked.find(({ period }) => {
    if (!period?.start_time || !period?.end_time) return false
    const now = new Date()
    const nowSec = now.getHours()*3600 + now.getMinutes()*60 + now.getSeconds()
    const [sh,sm] = period.start_time.split(':').map(Number)
    const [eh,em] = period.end_time.split(':').map(Number)
    return nowSec >= sh*3600+sm*60 && nowSec < eh*3600+em*60
  })
  if (_activePeriod) {
    const _endSec = (() => { const [h,m] = _activePeriod.period.end_time.split(':').map(Number); return h*3600+m*60 })()
    const _cdInterval = setInterval(() => {
      const el = document.getElementById('stu-period-countdown')
      if (!el) { clearInterval(_cdInterval); return }
      const nowSec = new Date().getHours()*3600 + new Date().getMinutes()*60 + new Date().getSeconds()
      const rem = Math.max(0, _endSec - nowSec)
      if (rem === 0) { el.textContent = 'หมดคาบ'; clearInterval(_cdInterval); return }
      const h = Math.floor(rem/3600), m = Math.floor((rem%3600)/60), s = rem%60
      el.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`
    }, 1000)
  }

  // ── Announcement bottom sheet ─────────────────────────────────────────────
  const ANN_TYPE_LABEL_S = {
    'general':      { icon:'📢', label:'ประกาศ',              bg:'bg-gray-50',    border:'border-gray-200' },
    'deadline':     { icon:'⏰', label:'กำหนดส่งงาน/สอบ',     bg:'bg-red-50',     border:'border-red-200'  },
    'learning_doc': { icon:'📄', label:'เอกสารประกอบการเรียน', bg:'bg-blue-50',    border:'border-blue-200' },
    'exercise_doc': { icon:'📝', label:'แบบฝึกเพิ่มเติม',      bg:'bg-emerald-50', border:'border-emerald-200' },
    'exam_prep':    { icon:'📋', label:'แนวข้อสอบ',            bg:'bg-amber-50',   border:'border-amber-200' },
  }
  const _fmtDeadlineS = iso => {
    if (!iso) return ''
    const d = new Date(iso), now = new Date()
    const diffMin = Math.floor((d - now) / 60000)
    const str = d.toLocaleDateString('th-TH', { day:'numeric', month:'short', hour:'2-digit', minute:'2-digit' })
    if (diffMin < 0) return `<span class="text-red-500 text-xs font-bold">⛔ หมดเวลา · ${str}</span>`
    if (diffMin < 60) return `<span class="text-red-600 text-xs font-bold">🔴 อีก ${diffMin} น. · ${str}</span>`
    const diffH = Math.floor(diffMin/60)
    if (diffH < 24) return `<span class="text-orange-500 text-xs font-semibold">🟠 อีก ${diffH} ชม. ${diffMin%60} น. · ${str}</span>`
    return `<span class="text-amber-600 text-xs">📅 อีก ${Math.floor(diffH/24)} วัน · ${str}</span>`
  }
  document.getElementById('btn-stu-my-certificates')?.addEventListener('click', () => openMyCertificatesModal(student))

  document.getElementById('btn-stu-anns')?.addEventListener('click', () => {
    // mark ทุกประกาศว่าอ่านแล้ว → badge หาย
    const SEEN_KEY = `stu_ann_seen_${student.id}`
    const seen = new Set(JSON.parse(localStorage.getItem(SEEN_KEY) ?? '[]'))
    allAnns.forEach(a => seen.add(a.id))
    localStorage.setItem(SEEN_KEY, JSON.stringify([...seen]))
    // ลบ badge ออกทันที
    const badgeEl = document.querySelector('#btn-stu-anns span.absolute')
    if (badgeEl) badgeEl.remove()

    const annBody = allAnns.length ? `<div class="space-y-3">${allAnns.map(a => {
      const t = ANN_TYPE_LABEL_S[a.ann_type] ?? ANN_TYPE_LABEL_S.general
      const ms = a.cls?.master_subjects
      return `<div class="rounded-2xl border ${t.border} ${t.bg} p-4">
        <div class="flex items-center gap-2 mb-1 flex-wrap">
          ${a.priority > 0 ? `<span class="text-[10px] font-bold text-amber-600">📌</span>` : ''}
          <span class="text-[10px] text-gray-500">${t.icon} ${t.label}</span>
          <span class="text-[10px] text-gray-400 ml-auto">${ms?.subject_name ?? ''} · ${a.cls?.class_name ?? ''}</span>
        </div>
        <p class="text-sm font-semibold text-gray-800">${a.title ?? ''}</p>
        ${a.body ? `<p class="text-xs text-gray-500 mt-1">${a.body}</p>` : ''}
        ${a.ann_type === 'deadline' && a.deadline_at ? `<div class="mt-2">${_fmtDeadlineS(a.deadline_at)}</div>` : ''}
        ${a.file_url ? `<a href="${a.file_url}" target="_blank" class="inline-flex items-center gap-1 mt-2 text-xs text-blue-600 hover:underline font-medium">📎 เปิดไฟล์ →</a>` : ''}
        ${a.attachment_urls?.length ? `<div class="flex flex-wrap gap-1.5 mt-2">${a.attachment_urls.map(f => `<a href="${_esc(f.url)}" target="_blank" rel="noopener" class="text-[11px] px-2 py-1 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100">📎 ${_esc(f.name)}</a>`).join('')}</div>` : ''}
      </div>`
    }).join('')}</div>` : `<p class="text-center text-gray-400 py-16 text-sm">ยังไม่มีประกาศ</p>`
    _openFullPopup('📢 ประกาศของฉัน', annBody)
  })

  document.getElementById('btn-stu-gpa')?.addEventListener('click', () => {
    const _calcGPA = rows => {
      const withGrade = rows.filter(r => r.grade != null)
      if (!withGrade.length) return null
      const totalCredit = withGrade.reduce((s,r) => s+(r.credit||1), 0)
      const weighted    = withGrade.reduce((s,r) => s+(r.grade*(r.credit||1)), 0)
      return totalCredit > 0 ? (weighted/totalCredit).toFixed(2) : null
    }
    const _gradeColor = g => g == null ? 'text-gray-400' : g>=3.5?'text-emerald-600':g>=3?'text-blue-500':g>=2?'text-amber-600':'text-red-500'
    const _gradeLabel = g => g>=3.5?'ดีเยี่ยม':g>=3?'ดี':g>=2?'พอใช้':g>=1?'ผ่าน':'ไม่ผ่าน'
    // วิชาที่ครูยังกรอกคะแนนไม่ครบทุกช่อง — grade เป็น null โดยตั้งใจ (ยังไม่นับเข้า GPA)
    // โชว์ "ให้คะแนนแล้ว x/y ช่อง" แทนขีด — เพื่อไม่ให้ดูเหมือนสอบตก/ไม่มีข้อมูล
    const _incompleteChip = r => {
      if (r.loadError) return '<span class="text-[10px] font-semibold text-red-500 whitespace-nowrap">⚠️ โหลดข้อมูลไม่ครบ</span>'
      return r.grade == null && r.totalCols > 0
        ? `<span class="text-[10px] font-semibold text-amber-500 whitespace-nowrap" title="ครูให้คะแนนแล้ว ${r.scoredCount}/${r.totalCols} ช่อง — วิชานี้ยังไม่ถูกนับเข้าเกรดเฉลี่ยจนกว่าจะครบ">⏳ ${r.scoredCount}/${r.totalCols} · ยังไม่นับเข้า GPA</span>` : null
    }

    const _gpaTable = (rows, gpa, tabId) => {
      const graded       = rows.filter(r => r.grade != null)
      const totalCredit  = graded.reduce((s,r) => s+(r.credit||1), 0)
      const gpaVal       = parseFloat(gpa)
      return `
      <div class="flex items-end justify-end gap-3 mb-4">
        <button id="gpa-val-btn-${tabId}" class="text-5xl font-extrabold ${gpa ? _gradeColor(gpaVal) : 'text-gray-300'} hover:opacity-70 transition">${gpa ?? '—'}</button>
        <div class="mb-1.5">
          <p class="text-base font-semibold ${gpa ? _gradeColor(gpaVal) : 'text-gray-400'}">${gpa ? _gradeLabel(gpaVal) : '—'}</p>
          <p class="text-xs text-gray-400">เต็ม 4.0</p>
        </div>
      </div>
      ${rows.length ? `
      <div class="overflow-x-auto -mx-4">
        <table class="w-full text-xs">
          <thead>
            <tr class="border-b border-gray-200 text-gray-400 text-left">
              <th class="px-4 py-2 font-medium">#</th>
              <th class="px-2 py-2 font-medium">รายวิชา</th>
              <th class="px-2 py-2 font-medium text-center">หน่วย</th>
              <th class="px-2 py-2 font-medium text-center">คะแนน</th>
              <th class="px-2 py-2 font-medium text-center">เกรด</th>
              <th class="px-2 py-2 font-medium text-center">แก้</th>
              <th class="px-2 py-2 font-medium text-center">เปิด</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((r, i) => `
            <tr class="border-b border-gray-50 hover:bg-gray-50 transition">
              <td class="px-4 py-2.5 text-gray-400">${i+1}</td>
              <td class="px-2 py-2.5 min-w-0">
                <p class="text-gray-400 font-mono text-[10px]">${r.subjectCode ?? ''}</p>
                <p class="font-semibold text-gray-800 leading-tight">${r.subjectName}</p>
              </td>
              <td class="px-2 py-2.5 text-center text-gray-600">${r.credit}</td>
              <td class="px-2 py-2.5 text-center font-medium text-gray-700">${r.score != null ? r.score : (_incompleteChip(r) ?? '—')}</td>
              <td class="px-2 py-2.5 text-center font-bold ${_gradeColor(r.grade)}">${r.grade != null ? r.grade.toFixed(1) : (_incompleteChip(r) ? '' : '—')}</td>
              <td class="px-2 py-2.5 text-center text-gray-400">${r.hasRetake ? '✓' : ''}</td>
              <td class="px-2 py-2.5 text-center">
                <button class="gpa-pp5-btn px-2.5 py-1 rounded-lg bg-emerald-500 text-white text-[10px] font-bold hover:bg-emerald-600 transition"
                  data-class-id="${r.classId}">→</button>
              </td>
            </tr>`).join('')}
            <!-- แถวรวม -->
            <tr class="border-t border-gray-200 bg-gray-50 font-semibold">
              <td colspan="2" class="px-4 py-2 text-xs text-gray-600 text-right">รวม</td>
              <td class="px-2 py-2 text-center text-gray-700">${totalCredit}</td>
              <td class="px-2 py-2 text-center text-gray-400">—</td>
              <td colspan="3"></td>
            </tr>
            <!-- แถว GPA -->
            <tr class="border-t-2 border-gray-300 bg-purple-50">
              <td colspan="2" class="px-4 py-2.5 text-xs font-bold text-gray-700 text-right">ผลการเรียนเฉลี่ยรายภาคเรียน</td>
              <td class="px-2 py-2.5 text-center text-xs text-gray-600">${totalCredit}</td>
              <td class="px-2 py-2.5 text-center text-gray-400">—</td>
              <td class="px-2 py-2.5 text-center text-sm font-extrabold ${_gradeColor(gpa ? gpaVal : null)}">${gpa ?? '—'}</td>
              <td colspan="2"></td>
            </tr>
          </tbody>
        </table>
      </div>` : `<p class="text-xs text-gray-400 text-center py-8">ยังไม่มีข้อมูลคะแนน</p>`}`
    }

    const _gpaCards = (rows, gpa, tabId) => {
      const gpaVal = parseFloat(gpa)
      return `
      <div class="flex items-end justify-end gap-3 mb-4">
        <button id="gpa-val-btn-${tabId}" class="text-5xl font-extrabold ${gpa ? _gradeColor(gpaVal) : 'text-gray-300'} hover:opacity-70 transition">${gpa ?? '—'}</button>
        <div class="mb-1.5">
          <p class="text-base font-semibold ${gpa ? _gradeColor(gpaVal) : 'text-gray-400'}">${gpa ? _gradeLabel(gpaVal) : '—'}</p>
          <p class="text-xs text-gray-400">เต็ม 4.0</p>
        </div>
      </div>
      ${rows.length ? `
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        ${rows.map(r => `
        <button class="gpa-pp5-btn text-left border border-gray-200 rounded-2xl p-3 hover:shadow-md transition bg-white" data-class-id="${r.classId}">
          <p class="text-[10px] text-gray-400 font-mono truncate">${r.subjectCode ?? ''}</p>
          <p class="font-bold text-xs text-gray-800 leading-tight line-clamp-2 mt-0.5 min-h-[2rem]">${r.subjectName}</p>
          <div class="flex items-center justify-between mt-2 gap-1">
            <span class="text-[10px] text-gray-400 whitespace-nowrap">${r.credit} นก. ${r.hasRetake ? '· แก้' : ''}</span>
            ${_incompleteChip(r) ?? `<span class="text-lg font-extrabold ${_gradeColor(r.grade)}">${r.grade != null ? r.grade.toFixed(1) : '—'}</span>`}
          </div>
        </button>`).join('')}
      </div>` : `<p class="text-xs text-gray-400 text-center py-8">ยังไม่มีข้อมูลคะแนน</p>`}`
    }

    const samaiGPA  = _calcGPA(gpaData.samai)
    const sasanaGPA = _calcGPA(gpaData.sasana)

    const _renderGpaPane = (tabId) => {
      const rows = tabId === 'samai' ? gpaData.samai : gpaData.sasana
      const gpa  = tabId === 'samai' ? samaiGPA : sasanaGPA
      const viewMode = localStorage.getItem('studentGpaView') === 'card' ? 'card' : 'table'
      return viewMode === 'card' ? _gpaCards(rows, gpa, tabId) : _gpaTable(rows, gpa, tabId)
    }

    const gpaErrorNotice = gpaData.error ? `
      <div class="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-700">
        <p class="font-bold">⚠️ โหลดข้อมูลเกรดเฉลี่ยได้ไม่ครบ</p>
        <p class="mt-1">${_esc(gpaData.error)}</p>
        <p class="mt-1 text-amber-600">วิชาที่โหลดได้จะแสดงตามปกติ ส่วนวิชาที่มีปัญหาจะไม่ถูกนำไปคำนวณ GPA</p>
      </div>` : ''

    const gpaBody = `
      ${gpaErrorNotice}
      <div class="flex items-center justify-between gap-2 mb-4">
        <div id="gpa-pop-tabs" class="flex gap-2 flex-1">
          <button data-tab="samai" class="gpa-pop-tab flex-1 py-2 rounded-xl text-sm font-semibold bg-purple-600 text-white">สามัญ</button>
          <button data-tab="sasana" class="gpa-pop-tab flex-1 py-2 rounded-xl text-sm font-semibold text-gray-500 border border-gray-200">ศาสนา</button>
        </div>
        <div class="flex items-center bg-gray-100 rounded-xl p-1 flex-shrink-0">
          <button type="button" id="gpa-view-table" class="px-2.5 py-2 rounded-lg text-xs font-semibold transition">ตาราง</button>
          <button type="button" id="gpa-view-card" class="px-2.5 py-2 rounded-lg text-xs font-semibold transition">การ์ด</button>
        </div>
      </div>
      <div id="gpa-pop-samai">${_renderGpaPane('samai')}</div>
      <div id="gpa-pop-sasana" class="hidden">${_renderGpaPane('sasana')}</div>`
    const pop = _openFullPopup('🎓 เกรดเฉลี่ยของฉัน', gpaBody)

    const _bindRowButtons = () => {
      pop.querySelectorAll('.gpa-pp5-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const classId = Number(btn.dataset.classId)
          pop.remove()
          window._stuOpenClass?.(classId)
        })
      })
      ;['samai','sasana'].forEach(tabId => {
        const btn = pop.querySelector(`#gpa-val-btn-${tabId}`)
        if (!btn) return
        btn.addEventListener('click', () => {
          const rows   = tabId === 'samai' ? gpaData.samai : gpaData.sasana
          const graded = rows.filter(r => r.grade != null)
          const sumCr  = graded.reduce((s,r) => s+(r.credit||1), 0)
          const sumWt  = graded.reduce((s,r) => s+(r.grade*(r.credit||1)), 0)
          const gpaNum = sumCr > 0 ? (sumWt/sumCr).toFixed(2) : '—'
          const tip = document.createElement('div')
          tip.className = 'fixed inset-0 z-[500] flex items-center justify-center bg-black/40 p-6'
          tip.innerHTML = `
          <div class="bg-white rounded-2xl shadow-2xl p-6 max-w-xs w-full text-center">
            <p class="font-bold text-gray-800 mb-4">สูตรการคำนวณเกรดเฉลี่ย</p>
            <div class="text-sm text-gray-600 mb-3">
              <p class="font-mono text-base font-semibold text-purple-700">
                Σ(เกรด × หน่วยกิต) ÷ Σหน่วยกิต
              </p>
            </div>
            <div class="bg-gray-50 rounded-xl p-4 text-sm font-mono">
              <p class="text-gray-700">${sumWt.toFixed(2)} ÷ ${sumCr}</p>
              <p class="text-purple-700 font-bold text-lg mt-1">= ${gpaNum}</p>
            </div>
            <p class="text-xs text-gray-400 mt-3">คิดเฉพาะวิชาที่ครูให้คะแนนครบทุกช่องแล้วเท่านั้น (${graded.length} วิชา)</p>
            <button id="gpa-tip-close" class="mt-4 w-full py-2 bg-purple-600 text-white rounded-xl text-sm font-semibold">ปิด</button>
          </div>`
          document.body.appendChild(tip)
          tip.querySelector('#gpa-tip-close').addEventListener('click', () => tip.remove())
          tip.addEventListener('click', e => { if (e.target===tip) tip.remove() })
        })
      })
    }

    const _refreshViewToggleBtns = () => {
      const viewMode = localStorage.getItem('studentGpaView') === 'card' ? 'card' : 'table'
      pop.querySelector('#gpa-view-table').className = `px-2.5 py-2 rounded-lg text-xs font-semibold transition ${viewMode==='table' ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-400'}`
      pop.querySelector('#gpa-view-card').className  = `px-2.5 py-2 rounded-lg text-xs font-semibold transition ${viewMode==='card'  ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-400'}`
    }
    _refreshViewToggleBtns()
    _bindRowButtons()

    const _setViewMode = (mode) => {
      localStorage.setItem('studentGpaView', mode === 'card' ? 'card' : 'table')
      pop.querySelector('#gpa-pop-samai').innerHTML  = _renderGpaPane('samai')
      pop.querySelector('#gpa-pop-sasana').innerHTML = _renderGpaPane('sasana')
      _refreshViewToggleBtns()
      _bindRowButtons()
    }
    pop.querySelector('#gpa-view-table').addEventListener('click', () => _setViewMode('table'))
    pop.querySelector('#gpa-view-card').addEventListener('click', () => _setViewMode('card'))

    pop.querySelectorAll('.gpa-pop-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.tab
        pop.querySelector('#gpa-pop-samai').classList.toggle('hidden', t !== 'samai')
        pop.querySelector('#gpa-pop-sasana').classList.toggle('hidden', t !== 'sasana')
        pop.querySelectorAll('.gpa-pop-tab').forEach(b => {
          b.className = `gpa-pop-tab flex-1 py-2 rounded-xl text-sm font-semibold ${b.dataset.tab===t ? 'bg-purple-600 text-white' : 'text-gray-500 border border-gray-200'}`
        })
      })
    })
  })

  // ── Timetable popup ───────────────────────────────────────────────────────
  // global: ปิด timetable popup แล้วนำทางไปวิชา
  window._stuOpenClassFromTT = (classId) => {
    document.querySelectorAll('.stu-fullpop').forEach(el => el.remove())
    window._stuFromTimetable = true
    window._stuOpenClass?.(classId)
  }
  window._stuBackFromSubject = () => {
    if (window._stuFromTimetable) {
      window._stuFromTimetable = false
      if (window._stuOpenTimetablePopup) {
        window._stuNav('overview')   // กลับ overview ก่อน
        setTimeout(() => window._stuOpenTimetablePopup(), 300)
      } else {
        window._stuNav('overview')
      }
    } else {
      window._stuNav('subjects')
    }
  }

  const _openTimetablePopup = async () => {
    const pop = _openFullPopup('📅 ตารางเรียน', `<div class="flex justify-center py-10 text-gray-300">
      <svg class="animate-spin h-6 w-6 text-teal-400" viewBox="0 0 24 24" fill="none">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg></div>`)

    const { slots, periods } = await getStudentWeeklySchedule(student.id).catch(() => ({ slots:[], periods:[] }))
    const content = pop.querySelector('.flex-1.overflow-y-auto')
    if (!content) return

    // ── constants ──────────────────────────────────────────────────────────
    const DAYS_FULL  = ['อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์']
    const DAYS_SHORT = ['อา','จ','อ','พ','พฤ','ศ','ส']
    // วันที่มีในตาราง (เรียงเริ่มจากอาทิตย์=0)
    const daysInGrid = [0,1,2,3,4,5,6].filter(d => slots.some(s => s.dow === d))
    const todayDow   = new Date().getDay()
    let viewMode     = 'day'   // 'day' | 'week'
    let currentDay   = daysInGrid.includes(todayDow) ? todayDow : (daysInGrid[0] ?? 0)

    // slot lookup: `${dow}-${periodNo}` → slot
    const slotMap = {}
    slots.forEach(s => { slotMap[`${s.dow}-${s.periodNo}`] = s })

    // สีตาม subject_group
    const _cellColor = sg => ['AGM','AGMVOC'].includes(sg)
      ? 'bg-amber-50 text-amber-800 border-amber-200'
      : 'bg-emerald-50 text-emerald-800 border-emerald-200'

    // ── render ────────────────────────────────────────────────────────────
    const _renderDay = (dow) => {
      const now = new Date()
      const nowSec = now.getHours()*3600 + now.getMinutes()*60 + now.getSeconds()
      // สร้าง slotStartMap: periodNo → slot (เฉพาะคาบที่เป็นจุดเริ่มต้น)
      // และ spannedBy: periodNo → periodNo ของ slot ที่ครอบมัน
      const spannedBy = {}
      slots.filter(s=>s.dow===dow && s.span>1).forEach(s=>{
        for(let i=1;i<s.span;i++) spannedBy[s.periodNo+i] = s.periodNo
      })

      // หาเวลาพัก: สิ้นสุดคาบ 5 → เริ่มคาบ 6
      const p5end = periods.find(pp=>pp.period_no===5)?.end_time?.slice(0,5) ?? ''
      const p6start = periods.find(pp=>pp.period_no===6)?.start_time?.slice(0,5) ?? ''
      const breakTimeStr = p5end && p6start ? `${p5end}–${p6start}` : ''

      let tableRows = ''
      periods.forEach((p) => {
        // แถวพักเที่ยง ก่อนคาบ 6
        if (p.period_no === 6 && periods.find(pp=>pp.period_no===5)) {
          tableRows += `<tr>
            <td colspan="2" class="bg-emerald-50 text-center py-2.5 border-b border-emerald-100">
              <p class="text-[11px] font-semibold text-emerald-700">🕌 พักเที่ยง / รับประทานอาหาร / ละหมาดซุฮรี</p>
              ${breakTimeStr ? `<p class="text-[10px] text-emerald-500 mt-0.5">${breakTimeStr}</p>` : ''}
            </td></tr>`
        }

        const slot = slotMap[`${dow}-${p.period_no}`]
        const span = slot?.span ?? 1
        const lastP = span>1 ? (periods.find(pp=>pp.period_no===p.period_no+span-1)??p) : p
        const [sh,sm] = (p.start_time??'0:0').split(':').map(Number)
        const [eh,em] = (lastP.end_time??'0:0').split(':').map(Number)
        const isNow = nowSec>=sh*3600+sm*60 && nowSec<eh*3600+em*60
        const ms = slot?.cls?.master_subjects
        const isAGM = ['AGM','AGMVOC'].includes(ms?.subject_group??'')
        const cellBg = slot ? (isAGM ? 'bg-amber-50' : 'bg-emerald-50') : ''
        const txtCls = slot ? (isAGM ? 'text-amber-800' : 'text-emerald-800') : 'text-gray-300'
        const isSpanned = spannedBy[p.period_no] != null

        tableRows += `<tr>
          <td class="border-b border-gray-100 border-r border-gray-100 text-center py-2 px-1 bg-gray-50 align-middle" style="width:56px">
            <p class="text-xs font-bold ${isNow?'text-emerald-600':'text-gray-500'}">คาบ ${p.period_no}</p>
            <p class="text-[10px] text-gray-400">${p.start_time?.slice(0,5)??''}</p>
          </td>
          ${isSpanned ? '' : `
          <td class="border-b border-gray-100 p-1.5" style="vertical-align:stretch"
              ${span>1?`rowspan="${span}"`:''}
              ${slot?`onclick="window._stuOpenClassFromTT(${slot.cls.id})"`:''}>
            ${slot ? `
              <div class="rounded-xl ${cellBg} border-l-4 ${isAGM?'border-amber-400':'border-emerald-400'}
                px-3 py-2 shadow-sm hover:shadow-md transition cursor-pointer
                ${isNow?'ring-2 ring-emerald-400':''}"
                style="height:100%;min-height:${span>1?span*52:48}px;display:flex;flex-direction:column;justify-content:center">
                <p class="text-sm font-semibold ${txtCls} leading-tight">${ms?.subject_name??'—'}</p>
                <p class="text-[10px] ${txtCls} opacity-60 mt-0.5">${ms?.subject_code??''}</p>
                ${isNow ? `<p id="tt-day-cd" class="text-[10px] font-bold text-emerald-600 tabular-nums mt-1">—</p>` : ''}
              </div>` :
              `<div class="h-10 flex items-center justify-center"><span class="text-xs text-gray-200">—</span></div>`}
          </td>`}
        </tr>`
      })

      return `<table class="w-full border-collapse">
        <tbody>${tableRows}</tbody>
      </table>`
    }

    const _renderWeek = () => {
      const colW = `${Math.floor(100/(daysInGrid.length+1))}%`
      const headerCells = `<th style="width:${colW}" class="py-2 text-[9px] text-gray-400 font-medium text-center border-r border-gray-100">คาบ</th>`
        + daysInGrid.map(d => `<th style="width:${colW}" class="py-2 text-[9px] font-bold text-center border-r border-gray-100 last:border-0 ${d===todayDow?'text-teal-600':'text-gray-600'}">${DAYS_SHORT[d]}</th>`).join('')

      // skipMap: { dow: Set<periodNo> } — คาบที่ถูก rowspan แล้ว
      const skipMap = {}
      daysInGrid.forEach(d => { skipMap[d] = new Set() })

      let tableRows = ''
      periods.forEach((p, i) => {
        const now = new Date()
        const nowSec = now.getHours()*3600+now.getMinutes()*60+now.getSeconds()

        const cells = daysInGrid.map(d => {
          if (skipMap[d].has(p.period_no)) return '' // ถูก rowspan แล้ว ข้าม
          const slot = slotMap[`${d}-${p.period_no}`]
          const span = slot?.span ?? 1
          const ms = slot?.cls?.master_subjects
          const isAGM = ['AGM','AGMVOC'].includes(ms?.subject_group ?? '')
          const bg  = slot ? (isAGM ? 'bg-amber-50' : 'bg-emerald-50') : ''
          const txt = slot ? (isAGM ? 'text-amber-700' : 'text-emerald-700') : 'text-gray-200'
          // หา endSec ของช่วงที่ span
          const lastP = span>1 ? (periods.find(pp=>pp.period_no===p.period_no+span-1)??p) : p
          const [sh,sm]=(p.start_time??'0:0').split(':').map(Number)
          const [eh,em]=(lastP.end_time??'0:0').split(':').map(Number)
          const isNow = d===todayDow && nowSec>=sh*3600+sm*60 && nowSec<eh*3600+em*60
          // mark คาบที่ถูก span
          for (let s=1; s<span; s++) skipMap[d].add(p.period_no+s)
          return `<td style="width:${colW};padding:2px" ${span>1?`rowspan="${span}"`:''}
            class="border-r border-gray-100 last:border-0 border-b border-gray-50 align-middle"
            ${slot?`onclick="window._stuOpenClassFromTT(${slot.cls.id})"`:''}>
            ${slot ? `
              <div class="rounded-lg ${bg} border-l-2 ${isAGM?'border-amber-400':'border-emerald-400'}
                px-1 py-1 shadow-sm hover:shadow transition cursor-pointer text-center"
                style="min-height:${span>1?span*36:32}px;display:flex;flex-direction:column;justify-content:center">
                <p class="${txt} text-[8px] font-semibold leading-tight line-clamp-3">${ms?.subject_name??''}</p>
              </div>` :
              `<div style="height:${32}px"></div>`}
          </td>`
        }).join('')

        tableRows += `<tr>
          <td style="width:${colW}" class="border-r border-gray-100 border-b border-gray-50 text-center py-1 bg-gray-50">
            <p class="text-[9px] font-bold text-gray-500">${p.period_no}</p>
            <p class="text-[8px] text-gray-300">${p.start_time?.slice(0,5)??''}</p>
          </td>${cells}</tr>`

        // แถวพัก ระหว่างคาบ 5-6
        if (p.period_no === 5 && periods.find(pp=>pp.period_no===6)) {
          const _p5e = p.end_time?.slice(0,5) ?? ''
          const _p6s = periods.find(pp=>pp.period_no===6)?.start_time?.slice(0,5) ?? ''
          tableRows += `<tr><td colspan="${daysInGrid.length+1}" class="bg-emerald-50 text-center py-1.5 border-b border-emerald-100">
            <p class="text-[9px] font-semibold text-emerald-700">🕌 พักเที่ยง / รับประทานอาหาร / ละหมาดซุฮรี${_p5e&&_p6s?` ${_p5e}–${_p6s}`:''}</p>
          </td></tr>`
        }
      })

      return `<div class="overflow-x-auto -mx-4">
        <table class="w-full border-collapse" style="min-width:100%">
          <thead><tr class="border-b-2 border-gray-200">${headerCells}</tr></thead>
          <tbody>${tableRows}</tbody>
        </table>
      </div>`
    }

    const _render = () => {
      const isWeek = viewMode === 'week'
      content.innerHTML = `
      <!-- mode toggle -->
      <div class="flex items-center justify-between mb-4">
        <div class="flex gap-1 bg-gray-100 rounded-xl p-1">
          <button id="tt-btn-day" class="tt-mode-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition ${!isWeek?'bg-white shadow text-teal-600':'text-gray-500'}">รายวัน</button>
          <button id="tt-btn-week" class="tt-mode-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition ${isWeek?'bg-white shadow text-teal-600':'text-gray-500'}">ทั้งสัปดาห์</button>
        </div>
        ${!isWeek ? `
        <div class="flex items-center gap-2">
          <button id="tt-prev" class="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 text-sm">◀</button>
          <span class="text-sm font-semibold text-gray-700">${DAYS_FULL[currentDay]}</span>
          <button id="tt-next" class="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 text-sm">▶</button>
        </div>` : ''}
      </div>
      ${isWeek ? _renderWeek() : _renderDay(currentDay)}
      ${!slots.length ? '<p class="text-xs text-gray-400 text-center py-8">ยังไม่มีข้อมูลตารางสอน — ครูต้องเชื่อมตารางสอนก่อน</p>' : ''}`

      // tab switch
      content.querySelector('#tt-btn-day')?.addEventListener('click', () => { viewMode='day'; _render() })
      content.querySelector('#tt-btn-week')?.addEventListener('click', () => { viewMode='week'; _render() })
      // day nav
      content.querySelector('#tt-prev')?.addEventListener('click', () => {
        const i = daysInGrid.indexOf(currentDay)
        currentDay = daysInGrid[(i-1+daysInGrid.length)%daysInGrid.length]
        _render()
      })
      content.querySelector('#tt-next')?.addEventListener('click', () => {
        const i = daysInGrid.indexOf(currentDay)
        currentDay = daysInGrid[(i+1)%daysInGrid.length]
        _render()
      })
      // countdown คาบปัจจุบัน (day view)
      if (!isWeek) {
        const cdEl = content.querySelector('#tt-day-cd')
        if (cdEl) {
          const activePeriod = periods.find(p => {
            const s = slotMap[`${currentDay}-${p.period_no}`]
            if (!s || !p.end_time) return false
            const now = new Date(), nowSec = now.getHours()*3600+now.getMinutes()*60+now.getSeconds()
            const [eh,em] = p.end_time.split(':').map(Number)
            const [sh,sm] = (p.start_time??'0:0').split(':').map(Number)
            return nowSec >= sh*3600+sm*60 && nowSec < eh*3600+em*60
          })
          if (activePeriod) {
            const [eh,em] = activePeriod.end_time.split(':').map(Number)
            const _endSec = eh*3600+em*60
            const _iv = setInterval(() => {
              const el = content.querySelector('#tt-day-cd')
              if (!el) { clearInterval(_iv); return }
              const now = new Date(), rem = Math.max(0, _endSec - now.getHours()*3600 - now.getMinutes()*60 - now.getSeconds())
              const h=Math.floor(rem/3600), m=Math.floor((rem%3600)/60), s=rem%60
              el.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`
              if (rem===0) clearInterval(_iv)
            }, 1000)
          }
        }
      }
    }
    _render()
  }

  document.getElementById('student-overview-term-switcher')?.addEventListener('change', event => {
    const value = event.target.value
    try { localStorage.setItem(`pp5_student_score_term_${student?.id}`, value) } catch {}
    if (value === currentTermKey) window._stuNav?.('overview')
    else window._stuNav?.('scores')
  })

  // expose เป็น global ให้ _stuBackFromSubject เรียกได้จากทุกหน้า
  window._stuOpenTimetablePopup = _openTimetablePopup

  document.getElementById('btn-stu-timetable')?.addEventListener('click', _openTimetablePopup)

  // เดินเข้าสอบจากการ์ด "เปิดสอบอยู่ตอนนี้" ด้านบน — ตัวเดียวกับที่ใช้ในแท็บ
  // "ต้องทำ" ของหน้ารายวิชา แต่ต้องผูกซ้ำที่นี่เพราะ window._stuStartQuiz ถูก
  // (re)assign เฉพาะตอน renderStudentSubjectDetail ทำงานเท่านั้น
  window._stuStartQuiz = async (quizId) => {
    try {
      // ถ้ารอบล่าสุดจบไปแล้ว (submitted/terminated) ให้พาไปหน้าสรุปผลของรอบ
      // นั้นก่อน (ประวัติ+สิทธิ์ที่เหลือ+ปุ่มทำอีกครั้ง/ยืนยันจบ) แทนที่จะ
      // สร้างรอบใหม่ทันที — กันเคสนักเรียนออกกลางคันโดยไม่ได้กดยืนยันอะไร
      const last = await getLatestQuizAttempt(quizId, student.id).catch(() => null)
      if (last && last.status !== 'in_progress') {
        window.location.href = `quiz-exam.html?attempt=${last.id}`
        return
      }
      const attempt = await rpcStartAttempt(quizId)
      window.location.href = `quiz-exam.html?attempt=${attempt.id}`
    } catch (err) {
      showToast('เข้าสอบไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
    }
  }
}

// ─── My Score Hub ────────────────────────────────────────────────────────────
export async function renderStudentMyScores(student, activeTab = 'life', selectedTerm = null) {
  setContent(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`)

  const [cfg, terms] = await Promise.all([
    getSystemConfig().catch(()=>({})),
    getAcademicTerms().catch(()=>[]),
  ])
  applyReadingGradesFromConfig(cfg)
  const currentYear = Number(cfg.academicYear ?? cfg.academic_year)
  const currentSemester = Number(cfg.semester)
  const termRows = Array.isArray(terms) && terms.length ? terms : [{
    academic_year: currentYear,
    semester: currentSemester,
    start_date: cfg.semester_start,
    end_date: cfg.semester_end,
    is_current: true,
  }]
  const termKey = t => `${Number(t.academic_year)}:${Number(t.semester)}`
  const currentKey = `${currentYear}:${currentSemester}`
  const requestedKey = selectedTerm ? `${Number(selectedTerm.academicYear)}:${Number(selectedTerm.semester)}` : null
  const savedKey = localStorage.getItem(`pp5_student_score_term_${student.id}`)
  const activeKey = [requestedKey, savedKey, currentKey].find(key => key && termRows.some(t => termKey(t) === key)) ?? currentKey
  const activeTerm = termRows.find(t => termKey(t) === activeKey) ?? termRows[0]
  const year = Number(activeTerm.academic_year)
  const sem = Number(activeTerm.semester)
  const termCfg = {
    ...cfg,
    academicYear: year,
    semester: sem,
    semester_start: activeTerm.start_date ?? cfg.semester_start,
    semester_end: activeTerm.end_date ?? cfg.semester_end,
  }
  const [life, reading, prayerResult] = await Promise.all([
    getMyLifeSkillScores(student.id, year, sem).catch(err => ({ columns: [], scores: [], error: err })),
    getMyReadingScores(student.id, year, sem).catch(err => ({ columns: [], scores: [], error: err })),
    getMyPrayerRecords(student.id, year, sem, termCfg.semester_start, termCfg.semester_end)
      .then(records => ({ records, error: null }))
      .catch(error => ({ records: [], error })),
  ])
  const prayers = prayerResult.records

  const lifeRows = _scoreRows(life.columns, life.scores)
  const readingRows = _scoreRows(reading.columns, reading.scores)
  const readingTotal = readingRows.reduce((sum, r) => sum + (parseFloat(r.score) || 0), 0)
  const readingMax = readingRows.reduce((sum, r) => sum + (parseFloat(r.max_score) || 0), 0)
  const readingScore100 = readingMax > 0 ? Math.round((readingTotal / readingMax) * 1000) / 10 : 0
  const readingEval = readingTotal > 0 ? _readingGrade(readingScore100) : null
  const prayerMap = Object.fromEntries((prayers ?? []).map(r => [r.check_date, r.status]))
  const weeks = _generatePrayerWeeks(termCfg.semester_start, prayers ?? [])
  const allPrayerDays = weeks.flatMap(w => w.days)
  const prayerEarned = allPrayerDays.reduce((sum, d) => sum + (PRAYER_SCORE[prayerMap[d.ds]]?.score ?? 0), 0)
  const prayerMax = allPrayerDays.length * 2
  const prayerScore = prayerMax ? Math.max(0, Math.round((prayerEarned / prayerMax) * 100) / 10) : 0
  const scoreCard = (title, icon, rows, color) => `
    <section class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <h3 class="font-bold text-gray-800 text-sm">${icon} ${title}</h3>
        <span class="text-[11px] text-gray-400">${rows.length} หัวข้อ</span>
      </div>
      ${rows.length ? `<div class="divide-y divide-gray-50">
        ${rows.map(r => `
          <div class="px-4 py-3 flex items-center justify-between gap-3">
            <div class="min-w-0">
              <p class="text-sm font-semibold text-gray-700 truncate">${r.name}</p>
              <p class="text-[11px] text-gray-400">${r.sheet_col ? `คอลัมน์ ${r.sheet_col} · ` : ''}เต็ม ${r.max_score ?? '—'}</p>
            </div>
            <div class="text-right flex-shrink-0">
              <p class="text-lg font-bold ${color}">${r.score ?? '—'}</p>
              <p class="text-[10px] text-gray-400">/ ${r.max_score ?? '—'}</p>
            </div>
          </div>`).join('')}
      </div>` : `<div class="py-8 text-center text-gray-300 text-sm">ยังไม่มีข้อมูลคะแนน</div>`}
    </section>`

  const prayerCard = `
    <section class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
      ${prayerResult.error ? `<div class="px-4 py-3 bg-amber-50 border-b border-amber-100 text-xs text-amber-800">โหลดคะแนนละหมาดไม่สำเร็จ กรุณากดรีเฟรชหรือลองใหม่อีกครั้ง</div>` : ''}
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <div>
          <h3 class="font-bold text-gray-800 text-sm">🕌 คะแนนละหมาด</h3>
          <p class="text-[11px] text-gray-400 mt-0.5">20 สัปดาห์ · สัปดาห์ละ 5 วัน</p>
        </div>
        <div class="text-right">
          <p class="text-lg font-bold text-amber-600">${prayerScore}</p>
          <p class="text-[10px] text-gray-400">/ 10</p>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full min-w-[520px] text-xs">
          <thead>
            <tr class="bg-gray-50 text-gray-500">
              <th class="px-2 py-2 text-left font-semibold">สัปดาห์</th>
              ${['อา','จ','อ','พ','พฤ'].map(d => `<th class="px-2 py-2 text-center font-semibold">${d}</th>`).join('')}
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            ${weeks.map(w => `<tr>
              <td class="px-2 py-2 font-semibold text-gray-600">สัปดาห์ ${w.n}</td>
              ${w.days.map(d => {
                const st = prayerMap[d.ds]
                const cfg = PRAYER_SCORE[st]
                return `<td class="px-1 py-1 text-center">
                  <span title="${cfg?.title ?? 'ยังไม่บันทึก'}" class="inline-flex items-center justify-center w-8 h-8 rounded-lg border text-[11px] font-bold ${cfg?.cls ?? 'bg-gray-50 text-gray-300 border-gray-100'}">${cfg?.label ?? '—'}</span>
                </td>`
              }).join('')}
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div class="px-4 py-3 border-t border-gray-50 flex flex-wrap gap-2 text-[10px] text-gray-400">
        ${Object.values(PRAYER_SCORE).map(s => `<span><b class="${s.cls.split(' ').find(c=>c.startsWith('text-')) ?? ''}">${s.label}</b> ${s.title}</span>`).join('')}
      </div>
    </section>
  `

  const tabTitle = {
    life: 'คะแนนทักษะชีวิต',
    prayer: 'คะแนนละหมาด',
    reading: 'คะแนนอ่านคิดวิเคราะห์ฯ',
  }[activeTab] ?? 'คะแนนทักษะชีวิต'

  const content = {
    life: scoreCard('คะแนนทักษะชีวิต', '🌱', lifeRows, 'text-emerald-600'),
    prayer: prayerCard,
    reading: `
      <section class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
        <div class="px-4 py-4 flex items-center justify-between gap-4">
          <div>
            <h3 class="font-bold text-gray-800 text-sm">📝 ผลประเมินการอ่าน</h3>
            <p class="text-[11px] text-gray-400 mt-0.5">คำนวณจากคะแนนอ่านคิดวิเคราะห์ฯ ทั้งหมด</p>
          </div>
          <div class="text-right flex-shrink-0">
            ${readingEval
              ? `<span class="inline-flex px-3 py-1 rounded-full border text-sm font-bold ${readingEval.cls}">${readingEval.label}</span>`
              : `<span class="text-sm font-semibold text-gray-300">—</span>`}
            <p class="text-[11px] text-gray-400 mt-1">${readingTotal ? `${readingScore100} / 100` : 'ยังไม่มีคะแนน'}</p>
          </div>
        </div>
        <div class="px-4 pb-4 grid grid-cols-2 gap-3 text-center">
          <div class="rounded-xl bg-sky-50 border border-sky-100 py-3">
            <p class="text-lg font-bold text-sky-700">${readingTotal || '—'}</p>
            <p class="text-[10px] text-sky-500">คะแนนรวม / ${readingMax || '—'}</p>
          </div>
          <div class="rounded-xl bg-indigo-50 border border-indigo-100 py-3">
            <p class="text-lg font-bold text-indigo-700">${readingTotal ? readingScore100 : '—'}</p>
            <p class="text-[10px] text-indigo-500">คะแนนเทียบ 100</p>
          </div>
        </div>
      </section>
      ${scoreCard('คะแนนอ่านคิดวิเคราะห์ฯ', '📖', readingRows, 'text-sky-600')}
    `,
  }[activeTab] ?? scoreCard('คะแนนทักษะชีวิต', '🌱', lifeRows, 'text-emerald-600')

  setContent(`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-1">
      <div>
        <h2 class="font-bold text-gray-800">📊 คะแนนของฉัน</h2>
        <p class="text-xs text-gray-400 mt-1">คะแนนประกอบรายภาคเรียน</p>
      </div>
      <label class="flex items-center gap-2 text-xs font-semibold text-indigo-700">
        <span>ภาคเรียน</span>
        <select id="student-score-term" class="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm font-semibold text-indigo-700">
          ${termRows
            .slice()
            .sort((a, b) => termKey(a) === currentKey ? -1 : termKey(b) === currentKey ? 1 : termKey(b).localeCompare(termKey(a), undefined, { numeric: true }))
            .map(t => `<option value="${_esc(termKey(t))}" ${termKey(t) === activeKey ? 'selected' : ''}>ภาค ${_esc(t.semester)}/${_esc(t.academic_year)}${termKey(t) === currentKey ? ' (ปัจจุบัน)' : ' (ย้อนหลัง)'}</option>`)
            .join('')}
        </select>
      </label>
    </div>
    <p class="text-xs text-gray-400 mb-2">ข้อมูลภาค ${sem || '—'} / ${year || '—'} · ${activeKey === currentKey ? 'ภาคเรียนปัจจุบัน' : 'ข้อมูลย้อนหลัง'}</p>
    <p class="text-sm font-semibold text-gray-700 mb-4">${tabTitle}</p>
    ${content}
  `)
  document.getElementById('student-score-term')?.addEventListener('change', event => {
    const [nextYear, nextSemester] = String(event.target.value).split(':').map(Number)
    localStorage.setItem(`pp5_student_score_term_${student.id}`, `${nextYear}:${nextSemester}`)
    renderStudentMyScores(student, activeTab, { academicYear: nextYear, semester: nextSemester })
  })
}

// ─── Subjects List ────────────────────────────────────────────────────────────
export async function renderStudentSubjects(student) {
  setContent(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`)

  const [classes, themeCfg, myGroupRequests] = await Promise.all([
    getMyEnrolledClasses(student.id).catch(()=>[]),
    getThemeConfig().catch(()=>({})),
    getMySubjectGroupRequests(student.id).catch(()=>[]),
  ])
  const pendingReqByClass = Object.fromEntries(
    myGroupRequests.filter(r => r.status === 'pending').map(r => [r.class_id, r])
  )

  // ดึง schedule links ทั้งหมดในครั้งเดียว
  const _DAY_TH = ['อา','จ','อ','พ','พฤ','ศ','ส']
  const schedByClass = classes.length
    ? await getClassSchedulesByIds(classes.map(c => c.id)).catch(() => ({}))
    : {}

  const _isUnlinked = (classId) => !(schedByClass[classId]?.length)

  const _schedChip = (classId) => {
    const slots = schedByClass[classId] ?? []
    if (!slots.length) return ''
    // จัดกลุ่มตามวัน
    const byDay = {}
    slots.forEach(s => {
      const d = s.day_of_week
      if (!byDay[d]) byDay[d] = []
      const span = s.span_periods ?? 1
      for (let i = 0; i < span; i++) byDay[d].push((s.period_no ?? 0) + i)
    })
    return Object.entries(byDay)
      .sort(([a],[b]) => Number(a)-Number(b))
      .map(([d, ps]) => {
        const periods = [...new Set(ps)].sort((a,b)=>a-b)
        const pStr = periods.length === 1 ? `คาบ ${periods[0]}`
          : `คาบ ${periods[0]}–${periods[periods.length-1]}`
        return `${_DAY_TH[Number(d)] ?? d} ${pStr}`
      }).join(' · ')
  }

  if (!classes.length) {
    setContent(`<div class="text-center py-16 text-gray-300">
      <p class="text-4xl mb-3">📚</p>
      <p class="font-medium text-gray-500">ยังไม่มีรายวิชา</p>
      <p class="text-xs mt-1">ติดต่อครูเพื่อลงทะเบียนรายวิชา</p>
    </div>`)
    return
  }

  // Group into สามัญ (ACDM/ACDMVOC) and ศาสนา (AGM/AGMVOC) — เว้นแต่นักเรียนขอย้ายกลุ่มไว้แล้ว
  // และแอดมินอนุมัติแล้ว (subject_group_override) ให้ใช้ค่านั้นแทนการคำนวณปกติ
  const _isSasanaClass = c => {
    if (c.subject_group_override) return c.subject_group_override === 'sasana'
    const sg = c.master_subjects?.subject_group ?? ''
    const cat = c.master_subjects?.teachers?.category ?? ''
    return cat === 'ศาสนา' || sg === 'AGM' || sg === 'AGMVOC'
  }
  const samai   = classes.filter(c => !_isSasanaClass(c))
  const satsana = classes.filter(c =>  _isSasanaClass(c))

  const viewMode = localStorage.getItem('studentSubjectsView') === 'grid' ? 'grid' : 'list'
  const isGrid = viewMode === 'grid'
  const groupMode = localStorage.getItem('studentSubjectsGroup') === 'sasana' ? 'sasana' : 'samai'

  window._stuSetSubjectView = (mode) => {
    localStorage.setItem('studentSubjectsView', mode === 'grid' ? 'grid' : 'list')
    renderStudentSubjects(student)
  }
  window._stuSetSubjectGroup = (grp) => {
    localStorage.setItem('studentSubjectsGroup', grp === 'sasana' ? 'sasana' : 'samai')
    renderStudentSubjects(student)
  }

  const _renderCard = (cls) => {
    const ms = cls.master_subjects
    const teacher = ms?.teachers
    const meta = _subjectGroupMeta(cls, themeCfg)
    if (isGrid) {
      return `<button onclick="window._stuOpenClass(${cls.id})"
        class="min-h-[132px] border border-l-4 rounded-2xl shadow-md p-2.5 text-left cursor-pointer hover:shadow-md transition overflow-hidden"
        style="background:${meta.bg}; border-color:${meta.border}; border-left-color:${meta.color};">
        <div class="h-full flex flex-col">
          <div class="flex items-start justify-between gap-1">
            <span class="text-[9px] px-1.5 py-0.5 rounded-full font-semibold max-w-full truncate"
              style="background:${meta.badgeBg}; color:${meta.text};">${meta.short}</span>
          </div>
          <div class="mt-2 min-w-0">
            <p class="font-bold text-[12px] leading-tight line-clamp-2" style="color:${meta.text};">${ms?.subject_name ?? '—'}</p>
            <p class="text-[10px] text-gray-400 mt-0.5 font-mono truncate">${ms?.subject_code ?? ''}</p>
            <p class="text-[10px] text-gray-500 mt-1 truncate">${_roomDisplay(cls.class_name)}</p>
            ${_schedChip(cls.id)
              ? `<p class="text-[9px] text-indigo-500 mt-0.5 font-medium truncate">🕐 ${_schedChip(cls.id)}</p>`
              : `<p class="text-[9px] text-amber-500 mt-0.5 font-medium">⚠️ ยังไม่มีตารางสอน</p>`}
          </div>
          <div class="mt-auto pt-2 flex items-center gap-1.5 min-w-0">
            ${teacher?.image_url
              ? `<img src="${teacher.image_url}" class="w-5 h-5 rounded-full object-cover flex-shrink-0"/>`
              : `<div class="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-[10px] text-gray-600 font-medium flex-shrink-0">${(teacher?.full_name??'ค').charAt(0)}</div>`}
            <span class="text-[10px] text-gray-500 truncate">${teacher?.full_name ?? '—'}</span>
          </div>
        </div>
      </button>`
    }
    return `<div onclick="window._stuOpenClass(${cls.id})"
      class="border border-l-4 rounded-2xl shadow-md p-4 cursor-pointer hover:shadow-md transition"
      style="background:${meta.bg}; border-color:${meta.border}; border-left-color:${meta.color};">
      <div class="flex items-start justify-between gap-2">
        <div class="flex-1 min-w-0">
          <p class="font-bold text-sm leading-tight" style="color:${meta.text};">${ms?.subject_name ?? '—'}</p>
          <p class="text-xs text-gray-400 mt-0.5 font-mono">${ms?.subject_code ?? ''}</p>
          <p class="text-[11px] font-medium mt-1" style="color:${meta.text};">${meta.label}</p>
        </div>
        <div class="flex flex-col items-end gap-1 flex-shrink-0">
          <span class="text-[10px] px-2 py-0.5 rounded-full font-semibold"
            style="background:${meta.badgeBg}; color:${meta.text};">${meta.short}</span>
          <span class="text-[10px] text-gray-400">${ms?.credit ?? '—'} หน่วยกิต</span>
        </div>
      </div>
      ${_schedChip(cls.id)
        ? `<p class="text-[11px] text-indigo-500 font-medium mt-2">🕐 ${_schedChip(cls.id)}</p>`
        : `<p class="text-[11px] text-amber-500 font-medium mt-2">⚠️ ครูยังไม่เชื่อมตารางสอน — โปรดแจ้งครูทราบ</p>`}
      <div class="flex items-center gap-3 mt-2 pt-2 border-t border-white/60">
        <div class="flex items-center gap-1.5">
          ${teacher?.image_url
            ? `<img src="${teacher.image_url}" class="w-6 h-6 rounded-full object-cover"/>`
            : `<div class="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs text-gray-600 font-medium">${(teacher?.full_name??'ค').charAt(0)}</div>`}
          <span class="text-xs text-gray-600">${teacher?.full_name ?? '—'}</span>
        </div>
        <span class="ml-auto text-xs text-gray-400">${_roomDisplay(cls.class_name)}</span>
      </div>
    </div>`
  }

  const _renderSection = (title, icon, items) => {
    if (!items.length) return ''
    return `
      <div class="mb-5">
        <div class="flex items-center gap-2 mb-3">
          <span class="text-base">${icon}</span>
          <h3 class="font-bold text-gray-700 text-sm">${title}</h3>
          <span class="ml-1 text-[11px] font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">${items.length} วิชา</span>
        </div>
        <div class="${isGrid ? 'grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3' : 'space-y-3 sm:grid sm:grid-cols-2 sm:gap-3'}">
          ${items.map(_renderCard).join('')}
        </div>
      </div>`
  }

  setContent(`
    <div class="flex items-center justify-between gap-3 mb-3">
      <h2 class="font-bold text-gray-800">📚 รายวิชาของฉัน <span class="text-sm font-normal text-gray-400">(${classes.length} วิชา)</span></h2>
      <div class="flex items-center bg-gray-100 rounded-xl p-1 flex-shrink-0">
        <button type="button" onclick="window._stuSetSubjectView('list')"
          class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${!isGrid ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-400'}">แถบ</button>
        <button type="button" onclick="window._stuSetSubjectView('grid')"
          class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${isGrid ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-400'}">กริด</button>
      </div>
    </div>
    <div class="flex gap-2 mb-2">
      <button type="button" onclick="window._stuSetSubjectGroup('samai')"
        class="flex-1 py-2 rounded-xl text-sm font-semibold transition ${groupMode==='samai' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-500'}">📖 สามัญ (${samai.length})</button>
      <button type="button" onclick="window._stuSetSubjectGroup('sasana')"
        class="flex-1 py-2 rounded-xl text-sm font-semibold transition ${groupMode==='sasana' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-500'}">🕌 ศาสนา (${satsana.length})</button>
    </div>
    <div class="flex justify-end mb-4">
      <button id="btn-manage-subject-groups" type="button" class="text-xs text-indigo-600 font-semibold hover:text-indigo-800">🔧 จัดการกลุ่มรายวิชา</button>
    </div>
    ${groupMode === 'samai'
      ? _renderSection('วิชาสามัญ', '📖', samai)
      : _renderSection('วิชาศาสนา', '🕌', satsana)}
  `)

  document.getElementById('btn-manage-subject-groups')?.addEventListener('click', () => {
    _openSubjectGroupManager(student, classes, pendingReqByClass, _isSasanaClass)
  })
}

// ป๊อบอัพให้นักเรียนขอย้ายวิชาข้ามกลุ่มสามัญ/ศาสนาเอง — มีแท็บสลับเหมือนหน้าหลัก "รายวิชาของฉัน"
// ปุ่ม "ย้าย" โชว์เฉพาะแท็บศาสนาเท่านั้น เพราะกรณีที่เจอจริงคือวิชาที่แท้จริงเป็นสามัญ แต่ถูกจัด
// เข้ากลุ่มศาสนาไปเพราะ teachers.category เป็นคุณสมบัติของ "ครูผู้สอน" ไม่ใช่ของ "ตัววิชา" เอง
// (ครูหมวดศาสนาบางคนสอนวิชาสามัญด้วย) ฝั่งสามัญจึงไม่จำเป็นต้องมีปุ่มย้ายออก
// กดขอแล้วไม่มีผลทันที ต้องรอแอดมินตรวจสอบ+อนุมัติก่อนเสมอ
function _openSubjectGroupManager(student, classes, pendingReqByClass, isSasanaFn) {
  document.getElementById('subject-group-mgr')?.remove()
  const wrap = document.createElement('div')
  wrap.id = 'subject-group-mgr'
  wrap.className = 'fixed inset-0 z-[400] bg-white flex flex-col'

  const _row = (c, showMoveBtn) => {
    const ms = c.master_subjects
    const pending = pendingReqByClass[c.id]
    return `
    <div class="flex items-center justify-between gap-3 border border-gray-100 rounded-xl p-3">
      <p class="font-semibold text-sm text-gray-800 truncate min-w-0">${ms?.subject_name ?? '—'}</p>
      ${pending
        ? `<span class="text-[11px] font-semibold text-amber-500 whitespace-nowrap flex-shrink-0">⏳ รอตรวจสอบ</span>`
        : (showMoveBtn
          ? `<button class="sgm-move-btn text-[11px] font-semibold text-indigo-600 border border-indigo-200 rounded-lg px-2.5 py-1.5 hover:bg-indigo-50 whitespace-nowrap flex-shrink-0"
              data-class-id="${c.id}" data-requested="samai">ย้ายไป 📖 สามัญ</button>`
          : '')}
    </div>`
  }

  let activeTab = 'samai'
  const _renderList = () => {
    const filtered = classes.filter(c => (isSasanaFn(c) ? 'sasana' : 'samai') === activeTab)
    const box = wrap.querySelector('#sgm-list')
    box.innerHTML = filtered.length
      ? filtered.map(c => _row(c, activeTab === 'sasana')).join('')
      : `<p class="text-center text-gray-400 text-sm py-8">ไม่มีวิชาในกลุ่มนี้</p>`
    box.querySelectorAll('.sgm-move-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const classId = Number(btn.dataset.classId)
        const c = classes.find(x => x.id === classId)
        if (!confirm(`ขอย้ายวิชา "${c?.master_subjects?.subject_name ?? ''}" ไปกลุ่ม 📖 สามัญ?\n(ต้องรอแอดมินตรวจสอบและอนุมัติก่อนจึงจะมีผลจริง)`)) return
        btn.disabled = true; btn.textContent = 'กำลังส่ง...'
        try {
          await requestSubjectGroupChange(classId, 'samai')
          notifySubjectGroupAdmins({
            title: '🔀 มีคำขอย้ายกลุ่มวิชาใหม่',
            body: `นักเรียนขอย้ายวิชา "${c?.master_subjects?.subject_name ?? ''}" ไปกลุ่ม 📖 สามัญ — รอตรวจสอบ`,
            url: 'dashboard.html',
          }).catch(() => {})
          showToast('ส่งคำขอแล้ว รอแอดมินตรวจสอบ', 'success')
          wrap.remove()
          renderStudentSubjects(student)
        } catch (e) {
          showToast('ส่งคำขอไม่สำเร็จ: ' + (getFriendlyErrorMessage(e)), 'error')
          btn.disabled = false; btn.textContent = 'ย้ายไป 📖 สามัญ'
        }
      })
    })
  }

  wrap.innerHTML = `
    <div class="flex items-center gap-3 px-4 py-4 border-b border-gray-100 flex-shrink-0">
      <button id="sgm-back" class="text-emerald-600 font-medium text-sm">← กลับ</button>
      <h3 class="font-bold text-gray-800 flex-1">🔧 จัดการกลุ่มรายวิชา</h3>
    </div>
    <div class="px-4 pt-3 pb-2 flex-shrink-0 space-y-2">
      <p class="text-[11px] text-gray-400 leading-relaxed">บางวิชาสามัญอาจถูกจัดเข้ากลุ่มศาสนาไปเพราะครูผู้สอนอยู่หมวดศาสนา — ขอย้ายกลับได้ที่นี่ แต่จะยังไม่มีผลทันที ต้องรอแอดมินตรวจสอบและอนุมัติก่อนเสมอ</p>
      <div class="flex gap-2">
        <button id="sgm-tab-samai" class="sgm-tab flex-1 py-2 rounded-xl text-sm font-semibold transition"></button>
        <button id="sgm-tab-sasana" class="sgm-tab flex-1 py-2 rounded-xl text-sm font-semibold transition"></button>
      </div>
    </div>
    <div id="sgm-list" class="flex-1 overflow-y-auto px-4 py-3 space-y-2"></div>`
  document.body.appendChild(wrap)
  wrap.querySelector('#sgm-back').addEventListener('click', () => wrap.remove())

  const _refreshTabs = () => {
    wrap.querySelector('#sgm-tab-samai').className = `sgm-tab flex-1 py-2 rounded-xl text-sm font-semibold transition ${activeTab==='samai' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-500'}`
    wrap.querySelector('#sgm-tab-samai').textContent = `📖 สามัญ (${classes.filter(c=>!isSasanaFn(c)).length})`
    wrap.querySelector('#sgm-tab-sasana').className = `sgm-tab flex-1 py-2 rounded-xl text-sm font-semibold transition ${activeTab==='sasana' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-500'}`
    wrap.querySelector('#sgm-tab-sasana').textContent = `🕌 ศาสนา (${classes.filter(c=>isSasanaFn(c)).length})`
  }
  wrap.querySelector('#sgm-tab-samai').addEventListener('click', () => { activeTab = 'samai'; _refreshTabs(); _renderList() })
  wrap.querySelector('#sgm-tab-sasana').addEventListener('click', () => { activeTab = 'sasana'; _refreshTabs(); _renderList() })
  _refreshTabs()
  _renderList()
}

// ─── ภาระงานของฉัน (ศูนย์รวมงานที่มอบหมายจากทุกวิชา) ──────────────────────────
export async function renderStudentAllAssignments(student, group = 'samai') {
  setContent(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`)

  const all = await getMyAllAssignments(student.id).catch(() => [])

  const _isReligionA = a => {
    const sg  = a._class?.master_subjects?.subject_group ?? ''
    const cat = a._class?.master_subjects?.teachers?.category ?? ''
    return cat === 'ศาสนา' || sg === 'AGM' || sg === 'AGMVOC'
  }
  const samai  = all.filter(a => !_isReligionA(a))
  const sasana = all.filter(a => _isReligionA(a))

  const _fmtDue    = iso => !iso ? 'ไม่กำหนดส่ง' : new Date(iso).toLocaleString('th-TH', { day:'numeric', month:'short', year:'2-digit', hour:'2-digit', minute:'2-digit' })
  const _isLate    = (a, submittedAtIso) => a.due_at ? new Date(submittedAtIso).getTime() > new Date(a.due_at).getTime() : false
  const _isOverdue = a => a.due_at ? Date.now() > new Date(a.due_at).getTime() : false

  const _card = a => {
    const sub = a.mySubmission
    const late = sub ? _isLate(a, sub.submitted_at) : false
    const overdue = !sub && _isOverdue(a)
    return `<div onclick="window._stuOpenClass(${a.class_id})"
      class="bg-white rounded-2xl border ${sub ? 'border-emerald-100' : overdue ? 'border-red-200' : 'border-gray-200'} shadow-sm p-3.5 cursor-pointer hover:shadow-md transition">
      <div class="flex items-start justify-between gap-2 mb-1">
        <p class="text-[10px] font-semibold text-gray-400 truncate">${_esc(a._class?.master_subjects?.subject_name ?? '')}</p>
        ${sub
          ? `<span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full ${late ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}">${late ? '⏰ ส่งช้า' : '✅ ทำแล้ว'}</span>`
          : `<span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full ${overdue ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-gray-50 text-gray-500 border border-gray-200'}">${overdue ? 'เลยกำหนดส่ง' : 'ยังไม่ส่ง'}</span>`}
      </div>
      <p class="font-semibold text-gray-800 text-sm">${_esc(a.title)}</p>
      <p class="text-xs text-gray-400 mt-1">📅 กำหนดส่ง: ${_fmtDue(a.due_at)}</p>
      ${renderStudentImageReviews(sub)}
      ${sub?.teacher_feedback ? `<p class="text-[11px] text-indigo-600 mt-1.5">💬 ${_esc(sub.teacher_feedback)}</p>` : ''}
    </div>`
  }

  const _groupContent = list => {
    if (!list.length) return `<div class="text-center py-14 text-gray-300"><p class="text-4xl mb-2">📭</p><p class="text-sm">ไม่มีงานในกลุ่มนี้</p></div>`
    const pending = list.filter(_assignmentNeedsAction)
      .sort((x, y) => (x.due_at ? new Date(x.due_at).getTime() : Infinity) - (y.due_at ? new Date(y.due_at).getTime() : Infinity))
    const done = list.filter(a => a.mySubmission && a.mySubmission.status !== 'rejected')
      .sort((x, y) => new Date(y.mySubmission.submitted_at).getTime() - new Date(x.mySubmission.submitted_at).getTime())
    return `
      <div class="mb-5">
        <p class="text-xs font-bold text-red-500 mb-2">🔴 ค้างอยู่ (${pending.length})</p>
        ${pending.length ? `<div class="space-y-2.5">${pending.map(_card).join('')}</div>` : `<p class="text-xs text-gray-300">ไม่มีงานค้าง 🎉</p>`}
      </div>
      <div>
        <p class="text-xs font-bold text-emerald-600 mb-2">✅ ทำแล้ว (${done.length})</p>
        ${done.length ? `<div class="space-y-2.5">${done.map(_card).join('')}</div>` : `<p class="text-xs text-gray-300">ยังไม่มีงานที่ทำเสร็จ</p>`}
      </div>`
  }

  const samaiPending  = samai.filter(_assignmentNeedsAction).length
  const sasanaPending = sasana.filter(_assignmentNeedsAction).length

  setContent(`
    <div class="flex items-center justify-between gap-3 mb-4">
      <h2 class="font-bold text-gray-800">📝 ภาระงานของฉัน</h2>
    </div>
    <div class="flex gap-2 mb-4">
      <button data-grp="samai" class="stu-assign-tab flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${group === 'samai' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'}">
        📖 สามัญ ${samaiPending ? `<span class="ml-1 text-[10px] px-1.5 py-0.5 rounded-full ${group === 'samai' ? 'bg-white/25' : 'bg-red-100 text-red-600'}">${samaiPending}</span>` : ''}
      </button>
      <button data-grp="sasana" class="stu-assign-tab flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${group === 'sasana' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'}">
        🕌 ศาสนา ${sasanaPending ? `<span class="ml-1 text-[10px] px-1.5 py-0.5 rounded-full ${group === 'sasana' ? 'bg-white/25' : 'bg-red-100 text-red-600'}">${sasanaPending}</span>` : ''}
      </button>
    </div>
    <div id="stu-assign-content">${_groupContent(group === 'sasana' ? sasana : samai)}</div>
  `)

  document.querySelectorAll('.stu-assign-tab').forEach(btn => {
    btn.addEventListener('click', () => renderStudentAllAssignments(student, btn.dataset.grp))
  })
}

// ─── Subject Detail ───────────────────────────────────────────────────────────
export async function renderStudentSubjectDetail(student, classId, tab = 'todo', selectedTerm = null) {
  setContent(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`)

  const classes = await getMyEnrolledClasses(student.id, selectedTerm?.academicYear, selectedTerm?.semester).catch(()=>[])
  const cls = classes.find(c => c.id === classId)
  if (!cls) { setContent(`<p class="text-center py-10 text-gray-400">ไม่พบรายวิชา</p>`); return }

  const { getClassAnnouncements: _getClassAnn } = await import('./api.js').catch(() => ({}))
  const lifeSkillClass = isLifeSkillGroup(cls.skill_group)
  const [{ columns, scores }, attendance, requestsAll, classAnns, quizzes, assignments, syllabusItems, lifeSkillColumns] = await Promise.all([
    getMyScores(student.id, classId).catch(()=>({ columns:[], scores:[] })),
    getMyAttendance(student.id, classId).catch(()=>[]),
    getMyExamRequests(student.id).catch(()=>[]),
    _getClassAnn ? _getClassAnn(classId).catch(()=>[]) : Promise.resolve([]),
    getQuizzesForStudentClass(classId, student.id).catch(()=>[]),
    getMyClassAssignments(classId, student.id).catch(()=>[]),
    getClassSyllabus(classId).catch(()=>[]),
    lifeSkillClass
      ? getLifeSkillColumns(cls.academic_year, cls.semester, 'สามัญ').catch(() => null)
      : Promise.resolve([]),
  ])
  const centralScoreSlots = ['EH', 'EI', 'EJ']
  const cleanlinessSlot = lifeSkillColumns?.slice(0, 3).findIndex(col => col.name === 'ความสะอาด') ?? -1
  const hiddenCleanlinessSlots = lifeSkillColumns === null
    ? centralScoreSlots
    : centralScoreSlots.filter((_, index) => index === cleanlinessSlot && !lifeSkillColumns[index].show_to_students)
  const showScoreRow = col => col.assignment_name !== 'ความสะอาด' || !hiddenCleanlinessSlots.includes(col.sheet_column)
  const finalizedQuizIds = await getMyQuizFinalizations(quizzes.map(q => q.id), student.id).catch(() => new Set())
  const _cfgForWeek = window._pp5SystemCfg ?? await getSystemConfig().catch(() => ({}))
  const curWeek = _currentWeek(_cfgForWeek.semester_start)
  const currentTopic = syllabusItems.find(it => curWeek >= it.week_start && curWeek <= it.week_end)
  const requests = requestsAll.filter(r => r.classes?.id === classId)

  const scoreMap = Object.fromEntries(scores.map(s => [s.assignment_id, s]))
  const ms = cls.master_subjects
  const teacher = ms?.teachers

  const roundSettings = await getClassScoreRounding(classId).catch(() => { showToast('โหลดค่าปัดเลขร่วมไม่สำเร็จ', 'error'); return null })
  const _getVal = c => effectiveScore(columns, c, id => scoreMap[id]?.final_score ?? scoreMap[id]?.original_score, scoreMap[c.id])
  const specialCols = columns.filter(isBonus)
  const derivedCols = columns.filter(c => c.column_type === 'derived')
  const midCols  = columns.filter(c => !isFinal(c) && !isBonus(c) && !['override', 'derived'].includes(c.column_type))
  const finCols  = columns.filter(c => isFinal(c) && !isBonus(c) && !['override', 'derived'].includes(c.column_type))
  const midMax   = midCols.reduce((s,c) => s+(c.max_score||0), 0)
  const finMax   = finCols.reduce((s,c) => s+(c.max_score||0), 0)
  const midScore    = midCols.reduce((s,c) => s+_getVal(c), 0)
  const finScore    = finCols.reduce((s,c) => s+_getVal(c), 0)
  const specialScore = specialCols.reduce((s,c) => s+_getVal(c), 0)
  const derivedScore = derivedCols.reduce((s,c) => s + _getVal(c), 0)
  const derivedMax = derivedCols.reduce((s,c) => s + Number(c.max_score || 0), 0)
  const total    = midScore + finScore + derivedScore
  const gradeTotal = scoreForGrade(roundSettings, total)
  const totalMax = midMax + finMax + derivedMax
  const pct      = totalMax > 0 ? gradeTotal / totalMax * 100 : 0
  // เกณฑ์เกรดมาตรฐาน ปพ.5: คำนวณเกรดเมื่อคะแนนทุกหัวข้อที่นำไปคิดเกรดครบแล้วเท่านั้น
  const gradeCols = columns.filter(isGradeColumn)
  const scoredGradeCols = gradeCols.filter(c => {
    const sc = scoreMap[c.id]
    return c.column_type === 'derived' || (sc && (sc.final_score != null || sc.original_score != null))
  })
  const gradeComplete = gradeCols.length > 0 && scoredGradeCols.length === gradeCols.length

  const attTotal   = attendance.length
  const attPresent = attendance.filter(a => a.status === 'present').length
  const attPct     = attTotal > 0 ? Math.round(attPresent / attTotal * 100) : null

  // Grade label + color
  const _gradeLabel = (p) => {
    if (p >= 80) return { label:'ดีเยี่ยม', cls:'bg-emerald-100 text-emerald-700' }
    if (p >= 65) return { label:'ดี',       cls:'bg-blue-100 text-blue-700' }
    if (p >= 50) return { label:'พอใช้',    cls:'bg-yellow-100 text-yellow-700' }
    return              { label:'ปรับปรุง', cls:'bg-red-100 text-red-600' }
  }
  const _gradePoint = (p) => p >= 80 ? 4.0 : p >= 75 ? 3.5 : p >= 70 ? 3.0 : p >= 65 ? 2.5
    : p >= 60 ? 2.0 : p >= 55 ? 1.5 : p >= 50 ? 1.0 : 0.0
  const grade = gradeComplete && totalMax > 0
    ? { ..._gradeLabel(pct), point: _gradePoint(pct) }
    : null

  // Score table row
  const _scoreTableRow = (col) => {
    const sc = scoreMap[col.id]
    const hasScore = col.column_type === 'derived' || sc && (sc.final_score != null || sc.original_score != null)
    const val = hasScore ? _getVal(col) : null
    const pctCol = (val != null && col.max_score > 0) ? Math.round(val / col.max_score * 100) : null
    const hasRetake = sc?.retake_score != null

    return `<tr class="border-b border-gray-100 last:border-0">
      <td class="py-2.5 px-3 text-xs text-gray-700 w-full">
        ${col.assignment_name}
        ${hasRetake ? `<span class="ml-1 text-[10px] text-purple-500">(ปรับ)</span>` : ''}
      </td>
      <td class="py-2.5 px-3 text-center text-xs font-bold ${val != null ? 'text-blue-600' : 'text-gray-300'} whitespace-nowrap">
        ${val != null ? displayScore(roundSettings, roundKey(col), val, col.column_type === 'derived' ? 2 : 1) : '—'}
      </td>
      <td class="py-2.5 px-3 text-center text-xs text-gray-400 whitespace-nowrap">${col.max_score != null ? '/'+col.max_score : '<span class="text-amber-500 text-[10px]">โบนัส</span>'}</td>
      <td class="py-2.5 px-3 text-center text-xs ${val != null ? 'text-gray-500' : 'text-gray-300'} whitespace-nowrap">
        ${col.max_score != null ? (pctCol != null ? pctCol+'%' : '—%') : ''}
      </td>
    </tr>`
  }

  const _scoreTable = (cols, totalScore, maxScore, summaryBg, label) => {
    if (!cols.length) return ''
    const sumPct = maxScore > 0 ? Math.round(totalScore / maxScore * 100) : 0
    return `
    <div class="mb-4">
      <div class="flex items-center gap-2 px-4 py-2.5 border-b border-gray-100">
        <span class="text-sm">${label}</span>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="bg-gray-50 text-[10px] text-gray-400 uppercase tracking-wide">
              <th class="py-2 px-3 text-left font-semibold">ชื่องาน</th>
              <th class="py-2 px-3 text-center font-semibold">คะแนน</th>
              <th class="py-2 px-3 text-center font-semibold">เต็ม</th>
              <th class="py-2 px-3 text-center font-semibold">%</th>
            </tr>
          </thead>
          <tbody>
            ${cols.filter(showScoreRow).map(_scoreTableRow).join('')}
            <tr class="${summaryBg}">
              <td class="py-2.5 px-3 text-xs font-bold text-gray-700">รวม</td>
              <td class="py-2.5 px-3 text-center text-xs font-bold text-gray-800">${displayScore(roundSettings, cols === midCols ? 'mid_subtotal' : cols === finCols ? 'fin_subtotal' : 'bonus_subtotal', totalScore)}</td>
              <td class="py-2.5 px-3 text-center text-xs font-bold text-gray-500">/${maxScore}</td>
              <td class="py-2.5 px-3 text-center text-xs font-bold text-gray-600">${sumPct}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>`
  }

  const colorCls = _subjectColorCls(cls)

  const _subjectHeader = () => `
    <div class="${colorCls.bg} ${colorCls.border} border border-l-4 ${colorCls.accent} rounded-2xl p-4 mb-4 flex items-start gap-3">
      <div class="w-12 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-tr from-emerald-400 to-teal-400
                  flex items-center justify-center text-white text-xl font-bold border-2 border-white shadow">
        ${student.image_url
          ? `<img src="${student.image_url}" class="w-full h-full object-cover"/>`
          : (student.full_name??'น').charAt(0)}
      </div>
      <div class="flex-1 min-w-0">
        <p class="font-bold ${colorCls.text} text-sm leading-tight">${ms?.subject_name ?? '—'}</p>
        <p class="text-[11px] text-gray-400 font-mono mt-0.5">${ms?.subject_code ?? ''}</p>
        <p class="text-xs text-gray-500 mt-0.5">${student.full_name} · ${student.student_code}</p>
        <p class="text-[11px] text-gray-400 mt-0.5">${teacher?.full_name ?? '—'} · ${_roomDisplay(cls.class_name)}</p>
      </div>
      <div class="flex-shrink-0 text-right">
        <p class="text-2xl font-bold text-gray-800">${totalMax > 0 ? displayScore(roundSettings, 'total', total) : '—'}</p>
        <p class="text-[10px] text-gray-400">/${totalMax} คะแนน</p>
        ${specialScore > 0 ? `<p class="text-[10px] text-amber-500 font-medium">คะแนนพิเศษ ${specialScore.toFixed(1).replace(/\.0$/,'')} (แยก ไม่บวกยอดรวม)</p>` : ''}
        ${grade
          ? `<div class="mt-1 flex items-center justify-end gap-1.5"><span class="inline-flex items-center px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-sm font-extrabold">เกรด ${grade.point.toFixed(1)}</span><span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${grade.cls}">${grade.label}</span></div>`
          : totalMax > 0
            ? `<span class="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-600">ยังไม่สรุปเกรด (${scoredGradeCols.length}/${gradeCols.length} หัวข้อ)</span>`
            : ''}
      </div>
    </div>`

  const _requestCard = (r) => {
    const s = STATUS_BADGE[r.status] ?? STATUS_BADGE.pending
    const col = r.class_score_columns
    const when = _daysUntilLabel(r.requested_date)
    return `<div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4">
      <div class="flex items-start justify-between gap-2 mb-2">
        <div class="min-w-0">
          <p class="font-semibold text-gray-800 text-sm truncate">${r.request_type}</p>
          ${col ? `<p class="text-[11px] text-gray-400 mt-0.5">${col.assignment_name}</p>` : ''}
        </div>
        <span class="flex-shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full border ${s.cls}">${s.label}</span>
      </div>
      <div class="space-y-1 text-xs text-gray-500">
        <p>📅 ${_fmtDate(r.requested_date)}${r.requested_period_no ? ` · คาบ ${r.requested_period_no}` : ''}${when ? ` · ${when}` : ''}</p>
        ${r.reason ? `<p>💬 ${r.reason}</p>` : ''}
        ${r.teacher_comment ? `<p class="${r.status==='approved'?'text-emerald-600':'text-red-500'}">👩‍🏫 ${r.teacher_comment}</p>` : ''}
      </div>
      ${r.status === 'pending' ? `
        <button onclick="window._stuCancelRequest(${r.id}, ${classId})"
          class="mt-3 text-xs text-red-400 hover:text-red-600 font-medium">✕ ยกเลิกคำร้อง</button>` : ''}
    </div>`
  }

  const _todoContent = () => {
    const items = []

    // ── งานที่มอบหมาย (ยังไม่ส่ง) ──
    const unsubmittedAssignments = assignments.filter(_assignmentNeedsAction)
    if (unsubmittedAssignments.length > 0) {
      items.push(`
        <button onclick="window._stuOpenClassTab(${classId},'assignments')"
          class="w-full bg-white rounded-2xl border border-indigo-100 shadow-sm p-4 flex items-center gap-3 text-left hover:border-indigo-300 transition">
          <span class="text-2xl flex-shrink-0">📚</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800">งานที่ยังไม่ได้ส่ง</p>
            <p class="text-xs text-gray-400 mt-0.5">${unsubmittedAssignments.length} งาน — แตะเพื่อดู/ส่งงาน</p>
          </div>
          <span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">${unsubmittedAssignments.length}</span>
        </button>`)
    }

    // ── คำร้องที่รอดำเนินการ ──
    const pendingReqs = requests.filter(r => r.status === 'pending')
    if (pendingReqs.length > 0) {
      pendingReqs.forEach(r => {
        const col = r.class_score_columns
        const when = _daysUntilLabel(r.requested_date)
        items.push(`
          <div class="bg-white rounded-2xl border border-amber-100 shadow-sm p-4 flex items-start gap-3">
            <span class="text-2xl flex-shrink-0">⏳</span>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-gray-800">${r.request_type} — รอครูอนุมัติ</p>
              ${col ? `<p class="text-xs text-gray-500 mt-0.5">หัวข้อ: ${col.assignment_name}</p>` : ''}
              <p class="text-xs text-amber-600 mt-0.5">📅 ${_fmtDate(r.requested_date)}${r.requested_period_no ? ` · คาบ ${r.requested_period_no}` : ''}${when ? ` · ${when}` : ''}</p>
            </div>
            <span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">รอดำเนินการ</span>
          </div>`)
      })
    }

    // ── คำร้องที่อนุมัติแล้ว รอสอบ ──
    const approvedReqs = requests.filter(r => r.status === 'approved' && r.exam_attended == null)
    if (approvedReqs.length > 0) {
      approvedReqs.forEach(r => {
        const col = r.class_score_columns
        const when = _daysUntilLabel(r.requested_date)
        items.push(`
          <div class="bg-white rounded-2xl border border-emerald-100 shadow-sm p-4 flex items-start gap-3">
            <span class="text-2xl flex-shrink-0">✅</span>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-gray-800">${r.request_type} — อนุมัติแล้ว รอสอบ</p>
              ${col ? `<p class="text-xs text-gray-500 mt-0.5">หัวข้อ: ${col.assignment_name}</p>` : ''}
              <p class="text-xs text-emerald-600 mt-0.5">📅 ${_fmtDate(r.requested_date)}${r.requested_period_no ? ` · คาบ ${r.requested_period_no}` : ''}${when ? ` · ${when}` : ''}</p>
              ${r.teacher_comment ? `<p class="text-xs text-gray-400 mt-0.5">💬 ${r.teacher_comment}</p>` : ''}
            </div>
          </div>`)
      })
    }

    // ── แบบทดสอบออนไลน์ (Quiz) ──
    quizzes.forEach(q => {
      const bestScore = q.attempts
        .filter(a => a.status === 'submitted' || a.status === 'terminated_violation')
        .reduce((max, a) => Math.max(max, a.score_pct ?? 0), null)
      const lockedAttempt = q.attempts.length && q.attempts[q.attempts.length - 1].status === 'terminated_violation'
        ? q.attempts[q.attempts.length - 1] : null
      const inProgressAttempt = q.attempts.find(a => a.status === 'in_progress')
      const finishedCount = q.attempts.filter(a => a.status === 'submitted' || a.status === 'terminated_violation').length
      const makeupWindowOpen = q.status === 'closed' && q.makeupAccess
        && Date.now() >= new Date(q.makeupAccess.opened_at).getTime()
        && Date.now() <= new Date(q.makeupAccess.closes_at).getTime()
      const makeupAvailable = q.status === 'closed' && q.makeupAccess && (makeupWindowOpen || inProgressAttempt)
      const canEnter = q.status === 'started' || makeupAvailable

      let statusChip = ''
      let actionBtn = ''
      if (q.status === 'announced') {
        statusChip = `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">รอครูเริ่ม</span>`
      } else if (canEnter && finalizedQuizIds.has(q.id)) {
        statusChip = `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">✅ ยืนยันคะแนนสุดท้ายแล้ว</span>`
      } else if (canEnter && lockedAttempt) {
        statusChip = `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">🔒 ถูกล็อก — ติดต่อครูผู้สอน</span>`
      } else if (canEnter && inProgressAttempt) {
        statusChip = `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">${makeupAvailable ? 'กำลังทำสอบชดเชย' : 'กำลังทำอยู่'}</span>`
        actionBtn = `<button onclick="window._stuStartQuiz('${q.id}')" class="mt-2 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">ทำต่อ →</button>`
      } else if (canEnter && finishedCount >= q.max_attempts) {
        statusChip = `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">ทำครบจำนวนครั้งแล้ว</span>`
      } else if (canEnter) {
        statusChip = `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${makeupAvailable ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}">${makeupAvailable ? 'เปิดสอบชดเชย' : 'เปิดสอบอยู่'}</span>`
        actionBtn = `<button onclick="window._stuStartQuiz('${q.id}')" class="mt-2 px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">เข้าสอบ →</button>`
      } else if (q.status === 'closed') {
        statusChip = `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">ปิดสอบแล้ว</span>`
      }

      items.push(`
        <div class="bg-white rounded-2xl border border-indigo-100 shadow-sm p-4 flex items-start gap-3">
          <span class="text-2xl flex-shrink-0">📝</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800">${_esc(q.title)}</p>
            <p class="text-xs text-gray-400 mt-0.5">${q.num_questions} ข้อ${q.time_limit_minutes ? ` · ${q.time_limit_minutes} นาที` : ''} · ทำได้ ${finishedCount}/${q.max_attempts} ครั้ง</p>
            ${bestScore != null ? `<p class="text-xs text-indigo-600 font-bold mt-0.5">คะแนนล่าสุด: ${bestScore.toFixed(1)}%</p>` : ''}
            <div class="mt-1">${statusChip}</div>
            ${actionBtn}
          </div>
        </div>`)
    })

    // ── วันเรียนถัดไป (countdown) ──
    const sessionDates = [cls.day1_date, cls.day2_date, cls.day3_date,
                          cls.day4_date, cls.day5_date, cls.day6_date].filter(Boolean)
    const today = new Date(); today.setHours(0,0,0,0)
    const upcoming = sessionDates
      .map(d => { const dt = new Date(d); dt.setHours(0,0,0,0); return dt })
      .filter(d => d >= today)
      .sort((a,b) => a-b)

    if (upcoming.length > 0) {
      const next = upcoming[0]
      const diff = Math.round((next - today) / 86400000)
      const diffLabel = diff === 0 ? '🔴 วันนี้!' : diff === 1 ? '🟡 พรุ่งนี้' : `⏰ อีก ${diff} วัน`
      const dayName = DAY_TH[next.getDay()] ?? ''
      items.push(`
        <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 flex items-center gap-3">
          <div class="w-12 h-12 rounded-xl bg-emerald-50 flex flex-col items-center justify-center flex-shrink-0">
            <span class="text-xs text-emerald-600 font-bold">${dayName}</span>
            <span class="text-lg font-extrabold text-emerald-700 leading-tight">${next.getDate()}</span>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800">📅 วันเรียนถัดไป</p>
            <p class="text-xs text-gray-400 mt-0.5">${_fmtDate(_dateInputValue(next))}</p>
          </div>
          <span class="text-xs font-bold ${diff === 0 ? 'text-red-500' : diff === 1 ? 'text-amber-500' : 'text-emerald-600'}">${diffLabel}</span>
        </div>`)
    }

    // ── ประกาศของครูสำหรับห้องเรียนนี้ ──
    const ANN_TYPE_LABEL = {
      'general':      { label:'ประกาศ',                    icon:'📢', bg:'bg-gray-50',    border:'border-gray-200' },
      'deadline':     { label:'กำหนดส่งงาน/สอบ',           icon:'⏰', bg:'bg-red-50',     border:'border-red-200'  },
      'learning_doc': { label:'เอกสารประกอบการเรียน',       icon:'📄', bg:'bg-blue-50',    border:'border-blue-200' },
      'exercise_doc': { label:'เอกสารแบบฝึกเพิ่มเติม',     icon:'📝', bg:'bg-emerald-50', border:'border-emerald-200' },
      'exam_prep':    { label:'เอกสารแนวข้อสอบ',            icon:'📋', bg:'bg-amber-50',   border:'border-amber-200' },
    }
    const _fmtDeadline = (iso) => {
      if (!iso) return ''
      const d = new Date(iso)
      const now = new Date()
      const diffMs = d - now
      const diffMin = Math.floor(diffMs / 60000)
      const dateStr = d.toLocaleDateString('th-TH', { day:'numeric', month:'short', year:'2-digit', hour:'2-digit', minute:'2-digit' })
      if (diffMs < 0) return `<span class="text-red-500 font-bold text-xs">⛔ หมดเวลาแล้ว · ${dateStr}</span>`
      if (diffMin < 60) return `<span class="text-red-600 font-bold text-xs">🔴 อีก ${diffMin} นาที · ${dateStr}</span>`
      const diffH = Math.floor(diffMin / 60)
      if (diffH < 24) return `<span class="text-orange-500 font-semibold text-xs">🟠 อีก ${diffH} ชม. ${diffMin%60} น. · ${dateStr}</span>`
      const diffD = Math.floor(diffH / 24)
      return `<span class="text-amber-600 font-semibold text-xs">📅 อีก ${diffD} วัน · ${dateStr}</span>`
    }
    if (classAnns.length > 0) {
      // ปักหมุดขึ้นก่อน
      [...classAnns].sort((a,b) => (b.priority||0)-(a.priority||0)).forEach(a => {
        const t = ANN_TYPE_LABEL[a.ann_type] ?? ANN_TYPE_LABEL.general
        const deadlineHtml = a.ann_type === 'deadline' && a.deadline_at ? _fmtDeadline(a.deadline_at) : ''
        items.push(`
          <div class="rounded-2xl border ${t.border} ${t.bg} p-4">
            <div class="flex items-start gap-3">
              <span class="text-xl flex-shrink-0">${t.icon}</span>
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 mb-1 flex-wrap">
                  ${a.priority > 0 ? `<span class="text-[10px] font-bold text-amber-600">📌 ปักหมุด</span>` : ''}
                  <span class="text-[10px] text-gray-500">${t.label}</span>
                </div>
                <p class="text-sm font-semibold text-gray-800">${a.title ?? ''}</p>
                ${a.body ? `<p class="text-xs text-gray-500 mt-1">${a.body}</p>` : ''}
                ${deadlineHtml ? `<div class="mt-2">${deadlineHtml}</div>` : ''}
                ${a.file_url ? `<a href="${a.file_url}" target="_blank" rel="noopener"
                  class="inline-flex items-center gap-1 mt-2 text-xs text-blue-600 hover:underline font-medium">
                  📎 เปิดไฟล์แนบ →</a>` : ''}
              </div>
            </div>
          </div>`)
      })
    }

    return `
      <div class="flex items-center justify-between mb-3">
        <h2 class="font-bold text-gray-800">✅ ภารกิจ / สิ่งที่ต้องทำ</h2>
      </div>
      ${items.length ? `<div class="space-y-3">${items.join('')}</div>` : `
        <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-8 text-center text-gray-300">
          <p class="text-4xl mb-2">🎉</p>
          <p class="text-sm font-medium text-gray-500">ไม่มีรายการที่ต้องทำ</p>
          <p class="text-xs mt-1">ถ้าครูประกาศกำหนดสอบหรือแจ้งงานในรายวิชา ระบบจะแสดงพร้อมนับถอยหลังที่นี่</p>
        </div>`}`
  }

  const _scoresContent = () => `
    <div class="flex items-center justify-between mb-3">
      <h2 class="font-bold text-gray-800">📊 สรุปคะแนน</h2>
      ${totalMax > 0 ? `<span class="text-xs text-gray-400">${pct.toFixed(0)}% รวม</span>` : ''}
    </div>
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
      ${columns.length === 0
        ? `<p class="px-4 py-8 text-center text-xs text-gray-300">ยังไม่มีคะแนน</p>`
        : `<div>
            ${_scoreTable(midCols, midScore, midMax, 'bg-blue-50', '📘 กลางภาค')}
            ${_scoreTable(finCols, finScore, finMax, 'bg-purple-50', '📙 ปลายภาค')}
            ${_scoreTable(derivedCols, derivedScore, derivedMax, 'bg-indigo-50', '🔢 คะแนนสูตร')}
            ${specialCols.length ? _scoreTable(specialCols, specialCols.reduce((s,c)=>s+_getVal(c),0), 0, 'bg-amber-50', '⭐ คะแนนพิเศษ (ไม่รวมเกรด)') : ''}
          </div>`}
    </div>
    ${attTotal > 0 ? `
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <h3 class="font-semibold text-gray-700 text-sm">📅 การเข้าเรียน</h3>
        ${attPct !== null ? `<span class="text-xs text-gray-400">${attPresent}/${attTotal} คาบ · ${attPct}%</span>` : ''}
      </div>
      <div class="px-4 py-3 grid grid-cols-5 gap-1.5">
        ${attendance.map(a => `
        <div class="flex flex-col items-center gap-0.5">
          <span class="text-[9px] text-gray-400">${a.session_number}</span>
          <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
                       ${ATT_COLORS[a.status]??'bg-gray-50 text-gray-400'}">
            ${ATT_LABELS[a.status]??'?'}
          </span>
        </div>`).join('')}
      </div>
    </div>` : ''}`

  const _requestsContent = () => `
    <button onclick="window._stuOpenRequest(${classId})"
      class="w-full mb-4 py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm
             hover:bg-indigo-700 transition flex items-center justify-center gap-2">
      📝 ยื่นคำร้องสอบย้อนหลัง / ปรับคะแนน
    </button>
    <h2 class="font-bold text-gray-800 mb-3">ประวัติคำร้องในรายวิชานี้</h2>
    ${requests.length ? `<div class="space-y-3">${requests.map(_requestCard).join('')}</div>` : `
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-8 text-center text-gray-300">
        <p class="text-4xl mb-2">📭</p>
        <p class="text-sm">ยังไม่มีคำร้องในรายวิชานี้</p>
      </div>`}`

  const _assignmentFmtDue = iso => !iso ? 'ไม่กำหนดส่ง' : new Date(iso).toLocaleString('th-TH', { day:'numeric', month:'short', year:'2-digit', hour:'2-digit', minute:'2-digit' })
  const _assignmentIsLate = (a, submittedAtIso) => a.due_at ? new Date(submittedAtIso).getTime() > new Date(a.due_at).getTime() : false
  const _assignmentIsOverdue = a => a.due_at ? Date.now() > new Date(a.due_at).getTime() : false

  const _assignmentCard = (a) => {
    const sub = a.mySubmission
    const rejected = sub?.status === 'rejected'
    const late = sub ? _assignmentIsLate(a, sub.submitted_at) : false
    const overdue = !sub && _assignmentIsOverdue(a)
    return `<div class="bg-white rounded-2xl border ${rejected ? 'border-red-200' : sub ? 'border-emerald-100' : overdue ? 'border-red-100' : 'border-gray-200'} shadow-sm p-4">
      <div class="flex items-start justify-between gap-2 mb-1.5">
        <p class="font-semibold text-gray-800 text-sm">${_esc(a.title)}</p>
        ${rejected
          ? `<span class="flex-shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">❌ ถูกตีกลับ ให้แก้ไข</span>`
          : sub
          ? `<span class="flex-shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${late ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}">${late ? '⏰ ส่งช้า' : '✅ ส่งแล้ว'}</span>`
          : `<span class="flex-shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${overdue ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-gray-50 text-gray-500 border border-gray-200'}">${overdue ? 'เลยกำหนดส่ง' : 'ยังไม่ส่ง'}</span>`}
      </div>
      ${a.description ? `<p class="text-xs text-gray-500 mb-1.5">${_esc(a.description)}</p>` : ''}
      <p class="text-xs text-gray-400 mb-2">📅 กำหนดส่ง: ${_assignmentFmtDue(a.due_at)}</p>
      ${a.attachment_urls?.length ? `<div class="flex flex-wrap gap-1.5 mb-2">${a.attachment_urls.map(f => `<a href="${_esc(f.url)}" target="_blank" rel="noopener" class="text-[11px] px-2 py-1 rounded-lg bg-indigo-50 text-indigo-600">📎 ${_esc(f.name)}</a>`).join('')}</div>` : ''}
      ${sub?.file_urls?.length ? `<div class="border-t border-gray-50 pt-2 mt-1"><p class="text-[10px] text-gray-400 mb-1">ไฟล์ที่ส่ง (${new Date(sub.submitted_at).toLocaleString('th-TH',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})})</p>
        <div class="flex flex-wrap gap-1.5">${sub.file_urls.map(f => `<a href="${_esc(f.url)}" target="_blank" rel="noopener" class="text-[11px] px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700">📎 ${_esc(f.name)}</a>`).join('')}</div></div>` : ''}
      ${renderStudentImageReviews(sub)}
      ${sub?.teacher_feedback ? (rejected
        ? `<div class="bg-red-50 border border-red-100 rounded-xl p-2.5 mt-2"><p class="text-[10px] font-bold text-red-500 mb-0.5">❌ เหตุผลที่ถูกตีกลับ</p><p class="text-xs text-red-800">${_esc(sub.teacher_feedback)}</p></div>`
        : `<div class="bg-indigo-50 border border-indigo-100 rounded-xl p-2.5 mt-2"><p class="text-[10px] font-bold text-indigo-500 mb-0.5">💬 คอมเมนต์จากครู</p><p class="text-xs text-indigo-800">${_esc(sub.teacher_feedback)}</p></div>`
      ) : ''}
      <button class="stu-submit-assign-btn mt-3 w-full py-2 rounded-xl text-xs font-bold ${rejected ? 'bg-red-600 text-white hover:bg-red-700' : sub ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' : 'bg-indigo-600 text-white hover:bg-indigo-700'}" data-aid="${a.id}">${rejected ? '📤 ส่งแก้ไขใหม่' : sub ? '📤 ส่งใหม่ (แทนที่ของเดิม)' : '📤 ส่งงาน'}</button>
    </div>`
  }

  const _assignmentsContent = () => `
    <h2 class="font-bold text-gray-800 mb-3">📚 งานที่ได้รับมอบหมาย</h2>
    ${assignments.length ? `<div class="space-y-3">${assignments.map(_assignmentCard).join('')}</div>` : `
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-8 text-center text-gray-300">
        <p class="text-4xl mb-2">📭</p>
        <p class="text-sm">ยังไม่มีงานที่ได้รับมอบหมายในวิชานี้</p>
      </div>`}`

  const content = tab === 'scores'
    ? _scoresContent()
    : tab === 'requests'
      ? _requestsContent()
      : tab === 'assignments'
        ? _assignmentsContent()
        : _todoContent()

  setContent(`
    <div class="flex items-center justify-between gap-2 mb-3">
      <button onclick="window._stuBackFromSubject()" class="text-xs text-gray-400 hover:text-emerald-600 flex items-center gap-1">← ${window._stuFromTimetable ? 'ตารางเรียน' : 'รายวิชาอื่น'}</button>
      ${window._pp5TfbAccess?.student_visible ? `<button type="button" onclick="window._stuOpenTeacherFeedback(${Number(cls.id)})" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg><span>ประเมินหรือร้องเรียนวิชานี้</span></button>` : ''}
    </div>
    ${_subjectHeader()}
    ${currentTopic ? `
    <div class="bg-indigo-50 border border-indigo-100 rounded-2xl px-4 py-3 mb-4">
      <p class="text-[10px] font-bold text-indigo-500 uppercase tracking-wide">📘 สัปดาห์นี้ — สัปดาห์ที่ ${curWeek}</p>
      <p class="text-sm font-bold text-indigo-700 mt-0.5">${_esc(currentTopic.topic)}</p>
      ${currentTopic.description ? `<p class="text-xs text-indigo-400 mt-0.5">${_esc(currentTopic.description)}</p>` : ''}
    </div>` : ''}
    ${content}
  `)

  window._stuCancelRequest = async (id, targetClassId = classId) => {
    if (!confirm('ยืนยันยกเลิกคำร้องนี้?')) return
    try {
      await cancelExamRequest(id)
      showToast('ยกเลิกคำร้องแล้ว', 'success')
      window._stuOpenClassTab(targetClassId, 'requests')
    } catch (err) { showToast('ยกเลิกไม่สำเร็จ: '+(getFriendlyErrorMessage(err)), 'error') }
  }

  window._stuStartQuiz = async (quizId) => {
    try {
      // ถ้ารอบล่าสุดจบไปแล้ว (submitted/terminated) ให้พาไปหน้าสรุปผลของรอบ
      // นั้นก่อน (ประวัติ+สิทธิ์ที่เหลือ+ปุ่มทำอีกครั้ง/ยืนยันจบ) แทนที่จะ
      // สร้างรอบใหม่ทันที — กันเคสนักเรียนออกกลางคันโดยไม่ได้กดยืนยันอะไร
      const last = await getLatestQuizAttempt(quizId, student.id).catch(() => null)
      if (last && last.status !== 'in_progress') {
        window.location.href = `quiz-exam.html?attempt=${last.id}`
        return
      }
      const attempt = await rpcStartAttempt(quizId)
      window.location.href = `quiz-exam.html?attempt=${attempt.id}`
    } catch (err) {
      showToast('เข้าสอบไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
    }
  }

  document.querySelectorAll('.stu-submit-assign-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const a = assignments.find(x => x.id === parseInt(btn.dataset.aid, 10))
      if (a) _openAssignmentSubmitModal(a)
    })
  })

  function _openAssignmentSubmitModal(a) {
    document.getElementById('stu-submit-modal')?.remove()
    const m = document.createElement('div')
    m.id = 'stu-submit-modal'
    m.className = 'fixed inset-0 z-[95] flex items-center justify-center bg-black/50 p-4'
    m.innerHTML = `
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5 space-y-3 animate-fade">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-gray-800 text-sm">📤 ส่งงาน — ${_esc(a.title)}</h3>
          <button id="ss-close" class="text-gray-400 hover:text-gray-700 text-lg">✕</button>
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-500 mb-1">แนบไฟล์ (เลือกได้หลายไฟล์)</label>
          <input id="ss-files" type="file" multiple class="w-full text-xs" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-500 mb-1">หมายเหตุถึงครู (ไม่บังคับ)</label>
          <textarea id="ss-note" rows="2" class="w-full text-sm border border-gray-200 rounded-xl px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300"></textarea>
        </div>
        <button id="ss-submit" class="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700">ส่งงาน</button>
      </div>`
    document.body.appendChild(m)
    m.addEventListener('click', e => { if (e.target === m) m.remove() })
    m.querySelector('#ss-close').addEventListener('click', () => m.remove())
    m.querySelector('#ss-submit').addEventListener('click', async () => {
      const files = [...(m.querySelector('#ss-files').files ?? [])]
      if (!files.length && !a.mySubmission) { showToast('เลือกไฟล์อย่างน้อย 1 ไฟล์ก่อนส่งนะ', 'warning'); return }
      const btn = m.querySelector('#ss-submit')
      btn.disabled = true; btn.textContent = 'กำลังส่ง...'
      try {
        const uploaded = []
        for (const f of files) uploaded.push(await uploadAssignmentFile(f, `class-${classId}/student-${student.id}`))
        const fileUrls = uploaded.length ? uploaded : (a.mySubmission?.file_urls ?? [])
        await submitAssignment(a.id, student.id, fileUrls, m.querySelector('#ss-note').value.trim() || null)
        showToast('ส่งงานสำเร็จ ✅', 'success')
        m.remove()
        renderStudentSubjectDetail(student, classId, 'assignments')
      } catch (err) {
        showToast('ส่งงานไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false; btn.textContent = 'ส่งงาน'
      }
    })
  }
}

// ─── Exam Requests List ───────────────────────────────────────────────────────
export async function renderStudentRequests(student) {
  setContent(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`)

  const requests = await getMyExamRequests(student.id).catch(()=>[])

  const newBtn = `<button onclick="window._stuNav('subjects')"
    class="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm
           hover:bg-indigo-700 transition mb-4">
    + ยื่นคำร้องใหม่ (เลือกรายวิชาก่อน)
  </button>`

  if (!requests.length) {
    setContent(`
      <h2 class="font-bold text-gray-800 mb-4">📝 คำร้องของฉัน</h2>
      ${newBtn}
      <div class="text-center py-12 text-gray-300">
        <p class="text-4xl mb-3">📭</p>
        <p class="text-sm">ยังไม่มีคำร้อง</p>
      </div>`)
    return
  }

  setContent(`
    <h2 class="font-bold text-gray-800 mb-4">📝 คำร้องของฉัน <span class="text-sm font-normal text-gray-400">(${requests.length} รายการ)</span></h2>
    ${newBtn}
    <div class="space-y-3">
      ${requests.map(r => {
        const s = STATUS_BADGE[r.status] ?? STATUS_BADGE.pending
        const cls = r.classes
        const col = r.class_score_columns
        return `<div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4">
          <div class="flex items-start justify-between gap-2 mb-2">
            <div class="min-w-0">
              <p class="font-semibold text-gray-800 text-sm truncate">${cls?.master_subjects?.subject_name ?? '—'}</p>
              <p class="text-[11px] text-gray-400 font-mono">${cls?.master_subjects?.subject_code ?? ''}</p>
            </div>
            <span class="flex-shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full border ${s.cls}">${s.label}</span>
          </div>
          <div class="space-y-1 text-xs text-gray-500">
            <p>📋 ประเภท: <span class="text-gray-700 font-medium">${r.request_type}</span></p>
            ${col ? `<p>📝 หัวข้อ: <span class="text-gray-700">${col.assignment_name}</span></p>` : ''}
            <p>📅 วันที่ขอสอบ: <span class="text-gray-700">${_fmtDate(r.requested_date)}</span>
              ${r.requested_period_no ? ` คาบ ${r.requested_period_no}` : ''}</p>
            ${r.reason ? `<p>💬 เหตุผล: <span class="text-gray-600">${r.reason}</span></p>` : ''}
            ${r.teacher_comment ? `<p class="${r.status==='approved'?'text-emerald-600':'text-red-500'}">
              👩‍🏫 ครู: ${r.teacher_comment}</p>` : ''}
          </div>
          ${r.status === 'pending' ? `
          <button onclick="window._stuCancelRequest(${r.id})"
            class="mt-3 text-xs text-red-400 hover:text-red-600 font-medium">
            ✕ ยกเลิกคำร้อง
          </button>` : ''}
        </div>`
      }).join('')}
    </div>
  `)

  window._stuCancelRequest = async (id) => {
    if (!confirm('ยืนยันยกเลิกคำร้องนี้?')) return
    try {
      await cancelExamRequest(id)
      showToast('ยกเลิกคำร้องแล้ว', 'success')
      renderStudentRequests(student)
    } catch (err) { showToast('ยกเลิกไม่สำเร็จ: '+(getFriendlyErrorMessage(err)), 'error') }
  }
}

// ─── Approved discipline leave slips ─────────────────────────────────────────
export async function renderStudentLeaveRequests(student) {
  setContent(`<div class="text-center py-12 text-gray-400">กำลังโหลดข้อมูลแจ้งลา...</div>`)
  let requests
  try { requests = await getMyStudentLeaveRequests(student.id) }
  catch (err) {
    setContent(`<div class="rounded-2xl bg-white border border-red-100 p-5 text-sm text-red-600">โหลดรายการแจ้งลาไม่สำเร็จ: ${_esc(getFriendlyErrorMessage(err))}</div>`)
    return
  }

  const statusLabel = { pending: 'รอครูที่ปรึกษาตรวจ', approved: 'ครูตรวจแล้ว · บันทึกเช็คชื่อ', rejected: 'ไม่ผ่านการตรวจ', expired: 'หมดอายุ · กรุณาส่งใหม่' }
  const statusClass = { pending: 'bg-amber-50 text-amber-700 border-amber-200', approved: 'bg-emerald-50 text-emerald-700 border-emerald-200', rejected: 'bg-red-50 text-red-600 border-red-200', expired: 'bg-gray-100 text-gray-600 border-gray-200' }
  const leaveLabel = { excused: 'ก · ลากิจ', sick: 'ป · ลาป่วย' }
  const fmt = d => d ? new Date(`${d}T00:00:00`).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'

  setContent(`<div class="max-w-2xl mx-auto space-y-4">
    <section class="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5">
      <h2 class="font-bold text-gray-800 text-lg">📄 ส่งใบลา</h2>
      <div class="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-900">
        <strong>ระบบนี้ใช้ส่งใบลาที่ฝ่ายปกครองอนุมัติแล้วให้ครูที่ปรึกษาตรวจ เพื่อบันทึกสถานะเช็คชื่อเท่านั้น</strong> ไม่ใช่การลาตามระเบียบโรงเรียน นักเรียนยังต้องยื่นใบลาและขออนุมัติจากฝ่ายปกครองตามปกติ การส่งใบลาในระบบนี้ยังไม่เปลี่ยนข้อมูลเช็คชื่อจนกว่าครูที่ปรึกษาจะตรวจและยืนยัน
      </div>
      <form id="student-leave-form" class="mt-4 space-y-3">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label class="text-xs font-semibold text-gray-600">ประเภท
            <select name="leave_type" required class="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm">
              <option value="excused">ก · ลากิจ</option><option value="sick">ป · ลาป่วย</option>
            </select>
          </label>
          <label class="text-xs font-semibold text-gray-600">ตั้งแต่วันที่
            <input name="start_date" type="date" required class="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm">
          </label>
          <label class="text-xs font-semibold text-gray-600">ถึงวันที่
            <input name="end_date" type="date" required class="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm">
          </label>
        </div>
        <label class="block text-xs font-semibold text-gray-600">รายละเอียดเพิ่มเติม <span class="font-normal text-gray-400">(ไม่บังคับ)</span>
          <textarea name="reason" rows="2" maxlength="500" class="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm" placeholder="ระบุข้อมูลเพิ่มเติมถึงครูที่ปรึกษา"></textarea>
        </label>
        <label class="block text-xs font-semibold text-gray-600">ใบลาที่ฝ่ายปกครองอนุมัติแล้ว <span class="text-red-500">*</span>
          <input name="proof" type="file" required accept="image/jpeg,image/png,application/pdf" class="mt-1 block w-full rounded-xl border border-gray-200 bg-gray-50 p-2 text-xs">
          <span class="mt-1 block text-[11px] font-normal text-gray-400">JPG, PNG หรือ PDF ขนาดไม่เกิน 5 MB · หากคำขอยังไม่ถูกตรวจภายใน 7 วัน จะหมดอายุและลบไฟล์ ส่วนคำขอที่ยืนยันแล้วจะลบไฟล์หลังพ้นวันลาตามกำหนด</span>
        </label>
        <button type="submit" class="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white hover:bg-indigo-700">ส่งใบลา</button>
      </form>
    </section>
    <section class="space-y-3">
      <h3 class="font-bold text-gray-800">ประวัติการแจ้งลา</h3>
      ${requests.length ? requests.map(r => `<article class="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <div class="flex items-start justify-between gap-3">
          <div><p class="font-bold text-gray-800">${leaveLabel[r.leave_type] ?? 'ลา'}</p><p class="mt-1 text-xs text-gray-500">${fmt(r.start_date)}${r.end_date !== r.start_date ? ` – ${fmt(r.end_date)}` : ''}</p></div>
          <span class="rounded-full border px-2.5 py-1 text-[11px] font-semibold ${statusClass[r.status] ?? ''}">${statusLabel[r.status] ?? r.status}</span>
        </div>
        ${r.reason ? `<p class="mt-2 whitespace-pre-wrap text-xs text-gray-600">${_esc(r.reason)}</p>` : ''}
        ${r.teacher_comment ? `<p class="mt-2 rounded-lg bg-gray-50 p-2 text-xs text-gray-600">หมายเหตุครู: ${_esc(r.teacher_comment)}</p>` : ''}
        <div class="mt-3 flex items-center justify-between gap-2">
          <button type="button" class="student-leave-proof text-xs font-semibold text-indigo-600 hover:text-indigo-800" data-proof-path="${_esc(r.proof_path ?? '')}" ${!r.proof_path ? 'disabled' : ''}>${r.proof_path ? 'เปิดใบลาที่แนบ' : 'ไฟล์หลักฐานถูกลบแล้ว'}</button>
          ${r.status === 'approved' ? `<span class="text-[11px] text-emerald-700">บันทึกสถานะเช็คชื่อแล้ว ${Number(r.attendance_rows_count) || 0} รายการ</span>` : ''}
        </div>
      </article>`).join('') : `<div class="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-sm text-gray-400">ยังไม่มีรายการแจ้งลา</div>`}
    </section>
  </div>`)

  const form = document.getElementById('student-leave-form')
  form?.addEventListener('submit', async event => {
    event.preventDefault()
    const fd = new FormData(form)
    const submit = form.querySelector('[type="submit"]')
    const startDate = String(fd.get('start_date') ?? '')
    const endDate = String(fd.get('end_date') ?? '')
    if (startDate > endDate) { showToast('วันที่สิ้นสุดต้องไม่ก่อนวันที่เริ่มลา', 'warning'); return }
    submit.disabled = true; submit.textContent = 'กำลังส่ง...'
    try {
      await submitStudentLeaveRequest(student, {
        leaveType: fd.get('leave_type'), startDate, endDate,
        reason: fd.get('reason'), file: fd.get('proof'),
      })
      showToast('ส่งใบลาให้ครูที่ปรึกษาตรวจแล้ว', 'success')
      await renderStudentLeaveRequests(student)
    } catch (err) {
      showToast(`ส่งใบลาไม่สำเร็จ: ${getFriendlyErrorMessage(err)}`, 'error')
      submit.disabled = false; submit.textContent = 'ส่งใบลา'
    }
  })
  document.querySelectorAll('.student-leave-proof').forEach(button => button.addEventListener('click', async () => {
    try {
      await openStudentLeaveProofPreview(button.dataset.proofPath)
    } catch (err) { showToast(`เปิดหลักฐานไม่สำเร็จ: ${getFriendlyErrorMessage(err)}`, 'error') }
  }))
}

// ─── Exam Request Form ────────────────────────────────────────────────────────
export async function renderExamRequestForm(student, classId) {
  setContent(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`)

  const [classes, missedCount] = await Promise.all([
    getMyEnrolledClasses(student.id).catch(()=>[]),
    getMissedExamCount(student.id).catch(()=>0),
  ])
  const cls = classes.find(c => c.id === classId)
  if (!cls) { setContent(`<p class="text-center py-10 text-gray-400">ไม่พบรายวิชา</p>`); return }

  // บล็อกถ้าผิดนัด ≥ 2 ครั้ง
  if (missedCount >= 2) {
    setContent(`
      <button onclick="window._stuOpenClassTab(${classId},'requests')" class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← กลับ</button>
      <div class="bg-white rounded-2xl border border-red-100 shadow-sm p-6 text-center">
        <p class="text-4xl mb-3">🚫</p>
        <p class="font-bold text-red-700 text-base mb-2">ไม่สามารถยื่นคำร้องได้</p>
        <p class="text-sm text-gray-500">เนื่องจากผิดนัดสอบครบ <b class="text-red-600">2 ครั้ง</b> แล้ว</p>
        <p class="text-xs text-gray-400 mt-2">กรุณาติดต่อครูผู้สอนโดยตรง</p>
      </div>`)
    return
  }

  // แสดง warning ถ้าผิดนัด 1 ครั้งแล้ว
  const missedWarning = missedCount === 1
    ? `<div class="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 text-xs text-amber-700 font-medium">
         ⚠️ คุณผิดนัดสอบมาแล้ว 1 ครั้ง — หากผิดนัดอีก 1 ครั้ง จะไม่สามารถยื่นคำร้องได้อีก
       </div>`
    : ''

  const ms = cls.master_subjects
  const teacherId = ms?.teacher_id
  const teacher = ms?.teachers
  const teacherName = teacherId ? (teacher?.full_name ?? 'ครูผู้สอน') : 'ครูผู้สอน'
  const teacherInitial = String(teacherName || 'ค').trim().charAt(0).toUpperCase() || 'ค'
  const studentRoom = student?.main_room || student?.religion_room || cls.class_name || '—'
  let scheduleLoadError = null

  const [columnsRaw, schedule, periods] = await Promise.all([
    getScoreColumnsForClass(classId).catch(()=>[]),
    teacherId
      ? getTeacherFullSchedule(teacherId, classId).catch(err => {
          scheduleLoadError = err
          return []
        })
      : Promise.resolve([]),
    getSchoolPeriods().catch(()=>[]),
  ])
  // คอลัมน์ override (ปรับคะแนน) เป็น helper ภายในของครู ไม่ให้นักเรียนเห็น
  const columns = columnsRaw.filter(c => c.column_type !== 'override')

  // Build schedule lookup: { 'day_period': entry }, including multi-period spans.
  const schedMap = {}
  for (const row of schedule) {
    schedMap[`${row.day_of_week}_${row.period_no}`] = row
    const span = row.span_periods ?? 1
    for (let i = 1; i < span; i++) {
      schedMap[`${row.day_of_week}_${row.period_no + i}`] = { ...row, _secondary: true }
    }
  }

  const hasSchedule = schedule.length > 0
  if (!hasSchedule) {
    setContent(`
      <button onclick="window._stuOpenClassTab(${classId}, 'requests')"
        class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← กลับคำร้อง</button>

      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-5">
        <h2 class="font-bold text-gray-800 mb-1">📝 ยื่นคำร้อง</h2>
        <p class="text-xs text-gray-400 mb-5">${ms?.subject_name ?? ''} · ${_roomDisplay(cls.class_name)}</p>

        <div class="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-center">
          <p class="text-3xl mb-2">📅</p>
          <p class="text-sm font-bold text-amber-800">ยังไม่สามารถยื่นคำร้องได้</p>
          <p class="mt-2 text-xs leading-relaxed text-amber-700">
            ${!teacherId
              ? 'รายวิชานี้ยังไม่ได้ผูกข้อมูลครูผู้สอนในระบบ จึงยังไม่สามารถเปิดตารางครูได้'
              : scheduleLoadError
                ? `ระบบอ่านตารางครูไม่สำเร็จ: ${scheduleLoadError.message ?? scheduleLoadError}`
                : 'ครูผู้สอนยังไม่ได้สร้างตารางสอนในระบบ จึงยังไม่สามารถเลือกคาบว่างสำหรับขอสอบได้'}
          </p>
          <p class="mt-2 text-xs text-amber-600">
            ${!teacherId ? 'กรุณาติดต่อผู้ดูแลให้ตรวจการผูกครูประจำรายวิชา' : 'กรุณาติดต่อครูผู้สอนหรือผู้ดูแลระบบ'}
          </p>
        </div>
      </div>
    `)
    return
  }

  const INPUT = 'w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300 bg-white'
  const SELECT = INPUT + ' cursor-pointer'

  // Persistent state for selected period (will be set via JS after render)
  let _selectedPeriod = null
  let _selectedWeekOffset = 0

  const SCHEDULE_COLOR_PRESETS = [
    { bg:'bg-emerald-100', text:'text-emerald-800' },
    { bg:'bg-indigo-100',  text:'text-indigo-800' },
    { bg:'bg-amber-100',   text:'text-amber-800' },
    { bg:'bg-rose-100',    text:'text-rose-800' },
    { bg:'bg-cyan-100',    text:'text-cyan-800' },
    { bg:'bg-violet-100',  text:'text-violet-800' },
    { bg:'bg-lime-100',    text:'text-lime-800' },
    { bg:'bg-orange-100',  text:'text-orange-800' },
    { bg:'bg-pink-100',    text:'text-pink-800' },
    { bg:'bg-teal-100',    text:'text-teal-800' },
    { bg:'bg-green-100',   text:'text-green-800' },
  ]
  const _scheduleColorKey = (subjectName, className, fallbackId = null) => {
    const subj = String(subjectName ?? '').trim()
    const room = String(className ?? '').trim()
    if (subj && room) return `${subj} — ${room}`
    if (subj) return subj
    return fallbackId != null ? String(fallbackId) : ''
  }
  const _colorForIndex = (idx) => {
    const preset = SCHEDULE_COLOR_PRESETS[idx % SCHEDULE_COLOR_PRESETS.length]
    return `${preset.bg} ${preset.text}`
  }
  let savedScheduleColors = {}
  try { savedScheduleColors = JSON.parse(localStorage.getItem(`scheduleColors_${teacherId ?? 'x'}`) ?? '{}') } catch {}
  const scheduleColorMap = {}
  let autoColorIdx = 0
  schedule.forEach(entry => {
    const key = _scheduleColorKey(entry.subject_name, entry.class_name, entry.subject_id)
    if (!key || scheduleColorMap[key] != null) return
    const savedIdx = savedScheduleColors[key] ?? savedScheduleColors[entry.subject_id] ?? savedScheduleColors[entry.subject_name]
    const parsedIdx = Number(savedIdx)
    scheduleColorMap[key] = Number.isFinite(parsedIdx) ? parsedIdx : autoColorIdx++
  })

  // Build full teacher schedule grid (Sun–Fri), where empty cells are free.
  const _buildScheduleGrid = (weekOffset = 0) => {
    const workDays = [0, 1, 2, 3, 4, 5]
    const dayNames = { 0:'อาทิตย์', 1:'จันทร์', 2:'อังคาร', 3:'พุธ', 4:'พฤหัส', 5:'ศุกร์' }
    const dayColors = { 0:'bg-red-50', 1:'bg-yellow-50', 2:'bg-pink-50', 3:'bg-green-50', 4:'bg-orange-50', 5:'bg-purple-50' }
    const weekDates = _getWeekDates(weekOffset)
    const today = new Date()
    today.setHours(0,0,0,0)

    const headerCells = workDays.map(d => {
      const date = weekDates[d]
      return `<th class="border border-gray-100 px-3 py-2.5 text-center font-semibold text-gray-700 ${dayColors[d]}">
        <p class="text-sm font-bold text-gray-700">${dayNames[d]}</p>
        <p class="text-xs text-gray-400">${date.getDate()}/${date.getMonth()+1}</p>
      </th>`
    }).join('')

    const rows = periods.map(p => {
      const start = p.start_time?.slice(0,5) ?? ''
      const end = p.end_time?.slice(0,5) ?? ''
      const cells = workDays.map(d => {
        const key = `${d}_${p.period_no}`
        const slot = schedMap[key]
        if (slot?._secondary) return ''
        const date = weekDates[d]
        const isPast = date < today
        if (!slot) {
          return `<td class="border border-gray-100 p-0" style="height:1px">
            <button type="button"
              data-period="${p.period_no}" data-day="${d}" data-week-offset="${weekOffset}"
              ${isPast ? 'disabled aria-disabled="true"' : ''}
              class="sched-period-btn group w-full h-full min-h-[52px] flex items-center justify-center
                     ${isPast
                       ? 'bg-gray-50 text-gray-300 cursor-not-allowed'
                       : 'bg-white hover:bg-indigo-50/30 transition-colors cursor-pointer text-indigo-300'}">
              <span class="${isPast ? 'opacity-100 text-[10px]' : 'opacity-0 group-hover:opacity-100 text-2xl'} transition">${isPast ? 'ล็อก' : '＋'}</span>
            </button>
          </td>`
        }
        const span = slot.span_periods ?? 1
        const colorKey = _scheduleColorKey(slot.subject_name, slot.class_name, slot.subject_id)
        const colorIdx = scheduleColorMap[colorKey] ?? 0
        const colorCls = _colorForIndex(colorIdx)
        return `<td class="border border-gray-100 p-0" style="height:1px" ${span > 1 ? `rowspan="${span}"` : ''}>
          <div class="w-full h-full ${colorCls} flex flex-col justify-center items-center
                      gap-0.5 px-2 py-2 text-center" style="min-height:52px">
            <p class="font-bold leading-tight text-xs break-words">${slot.subject_name ?? 'ไม่ว่าง'}</p>
            ${slot.class_name ? `<p class="text-[10px] opacity-80 leading-tight">${_roomDisplay(slot.class_name)}</p>` : ''}
            ${slot.teacher_name ? `<p class="text-[9px] opacity-55 leading-tight">${slot.teacher_name}</p>` : ''}
            ${span > 1 ? `<p class="text-[9px] opacity-40 mt-0.5">${span} คาบ</p>` : ''}
          </div>
        </td>`
      }).join('')
      return `<tr>
        <td class="border border-gray-100 px-3 py-2 text-center bg-gray-50 sticky left-0 z-10">
          <p class="font-bold text-gray-700">คาบ ${p.period_no}</p>
          <p class="text-[10px] text-gray-400">${start}–${end}</p>
        </td>
        ${cells}
      </tr>`
    }).join('')

    return `
    <div class="overflow-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
      <table class="w-full min-w-[760px] border-collapse text-xs">
        <thead>
          <tr class="bg-gray-50">
            <th class="border border-gray-100 px-3 py-2.5 text-center bg-gray-50 text-gray-500 sticky left-0 z-20 w-24 font-medium">คาบ / เวลา</th>
            ${headerCells}
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`
  }

  const _weekOptionLabel = (offset) => {
    const dates = _getWeekDates(offset)
    const prefix = offset === 0 ? 'สัปดาห์นี้' : offset === 1 ? 'สัปดาห์หน้า' : `อีก ${offset} สัปดาห์`
    return `${prefix} (${_fmtDateTH(dates[0])} - ${_fmtDateTH(dates[5])})`
  }

  setContent(`
    <button onclick="window._stuOpenClass(${classId})" class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← กลับรายวิชา</button>

    <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-5">
      <h2 class="font-bold text-gray-800 mb-1">📝 ยื่นคำร้อง</h2>
      <p class="text-xs text-gray-400 mb-3">${ms?.subject_name ?? ''} · ${_roomDisplay(cls.class_name)}</p>
      ${missedWarning}

      ${hasSchedule ? `
      <div id="schedule-first-gate" class="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
        <p class="text-sm font-bold text-emerald-800">เลือกคาบว่างของครูก่อน</p>
        <p class="mt-1 text-xs text-emerald-600">ระบบจะเปิดตารางสอนให้เลือกวันและคาบ แล้วค่อยกรอกข้อมูลคำร้องต่อ</p>
      </div>` : ''}

      <form id="req-form" class="space-y-4 ${hasSchedule ? 'hidden' : ''}">
        <!-- ประเภทคำร้อง -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">ประเภทคำร้อง <span class="text-red-400">*</span></label>
          <div class="grid grid-cols-2 gap-2">
            <label class="req-type-opt flex items-center gap-2 border-2 border-gray-200 rounded-xl px-3 py-3 cursor-pointer has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50 transition">
              <input type="radio" name="req_type" value="สอบย้อนหลัง" class="accent-indigo-500" required />
              <span class="text-sm font-medium text-gray-700">สอบย้อนหลัง</span>
            </label>
            <label class="req-type-opt flex items-center gap-2 border-2 border-gray-200 rounded-xl px-3 py-3 cursor-pointer has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50 transition">
              <input type="radio" name="req_type" value="สอบปรับคะแนน" class="accent-indigo-500" />
              <span class="text-sm font-medium text-gray-700">สอบปรับคะแนน</span>
            </label>
          </div>
        </div>

        <!-- หัวข้อคะแนน -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">หัวข้อคะแนนที่ต้องการสอบ <span class="text-red-400">*</span></label>
          <select id="req-col" class="${SELECT}" required>
            <option value="">— เลือกหัวข้อ —</option>
            ${columns.map(c => `<option value="${c.id}">${c.assignment_name} (${c.assignment_type} · เต็ม ${c.max_score})</option>`).join('')}
          </select>
        </div>

        <!-- Schedule grid / manual date -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">วันและคาบที่ขอสอบ <span class="text-red-400">*</span></label>
          ${hasSchedule ? `
          <button type="button" id="open-schedule-modal"
            class="w-full border-2 border-emerald-200 rounded-xl px-4 py-3 text-left bg-emerald-50 hover:bg-emerald-100 transition">
            <p class="text-sm font-semibold text-emerald-700">ดูตารางครูและเลือกคาบว่าง</p>
            <p id="schedule-picker-label" class="text-xs text-emerald-500 mt-0.5">แตะเพื่อเปิดตารางสอนของครูในสัปดาห์นี้</p>
          </button>
          <div id="period-summary" class="hidden mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
            <p class="text-sm font-semibold text-emerald-700">✅ เลือกแล้ว: <span id="period-summary-text"></span></p>
          </div>
          <input type="hidden" id="req-date" />
          <input type="hidden" id="req-period-hidden" />
          ` : `
          <!-- No schedule data: show manual inputs -->
          <div class="space-y-3">
            <div>
              <label class="block text-xs text-gray-500 mb-1">วันที่ขอสอบ</label>
              <input type="date" id="req-date" class="${INPUT}"
                min="${_dateInputValue(new Date())}" required />
            </div>
            <div>
              <label class="block text-xs text-gray-500 mb-1">คาบที่ขอสอบ</label>
              <select id="req-period-sel" class="${SELECT}" required>
                <option value="">— เลือกคาบ —</option>
                ${periods.map(p => `<option value="${p.period_no}">คาบ ${p.period_no} (${p.start_time.slice(0,5)}–${p.end_time.slice(0,5)})</option>`).join('')}
              </select>
            </div>
          </div>
          `}
        </div>

        <!-- เหตุผล (แสดงเมื่อสอบย้อนหลัง) -->
        <div id="req-reason-wrap" class="hidden">
          <label class="block text-sm font-medium text-gray-700 mb-1.5">เหตุผลที่ขาดสอบ <span class="text-red-400">*</span></label>
          <textarea id="req-reason" rows="3" class="${INPUT} resize-none"
            placeholder="ระบุเหตุผลที่ขาดสอบ..."></textarea>
        </div>

        <button type="submit" id="req-submit"
          class="w-full py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm
                 hover:bg-emerald-700 transition disabled:opacity-50 disabled:cursor-not-allowed">
          ยื่นคำร้อง
        </button>
      </form>
    </div>
    ${hasSchedule ? `
      <div id="teacher-schedule-modal" class="hidden fixed inset-0 z-[120] bg-black/50 p-4 items-center justify-center">
        <div class="w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl p-5">
          <div class="flex items-start justify-between gap-3 mb-4">
            <div class="flex items-start gap-3 min-w-0">
              <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center overflow-hidden flex-shrink-0 font-bold shadow-sm">
                ${teacher?.image_url
                  ? `<img src="${teacher.image_url}" class="w-full h-full object-cover" alt="รูปครูผู้สอน"/>`
                  : `<span>${teacherInitial}</span>`}
              </div>
              <div class="min-w-0">
                <h3 class="font-bold text-gray-800">เลือกคาบว่างของครู</h3>
                <p class="text-xs text-gray-500 mt-0.5 truncate">${teacherName} · ${ms?.subject_name ?? ''}</p>
                <p class="text-[11px] text-gray-400 mt-0.5 truncate">นักเรียน ${student?.full_name ?? '—'} · รหัส ${student?.student_code ?? '—'} · ห้อง ${studentRoom}</p>
              </div>
            </div>
            <button type="button" id="close-schedule-modal"
              class="w-9 h-9 rounded-full bg-gray-50 text-gray-400 hover:bg-gray-100 hover:text-gray-600">×</button>
          </div>
          <div class="mb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <p class="text-[11px] text-emerald-600 font-medium">กรุณาเลือกคาบว่างก่อนกรอกคำร้อง · ช่องว่างที่ไม่ถูกล็อกเลือกได้</p>
            <select id="schedule-week-select"
              class="border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-200">
              ${[0,1,2,3,4].map(offset => `<option value="${offset}">${_weekOptionLabel(offset)}</option>`).join('')}
            </select>
          </div>
          <div id="schedule-grid-wrap">${_buildScheduleGrid(0)}</div>
          <p class="text-[11px] text-gray-400 mt-3">ระบบจะนำวันของสัปดาห์ที่เลือกและคาบที่เลือกไปเติมในคำร้องให้อัตโนมัติ</p>
        </div>
      </div>` : ''}
  `)

  // Show/hide reason field based on type
  document.querySelectorAll('input[name="req_type"]').forEach(radio => {
    radio.addEventListener('change', () => {
      const wrap = document.getElementById('req-reason-wrap')
      const show = radio.value === 'สอบย้อนหลัง'
      wrap.classList.toggle('hidden', !show)
      document.getElementById('req-reason')?.toggleAttribute('required', show)
    })
  })

  // Schedule grid: period cell click handlers
  if (hasSchedule) {
    const modal = document.getElementById('teacher-schedule-modal')
    document.getElementById('open-schedule-modal')?.addEventListener('click', () => {
      modal?.classList.remove('hidden')
      modal?.classList.add('flex')
    })
    document.getElementById('close-schedule-modal')?.addEventListener('click', () => {
      if (!_selectedPeriod) {
        window._stuOpenClassTab?.(classId, 'requests')
        return
      }
      modal?.classList.add('hidden')
      modal?.classList.remove('flex')
    })
    modal?.addEventListener('click', e => {
      if (e.target === modal && _selectedPeriod) {
        modal.classList.add('hidden')
        modal.classList.remove('flex')
      }
    })

    const bindScheduleButtons = () => {
      document.querySelectorAll('.sched-period-btn:not([disabled])').forEach(btn => {
        btn.addEventListener('click', () => {
          const periodNo   = parseInt(btn.dataset.period)
          const dayOfWeek  = parseInt(btn.dataset.day)
          const weekOffset = parseInt(btn.dataset.weekOffset ?? _selectedWeekOffset)
          const weekDates  = _getWeekDates(weekOffset)
          const date       = weekDates[dayOfWeek]
          _selectedPeriod = { period_no: periodNo, day_of_week: dayOfWeek, date, week_offset: weekOffset }

          // Fill hidden inputs
          document.getElementById('req-date').value          = _localDateValue(date)
          document.getElementById('req-period-hidden').value = periodNo

          // Show summary
          const summary = document.getElementById('period-summary')
          const summaryText = document.getElementById('period-summary-text')
          summary?.classList.remove('hidden')
          if (summaryText) summaryText.textContent = `คาบ ${periodNo} วัน${DAY_TH[dayOfWeek]??''} ${_fmtDateTH(date)}`
          const pickerLabel = document.getElementById('schedule-picker-label')
          if (pickerLabel) pickerLabel.textContent = `เลือกคาบ ${periodNo} วัน${DAY_TH[dayOfWeek]??''} ${_fmtDateTH(date)} แล้ว`
          document.getElementById('schedule-first-gate')?.classList.add('hidden')
          document.getElementById('req-form')?.classList.remove('hidden')

          // Highlight selected cell, remove from others
          document.querySelectorAll('.sched-period-btn').forEach(b => {
            b.classList.toggle('ring-2',   b === btn)
            b.classList.toggle('ring-emerald-500', b === btn)
            b.classList.toggle('bg-emerald-200',   b === btn)
          })
          modal?.classList.add('hidden')
          modal?.classList.remove('flex')
        })
      })
    }

    bindScheduleButtons()
    document.getElementById('schedule-week-select')?.addEventListener('change', e => {
      _selectedWeekOffset = parseInt(e.target.value || '0')
      const wrap = document.getElementById('schedule-grid-wrap')
      if (wrap) wrap.innerHTML = _buildScheduleGrid(_selectedWeekOffset)
      bindScheduleButtons()
    })
    setTimeout(() => {
      modal?.classList.remove('hidden')
      modal?.classList.add('flex')
    }, 80)
  }

  // Submit
  document.getElementById('req-form').addEventListener('submit', async e => {
    e.preventDefault()
    const btn    = document.getElementById('req-submit')
    const type   = document.querySelector('input[name="req_type"]:checked')?.value
    const colId  = document.getElementById('req-col').value
    const reason = document.getElementById('req-reason')?.value.trim() || null

    // Get date + period from either hidden fields (schedule mode) or manual inputs
    const dateVal  = document.getElementById('req-date')?.value
    const periodVal = hasSchedule
      ? document.getElementById('req-period-hidden')?.value
      : document.getElementById('req-period-sel')?.value

    if (!type || !colId || !dateVal || !periodVal) {
      showToast('กรุณากรอกข้อมูลให้ครบ', 'warning')
      if (hasSchedule && !periodVal) {
        showToast('กรุณาเลือกคาบว่างจากตารางครู', 'warning')
        const modal = document.getElementById('teacher-schedule-modal')
        modal?.classList.remove('hidden')
        modal?.classList.add('flex')
      }
      return
    }
    if (type === 'สอบย้อนหลัง' && !reason) { showToast('กรุณาระบุเหตุผล','warning'); return }

    btn.disabled = true; btn.textContent = 'กำลังยื่น...'
    try {
      await submitExamRequest({
        student_id: student.id,
        class_id: classId,
        assignment_id: parseInt(colId),
        request_type: type,
        requested_date: dateVal,
        requested_period_no: parseInt(periodVal),
        reason: type === 'สอบย้อนหลัง' ? reason : null,
        status: 'pending',
      })
      showToast('ยื่นคำร้องสำเร็จ ✅', 'success')
      window._stuOpenClassTab(classId, 'requests')
    } catch (err) {
      showToast('ยื่นไม่สำเร็จ: '+(getFriendlyErrorMessage(err)), 'error')
    } finally { btn.disabled = false; btn.textContent = 'ยื่นคำร้อง' }
  })
}

// ─── Profile ──────────────────────────────────────────────────────────────────
export async function renderStudentProfile(student, onLogout, navigationToken) {
  const profileThemes = {
    mint: { name: 'มิ้นต์', bg: '#ecfdf5', border: '#a7f3d0', ink: '#065f46', accent: '#10b981' },
    rose: { name: 'ชมพู', bg: '#fff1f2', border: '#fecdd3', ink: '#9f1239', accent: '#e11d48' },
    ocean: { name: 'ฟ้า', bg: '#eff6ff', border: '#bfdbfe', ink: '#1e40af', accent: '#3b82f6' },
    violet: { name: 'ม่วง', bg: '#f5f3ff', border: '#ddd6fe', ink: '#5b21b6', accent: '#8b5cf6' },
    amber: { name: 'ส้ม', bg: '#fffbeb', border: '#fde68a', ink: '#92400e', accent: '#f59e0b' },
    slate: { name: 'เทา', bg: '#f8fafc', border: '#cbd5e1', ink: '#334155', accent: '#64748b' },
  }
  let profilePreferences = getCachedMyStudentProfilePreferences(student?.profile_id)
  let profilePreferencesMutated = false
  let selectedProfileTheme = profileThemes[profilePreferences?.theme_color] ? profilePreferences.theme_color : 'mint'
  let profileImagePath = profilePreferences?.profile_image_path || null
  let profileImageUrl = student.image_url || null
  const profilePreferencesRequest = isMyStudentProfilePreferencesCacheFresh(student?.profile_id)
    ? Promise.resolve(null)
    : getMyStudentProfilePreferences().catch(() => null)
  const equipmentRequest = (async () => {
    if (!student?.can_scan_prayer) return null
    try {
      const { data, error } = await supabase.rpc('prayer_equipment_access')
      const enabled = !error && data?.can_borrow === true
      if (!enabled) return { enabled: false }
      const { data: loans, error: loansError } = await supabase.rpc('prayer_equipment_my_loans')
      const activeLoan = !loansError && (loans || []).find(loan => ['borrowed', 'return_pending'].includes(loan.status))
      return {
        enabled: true,
        action: activeLoan?.status === 'borrowed' ? 'คืนเครื่องสแกนละหมาด' : activeLoan?.status === 'return_pending' ? 'ติดตามการคืนเครื่องสแกนละหมาด' : 'ยืมคืนเครื่องสแกนละหมาด',
        description: activeLoan?.status === 'borrowed' ? 'ถ่ายรูปอุปกรณ์เพื่อส่งคืนเครื่องสแกน' : activeLoan?.status === 'return_pending' ? 'ส่งหลักฐานแล้ว รอผู้ดูแลยืนยันรับคืน' : 'สำหรับนักเรียนที่ได้รับสิทธิ์สแกนเท่านั้น',
      }
    } catch { return { enabled: false } }
  })()
  const profilePhotoMarkup = id => profileImageUrl
    ? `<img id="${id}" src="${_htmlEsc(profileImageUrl)}" alt="รูปโปรไฟล์ของฉัน" class="h-full w-full object-cover"/>`
    : `<span id="${id}" style="background:${profileThemes[selectedProfileTheme].accent}" class="flex h-full w-full items-center justify-center select-none text-3xl font-bold text-white">${_htmlEsc((student.full_name ?? 'น').charAt(0))}</span>`
  const _contactLinks = () => `
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
        <div class="px-5 py-3 border-b border-gray-50">
          <p class="text-sm font-semibold text-gray-700">💬 ติดต่อแอดมิน</p>
        </div>
        <div class="p-4 grid grid-cols-2 gap-3">
          <button id="btn-stu-contact-admin" type="button"
            class="flex flex-col items-center justify-center gap-1.5 py-4 rounded-xl border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/50 transition">
            <span class="text-2xl">📞</span>
            <span class="text-xs font-semibold text-gray-700">ติดต่อผู้ดูแล</span>
          </button>
          <button id="btn-stu-pw-reset" type="button"
            class="flex flex-col items-center justify-center gap-1.5 py-4 rounded-xl border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/50 transition">
            <span class="text-2xl">🔑</span>
            <span class="text-xs font-semibold text-gray-700">รีเซ็ทรหัสผ่าน</span>
          </button>
        </div>
      </div>`

  setContent(`
    <h2 class="font-bold text-gray-800 mb-4">👤 โปรไฟล์ของฉัน</h2>
    <div id="stu-profile-card" style="background:${profileThemes[selectedProfileTheme].bg};border-color:${profileThemes[selectedProfileTheme].border};color:${profileThemes[selectedProfileTheme].ink}" class="rounded-2xl border shadow-md p-4 mb-4 flex flex-col gap-4 relative overflow-hidden min-h-[15rem]">
      <div class="flex w-full items-center gap-4">
        <!-- Specular vertical frame with 3D shadow and sheen -->
        <div class="relative w-[84px] h-[112px] sm:w-24 sm:h-32 rounded-2xl overflow-hidden flex-shrink-0 bg-gradient-to-b from-gray-100 to-gray-200 border-2 border-white shadow-[0_8px_16px_rgba(0,0,0,0.12),inset_0_1px_2px_rgba(255,255,255,0.7)] flex items-center justify-center">
          <div class="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/35 pointer-events-none z-10"></div>
          <div class="absolute inset-0 border border-black/5 rounded-2xl pointer-events-none z-20"></div>
          ${profilePhotoMarkup('stu-profile-photo')}
        </div>
        <div class="flex-1 min-w-0">
          <p class="font-bold text-gray-800 text-lg sm:text-xl leading-snug break-words">${student.full_name}</p>
          <p class="text-sm text-gray-400 mt-1">รหัส ${student.student_code}</p>
          <p class="text-sm text-gray-500 mt-0.5">ห้อง ${student.main_room ?? '—'}</p>
          ${student.religion_room ? `<p class="text-sm text-gray-500 mt-0.5">ห้องศาสนา ${student.religion_room}</p>` : ''}
        </div>
      </div>
      <div class="flex justify-end border-t border-black/5 pt-3">
        <button id="btn-stu-edit-profile" type="button" class="rounded-xl border border-black/10 bg-white/80 px-4 py-2.5 text-sm font-semibold transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-300">✏️ แก้ไขโปรไฟล์</button>
      </div>
      <div class="grid w-full grid-cols-4 gap-2 border-t border-gray-100 pt-4">
        <button id="btn-show-my-qr" class="flex min-h-16 w-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl border border-emerald-100 bg-emerald-50 px-1 py-2 text-emerald-600 shadow-sm transition hover:bg-emerald-100 active:scale-95" title="แสดง QR Code ของฉัน">
          <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 3h6v6H3V3zm2 2v2h2V5H5z"/>
            <path d="M15 3h6v6h-6V3zm2 2v2h2V5h-2z"/>
            <path d="M3 15h6v6H3v-6zm2 2v2h2v-2H5z"/>
            <path d="M10 3h2v2h-2V3zm0 4h2v2h-2V7zm3 0h2v2h-2V7zm0-4h2v2h-2V3zm5 8h2v2h-2v-2zm-3 2h2v2h-2v-2zm3 3h2v2h-2v-2zm-3 3h2v2h-2v-2zm-3-3h2v2h-2v-2zm-3 3h2v2h-2v-2zm6-3h2v2h-2v-2zm3-3h2v2h-2v-2z"/>
          </svg>
          <span class="text-center text-[9px] font-semibold leading-tight sm:text-[11px]">QR Code</span>
        </button>
        <button id="btn-show-my-leave" class="flex min-h-16 w-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl border border-amber-100 bg-amber-50 px-1 py-2 text-amber-600 shadow-sm transition hover:bg-amber-100 active:scale-95" title="ใบอนุญาตออกนอกห้อง" aria-label="ใบอนุญาตออกนอกห้อง">
          <span class="text-xl leading-none" aria-hidden="true">🚪</span>
          <span class="text-center text-[9px] font-semibold leading-tight sm:text-[11px]">ออกนอกห้อง</span>
        </button>
        <button id="btn-stu-leave-request" class="flex min-h-16 w-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl border border-indigo-100 bg-indigo-50 px-1 py-2 text-indigo-600 shadow-sm transition hover:bg-indigo-100 active:scale-95" title="ส่งใบลาที่ฝ่ายปกครองอนุมัติแล้วให้ครูที่ปรึกษาตรวจเพื่อบันทึกเช็คชื่อ" aria-label="ส่งใบลาให้ครูที่ปรึกษาตรวจ">
          <span class="text-xl leading-none" aria-hidden="true">📄</span>
          <span class="text-center text-[9px] font-semibold leading-tight sm:text-[11px]">ส่งใบลา</span>
        </button>
        <button id="btn-request-qr-card" class="flex min-h-16 w-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl border border-pink-100 bg-pink-50 px-1 py-2 text-pink-600 shadow-sm transition hover:bg-pink-100 active:scale-95" title="แจ้งขอทำบัตร QR Code">
          <span class="text-xl leading-none" aria-hidden="true">🎫</span>
          <span class="text-center text-[9px] font-semibold leading-tight sm:text-[11px]">ขอบัตร QR</span>
        </button>
      </div>
      <button id="btn-stu-face-enrollment" type="button" class="flex w-full items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-left text-indigo-950 shadow-sm transition hover:bg-indigo-100 active:scale-[0.99]">
        <span class="flex min-w-0 items-center gap-3"><span class="text-2xl" aria-hidden="true">🧑‍🦱</span><span><span class="block text-sm font-bold">ลงทะเบียน / จัดการใบหน้า</span><span class="mt-0.5 block text-xs text-indigo-800">ใช้ยืนยันการเข้าร่วมละหมาด · ภาพจากกล้องไม่ถูกบันทึก</span></span></span><span class="text-xl" aria-hidden="true">›</span>
      </button>
      <div id="stu-prayer-equipment-slot"></div>
      <button id="btn-stu-attendance-checkin" type="button"
        class="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.99]">
        <span class="text-lg" aria-hidden="true">📷</span>
        <span>เปิดกล้องเช็กชื่อ / เช็กอิน</span>
      </button>
    </div>

    <div id="stu-profile-edit-modal" class="fixed inset-0 z-[9999] hidden items-center justify-center bg-slate-950/55 p-4" role="presentation" aria-hidden="true">
      <section role="dialog" aria-modal="true" aria-labelledby="stu-profile-edit-title" class="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
        <div class="mb-4 flex items-start justify-between gap-3">
          <div>
            <h3 id="stu-profile-edit-title" class="text-lg font-bold text-gray-900">แก้ไขโปรไฟล์</h3>
            <p class="mt-1 text-xs text-gray-500">รูปและธีมนี้แสดงเฉพาะในโปรไฟล์ของคุณ</p>
          </div>
          <button id="btn-close-stu-profile-edit" type="button" aria-label="ปิดหน้าต่างแก้ไขโปรไฟล์" class="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-xl text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-400">&times;</button>
        </div>
        <div class="flex items-center gap-4 border-b border-gray-100 pb-4">
          <div class="h-24 w-[72px] flex-shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-sm">${profilePhotoMarkup('stu-edit-profile-photo')}</div>
          <div class="min-w-0">
            <p class="break-words font-bold text-gray-900">${_htmlEsc(student.full_name || '')}</p>
            <p class="mt-1 text-sm text-gray-500">รหัส ${_htmlEsc(student.student_code || '—')}</p>
            <input id="stu-profile-photo-input" type="file" accept="image/jpeg,image/png,image/webp" class="hidden" aria-label="เลือกรูปโปรไฟล์ JPG, PNG หรือ WebP ขนาดไม่เกิน 5 MB" />
            <button id="stu-profile-photo-button" type="button" class="mt-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-300">เปลี่ยนรูปโปรไฟล์</button>
            <p class="mt-1 text-[11px] text-gray-500">JPG, PNG หรือ WebP · ไม่เกิน 5 MB</p>
          </div>
        </div>
        <div class="pt-4">
          <h4 class="mb-3 text-sm font-bold text-gray-800">เลือกธีมสีโปรไฟล์</h4>
          <div class="grid grid-cols-3 gap-2.5" role="group" aria-label="เลือกธีมสีโปรไฟล์">
            ${Object.entries(profileThemes).map(([key, theme]) => `
              <button type="button" data-profile-theme="${key}" aria-pressed="${selectedProfileTheme === key}" aria-label="ธีม${theme.name}" style="border-color:${selectedProfileTheme === key ? theme.accent : '#e5e7eb'}" class="relative min-w-0 rounded-xl border-2 bg-white p-2 text-left transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-400">
                <span class="block rounded-lg border p-2" style="background:${theme.bg};border-color:${theme.border}">
                  <span class="block h-5 rounded-md" style="background:${theme.accent}"></span>
                  <span class="mt-1.5 block h-2.5 rounded-md" style="background:${theme.ink}"></span>
                </span>
                <span class="mt-1.5 block truncate text-xs font-semibold text-gray-800">${theme.name}</span>
                <span data-theme-check class="${selectedProfileTheme === key ? '' : 'hidden'} absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold text-white" style="background:${theme.accent}" aria-hidden="true">✓</span>
              </button>`).join('')}
          </div>
        </div>
        <button id="btn-done-stu-profile-edit" type="button" class="mt-5 min-h-11 w-full rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">เสร็จสิ้น</button>
      </section>
    </div>

    <button type="button" id="btn-stu-my-certificates-profile" class="relative overflow-hidden bg-gradient-to-r from-amber-500 to-yellow-500 rounded-2xl border border-amber-400 shadow-md p-4 sm:p-5 mb-4 text-white flex items-center justify-between gap-4 hover:opacity-95 active:scale-[0.98] transition-all w-full text-left">
      <div class="absolute -right-6 -bottom-6 text-7xl opacity-10 select-none">🎖️</div>
      <div class="min-w-0 z-10">
        <h4 class="font-bold text-xs sm:text-sm">🎖️ เกียรติบัตรของฉัน</h4>
        <p class="text-[10px] text-amber-50 mt-0.5">เกียรติบัตรทั้งหมดที่นักเรียนได้รับ</p>
      </div>
      <span class="relative z-10 px-3 py-1.5 bg-white text-amber-700 font-bold text-[10px] rounded-xl shadow flex-shrink-0">
        📄 เปิดดู
      </span>
    </button>

    ${_contactLinks()}

    <button id="stu-logout-btn"
      class="w-full py-3.5 rounded-2xl bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-bold text-sm
             shadow-md shadow-red-200/60 transition flex items-center justify-center gap-2">
      🚪 ออกจากระบบ
    </button>

    <p class="text-center text-[10px] text-gray-300 mt-4 leading-relaxed">
      พัฒนาโดย <span class="text-gray-400 font-medium">KruHambalWaji</span><br/>
      ปพ.5 ออนไลน์ © 2026 v${APP_VERSION}
    </p>
  `, navigationToken)

  const profileEditModal = document.getElementById('stu-profile-edit-modal')
  const profileIsCurrent = () => navigationToken === undefined || navigationToken === window._pp5StudentNavigationToken
  const updateProfilePreferencesView = () => {
    if (!profileIsCurrent()) return
    const card = document.getElementById('stu-profile-card')
    if (!card) return
    const theme = profileThemes[selectedProfileTheme]
    card.style.background = theme.bg
    card.style.borderColor = theme.border
    card.style.color = theme.ink
    for (const photoId of ['stu-profile-photo', 'stu-edit-profile-photo']) {
      const photo = document.getElementById(photoId)
      if (!photo) continue
      if (profileImageUrl) photo.outerHTML = profilePhotoMarkup(photoId)
      else if (photo.tagName === 'SPAN') photo.style.background = theme.accent
    }
    profileEditModal?.querySelectorAll('[data-profile-theme]').forEach(option => {
      const selected = option.dataset.profileTheme === selectedProfileTheme
      option.setAttribute('aria-pressed', String(selected))
      option.style.borderColor = selected ? theme.accent : '#e5e7eb'
      const check = option.querySelector('[data-theme-check]')
      check?.classList.toggle('hidden', !selected)
      if (selected && check) check.style.background = theme.accent
    })
  }
  if (profileImagePath) {
    getCachedMyStudentProfileImage(student?.profile_id, profileImagePath).then(cachedUrl => {
      if (!cachedUrl || !profileIsCurrent() || profileImagePath !== profilePreferences?.profile_image_path) return
      profileImageUrl = cachedUrl
      updateProfilePreferencesView()
    }).catch(() => {})
  }
  profilePreferencesRequest.then(async latest => {
    if (!latest || profilePreferencesMutated || !profileIsCurrent()) return
    profilePreferences = latest
    selectedProfileTheme = profileThemes[latest.theme_color] ? latest.theme_color : 'mint'
    profileImagePath = latest.profile_image_path || null
    profileImageUrl = latest.profile_image_url || student.image_url || null
    if (profileImagePath) {
      const cachedUrl = await getCachedMyStudentProfileImage(student?.profile_id, profileImagePath).catch(() => null)
      if (cachedUrl && profileIsCurrent()) {
        profileImageUrl = cachedUrl
      } else if (latest.profile_image_url) {
        fetch(latest.profile_image_url).then(response => response.ok ? response.blob() : null).then(blob => {
          if (!blob || !profileIsCurrent() || profilePreferencesMutated || profileImagePath !== latest.profile_image_path) return
          cacheMyStudentProfileImage(student?.profile_id, latest.profile_image_path, blob).catch(() => {})
        }).catch(() => {})
      }
    }
    updateProfilePreferencesView()
  }).catch(() => {})
  equipmentRequest.then(result => {
    if (!result?.enabled || !profileIsCurrent()) return
    const slot = document.getElementById('stu-prayer-equipment-slot')
    if (!slot) return
    slot.innerHTML = `<button id="btn-stu-prayer-equipment" type="button" class="flex w-full items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-left text-emerald-900 shadow-sm transition hover:bg-emerald-100 active:scale-[0.99]"><span class="flex min-w-0 items-center gap-3"><span class="text-2xl" aria-hidden="true">📦</span><span><span class="block text-sm font-bold">${result.action}</span><span class="mt-0.5 block text-xs text-emerald-800">${result.description}</span></span></span><span class="text-xl" aria-hidden="true">›</span></button>`
    slot.querySelector('#btn-stu-prayer-equipment')?.addEventListener('click', () => window._stuNav?.('prayer_equipment'))
  }).catch(() => {})

  document.getElementById('btn-stu-my-certificates-profile')?.addEventListener('click', () => openMyCertificatesModal(student))
  document.getElementById('btn-stu-face-enrollment')?.addEventListener('click', async event => {
    const button = event.currentTarget
    button.disabled = true
    try {
      const { openPrayerFaceEnrollmentFlow } = await import('./prayer-face-enrollment-flow.js')
      await openPrayerFaceEnrollmentFlow(student, { source: 'student_profile' })
    } catch (error) {
      showToast(error.message || 'เปิดหน้าลงทะเบียนใบหน้าไม่สำเร็จ', 'error')
    } finally { if (profileIsCurrent()) button.disabled = false }
  })
  const openProfileEditButton = document.getElementById('btn-stu-edit-profile')
  const closeProfileEditor = () => {
    profileEditModal?.classList.add('hidden')
    profileEditModal?.classList.remove('flex')
    profileEditModal?.setAttribute('aria-hidden', 'true')
    openProfileEditButton?.focus()
  }
  openProfileEditButton?.addEventListener('click', () => {
    profileEditModal?.classList.remove('hidden')
    profileEditModal?.classList.add('flex')
    profileEditModal?.setAttribute('aria-hidden', 'false')
    document.getElementById('btn-close-stu-profile-edit')?.focus()
  })
  document.getElementById('btn-close-stu-profile-edit')?.addEventListener('click', closeProfileEditor)
  document.getElementById('btn-done-stu-profile-edit')?.addEventListener('click', closeProfileEditor)
  profileEditModal?.addEventListener('click', event => { if (event.target === profileEditModal) closeProfileEditor() })
  profileEditModal?.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeProfileEditor()
  })
  document.getElementById('stu-profile-photo-button')?.addEventListener('click', () => document.getElementById('stu-profile-photo-input')?.click())
  document.getElementById('stu-profile-photo-input')?.addEventListener('change', async event => {
    const file = event.currentTarget.files?.[0]
    if (!file) return
    const button = document.getElementById('stu-profile-photo-button')
    const oldPath = profileImagePath
    button.disabled = true
    button.textContent = 'กำลังบันทึกรูป…'
    try {
      const newPath = await uploadMyStudentProfileImage(file)
      try {
        await saveMyStudentProfilePreferences({ profileImagePath: newPath })
      } catch (error) {
        await deleteMyStudentProfileImage(newPath).catch(() => {})
        throw error
      }
      profileImagePath = newPath
      profileImageUrl = URL.createObjectURL(file)
      cacheMyStudentProfileImage(student?.profile_id, newPath, file).catch(() => {})
      profilePreferencesMutated = true
      for (const photoId of ['stu-profile-photo', 'stu-edit-profile-photo']) {
        const currentPhoto = document.getElementById(photoId)
        if (currentPhoto) currentPhoto.outerHTML = profilePhotoMarkup(photoId)
      }
      if (oldPath && oldPath !== newPath) await deleteMyStudentProfileImage(oldPath).catch(() => {})
      showToast('เปลี่ยนรูปโปรไฟล์แล้ว', 'success')
    } catch (error) {
      showToast(`เปลี่ยนรูปไม่สำเร็จ: ${getFriendlyErrorMessage(error)}`, 'error')
    } finally {
      button.disabled = false
      button.textContent = 'เปลี่ยนรูปโปรไฟล์'
      event.currentTarget.value = ''
    }
  })
  document.querySelectorAll('[data-profile-theme]').forEach(button => button.addEventListener('click', async () => {
    const nextTheme = button.dataset.profileTheme
    if (!profileThemes[nextTheme] || nextTheme === selectedProfileTheme) return
    const previousTheme = selectedProfileTheme
    button.disabled = true
    try {
      await saveMyStudentProfilePreferences({ themeColor: nextTheme })
      profilePreferencesMutated = true
      selectedProfileTheme = nextTheme
      const card = document.getElementById('stu-profile-card')
      card.style.background = profileThemes[nextTheme].bg
      card.style.borderColor = profileThemes[nextTheme].border
      card.style.color = profileThemes[nextTheme].ink
      for (const photoId of ['stu-profile-photo', 'stu-edit-profile-photo']) {
        const photo = document.getElementById(photoId)
        if (photo?.tagName === 'SPAN') photo.style.background = profileThemes[nextTheme].accent
      }
      profileEditModal?.querySelectorAll('[data-profile-theme]').forEach(option => {
        const selected = option.dataset.profileTheme === nextTheme
        option.setAttribute('aria-pressed', String(selected))
        option.style.borderColor = selected ? profileThemes[nextTheme].accent : '#e5e7eb'
        const check = option.querySelector('[data-theme-check]')
        check?.classList.toggle('hidden', !selected)
        if (selected && check) check.style.background = profileThemes[nextTheme].accent
      })
      showToast(`เปลี่ยนธีมเป็น${profileThemes[nextTheme].name}แล้ว`, 'success')
    } catch (error) {
      selectedProfileTheme = previousTheme
      showToast(`บันทึกสีไม่สำเร็จ: ${getFriendlyErrorMessage(error)}`, 'error')
    } finally {
      button.disabled = false
    }
  }))
  document.getElementById('btn-stu-attendance-checkin')?.addEventListener('click', () => openStudentAttendanceQrScanner(student))
  document.getElementById('btn-stu-leave-request')?.addEventListener('click', () => renderStudentLeaveRequests(student))
  document.getElementById('btn-stu-contact-admin')?.addEventListener('click', () => {
    window._openFeedbackWidget?.()
  })
  document.getElementById('btn-stu-pw-reset')?.addEventListener('click', () => {
    _openPasswordResetChoiceModal()
  })

  // ป๊อบอัพให้เลือก: เปลี่ยนรหัสผ่านด้วยตนเอง หรือส่งคำขอให้ครูที่ปรึกษาตรวจสอบ
  function _openPasswordResetChoiceModal() {
    document.getElementById('pw-choice-modal')?.remove()
    const m = document.createElement('div')
    m.id = 'pw-choice-modal'
    m.className = 'fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50'
    m.innerHTML = `
      <div class="bg-white rounded-3xl shadow-2xl w-full max-w-xs p-6 text-center space-y-4 animate-fade">
        <div class="text-4xl">🔑</div>
        <p class="font-bold text-gray-800">ต้องการเปลี่ยนรหัสผ่านแบบไหน?</p>
        <div class="space-y-2.5">
          <button id="pwc-self" class="w-full py-3 rounded-2xl border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/50 transition text-sm font-semibold text-gray-700">
            ✏️ เปลี่ยนด้วยตนเอง
          </button>
          <button id="pwc-admin" class="w-full py-3 rounded-2xl text-white text-sm font-semibold transition"
            style="background:linear-gradient(135deg,#db2777,#9d174d);">
            📨 ส่งคำขอให้ครูที่ปรึกษา
          </button>
        </div>
        <button id="pwc-cancel" class="text-xs text-gray-400 hover:text-gray-600">ยกเลิก</button>
      </div>`
    document.body.appendChild(m)
    m.addEventListener('click', e => { if (e.target === m) m.remove() })
    m.querySelector('#pwc-cancel').addEventListener('click', () => m.remove())
    m.querySelector('#pwc-self').addEventListener('click', () => { m.remove(); _openSelfChangePasswordModal() })
    m.querySelector('#pwc-admin').addEventListener('click', () => { m.remove(); _openPasswordResetRequestModal(student) })
  }

  function _openPasswordResetRequestModal(ownStudent) {
    document.getElementById('stu-password-reset-request-modal')?.remove()
    const modal = document.createElement('div')
    modal.id = 'stu-password-reset-request-modal'
    modal.className = 'fixed inset-0 z-[500] overflow-y-auto bg-white sm:flex sm:items-center sm:justify-center sm:bg-black/60 sm:p-4'
    modal.innerHTML = `
      <div class="mx-auto flex min-h-[100dvh] w-full max-w-xl flex-col sm:min-h-0 sm:max-h-[92dvh] sm:rounded-3xl sm:bg-white sm:shadow-2xl">
        <header class="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div><h3 class="font-bold text-gray-800">🔑 ขอรีเซ็ตรหัสผ่าน</h3><p class="mt-1 text-xs text-gray-500">ครูที่ปรึกษาต้องตรวจสอบนักเรียนต่อหน้าก่อนยืนยัน</p></div>
          <button type="button" data-request-close class="rounded-full px-3 py-2 text-2xl leading-none text-gray-400">×</button>
        </header>
        <div class="flex-1 space-y-4 overflow-y-auto p-5">
          <div class="grid grid-cols-2 gap-2">
            <button type="button" data-request-kind="self" class="rounded-xl border px-3 py-3 text-sm font-semibold">🙋 ขอให้ฉันเอง</button>
            <button type="button" data-request-kind="friend" class="rounded-xl border px-3 py-3 text-sm font-semibold">📣 แจ้งรีเซ็ตให้เพื่อน</button>
          </div>
          <div class="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-800" data-request-warning></div>
          <label class="block text-sm font-semibold text-gray-600">รหัสนักเรียน</label>
          <div class="flex gap-2"><input data-request-code class="min-w-0 flex-1 rounded-xl border border-gray-300 px-4 py-3 text-base" inputmode="numeric" autocomplete="off"><button type="button" data-request-search class="rounded-xl border border-indigo-200 px-4 text-sm font-semibold text-indigo-700">ค้นหา</button></div>
          <div data-request-preview class="hidden rounded-2xl border border-gray-200 bg-gray-50 p-4"></div>
          <div data-request-result class="hidden rounded-xl px-4 py-3 text-sm leading-relaxed"></div>
        </div>
        <footer class="border-t border-gray-100 p-5"><button type="button" data-request-submit class="w-full rounded-2xl bg-pink-600 py-3.5 font-bold text-white shadow">ส่งคำขอให้ครูที่ปรึกษา</button></footer>
      </div>`
    document.body.appendChild(modal)

    let requestKind = 'self'
    let targetStudent = ownStudent
    const codeInput = modal.querySelector('[data-request-code]')
    const preview = modal.querySelector('[data-request-preview]')
    const warning = modal.querySelector('[data-request-warning]')
    const result = modal.querySelector('[data-request-result]')
    const submit = modal.querySelector('[data-request-submit]')
    const renderPreview = () => {
      const target = targetStudent
      if (!target) { preview.classList.add('hidden'); preview.innerHTML = ''; return }
      const photo = target.image_url || target.photo_url
      preview.classList.remove('hidden')
      preview.innerHTML = `<div class="flex items-center gap-3">${photo ? `<img src="${_esc(photo)}" alt="" class="h-16 w-14 rounded-xl border border-gray-200 object-cover">` : `<div class="grid h-16 w-14 place-items-center rounded-xl bg-indigo-50 font-bold text-indigo-600">${_esc((target.full_name || '?').charAt(0))}</div>`}<div><p class="font-bold text-gray-800">${_esc(target.full_name || '')}</p><p class="text-sm text-gray-500">${_esc(target.student_code || '')} · ${_esc(target.main_room || target.religion_room || '—')}</p></div></div>`
    }
    const setKind = kind => {
      requestKind = kind
      modal.querySelectorAll('[data-request-kind]').forEach(button => {
        const selected = button.dataset.requestKind === kind
        button.className = `rounded-xl border px-3 py-3 text-sm font-semibold ${selected ? 'border-indigo-300 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-500'}`
      })
      if (kind === 'self') {
        targetStudent = ownStudent
        codeInput.value = ownStudent.student_code || ''
        codeInput.readOnly = true
        warning.textContent = 'ครูจะรีเซ็ตรหัสของคุณหลังตรวจสอบตัวตนต่อหน้า และจะแจ้งรหัสชั่วคราวให้คุณโดยตรง'
        modal.querySelector('[data-request-search]').classList.add('hidden')
      } else {
        targetStudent = null
        codeInput.value = ''
        codeInput.readOnly = false
        warning.textContent = 'คุณต้องพาเพื่อนเจ้าของบัญชีมาพบครูที่ปรึกษาด้วยตนเอง ครูจะยืนยันความยินยอมก่อนรีเซ็ต และจะบอกรหัสใหม่กับเพื่อนโดยตรง'
        modal.querySelector('[data-request-search]').classList.remove('hidden')
      }
      result.classList.add('hidden')
      renderPreview()
    }
    modal.querySelectorAll('[data-request-kind]').forEach(button => button.addEventListener('click', () => setKind(button.dataset.requestKind)))
    modal.querySelector('[data-request-close]').addEventListener('click', () => modal.remove())
    modal.querySelector('[data-request-search]').addEventListener('click', async () => {
      const code = codeInput.value.trim()
      if (!code) { showToast('กรุณากรอกรหัสนักเรียนของเพื่อน', 'warning'); return }
      try {
        targetStudent = await findStudentByCode(code)
        if (!targetStudent) throw new Error('ไม่พบนักเรียนรหัสนี้')
        renderPreview()
      } catch (error) { showToast(getFriendlyErrorMessage(error) || 'ค้นหานักเรียนไม่สำเร็จ', 'error') }
    })
    submit.addEventListener('click', async () => {
      if (!targetStudent || codeInput.value.trim() !== String(targetStudent.student_code)) {
        showToast(requestKind === 'friend' ? 'กรุณาค้นหาเพื่อนก่อนส่งคำขอ' : 'ตรวจสอบรหัสนักเรียนไม่สำเร็จ', 'warning')
        return
      }
      submit.disabled = true
      submit.textContent = 'กำลังส่งคำขอ...'
      try {
        await submitStudentPasswordResetRequest(codeInput.value, requestKind)
        result.className = 'rounded-xl bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-emerald-800'
        result.textContent = requestKind === 'friend'
          ? 'ส่งคำขอแล้ว กรุณาพาเพื่อนเจ้าของบัญชีมาพบครูที่ปรึกษาเพื่อยืนยันตัวตนและความยินยอม'
          : 'ส่งคำขอแล้ว กรุณามาพบครูที่ปรึกษาเพื่อยืนยันตัวตนและรับรหัสชั่วคราว'
        result.classList.remove('hidden')
        submit.textContent = 'ส่งคำขอแล้ว'
      } catch (error) {
        showToast(`ส่งคำขอไม่สำเร็จ: ${getFriendlyErrorMessage(error)}`, 'error')
        submit.disabled = false
        submit.textContent = 'ส่งคำขอให้ครูที่ปรึกษา'
      }
    })
    setKind('self')
  }

  // ป๊อบอัพเปลี่ยนรหัสผ่านด้วยตนเอง (ย้ายมาจากการ์ดที่เคยฝังอยู่ในหน้าโปรไฟล์)
  function _openSelfChangePasswordModal() {
    document.getElementById('self-pw-modal')?.remove()
    const m = document.createElement('div')
    m.id = 'self-pw-modal'
    m.className = 'fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50'
    m.innerHTML = `
      <div class="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6 space-y-4 animate-fade">
        <h3 class="font-bold text-gray-700 text-sm flex items-center gap-1.5">🔒 เปลี่ยนรหัสผ่าน</h3>
        <div class="space-y-3">
          <div>
            <label class="block text-xs font-semibold text-gray-400 mb-1">รหัสผ่านใหม่ (อย่างน้อย 6 ตัว)</label>
            <input id="stu-new-pw" type="password" placeholder="รหัสผ่านใหม่"
              class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 transition" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-400 mb-1">ยืนยันรหัสผ่านใหม่</label>
            <input id="stu-new-pw-confirm" type="password" placeholder="พิมพ์ยืนยันอีกครั้ง"
              class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 transition" />
          </div>
          <button id="btn-stu-save-pw"
            class="w-full py-2.5 rounded-xl bg-gray-700 hover:bg-gray-800 active:bg-gray-900 text-white font-semibold text-sm transition">
            บันทึกรหัสผ่านใหม่
          </button>
          <div id="stu-pw-msg" class="hidden text-xs text-center py-2.5 rounded-xl"></div>
        </div>
        <button id="self-pw-close" class="w-full text-xs text-gray-400 hover:text-gray-600">ปิด</button>
      </div>`
    document.body.appendChild(m)
    m.addEventListener('click', e => { if (e.target === m) m.remove() })
    m.querySelector('#self-pw-close').addEventListener('click', () => m.remove())

    m.querySelector('#btn-stu-save-pw').addEventListener('click', async () => {
      const btn = m.querySelector('#btn-stu-save-pw')
      const pw  = m.querySelector('#stu-new-pw').value
      const pw2 = m.querySelector('#stu-new-pw-confirm').value
      const msgEl = m.querySelector('#stu-pw-msg')

      const _showMsg = (text, isError) => {
        msgEl.className = `text-xs text-center py-2.5 rounded-xl ${isError ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-700'}`
        msgEl.textContent = text
        msgEl.classList.remove('hidden')
      }

      if (!pw || pw.length < 6) {
        _showMsg('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร', true)
        return
      }
      if (pw !== pw2) {
        _showMsg('รหัสผ่านทั้งสองช่องไม่ตรงกัน', true)
        return
      }

      btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
      msgEl.classList.add('hidden')

      try {
        const { error } = await supabase.auth.updateUser({ password: pw })
        if (error) throw error
        _showMsg('เปลี่ยนรหัสผ่านสำเร็จแล้ว ✅', false)
        m.querySelector('#stu-new-pw').value = ''
        m.querySelector('#stu-new-pw-confirm').value = ''
      } catch (err) {
        _showMsg('ไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), true)
      } finally {
        btn.disabled = false; btn.textContent = 'บันทึกรหัสผ่านใหม่'
      }
    })
  }

  document.getElementById('stu-logout-btn')?.addEventListener('click', () => {
    document.getElementById('stu-logout-confirm')?.remove()
    const modal = document.createElement('div')
    modal.id = 'stu-logout-confirm'
    modal.className = 'fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm p-6'
    modal.innerHTML = `
      <div class="bg-white rounded-3xl shadow-2xl w-full max-w-xs p-6 text-center">
        <div class="text-4xl mb-3">🚪</div>
        <h3 class="font-bold text-gray-800 text-base mb-1">ออกจากระบบ?</h3>
        <p class="text-xs text-gray-400 mb-6">คุณต้องการออกจากระบบใช่ไหมครับ</p>
        <div class="flex gap-3">
          <button id="stu-logout-cancel"
            class="flex-1 py-3 rounded-2xl border-2 border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition">
            ยกเลิก
          </button>
          <button id="stu-logout-confirm-btn"
            class="flex-1 py-3 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-bold text-sm shadow-md shadow-red-200/60 transition">
            ยืนยัน
          </button>
        </div>
      </div>`
    document.body.appendChild(modal)
    modal.querySelector('#stu-logout-cancel').addEventListener('click', () => modal.remove())
    modal.addEventListener('click', e => { if (e.target === modal) modal.remove() })
    modal.querySelector('#stu-logout-confirm-btn').addEventListener('click', onLogout)
  })

  // Bind click event to open leave-permission status/history modal
  document.getElementById('btn-show-my-leave').addEventListener('click', () => {
    _openMyLeaveModal(student)
  })

  // แจ้งขอทำบัตร QR Code ใหม่ — ป๊อบอัพยืนยันครั้งเดียวไม่ต้องพิมพ์อะไร เข้าคิวในหน้า "พิมพ์ QR Code
  // นักเรียน" ของแอดมิน/ครูที่ได้รับสิทธิ์ (แท็บ "คำขอใหม่") พร้อมส่ง push แจ้งทันที
  const showExistingQrRequestNotice = () => {
    document.getElementById('qr-request-confirm')?.remove()
    document.getElementById('qr-request-existing')?.remove()
    const notice = document.createElement('div')
    notice.id = 'qr-request-existing'
    notice.className = 'fixed inset-0 z-[210] flex items-center justify-center p-4 bg-black/50'
    notice.innerHTML = `
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center space-y-4 animate-fade">
        <div class="text-4xl">🎫</div>
        <h3 class="text-base font-bold text-gray-800">คุณเคยแจ้งขอทำบัตรแล้ว</h3>
        <p class="text-sm text-gray-600 leading-relaxed">กรุณารอแอดมินดำเนินการ และติดตามข้อความตอบกลับในหน้าข้อความเพื่อมารับ QR Code</p>
        <div class="flex gap-2">
          <button id="qr-request-existing-close" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ปิด</button>
          <button id="qr-request-existing-messages" class="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold bg-pink-600 hover:bg-pink-700">ไปที่ข้อความ</button>
        </div>
      </div>`
    document.body.appendChild(notice)
    notice.addEventListener('click', e => { if (e.target === notice) notice.remove() })
    notice.querySelector('#qr-request-existing-close').addEventListener('click', () => notice.remove())
    notice.querySelector('#qr-request-existing-messages').addEventListener('click', () => {
      notice.remove()
      window._openFeedbackWidget?.(undefined, undefined, 'history')
    })
  }

  document.getElementById('btn-request-qr-card').addEventListener('click', async () => {
    try {
      if (await getMyOpenQrReissueRequest(student.id)) {
        showExistingQrRequestNotice()
        return
      }
    } catch (err) {
      showToast('ตรวจสอบคำขอเดิมไม่สำเร็จ: ' + getFriendlyErrorMessage(err), 'error')
      return
    }
    document.getElementById('qr-request-confirm')?.remove()
    const c = document.createElement('div')
    c.id = 'qr-request-confirm'
    c.className = 'fixed inset-0 z-[210] flex items-center justify-center p-4 bg-black/50'
    c.innerHTML = `
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs p-5 text-center space-y-4 animate-fade">
        <div class="text-4xl">🎫</div>
        <p class="text-sm text-gray-700 leading-relaxed">ต้องการแจ้งขอทำบัตร QR Code ใหม่จริงๆ ใช่ไหม?<br><span class="text-xs text-gray-400">แอดมิน/ครูจะพิมพ์บัตรให้แล้วนัดให้มารับที่ห้องธุรการ</span></p>
        <div class="flex gap-2">
          <button id="qr-request-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
          <button id="qr-request-ok" class="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold bg-pink-600 hover:bg-pink-700">ยืนยัน</button>
        </div>
      </div>`
    document.body.appendChild(c)
    c.addEventListener('click', e => { if (e.target === c) c.remove() })
    c.querySelector('#qr-request-cancel').addEventListener('click', () => c.remove())
    c.querySelector('#qr-request-ok').addEventListener('click', async () => {
      const okBtn = c.querySelector('#qr-request-ok')
      okBtn.disabled = true; okBtn.textContent = 'กำลังส่ง...'
      try {
        if (await getMyOpenQrReissueRequest(student.id)) {
          showExistingQrRequestNotice()
          return
        }
        await submitQrReissueRequest({ studentId: student.id, profileId: student.profile_id, senderName: student.full_name })
        notifyQrReissueManagers({
          title: '🎫 มีคำขอทำบัตร QR Code ใหม่',
          body: `${student.full_name || 'นักเรียน'} (${student.student_code || ''}) แจ้งขอทำบัตร QR Code`,
          url: 'teacher.html?view=student-qr-print&tab=requests',
        })
        c.remove()
        showToast('แจ้งขอทำบัตรแล้ว รอแอดมิน/ครูดำเนินการนะครับ 🙏', 'success')
      } catch (err) {
        if (err?.code === '23505' || String(err?.message ?? '').includes('QR_REISSUE_REQUEST_ALREADY_OPEN')) {
          showExistingQrRequestNotice()
          return
        }
        okBtn.disabled = false; okBtn.textContent = 'ยืนยัน'
        showToast('ส่งไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
      }
    })
  })

  document.getElementById('btn-show-my-qr').addEventListener('click', async () => {
    const cfg = window._pp5SystemCfg ?? await getSystemConfig().catch(() => ({}))
    const dailyLimit = parseInt(cfg.studentQrDailyLimit || '3', 10)
    const expirySeconds = parseInt(cfg.studentQrExpirySeconds || '60', 10)
    const storageKey = `qr_generation_logs_${student.id}`
    const todayStr = _localDateValue(new Date())
    let log = JSON.parse(localStorage.getItem(storageKey) || 'null')
    
    if (!log || log.date !== todayStr) {
      log = { date: todayStr, count: 0 }
    }
    
    if (log.count >= dailyLimit) {
      showToast(`คุณสร้าง QR Code ครบโควต้า ${dailyLimit} ครั้งของวันนี้แล้ว ⚠️`, 'warning')
      return
    }

    // Increment count and save to localStorage
    log.count += 1
    localStorage.setItem(storageKey, JSON.stringify(log))

    // Create full-screen modal
    document.getElementById('student-qr-modal')?.remove()
    const modal = document.createElement('div')
    modal.id = 'student-qr-modal'
    modal.className = 'fixed inset-0 z-[300] bg-white flex flex-col items-center justify-center p-6 animate-fade'
    modal.innerHTML = `
      <div class="text-center w-full max-w-sm">
        <div class="mb-5">
          <h3 class="text-2xl font-bold text-gray-800">🎫 QR Code ของฉัน</h3>
          <p class="text-sm font-semibold text-emerald-600 mt-1">${student.full_name}</p>
          <p class="text-xs text-gray-400 mt-0.5">รหัส: ${student.student_code} · ห้อง: ${_roomDisplay(student.main_room)}</p>
        </div>
        
        <div class="relative w-64 h-64 mx-auto mb-6 bg-gray-50 border border-gray-100 rounded-3xl flex items-center justify-center shadow-inner">
          <canvas id="student-qr-canvas" class="w-56 h-56 object-contain"></canvas>
        </div>

        <div class="mb-8 px-4">
          <div class="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden mb-2.5">
            <div id="qr-timer-bar" class="bg-emerald-500 h-full w-full transition-all duration-1000 ease-linear"></div>
          </div>
          <p class="text-xs font-semibold text-gray-500">QR Code จะหมดอายุและปิดตัวลงใน <span id="qr-timer-sec" class="text-emerald-600 font-bold text-sm">${expirySeconds}</span> วินาที</p>
          <p class="text-[10px] text-gray-400 mt-1">(สิทธิ์การสร้างวันนี้เหลือ: ${dailyLimit - log.count} / ${dailyLimit} ครั้ง)</p>
        </div>

        <button id="btn-close-qr" class="w-full py-3.5 rounded-2xl border-2 border-gray-200 text-gray-600 font-bold text-sm hover:bg-gray-50 active:scale-95 transition-all shadow-sm">
          ✕ ปิดหน้าจอ
        </button>
      </div>`
    document.body.appendChild(modal)

    // Draw QR Code
    const canvas = modal.querySelector('#student-qr-canvas')
    const now = Math.floor(Date.now() / 1000)
    const payload = `SQ:${student.student_code}:${now}`
    
    try {
      await QRCode.toCanvas(canvas, payload, {
        width: 220,
        margin: 1.5,
        color: {
          dark: '#111827',
          light: '#FFFFFF'
        }
      })
    } catch (err) {
      console.error('Failed to draw QR Code:', err)
      showToast('สร้าง QR Code ไม่สำเร็จ', 'error')
      modal.remove()
      return
    }

    // Start countdown
    let secondsLeft = expirySeconds
    const timerBar = modal.querySelector('#qr-timer-bar')
    const timerSec = modal.querySelector('#qr-timer-sec')
    
    const timer = setInterval(() => {
      secondsLeft -= 1
      if (timerSec) timerSec.textContent = secondsLeft
      if (timerBar) timerBar.style.width = `${(secondsLeft / expirySeconds) * 100}%`
      
      if (secondsLeft <= 0) {
        clearInterval(timer)
        modal.remove()
        showToast('QR Code หมดอายุและปิดตัวลงแล้ว ⏱', 'info')
      }
    }, 1000)

    // Bind Close Button
    modal.querySelector('#btn-close-qr').addEventListener('click', () => {
      clearInterval(timer)
      modal.remove()
    })
  })
}

// ─── Leave Permission Status/History Modal (full-screen, 2 tabs) ──────────────
const LEAVE_TIER_STYLES = {
  safe:    { border: 'border-emerald-400', badgeBg: 'bg-emerald-50', badgeText: 'text-emerald-700', label: '🟢 ปกติ' },
  warning: { border: 'border-amber-400',   badgeBg: 'bg-amber-50',   badgeText: 'text-amber-700',   label: '🟠 เสี่ยง' },
  danger:  { border: 'border-red-500',     badgeBg: 'bg-red-50',     badgeText: 'text-red-700',     label: '🔴 โดนตัดสิทธิ์' },
}

function _openMyLeaveModal(student) {
  document.getElementById('student-leave-modal')?.remove()
  const modal = document.createElement('div')
  modal.id = 'student-leave-modal'
  modal.className = 'fixed inset-0 z-[300] bg-white flex flex-col animate-fade border-8 border-transparent transition-colors'
  modal.innerHTML = `
    <div class="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-shrink-0">
      <h3 class="text-lg font-bold text-gray-800">🚪 ใบอนุญาตออกนอกห้อง</h3>
      <button id="btn-leave-modal-close" class="w-9 h-9 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 flex items-center justify-center text-lg transition">✕</button>
    </div>
    <div class="flex border-b border-gray-100 flex-shrink-0">
      <button type="button" data-leave-tab="permit" class="leave-tab-btn flex-1 py-3 text-sm font-bold border-b-2 transition">📋 ใบอนุญาต</button>
      <button type="button" data-leave-tab="history" class="leave-tab-btn flex-1 py-3 text-sm font-bold border-b-2 transition">🕘 ประวัติ</button>
    </div>
    <div id="student-leave-body" class="flex-1 overflow-y-auto px-5 py-4 space-y-4">
      <div class="text-center text-sm text-gray-400 py-8">กำลังโหลดข้อมูล...</div>
    </div>
  `
  document.body.appendChild(modal)

  const closeModal = () => {
    if (modal._leaveTimer) clearInterval(modal._leaveTimer)
    modal.remove()
  }
  modal.querySelector('#btn-leave-modal-close').addEventListener('click', closeModal)

  _loadMyLeaveModalData(student, modal)
}

function _renderLeaveTabButtons(modal, activeTab) {
  modal.querySelectorAll('.leave-tab-btn').forEach(btn => {
    const isActive = btn.dataset.leaveTab === activeTab
    btn.className = `leave-tab-btn flex-1 py-3 text-sm font-bold border-b-2 transition ${
      isActive ? 'text-indigo-600 border-indigo-600' : 'text-gray-400 border-transparent hover:text-gray-600'
    }`
  })
}

async function _loadMyLeaveModalData(student, modal) {
  const body = modal.querySelector('#student-leave-body')
  let activeTab = 'permit'

  try {
    const [active, history, pendingRequests] = await Promise.all([
      getMyActiveLeavePermission(student.id),
      getMyLeaveHistory(student.id),
      getMyPendingRoomLeaveRequests(student.id),
    ])

    const violationCount = history.filter(h => h.status === 'overdue').length
    const tierKey = violationCount >= 3 ? 'danger' : violationCount >= 1 ? 'warning' : 'safe'
    const tier = LEAVE_TIER_STYLES[tierKey]

    const renderPermitTab = () => {
      let activeHtml = ''
      const pendingHtml = pendingRequests.map(request => {
        const subject = request.classes?.master_subjects?.subject_name || request.classes?.class_name || 'ห้องเรียน'
        return `<div class="flex items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 p-3">
          <div class="min-w-0"><p class="text-xs font-bold text-indigo-800">🕒 รอครูอนุมัติ · ${_esc(subject)}</p>
            <p class="mt-1 text-[11px] text-indigo-600">คำขอจองโควต้าไว้แล้ว ระบบเรียงคิวตามเวลาที่ส่ง</p></div>
          <button type="button" data-cancel-pending-room-leave="${_esc(request.id)}" class="shrink-0 rounded-xl border border-indigo-200 bg-white px-3 py-2 text-[11px] font-bold text-indigo-700 hover:bg-indigo-100">ยกเลิกคิว</button>
        </div>`
      }).join('')
      if (active) {
        const subjectName = active.classes?.master_subjects?.subject_name || active.classes?.class_name || '—'
        activeHtml = `
          <div id="student-leave-active-card" class="rounded-2xl border border-amber-200 bg-amber-50 p-4 transition-colors">
            <div class="flex items-center justify-between mb-1">
              <span id="student-leave-active-label" class="text-xs font-bold text-amber-700">🚪 กำลังออกนอกห้องอยู่</span>
              <span id="student-leave-active-timer" class="font-mono text-sm font-extrabold text-amber-700">--:--</span>
            </div>
            <p id="student-leave-active-detail" class="text-xs text-amber-800">${_esc(subjectName)} · เหตุผล: ${_esc(active.reason)}</p>
            <p id="student-leave-active-teacher" class="text-[11px] text-amber-600 mt-1">ครูผู้อนุญาต: ${_esc(active.teachers?.full_name || '—')}</p>
          </div>
        `
      }

      return `
        <div class="rounded-2xl ${tier.badgeBg} border ${tier.border} px-4 py-3 flex items-center justify-between">
          <div>
            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">สถานะปัจจุบัน</p>
            <p class="text-sm font-extrabold ${tier.badgeText} mt-0.5">${tier.label}</p>
          </div>
          <div class="text-right">
            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">เลยเวลา/ไม่กลับ</p>
            <p class="text-sm font-extrabold ${tier.badgeText} mt-0.5">${violationCount}/3 ครั้ง</p>
          </div>
        </div>
        ${pendingHtml}
        ${activeHtml}
        <div class="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800 leading-relaxed">
          ⚠️ <strong>ข้อควรระวัง:</strong> เมื่อได้รับอนุญาตออกนอกห้องแล้ว นักเรียนต้อง<strong>กลับเข้าห้องให้ทันเวลาที่กำหนดทุกครั้ง</strong>
          หากไม่กลับเข้าห้อง หรือกลับไม่ทันเวลา สะสมครบ <strong>3 ครั้ง</strong> จะถูก<strong>ระงับสิทธิ์การขออนุญาตออกนอกห้อง</strong>
          และระบบจะ<strong>หักคะแนนความประพฤติ</strong>ในระบบดูแลนักเรียน
        </div>
        <button type="button" id="btn-student-room-leave-request" ${active ? 'disabled' : ''}
          class="w-full rounded-2xl px-4 py-3 text-sm font-bold text-white shadow-sm transition ${active ? 'bg-gray-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99]'}">
          📝 ขออนุญาตออกจากห้อง
        </button>
      `
    }

    const renderHistoryTab = () => {
      const historyRows = history.length
        ? history.map(h => {
            const subjectName = h.classes?.master_subjects?.subject_name || h.classes?.class_name || '—'
            const statusLabel = h.status === 'active' ? '🚪 กำลังออก' : h.status === 'overdue' ? '⛔ เลยเวลา' : '✅ กลับแล้ว'
            const statusColor = h.status === 'active' ? 'text-amber-600' : h.status === 'overdue' ? 'text-red-600' : 'text-emerald-600'
            const dateStr = new Date(h.created_at).toLocaleString('th-TH', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' })
            return `
              <div class="px-3 py-2.5 border-b border-gray-50 last:border-0">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-semibold text-gray-700">${_esc(subjectName)}</span>
                  <span class="text-[10px] font-bold ${statusColor}">${statusLabel}</span>
                </div>
                <p class="text-[11px] text-gray-400 mt-0.5">${dateStr} · ${_esc(h.reason)} · ${h.allowed_duration} นาที</p>
              </div>
            `
          }).join('')
        : `<p class="text-xs text-gray-400 text-center py-6">ยังไม่มีประวัติการขอออกนอกห้อง</p>`

      return `
        <div>
          <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">ประวัติการขอออกนอกห้องทั้งหมด</p>
          <div class="rounded-2xl border border-gray-100 overflow-hidden">
            ${historyRows}
          </div>
        </div>
      `
    }

    const render = () => {
      body.innerHTML = activeTab === 'permit' ? renderPermitTab() : renderHistoryTab()
      _renderLeaveTabButtons(modal, activeTab)
      modal.className = `fixed inset-0 z-[300] bg-white flex flex-col animate-fade border-8 transition-colors ${
        activeTab === 'permit' ? tier.border : 'border-transparent'
      }`

      if (activeTab === 'permit' && active) {
        const card = body.querySelector('#student-leave-active-card')
        const label = body.querySelector('#student-leave-active-label')
        const timerEl = body.querySelector('#student-leave-active-timer')
        const detailEl = body.querySelector('#student-leave-active-detail')
        const teacherEl = body.querySelector('#student-leave-active-teacher')
        const updateTimer = () => {
          const c = formatLeaveCountdown(active.created_at, active.allowed_duration)
          if (timerEl) timerEl.textContent = c.timerText

          if (c.isOverdue && card && !card.classList.contains('bg-red-50')) {
            card.classList.remove('border-amber-200', 'bg-amber-50')
            card.classList.add('border-red-200', 'bg-red-50', 'animate-pulse')
            if (label) { label.textContent = '⛔ เลยเวลา'; label.classList.replace('text-amber-700', 'text-red-700') }
            if (timerEl) timerEl.classList.replace('text-amber-700', 'text-red-700')
            if (detailEl) detailEl.classList.replace('text-amber-800', 'text-red-800')
            if (teacherEl) teacherEl.classList.replace('text-amber-600', 'text-red-600')
          }
          if (c.isBeyondLimit && card) {
            card.classList.remove('animate-pulse')
          }
        }
        updateTimer()
        modal._leaveTimer = setInterval(updateTimer, 1000)
      }
      body.querySelector('#btn-student-room-leave-request')?.addEventListener('click', () => {
        _openStudentRoomLeaveRequestModal(student, modal)
      })
      body.querySelectorAll('[data-cancel-pending-room-leave]').forEach(button => button.addEventListener('click', async () => {
        button.disabled = true
        try {
          await cancelMyRoomLeaveRequest(button.dataset.cancelPendingRoomLeave)
          showToast('ยกเลิกคำขอแล้ว คืนโควต้าให้คิวเรียบร้อย', 'success')
          if (modal._leaveTimer) clearInterval(modal._leaveTimer)
          modal.remove()
          _openMyLeaveModal(student)
        } catch (error) {
          button.disabled = false
          showToast(getFriendlyErrorMessage(error) || 'ยกเลิกคำขอไม่สำเร็จ', 'error')
        }
      }))
    }

    modal.querySelectorAll('.leave-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (modal._leaveTimer) clearInterval(modal._leaveTimer)
        activeTab = btn.dataset.leaveTab
        render()
      })
    })

    render()
  } catch (err) {
    body.innerHTML = `<p class="text-xs text-red-500 text-center py-6">โหลดข้อมูลไม่สำเร็จ: ${_esc(getFriendlyErrorMessage(err))}</p>`
  }
}

async function _openStudentRoomLeaveRequestModal(student, parentModal) {
  document.getElementById('student-room-leave-request-modal')?.remove()
  const modal = document.createElement('div')
  modal.id = 'student-room-leave-request-modal'
  modal.className = 'fixed inset-0 z-[360] flex items-center justify-center bg-black/50 p-4'
  modal.innerHTML = `
    <section class="max-h-[85dvh] w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
      <header class="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <div><h3 class="font-bold text-gray-800">📝 ขออนุญาตออกจากห้อง</h3><p class="mt-1 text-xs text-gray-500">คำขอจะจองโควต้าไว้ตามลำดับที่ส่ง</p></div>
        <button type="button" data-room-leave-close class="rounded-full px-3 py-2 text-2xl leading-none text-gray-400">×</button>
      </header>
      <div data-room-leave-classes class="max-h-[65dvh] space-y-3 overflow-y-auto p-4"><p class="py-6 text-center text-sm text-gray-400">กำลังตรวจสอบคาบเรียน...</p></div>
    </section>`
  document.body.append(modal)
  modal.querySelector('[data-room-leave-close]')?.addEventListener('click', () => modal.remove())

  const list = modal.querySelector('[data-room-leave-classes]')
  try {
    const [{ linked = [] }, pending, active, config] = await Promise.all([
      getStudentDailySchedule(student.id),
      getMyPendingRoomLeaveRequests(student.id),
      getMyActiveLeavePermission(student.id),
      getSystemConfig().catch(() => ({})),
    ])
    if (active) {
      list.innerHTML = '<p class="rounded-2xl bg-amber-50 p-4 text-sm text-amber-800">ขณะนี้คุณได้รับอนุญาตให้ออกจากห้องอยู่แล้ว</p>'
      return
    }
    const now = new Date()
    const nowMinutes = now.getHours() * 60 + now.getMinutes()
    const currentClasses = linked.filter(row => {
      if (config.academicYear && Number(row.cls?.academic_year) !== Number(config.academicYear)) return false
      if (config.semester && Number(row.cls?.semester) !== Number(config.semester)) return false
      const start = String(row.period?.start_time ?? '').slice(0, 5).split(':').map(Number)
      const end = String(row.actualEndPeriod?.end_time ?? row.period?.end_time ?? '').slice(0, 5).split(':').map(Number)
      if (start.length !== 2 || end.length !== 2 || !start.every(Number.isFinite) || !end.every(Number.isFinite)) return false
      const startMinutes = start[0] * 60 + start[1]
      const endMinutes = end[0] * 60 + end[1]
      return nowMinutes >= startMinutes && nowMinutes < endMinutes
    })
    if (!currentClasses.length) {
      list.innerHTML = '<p class="rounded-2xl bg-gray-50 p-4 text-center text-sm leading-relaxed text-gray-600">ไม่พบคาบเรียนที่กำลังสอนในขณะนี้ กรุณาส่งคำขอระหว่างคาบเรียนที่มีตารางสอนในระบบ</p>'
      return
    }

    const cards = await Promise.all(currentClasses.map(async row => {
      const cls = row.cls
      if (!cls?.id) return ''
      const capacity = await getStudentRoomLeaveCapacity(cls.id)
      const ownRequest = pending.find(request => Number(request.class_id) === Number(cls.id))
      const subject = cls.master_subjects?.subject_name || cls.class_name || 'ห้องเรียน'
      const queued = Number(capacity.pending) || 0
      const activeCount = Number(capacity.active) || 0
      const canRequest = capacity.can_request === true && !ownRequest
      const buttonText = ownRequest ? 'ยกเลิกคำขอที่รออยู่' : canRequest ? 'ส่งคำขอและเข้าคิว' : 'โควต้าถูกจองครบแล้ว'
      return `<article class="rounded-2xl border border-gray-200 p-4">
        <div class="flex items-start justify-between gap-3">
          <div><p class="font-bold text-gray-800">${_esc(subject)}</p><p class="mt-1 text-xs text-gray-500">คาบ ${_esc(row.sched?.period_no ?? '')} · ห้อง ${_esc(cls.class_name ?? '—')}</p></div>
          <span class="whitespace-nowrap rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700">ออก ${activeCount} · รอ ${queued} / ${Number(capacity.max_active) || 0}</span>
        </div>
        ${ownRequest ? '<p class="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">คำขอของคุณอยู่ในคิวแล้ว ครูจะพิจารณาตามลำดับที่ส่ง</p>' : ''}
        <button type="button" data-room-leave-action data-class-id="${Number(cls.id)}" data-request-id="${_esc(ownRequest?.id ?? '')}" ${!canRequest && !ownRequest ? 'disabled' : ''}
          class="mt-3 w-full rounded-xl px-4 py-2.5 text-xs font-bold transition ${ownRequest ? 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50' : canRequest ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'cursor-not-allowed bg-gray-100 text-gray-400'}">${buttonText}</button>
      </article>`
    }))
    list.innerHTML = cards.filter(Boolean).join('') || '<p class="text-center text-sm text-gray-500">ไม่พบข้อมูลห้องเรียนในคาบนี้</p>'
    list.querySelectorAll('[data-room-leave-action]').forEach(button => button.addEventListener('click', async () => {
      button.disabled = true
      try {
        if (button.dataset.requestId) {
          await cancelMyRoomLeaveRequest(button.dataset.requestId)
          showToast('ยกเลิกคำขอแล้ว คืนโควต้าให้คิวเรียบร้อย', 'success')
        } else {
          await submitMyRoomLeaveRequest(Number(button.dataset.classId))
          showToast('ส่งคำขอเข้าคิวแล้ว รอครูพิจารณา', 'success')
        }
        modal.remove()
        if (parentModal._leaveTimer) clearInterval(parentModal._leaveTimer)
        parentModal.remove()
        _openMyLeaveModal(student)
      } catch (error) {
        showToast(getFriendlyErrorMessage(error) || 'ดำเนินการไม่สำเร็จ กรุณาลองใหม่', 'error')
        button.disabled = false
      }
    }))
  } catch (error) {
    list.innerHTML = `<p class="rounded-2xl bg-red-50 p-4 text-sm text-red-700">ตรวจสอบคิวไม่สำเร็จ: ${_esc(getFriendlyErrorMessage(error))}</p>`
  }
}

// ─── Google Sign-In (เลือกบัญชีที่ล็อกอินอยู่ในเครื่อง แทนการพิมพ์อีเมลเอง) ──────
// ใช้ ux_mode:'redirect' (เด้งออกจากหน้าจริงไปหน้า Google แล้วเด้งกลับ) แทน popup เดิม —
// popup โดน Safari บล็อก third-party cookie ทำให้ Google จำบัญชีที่ล็อกอินอยู่ในเครื่องไม่ได้
// เลยต้องพิมพ์อีเมล/รหัสผ่านเองทุกครั้ง ขัดจุดประสงค์ทั้งฟีเจอร์ — GitHub Pages รับ POST callback
// ของ Google เองไม่ได้ (static site) เลยใช้ Supabase Edge Function เป็นตัวรับแทน
// (ดู supabase/functions/google-oauth-redirect/) แล้ว redirect กลับมาที่หน้านี้พร้อม
// ?google_email=... — จุดรับค่ากลับอยู่ที่ js/student.js (_checkGoogleEmailRedirect)
const GOOGLE_CLIENT_ID = '311508971789-1uqrf0e36knhlp2epsdfk34e12820ef8.apps.googleusercontent.com'
const GOOGLE_LOGIN_URI = 'https://isupghduywzqbmnjgtip.supabase.co/functions/v1/google-oauth-redirect'
let _googleScriptPromise = null
function _loadGoogleScript() {
  if (_googleScriptPromise) return _googleScriptPromise
  _googleScriptPromise = new Promise((resolve, reject) => {
    if (window.google?.accounts?.id) { resolve(); return }
    const s = document.createElement('script')
    s.src = 'https://accounts.google.com/gsi/client'
    s.async = true
    s.defer = true
    s.onload = () => resolve()
    s.onerror = () => reject(new Error('โหลดสคริปต์ Google ไม่สำเร็จ'))
    document.head.appendChild(s)
  })
  return _googleScriptPromise
}

// ─── เชื่อมอีเมลส่วนตัว (สำหรับกู้คืนรหัสผ่านในอนาคต) — เด้งทุกครั้งหลัง login จนกว่าจะเชื่อม ──
export function openEmailLinkPrompt() {
  document.getElementById('stu-email-link-modal')?.remove()
  const modal = document.createElement('div')
  modal.id = 'stu-email-link-modal'
  modal.className = 'fixed inset-0 z-[210] flex items-center justify-center bg-black/50 backdrop-blur-sm p-6'
  modal.innerHTML = `
    <div class="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6">
      <div class="text-center mb-4">
        <div class="text-4xl mb-2">📧</div>
        <h3 class="font-bold text-gray-800 text-base">เชื่อมอีเมลส่วนตัวของคุณ</h3>
        <p class="text-xs text-gray-400 mt-1 leading-relaxed">เผื่อไว้กรณีลืมรหัสผ่านในอนาคต ระบบจะส่งลิงก์กู้คืนให้ทางอีเมลนี้ได้ทันที ไม่ต้องรอครูช่วยตั้งรหัสผ่านให้</p>
      </div>
      <div id="sel-google-btn" class="flex justify-center mb-1"></div>
      <p id="sel-google-status" class="hidden text-[11px] text-gray-300 text-center mb-2"></p>
      <div class="flex items-center gap-2 my-3">
        <div class="flex-1 h-px bg-gray-200"></div>
        <span class="text-[10px] text-gray-300">หรือพิมพ์เอง</span>
        <div class="flex-1 h-px bg-gray-200"></div>
      </div>
      <div class="space-y-3">
        <div>
          <label class="block text-xs font-semibold text-gray-400 mb-1">อีเมลของคุณ</label>
          <input id="sel-email" type="email" placeholder="example@gmail.com" autocomplete="email" inputmode="email"
            class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 transition" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-400 mb-1">พิมพ์อีเมลอีกครั้งเพื่อยืนยัน</label>
          <input id="sel-email-confirm" type="email" placeholder="พิมพ์ซ้ำอีกครั้ง" autocomplete="off" inputmode="email"
            class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 transition" />
        </div>
        <button id="sel-save"
          class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold text-sm transition">
          เชื่อมอีเมล
        </button>
        <button id="sel-later" class="w-full py-2 text-xs text-gray-400 hover:text-gray-600 transition">
          ไว้ทีหลัง
        </button>
        <div id="sel-msg" class="hidden text-xs text-center py-2.5 rounded-xl"></div>
      </div>
    </div>`
  document.body.appendChild(modal)

  const _showMsg = (text, isError) => {
    const el = modal.querySelector('#sel-msg')
    el.className = `text-xs text-center py-2.5 rounded-xl ${isError ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-700'}`
    el.textContent = text
    el.classList.remove('hidden')
  }

  const _saveEmail = async (email, btn, restoreLabel) => {
    if (btn) { btn.disabled = true }
    try {
      await updateStudentEmail(email)
      _showMsg(`เชื่อมอีเมล ${email} สำเร็จแล้ว ✅`, false)
      setTimeout(() => modal.remove(), 1200)
    } catch (err) {
      _showMsg('ไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), true)
      if (btn) { btn.disabled = false; if (restoreLabel) btn.textContent = restoreLabel }
    }
  }

  // ปุ่ม Google — เลือกบัญชีที่ล็อกอินอยู่ในเครื่องได้เลย ไม่ต้องพิมพ์
  _loadGoogleScript().then(() => {
    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      ux_mode: 'redirect',
      login_uri: GOOGLE_LOGIN_URI,
    })
    window.google.accounts.id.renderButton(modal.querySelector('#sel-google-btn'), {
      type: 'standard', theme: 'outline', size: 'large', text: 'continue_with', width: 300,
    })
  }).catch(() => {
    modal.querySelector('#sel-google-status').textContent = 'ไม่สามารถโหลดปุ่ม Google ได้ในขณะนี้ — พิมพ์อีเมลด้านล่างแทนได้เลยครับ'
    modal.querySelector('#sel-google-status').classList.remove('hidden')
  })

  modal.querySelector('#sel-later').addEventListener('click', () => modal.remove())
  modal.addEventListener('click', e => { if (e.target === modal) modal.remove() })
  modal.querySelector('#sel-save').addEventListener('click', async () => {
    const btn    = modal.querySelector('#sel-save')
    const email  = modal.querySelector('#sel-email').value.trim()
    const email2 = modal.querySelector('#sel-email-confirm').value.trim()
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      _showMsg('กรุณากรอกอีเมลให้ถูกต้อง', true); return
    }
    if (email !== email2) {
      _showMsg('อีเมลทั้งสองช่องไม่ตรงกัน', true); return
    }
    btn.textContent = 'กำลังบันทึก...'
    await _saveEmail(email, btn, 'เชื่อมอีเมล')
  })
}

// เรียกจาก js/student.js หลังเด้งกลับจาก Google (ux_mode:'redirect') พร้อม ?google_email=...
// แยกจาก openEmailLinkPrompt เพราะตอนนี้ไม่มี modal ให้ผูกอยู่แล้ว (หน้าโหลดใหม่ทั้งหน้า)
export async function completeGoogleEmailLink(email) {
  try {
    await updateStudentEmail(email)
    showToast(`เชื่อมอีเมล ${email} สำเร็จแล้ว ✅`, 'success')
  } catch (err) {
    showToast('เชื่อมอีเมลไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
  }
}

// ─── Scanner Sound Player (เสียงพูดแทน beep: สแกนผ่าน=ALHAMDULILLAH, ไม่ผ่าน=ASTAHKFIRULLAH, สแกนซ้ำ=MASYAALLAH) ──
// ดังเท่ากันทุกกรณี (เสียงดังสุด) เพราะสแกนในที่มีนักเรียนหมู่มาก เสียงรบกวนเยอะ
// เลือกเสียงชาย/หญิงตาม gender ของนักเรียนที่สแกน (ไม่ทราบเพศ/ไม่พบนักเรียน = ใช้เสียงชายเป็นค่าเริ่มต้น)
const SCAN_SOUND_FILES = {
  success: { male: 'prayer-scan-success.wav', female: 'prayer-scan-success-female.wav' },
  error: { male: 'prayer-scan-error.wav', female: 'prayer-scan-error-female.wav' },
  duplicate: { male: 'prayer-scan-duplicate.wav', female: 'prayer-scan-duplicate-female.wav' }
}
const _scanSoundCache = {}

function playBeep(type = 'success', gender = null) {
  try {
    const key = SCAN_SOUND_FILES[type] ? type : 'error'
    const voice = gender === 'หญิง' ? 'female' : 'male'
    const cacheKey = `${key}_${voice}`
    let audio = _scanSoundCache[cacheKey]
    if (!audio) {
      const baseUrl = import.meta.env.BASE_URL || '/'
      audio = new Audio(`${baseUrl}sounds/${SCAN_SOUND_FILES[key][voice]}`)
      _scanSoundCache[cacheKey] = audio
    }
    audio.currentTime = 0
    audio.volume = 1.0
    audio.play().catch(e => console.warn('Play scan sound failed:', e))
  } catch (e) {
    console.error('Play scan sound failed', e)
  }
}

// ─── Calculate Active Week Number ──────────────────────────────────────────
function getWeekNumber(dateStr, cfg) {
  const weeks = _generatePrayerWeeks(cfg?.semester_start, [])
  const found = weeks.find(w => w.days.some(d => d.ds === dateStr))
  return found ? found.n : 1
}

// ─── Student Prayer Check-in Scanner Screen ──────────────────────────────────
export async function renderStudentPrayerScanner(student, options = {}) {
  if (options?.prayerType === 'asr') {
    const { renderAsrPrayerView } = await import('./asr-prayer.js?v=10.22.1289')
    return renderAsrPrayerView(document.getElementById('stu-content'), student, {
      onBack: () => window._stuNav?.('overview'),
    })
  }
  const { authorizedByCouncil = false, onBack = null } = options
  const operatorUser = student
  window._lastSuccessFeedbackHTML = ''

  // Show loader first while fetching config
  setContent(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6 text-emerald-500" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`)

  // Fetch configs and roster
  const [systemConfig, roster] = await Promise.all([
    getSystemConfig().catch(() => ({})),
    getScannerRoster().catch(() => [])
  ])
  window._pp5SystemCfg = systemConfig


  // Check permission for student or teacher
  let hasPermission = false
  if (authorizedByCouncil) {
    hasPermission = true
  } else if (student.student_code) {
    hasPermission = _hasScannerPermissionForToday(student, systemConfig)
  } else if (student.teacher_code) {
    const teacherCodes = (systemConfig.prayerScannerTeachers || '')
      .split(/[\s,]+/)
      .map(c => c.trim())
      .filter(Boolean)
    
    let profile = null
    try {
      const res = await supabase.from('profiles').select('role').eq('id', student.profile_id).maybeSingle()
      profile = res?.data ?? null
    } catch (e) {}
    
    hasPermission = teacherCodes.includes(student.teacher_code) ||
                    student.staff_type === 'แอดมิน' ||
                    student.position === 'admin' ||
                    profile?.role === 'admin'
  }

  if (!hasPermission) {
    setContent(`
      <div class="max-w-lg mx-auto px-4 py-16 text-center text-gray-400">
        <p class="text-4xl mb-3">⚠️</p>
        <p class="font-medium text-gray-600">ขออภัย คุณไม่มีสิทธิ์เข้าใช้งานระบบสแกนนี้</p>
        <p class="text-xs mt-1">ติดต่อผู้ดูแลระบบเพื่อขอสิทธิ์ใช้งาน</p>
      </div>`)
    return
  }

  const isOperatorTeacher = !!student.teacher_code
  const hasExtendedScanWindow = !isOperatorTeacher && _isExtendedPrayerScanner(student, systemConfig)
  const scanWindow = _prayerScanWindow(systemConfig, hasExtendedScanWindow)
  if (!isOperatorTeacher && !_isPrayerTimeWindow(systemConfig, hasExtendedScanWindow)) {
    setContent(`
      <div class="max-w-lg mx-auto px-4 py-16 text-center text-gray-400">
        <div class="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-amber-100 text-3xl">
          🕌
        </div>
        <h3 class="font-extrabold text-gray-800 text-base mb-1">นอกช่วงเวลาบันทึกกิจกรรมละหมาด</h3>
        <p class="text-xs text-gray-500 leading-relaxed">
          ระบบสแกนเปิดให้บันทึกเวลาเฉพาะช่วงเวลา <b>${scanWindow.startLabel} น. ถึง ${scanWindow.endLabel} น.</b> เท่านั้น<br>
          (ยกเว้นคุณครูที่สามารถเข้าใช้งานได้ตลอดเวลา)
        </p>
        <button id="scanner-btn-back-restricted" class="mt-6 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl active:scale-95 transition-all shadow-sm">
          ← กลับหน้าหลัก
        </button>
      </div>`)

    document.getElementById('scanner-btn-back-restricted')?.addEventListener('click', () => {
      if (onBack) onBack()
      else window._stuNav('overview')
    })
    return
  }

  // Hide the standard bottom navigation menu to prevent accidental navigation and maximize camera area
  const navEl = document.querySelector('nav.safe-area-bottom')
  if (navEl) navEl.classList.add('hidden')

  // Hide sidebar and adjust margins on teacher layout
  const sidebar = document.getElementById('sidebar')
  const mainWrapper = document.querySelector('.md\\:ml-64') || document.querySelector('body > div.md\\:ml-64')
  if (sidebar) sidebar.classList.add('hidden')
  if (mainWrapper) mainWrapper.classList.remove('md:ml-64')

  // Setup active scanner cleanups
  if (window._activePrayerScannerState) {
    try {
      if (window._activePrayerScannerState.faceStop) window._activePrayerScannerState.faceStop()
      if (window._activePrayerScannerState.html5Qrcode) {
        window._activePrayerScannerState.html5Qrcode.stop().catch(() => {})
      }
    } catch (e) {}
    if (window._activePrayerScannerState.focusInterval) clearInterval(window._activePrayerScannerState.focusInterval)
    if (window._activePrayerScannerState.syncInterval) clearInterval(window._activePrayerScannerState.syncInterval)
    if (window._activePrayerScannerState.countdownInterval) clearInterval(window._activePrayerScannerState.countdownInterval)
  }

  window._activePrayerScannerState = {
    html5Qrcode: null,
    focusInterval: null,
    syncInterval: null,
    countdownInterval: null,
    faceStop: null
  }

  // Setup memory of synced IDs for today and prefill from device history
  if (!window._syncedStudentIdsToday) window._syncedStudentIdsToday = new Set()

  const todayVal = _localDateValue(new Date())
  let deviceHistory = JSON.parse(localStorage.getItem('prayer_scan_history_today') || '[]')
  deviceHistory = deviceHistory.filter(r => r.check_date === todayVal)
  localStorage.setItem('prayer_scan_history_today', JSON.stringify(deviceHistory))
  deviceHistory.forEach(r => window._syncedStudentIdsToday.add(r.student_id))

  let inputMode = localStorage.getItem('prayer_scan_input_mode') || 'camera' // 'camera' | 'gun'
  let deviceMode = localStorage.getItem('prayer_scan_device_mode') || 'single' // 'single' | 'dual'
  const locationChoices = _prayerScannerLocationChoices(student)
  const savedActiveLocation = localStorage.getItem('prayer_scan_active_location')
  let activeLocation = locationChoices.some(loc => loc.id === savedActiveLocation)
    ? savedActiveLocation
    : (locationChoices[0]?.id || 'musolla_male')
  let recordStatus = localStorage.getItem('prayer_scan_record_status') || 'pray'
  let isSyncing = false
  let lastPrayerSyncError = null
  let scannerSystemsStarted = false
  let scanWindowExpired = false
  let prayerFaceStream = null, prayerFaceTimer = null, prayerFaceModel = null, prayerFaceBusy = false
  let prayerFaceStartRequestId = 0
  let prayerFaceHasDetection = false, prayerFaceMatchRejected = false
  let prayerFaceActiveMatchMode = 'server-cache'
  let prayerFaceTemplates = []
  let prayerFaceFullscreenPlaceholder = null, prayerFaceFullscreenOriginalStyle = null, prayerFaceOriginalBodyOverflow = '', prayerFaceOriginalResultPopupZIndex = ''
  const prayerFaceCandidates = new Map(), prayerFaceProcessedIds = new Set(), prayerFaceCancelledIds = new Set(), prayerFaceCancelledMisses = new Map(), prayerFaceSuccesses = new Map(), prayerFaceSuccessTimers = new Map()
  const prayerFaceRecentMatches = new Map()
  const savedFaceMatchMode = localStorage.getItem(PRAYER_FACE_MATCH_MODE_KEY) === 'local' ? 'local' : 'server-cache'
  let scannerResultColumns = localStorage.getItem('prayer_scan_result_columns') === 'one' ? 'one' : 'two'
  const scannerAmanahPosterUrl = `${import.meta.env.BASE_URL || '/'}prayer-scanner-amanah.png`

  function renderUI() {
    const today = _localDateValue(new Date())
    const weekN = getWeekNumber(today, systemConfig)
    const locationOptionsHtml = locationChoices.map(loc => `
      <option value="${loc.id}" ${activeLocation === loc.id ? 'selected' : ''}>${loc.icon} ${loc.label}${loc.detail ? ` (${loc.detail})` : ''}</option>
    `).join('')
    const modalLocationOptionsHtml = locationChoices.map(loc => `
      <option value="${loc.id}">${loc.icon} ${loc.label}${loc.detail ? ` (${loc.detail})` : ''}</option>
    `).join('')
    const html = `
      <!-- Flash green screen overlay -->
      <div id="scanner-flash" class="fixed inset-0 pointer-events-none z-50 bg-emerald-500 opacity-0 transition-opacity duration-150 hidden"></div>
      <div id="scanner-time-warning-border" class="hidden fixed inset-0 pointer-events-none z-[60] border-4 border-red-500 rounded-[2rem] animate-pulse"></div>
      <div id="scanner-result-popup" class="hidden fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-sm items-center justify-center p-4" role="status" aria-live="polite"></div>
      <div id="scanner-expired-modal" class="hidden fixed inset-0 z-[110] bg-slate-950/85 backdrop-blur-sm items-center justify-center p-5" role="alertdialog" aria-modal="true">
        <div class="w-full max-w-md rounded-3xl bg-white p-7 text-center shadow-2xl border border-amber-100">
          <div class="mx-auto mb-4 w-20 h-20 rounded-full bg-amber-50 flex items-center justify-center text-5xl">⏰</div>
          <h2 class="text-2xl font-extrabold text-slate-900">หมดเวลาสแกน</h2>
          <p class="mt-3 text-base font-semibold leading-relaxed text-emerald-800">ขอให้องค์อัลลอฮฺทรงตอบรับละหมาดของนักเรียน</p>
          <p class="mt-3 text-sm text-gray-500">ระบบปิดรับการสแกนแล้ว</p>
        </div>
      </div>

      ${!isOperatorTeacher ? `
      <div id="scanner-amanah-modal" class="fixed inset-0 z-[90] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center px-4 py-6">
        <div class="w-full max-w-3xl max-h-[92vh] overflow-hidden bg-white rounded-3xl shadow-2xl border border-emerald-100 flex flex-col">
          <div class="flex-1 overflow-y-auto bg-emerald-950/5">
            <img id="scanner-amanah-poster" src="${scannerAmanahPosterUrl}" alt="นาซีฮัทถึงนักเรียนแกนนำผู้รับผิดชอบการสแกนละหมาด"
              class="w-full h-auto block"
              onerror="this.classList.add('hidden');document.getElementById('scanner-amanah-fallback')?.classList.remove('hidden')" />
            <div id="scanner-amanah-fallback" class="hidden p-5 space-y-4">
              <div class="bg-emerald-900 text-white px-5 py-4 text-center rounded-2xl">
                <p class="text-[11px] font-bold tracking-[0.18em] uppercase text-emerald-100">นาซีฮัท</p>
                <h3 class="text-lg font-extrabold leading-snug mt-1">ถึงนักเรียนแกนนำผู้รับผิดชอบการสแกนละหมาด</h3>
              </div>
              <div class="rounded-2xl bg-emerald-50 border border-emerald-100 p-4">
                <p class="text-sm font-extrabold text-emerald-900 leading-relaxed">
                  หน้าที่นี้คืออะมานะห์ที่ได้รับความไว้วางใจจากเพื่อน ครู และที่สำคัญคือความรับผิดชอบต่ออัลลอฮ์
                </p>
                <p class="text-xs text-emerald-700 leading-relaxed mt-2">
                  ทุกการสแกนควรสะท้อนความจริง ผู้ที่มาละหมาดจริงควรได้รับสิทธิ์ของเขา และผู้ที่ไม่ได้มาละหมาดไม่ควรถูกบันทึกแทน
                </p>
              </div>
              <div class="space-y-2.5 text-sm text-gray-700">
                <div class="flex gap-3">
                  <span class="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-extrabold flex-shrink-0">1</span>
                  <p class="leading-relaxed"><b>สแกนเฉพาะผู้ที่อยู่ต่อหน้า</b> และมาละหมาดจริงเท่านั้น</p>
                </div>
                <div class="flex gap-3">
                  <span class="w-7 h-7 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-extrabold flex-shrink-0">2</span>
                  <p class="leading-relaxed"><b>ห้ามฝากสแกน สแกนแทน หรือบันทึกข้อมูลเท็จ</b> เพราะเป็นการทำลายความไว้วางใจ</p>
                </div>
                <div class="flex gap-3">
                  <span class="w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-extrabold flex-shrink-0">3</span>
                  <p class="leading-relaxed">ระบบมีการบันทึกเวลา จุดสแกน ผู้สแกน วิธีบันทึก และตรวจสอบย้อนหลังได้</p>
                </div>
              </div>
            </div>
          </div>
          <div class="p-4 bg-white border-t border-emerald-100">
            <button id="btn-ack-scanner-amanah" class="w-full py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-extrabold shadow-lg shadow-emerald-200/60 active:scale-95 transition">
              ข้าพเจ้าอ่านและรับทราบแล้ว
            </button>
          </div>
        </div>
      </div>
      ` : ''}

      ${!isOperatorTeacher ? `
      <div id="scanner-location-modal" class="hidden fixed inset-0 z-[90] bg-slate-950/70 backdrop-blur-sm items-center justify-center px-4 py-6">
        <div class="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-emerald-100 overflow-hidden">
          <div class="bg-emerald-900 text-white px-5 py-4 text-center">
            <p class="text-[11px] font-bold tracking-[0.18em] uppercase text-emerald-100">เลือกจุดสแกน</p>
            <h3 class="text-lg font-extrabold leading-snug mt-1">กรุณายืนยันจุดที่กำลังปฏิบัติหน้าที่</h3>
          </div>
          <div class="p-4 space-y-3">
            <p class="text-xs text-gray-500 leading-relaxed text-center">
              ระบบจะบันทึกจุดนี้ไปพร้อมกับทุกการสแกนในรอบนี้ กรุณาเลือกให้ตรงกับสถานที่จริงก่อนเปิดกล้อง
            </p>
            <label for="scanner-location-modal-select" class="sr-only">เลือกสถานที่สแกน</label>
            <select id="scanner-location-modal-select" class="w-full min-h-14 appearance-auto rounded-2xl border-2 border-emerald-200 bg-white px-4 py-4 text-base font-bold text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-100">
              <option value="" selected>แตะเพื่อเลือกสถานที่</option>
              ${modalLocationOptionsHtml}
            </select>
          </div>
          <div class="p-4 bg-gray-50 border-t border-gray-100">
            <button id="btn-confirm-scanner-location" disabled class="w-full py-3 rounded-2xl bg-gray-300 text-white text-sm font-extrabold shadow-sm cursor-not-allowed transition">
              ยืนยันจุดสแกนและเปิดระบบ
            </button>
          </div>
        </div>
      </div>
      ` : ''}

      <!-- Header with back button -->
      <div class="flex items-center gap-3 mb-5">
        <button id="scanner-btn-back" class="px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-500 hover:bg-gray-50 active:scale-95 transition-all shadow-sm">
          ← กลับ
        </button>
        <div class="min-w-0">
          <h2 class="font-extrabold text-gray-800 text-lg leading-tight">🕌 บันทึกเวลากิจกรรมละหมาด (สภานักเรียน)</h2>
          <p class="text-xs text-gray-400 mt-0.5">ผู้สแกน: ${student.full_name} · สัปดาห์ที่ ${weekN}</p>
        </div>
      </div>

      <div id="scanner-countdown-panel" class="${isOperatorTeacher ? 'bg-indigo-50 border-indigo-100 text-indigo-700' : 'bg-emerald-50 border-emerald-100 text-emerald-800'} rounded-3xl border-2 px-5 py-5 mb-5 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4 text-center sm:text-left shadow-md transition-colors">
        <div class="min-w-0">
          <p class="text-xs font-extrabold uppercase tracking-wider opacity-80">${isOperatorTeacher ? 'สิทธิ์คุณครู' : (hasExtendedScanWindow ? 'สิทธิ์ประธาน/รองประธาน' : 'สิทธิ์นักเรียนแกนนำ')}</p>
          <p id="scanner-window-label" class="text-sm font-bold mt-1">${isOperatorTeacher ? 'คุณครูเข้าใช้งานได้ตลอดเวลา' : `ช่วงสแกน ${scanWindow.startLabel} - ${scanWindow.endLabel} น.`}</p>
        </div>
        <div class="min-w-[190px] rounded-2xl border border-white bg-white/90 px-6 py-3 text-center shadow-inner">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-500">เวลาคงเหลือ</p>
          <p id="scanner-countdown" class="mt-1 font-mono text-5xl font-black leading-none tracking-wider ${isOperatorTeacher ? 'text-indigo-700' : 'text-emerald-700'} tabular-nums">${isOperatorTeacher ? '∞' : '--:--'}</p>
        </div>
      </div>

      <!-- Settings panel -->
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 mb-4">
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">ช่องทางสแกน</label>
            <div class="flex rounded-xl bg-gray-100 p-0.5 border border-gray-200/50">
              <button id="opt-input-camera" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${inputMode === 'camera' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500'}">
                📷 ใช้กล้อง
              </button>
              <button id="opt-input-gun" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${inputMode === 'gun' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500'}">
                🔌 ปืนยิงสแกน
              </button>
            </div>
          </div>
          <div>
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">โหมดจอแสดงผล</label>
            <div class="flex rounded-xl bg-gray-100 p-0.5 border border-gray-200/50">
              <button id="opt-device-single" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${deviceMode === 'single' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500'}">
                📱 เครื่องเดียว
              </button>
              <button id="opt-device-dual" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${deviceMode === 'dual' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500'}">
                📡 แยกสองเครื่อง
              </button>
            </div>
          </div>
        </div>

        <div class="border-t border-gray-100 pt-3 mb-3">
          <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">📍 จุดพื้นที่สแกนปัจจุบัน (Active Location)</label>
          <select id="opt-active-location" class="w-full text-xs font-bold bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500">
            ${locationOptionsHtml}
          </select>
        </div>

        ${(student.gender === 'หญิง' || !!student.teacher_code) ? `
        <div class="border-t border-gray-100 pt-3 mb-3">
          <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">📝 สถานะบันทึกเมื่อสแกน (Record Status)</label>
          <div class="flex rounded-xl bg-gray-100 p-0.5 border border-gray-200/50">
            <button id="opt-status-pray" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${recordStatus === 'pray' ? 'bg-emerald-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}">
              🟢 ละหมาดปกติ
            </button>
            <button id="opt-status-usor" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${recordStatus === 'usor' ? 'bg-purple-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}">
              🟣 บันทึกอูโซร
            </button>
          </div>
        </div>
        ` : ''}

        <!-- iPad Monitor Display Link -->
        <div id="dual-monitor-link-area" class="mt-3.5 pt-3.5 border-t border-gray-100 flex items-center justify-between gap-3 ${deviceMode === 'dual' ? '' : 'hidden'}">
          <div class="min-w-0">
            <h4 class="font-bold text-xs text-gray-700">📡 เปิดหน้าจอแสดงผลจอแยก</h4>
            <p class="text-[10px] text-gray-400 mt-0.5">เปิดลิงก์นี้บน iPad เครื่องที่ 2 เพื่อยืนยันตัวตนให้นักเรียนเห็น</p>
          </div>
          <button id="btn-open-monitor" class="px-3 py-1.5 bg-emerald-500 text-white font-bold text-xs rounded-lg hover:bg-emerald-600 shadow transition-all flex-shrink-0 active:scale-95">
            เปิดหน้าจอแยก ↗
          </button>
        </div>
      </div>

      <!-- Live Sync status panel -->
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 mb-4 flex items-center justify-between gap-4">
        <div class="min-w-0">
          <div class="flex items-center gap-2">
            <span id="sync-indicator" class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <h4 id="sync-title" class="font-bold text-xs text-gray-700">ซิงก์สำเร็จทั้งหมดแล้ว</h4>
          </div>
          <p id="sync-desc" class="text-[10px] text-gray-400 mt-0.5">พร้อมบันทึกประวัติละหมาด</p>
        </div>
        <button id="btn-manual-sync" class="px-3 py-1.5 bg-gray-100 text-gray-700 font-bold text-xs rounded-lg hover:bg-gray-200 transition-all flex-shrink-0 active:scale-95">
          ซิงก์ตอนนี้
        </button>
      </div>

      <!-- Scanners Area -->
      <input id="scanner-gun-input" type="text" inputmode="none" autocomplete="off" aria-label="รับข้อมูลจากเครื่องยิง QR" class="pointer-events-none absolute h-px w-px opacity-0" />
      <div id="scanner-view-camera" class="relative overflow-hidden bg-slate-950 rounded-3xl w-full max-w-sm mx-auto aspect-square border border-slate-800 shadow-inner flex flex-col items-center justify-center p-0 mb-4 ${inputMode === 'camera' ? '' : 'hidden'}">
        <div id="camera-reader" class="w-full h-full rounded-2xl overflow-hidden"></div>
        <video id="prayer-face-video" autoplay playsinline muted class="absolute inset-0 hidden h-full w-full object-cover"></video>
        <div id="prayer-face-overlays" class="pointer-events-none absolute inset-0 z-10 overflow-hidden"></div>
        <div id="prayer-face-match-result" class="pointer-events-none absolute right-3 top-[4.5rem] z-20 hidden max-h-[calc(100dvh-5.5rem)] w-[min(24rem,calc(100vw-2rem))] space-y-2 overflow-y-auto"></div>
        <div id="prayer-face-fullscreen-toolbar" class="pointer-events-none absolute inset-x-4 top-4 z-30 hidden flex items-start justify-between gap-3">
          <div id="prayer-face-fullscreen-status" class="rounded-xl bg-slate-950/75 px-4 py-3 text-sm font-bold text-white shadow-lg">กำลังเตรียมกล้อง…</div>
          <button type="button" id="prayer-face-fullscreen-exit" class="pointer-events-auto flex h-12 shrink-0 items-center gap-2 rounded-xl border border-white/30 bg-slate-950/80 px-4 text-sm font-extrabold text-white shadow-lg">× ปิดกล้อง</button>
        </div>
        
        <!-- Custom Square Viewfinder Overlay -->
        <div id="prayer-qr-overlay" class="absolute inset-0 pointer-events-none z-10 flex items-center justify-center overflow-hidden">
          <!-- Dark semi-transparent background -->
          <div class="absolute inset-0 bg-black/35"></div>
          <!-- Viewfinder Frame -->
          <div class="relative w-56 h-56 rounded-3xl border-2 border-white/20 bg-transparent shadow-[0_0_0_9999px_rgba(0,0,0,0.4)] flex items-center justify-center overflow-hidden">
            <!-- Neon Corner Brackets -->
            <div class="absolute top-0 left-0 w-6 h-6 border-t-[3.5px] border-l-[3.5px] border-emerald-400 rounded-tl-md"></div>
            <div class="absolute top-0 right-0 w-6 h-6 border-t-[3.5px] border-r-[3.5px] border-emerald-400 rounded-tr-md"></div>
            <div class="absolute bottom-0 left-0 w-6 h-6 border-b-[3.5px] border-l-[3.5px] border-emerald-400 rounded-bl-md"></div>
            <div class="absolute bottom-0 right-0 w-6 h-6 border-b-[3.5px] border-r-[3.5px] border-emerald-400 rounded-br-md"></div>
            <!-- Laser Sweeper Line -->
            <div class="w-full h-[2.5px] bg-emerald-400 opacity-90 absolute top-0 shadow-[0_0_8px_rgba(52,211,153,0.85)] animate-laser-move"></div>
          </div>
        </div>
      </div>

      <div id="prayer-face-camera-controls" class="mx-auto mb-4 w-full max-w-sm ${inputMode === 'camera' ? '' : 'hidden'}">
        <label for="prayer-face-match-mode" class="mb-1.5 block text-[11px] font-bold text-gray-500">วิธีเทียบใบหน้า</label>
        <select id="prayer-face-match-mode" class="mb-2 min-h-10 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700">
          <option value="server-cache" ${savedFaceMatchMode === 'server-cache' ? 'selected' : ''}>เทียบผ่านฐานข้อมูล · จำผลที่จับคู่แล้วชั่วคราว</option>
          <option value="local" ${savedFaceMatchMode === 'local' ? 'selected' : ''}>ทดลองเทียบในเครื่อง · โหลดแม่แบบตอนเริ่มสแกน</option>
        </select>
        <p class="mb-2 text-[10px] leading-relaxed text-gray-400">โหมดในเครื่องโหลดเฉพาะเวกเตอร์แม่แบบผ่านสิทธิ์ผู้สแกน เก็บไว้ระหว่างเปิดกล้อง และล้างเมื่อหยุดสแกน</p>
        <div class="flex gap-2">
        <button type="button" id="prayer-face-start" class="min-h-11 flex-1 rounded-xl bg-indigo-600 px-3 py-2 text-sm font-bold text-white">สแกนด้วยใบหน้า</button>
        <button type="button" id="prayer-face-stop" class="hidden min-h-11 flex-1 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-bold text-gray-700">กลับไปสแกน QR</button>
        </div>
      </div>

      <style>
        @keyframes laser-sweep {
          0% { top: 0%; opacity: 0.3; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0.3; }
        }
        .animate-laser-move {
          animation: laser-sweep 2.8s infinite ease-in-out;
        }
      </style>

      <div id="scanner-view-gun" class="border border-dashed border-gray-300 bg-white rounded-3xl py-12 px-6 text-center shadow-sm mb-4 transition-all relative ${inputMode === 'gun' ? '' : 'hidden'}">
        <div class="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
          <span class="text-3xl animate-pulse">🔌</span>
        </div>
        <h3 class="font-bold text-sm text-gray-800">เชื่อมต่อเครื่องสแกน (Scanner Gun) เรียบร้อย</h3>
        <p class="text-xs text-gray-400 mt-1">นำปืนยิงสแกนเนอร์บาร์โค้ดสแกนที่ QR Code ของนักเรียนได้ทันที</p>
        <span class="inline-block mt-4 px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-full border border-emerald-100">ระบบรักษาโฟกัสอัตโนมัติค้างไว้</span>
      </div>

      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 mb-4">
        <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">กรอกรหัสแทน QR Code</label>
        <div class="flex gap-2">
          <input id="scanner-manual-code-input" type="text" inputmode="numeric" autocomplete="off" placeholder="รหัสนักเรียน"
            class="flex-1 min-w-0 text-sm border border-gray-200 rounded-xl px-4 py-2.5 font-mono bg-white focus:outline-none focus:ring-2 focus:ring-emerald-300" />
          <button id="btn-submit-manual-scan" class="px-4 py-2.5 rounded-xl bg-slate-800 text-white text-xs font-bold hover:bg-slate-700 transition active:scale-95 flex-shrink-0">
            บันทึก
          </button>
        </div>
        <p class="text-[10px] text-gray-400 mt-1.5">ใช้เฉพาะกรณีสแกนไม่ติดหรือ QR Code หาย จำกัด ${(() => {
          const n = parseInt(systemConfig.prayerManualEntryMonthlyLimit ?? '2', 10)
          return Number.isFinite(n) ? Math.max(0, n) : 2
        })()} ครั้ง/เดือน/คน</p>
      </div>

      <!-- Active Check-In Popup Overlay -->
      <div id="scanner-feedback-container" class="hidden my-4 relative z-30 transition-all duration-300"></div>

      <!-- Roster Lookup Status -->
      <div id="roster-status" class="px-4 py-2 bg-gray-100 rounded-xl text-center text-[10px] text-gray-400 mb-4 border border-gray-200/50">
        บัญชีรายชื่อสภานักเรียน: โหลดแล้ว ${roster.length} คน
      </div>

      <!-- Today's Local Scans List -->
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
        <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
          <h3 class="font-bold text-gray-700 text-xs uppercase tracking-wider">ประวัติการสแกนในเครื่องวันนี้</h3>
          <span id="scan-count-badge" class="px-2 py-0.5 bg-emerald-50 border border-emerald-100 rounded-full text-emerald-700 text-[10px] font-bold">0 คน</span>
        </div>
        <div id="scan-list" class="divide-y divide-gray-50 max-h-60 overflow-y-auto">
          <div class="text-center py-6 text-xs text-gray-400">ยังไม่มีประวัติสแกนวันนี้</div>
        </div>
      </div>
    `
    const contentContainer = document.getElementById('stu-content') || document.getElementById('main-content')
    if (contentContainer) {
      contentContainer.innerHTML = `<div class="w-full max-w-2xl mx-auto px-4 sm:px-6 py-4 pb-6 animate-fade">${html}</div>`
    }

    // Bind Back Button
    document.getElementById('scanner-btn-back').addEventListener('click', () => {
      stopCamera()
      if (window._activePrayerScannerState) {
        if (window._activePrayerScannerState.focusInterval) clearInterval(window._activePrayerScannerState.focusInterval)
        if (window._activePrayerScannerState.syncInterval) clearInterval(window._activePrayerScannerState.syncInterval)
        if (window._activePrayerScannerState.countdownInterval) clearInterval(window._activePrayerScannerState.countdownInterval)
      }
      if (navEl) navEl.classList.remove('hidden')

      const sidebar = document.getElementById('sidebar')
      const mainWrapper = document.querySelector('.md\\:ml-64') || document.querySelector('body > div.md\\:ml-64')
      if (sidebar) sidebar.classList.remove('hidden')
      if (mainWrapper) mainWrapper.classList.add('md:ml-64')

      if (onBack) {
        onBack()
        return
      }
      if (student.teacher_code) {
        import('./views.js').then(({ renderPrayerAdmin }) => {
          renderPrayerAdmin(student)
        })
      } else {
        window._stuNav('overview')
      }
    })

    // Option: Input mode
    document.getElementById('opt-input-camera').addEventListener('click', () => {
      setInputMode('camera')
    })
    document.getElementById('opt-input-gun').addEventListener('click', () => {
      setInputMode('gun')
    })
    document.getElementById('prayer-face-start')?.addEventListener('click', startPrayerFaceMode)
    document.getElementById('prayer-face-match-mode')?.addEventListener('change', event => {
      const mode = event.currentTarget.value === 'local' ? 'local' : 'server-cache'
      localStorage.setItem(PRAYER_FACE_MATCH_MODE_KEY, mode)
    })
    document.getElementById('prayer-face-stop')?.addEventListener('click', () => stopPrayerFaceMode())
    document.getElementById('prayer-face-fullscreen-exit')?.addEventListener('click', () => stopPrayerFaceMode())

    // Option: Device mode
    document.getElementById('opt-device-single').addEventListener('click', () => {
      setDeviceMode('single')
    })
    document.getElementById('opt-device-dual').addEventListener('click', () => {
      setDeviceMode('dual')
    })

    // Link: Display Screen
    document.getElementById('btn-open-monitor').addEventListener('click', () => {
      window.open('/pp5online/prayer-monitor.html', '_blank')
    })

    // Button: Manual sync
    document.getElementById('btn-manual-sync').addEventListener('click', () => {
      triggerBackgroundSync()
    })

    const manualInput = document.getElementById('scanner-manual-code-input')
    const manualBtn = document.getElementById('btn-submit-manual-scan')
    const submitManualCode = () => {
      const code = manualInput?.value.trim()
      if (!code) {
        showToast('กรุณากรอกรหัสนักเรียน', 'warning')
        manualInput?.focus()
        return
      }
      manualInput.value = ''
      processCheckIn(code, { inputMethod: 'manual' })
    }
    manualBtn?.addEventListener('click', submitManualCode)
    manualInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        submitManualCode()
      }
    })

    const locationSelect = document.getElementById('opt-active-location')
    const modalLocationSelect = document.getElementById('scanner-location-modal-select')
    let modalSelectedLocation = ''
    const setLocationConfirmEnabled = (enabled) => {
      const btn = document.getElementById('btn-confirm-scanner-location')
      if (!btn) return
      btn.disabled = !enabled
      btn.className = enabled
        ? 'w-full py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-extrabold shadow-lg shadow-emerald-200/60 active:scale-95 transition'
        : 'w-full py-3 rounded-2xl bg-gray-300 text-white text-sm font-extrabold shadow-sm cursor-not-allowed transition'
    }
    const setActiveLocationValue = (value, { toast = false } = {}) => {
      if (!locationChoices.some(loc => loc.id === value)) return
      activeLocation = value
      localStorage.setItem('prayer_scan_active_location', activeLocation)
      if (locationSelect) locationSelect.value = activeLocation
      if (toast) showToast('เปลี่ยนจุดสแกนปัจจุบันสำเร็จ', 'info')
    }

    // Option: Active location
    locationSelect?.addEventListener('change', (e) => {
      setActiveLocationValue(e.target.value, { toast: true })
      if (inputMode === 'gun') {
        setTimeout(() => {
          const scannerInput = document.getElementById('scanner-gun-input')
          if (scannerInput && !scanWindowExpired) scannerInput.focus()
        }, 350)
      }
    })
    locationSelect?.addEventListener('input', (e) => {
      setActiveLocationValue(e.target.value)
    })
    const updateModalLocation = () => {
      modalSelectedLocation = modalLocationSelect?.value || ''
      if (modalSelectedLocation) setActiveLocationValue(modalSelectedLocation)
      setLocationConfirmEnabled(!!modalSelectedLocation)
    }
    modalLocationSelect?.addEventListener('change', updateModalLocation)
    modalLocationSelect?.addEventListener('input', updateModalLocation)

    // Option: Record status (only if female student or teacher)
    if (student.gender === 'หญิง' || !!student.teacher_code) {
      document.getElementById('opt-status-pray').addEventListener('click', () => {
        setRecordStatus('pray')
      })
      document.getElementById('opt-status-usor').addEventListener('click', () => {
        setRecordStatus('usor')
      })
    }

    const startScannerSystems = () => {
      if (scannerSystemsStarted) return
      if (!isOperatorTeacher && !_isPrayerTimeWindow(systemConfig, hasExtendedScanWindow)) {
        expirePrayerScanWindow()
        return
      }
      scannerSystemsStarted = true
      updateQueueUI()
      startCountdown()
      if (inputMode === 'camera') {
        startCamera()
      } else {
        startScannerGun()
      }
    }

    const openLocationModal = () => {
      const locationModal = document.getElementById('scanner-location-modal')
      if (!locationModal) {
        startScannerSystems()
        return
      }
      modalSelectedLocation = ''
      if (modalLocationSelect) modalLocationSelect.value = ''
      setLocationConfirmEnabled(false)
      locationModal.classList.remove('hidden')
      locationModal.classList.add('flex')
    }

    document.getElementById('btn-confirm-scanner-location')?.addEventListener('click', () => {
      if (!modalSelectedLocation) {
        showToast('กรุณาเลือกจุดสแกนก่อนเปิดระบบ', 'warning')
        return
      }
      setActiveLocationValue(modalSelectedLocation)
      document.getElementById('scanner-location-modal')?.remove()
      startScannerSystems()
    })

    updateQueueUI()
    const amanahModal = document.getElementById('scanner-amanah-modal')
    if (amanahModal) {
      document.getElementById('btn-ack-scanner-amanah')?.addEventListener('click', () => {
        amanahModal.remove()
        openLocationModal()
      })
    } else {
      openLocationModal()
    }
  }

  function setInputMode(mode) {
    if (mode === inputMode) return
    stopPrayerFaceMode({ restartQR: false })
    inputMode = mode
    localStorage.setItem('prayer_scan_input_mode', mode)
    
    if (mode === 'camera') {
      stopScannerGun()
      document.getElementById('scanner-view-gun').classList.add('hidden')
      document.getElementById('scanner-view-camera').classList.remove('hidden')
      startCamera()
    } else {
      stopCamera()
      document.getElementById('scanner-view-camera').classList.add('hidden')
      document.getElementById('scanner-view-gun').classList.remove('hidden')
      startScannerGun()
    }
    
    // Update Option active classes
    document.getElementById('opt-input-camera').className = `flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${mode === 'camera' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500'}`
    document.getElementById('opt-input-gun').className = `flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${mode === 'gun' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500'}`
    document.getElementById('prayer-face-camera-controls')?.classList.toggle('hidden', mode !== 'camera')
  }

  function setDeviceMode(mode) {
    if (mode === deviceMode) return
    deviceMode = mode
    localStorage.setItem('prayer_scan_device_mode', mode)

    const linkArea = document.getElementById('dual-monitor-link-area')
    if (mode === 'dual') {
      linkArea.classList.remove('hidden')
    } else {
      linkArea.classList.add('hidden')
    }

    // Update Option active classes
    document.getElementById('opt-device-single').className = `flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${mode === 'single' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500'}`
    document.getElementById('opt-device-dual').className = `flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${mode === 'dual' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500'}`
  }

  function setRecordStatus(mode) {
    if (mode === recordStatus) return
    recordStatus = mode
    localStorage.setItem('prayer_scan_record_status', mode)

    const btnPray = document.getElementById('opt-status-pray')
    const btnUsor = document.getElementById('opt-status-usor')
    if (btnPray && btnUsor) {
      btnPray.className = `flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${mode === 'pray' ? 'bg-emerald-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`
      btnUsor.className = `flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${mode === 'usor' ? 'bg-purple-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`
    }
    showToast(`เปลี่ยนโหมดบันทึกเป็น: ${mode === 'pray' ? 'ละหมาดปกติ' : 'อูโซร'}`, 'info')
  }

  function startCountdown() {
    if (isOperatorTeacher) return
    const countdownEl = document.getElementById('scanner-countdown')
    const panelEl = document.getElementById('scanner-countdown-panel')
    const borderEl = document.getElementById('scanner-time-warning-border')
    if (!countdownEl || !panelEl || !borderEl) return

    const tick = () => {
      if (scanWindowExpired) return
      const remaining = _prayerScanRemainingSeconds(systemConfig, hasExtendedScanWindow)
      countdownEl.textContent = _fmtRemaining(remaining)
      const warning = remaining <= PRAYER_SCAN_WARNING_SECONDS
      panelEl.classList.toggle('bg-red-50', warning)
      panelEl.classList.toggle('border-red-200', warning)
      panelEl.classList.toggle('text-red-700', warning)
      panelEl.classList.toggle('bg-emerald-50', !warning)
      panelEl.classList.toggle('border-emerald-100', !warning)
      panelEl.classList.toggle('text-emerald-800', !warning)
      countdownEl.classList.toggle('text-red-700', warning)
      countdownEl.classList.toggle('text-emerald-700', !warning)
      borderEl.classList.toggle('hidden', !warning)
      if (remaining <= 0) {
        expirePrayerScanWindow()
      }
    }

    tick()
    window._activePrayerScannerState.countdownInterval = setInterval(tick, 1000)
  }

  // ─── Camera Handler ────────────────────────────────────────────────────────
  async function startCamera() {
    if (scanWindowExpired) return
    try {
      await assertScanMethodEnabled('prayer_dhuhr', 'qr')
      let lastScannedCode = null
      let lastScannedTime = 0
      const html5Qrcode = await startPrayerCamera("camera-reader", (decodedText) => {
        if (decodedText === lastScannedCode && Date.now() - lastScannedTime < 1800) return
        lastScannedCode = decodedText
        lastScannedTime = Date.now()
        processCheckIn(decodedText)
      })
      window._activePrayerScannerState.html5Qrcode = html5Qrcode
    } catch (err) {
      console.error('Camera open failed:', err)
      showToast('ไม่สามารถเปิดใช้งานกล้องได้: ' + (err.message || 'ไม่มีสิทธิ์เข้าถึง'), 'error')
    }
  }

  function stopCamera() {
    if (window._activePrayerScannerState && window._activePrayerScannerState.html5Qrcode) {
      window._activePrayerScannerState.html5Qrcode.stop().catch(() => {})
      window._activePrayerScannerState.html5Qrcode = null
    }
  }

  function enterPrayerFaceFullscreen() {
    const scannerView = document.getElementById('scanner-view-camera')
    if (!scannerView) return
    if (!prayerFaceFullscreenPlaceholder) {
      prayerFaceFullscreenPlaceholder = document.createComment('prayer-face-fullscreen-placeholder')
      scannerView.parentNode?.insertBefore(prayerFaceFullscreenPlaceholder, scannerView)
      prayerFaceFullscreenOriginalStyle = scannerView.getAttribute('style')
      prayerFaceOriginalBodyOverflow = document.body.style.overflow
      prayerFaceOriginalResultPopupZIndex = document.getElementById('scanner-result-popup')?.style.zIndex || ''
      document.body.appendChild(scannerView)
    }
    Object.assign(scannerView.style, {
      position: 'fixed', inset: '0', zIndex: '100', width: '100vw', height: '100dvh',
      maxWidth: 'none', aspectRatio: 'auto', margin: '0', borderRadius: '0', border: '0', padding: '0',
    })
    document.body.style.overflow = 'hidden'
    const qrResultPopup = document.getElementById('scanner-result-popup')
    if (qrResultPopup) qrResultPopup.style.zIndex = '120'
    document.getElementById('prayer-face-fullscreen-toolbar')?.classList.remove('hidden')
    const result = document.getElementById('prayer-face-match-result')
    if (result) Object.assign(result.style, {
      top: '4.5rem', right: '1rem', bottom: 'auto', left: 'auto',
      width: 'min(24rem, calc(100vw - 2rem))', maxHeight: 'calc(100dvh - 5.5rem)',
    })
    document.getElementById('prayer-face-video')?.classList.replace('object-cover', 'object-contain')
  }

  function exitPrayerFaceFullscreen() {
    const scannerView = document.getElementById('scanner-view-camera')
    if (prayerFaceFullscreenPlaceholder && scannerView) prayerFaceFullscreenPlaceholder.replaceWith(scannerView)
    prayerFaceFullscreenPlaceholder = null
    if (scannerView) {
      if (prayerFaceFullscreenOriginalStyle == null) scannerView.removeAttribute('style')
      else scannerView.setAttribute('style', prayerFaceFullscreenOriginalStyle)
    }
    prayerFaceFullscreenOriginalStyle = null
    document.body.style.overflow = prayerFaceOriginalBodyOverflow
    prayerFaceOriginalBodyOverflow = ''
    const qrResultPopup = document.getElementById('scanner-result-popup')
    if (qrResultPopup) qrResultPopup.style.zIndex = prayerFaceOriginalResultPopupZIndex
    prayerFaceOriginalResultPopupZIndex = ''
    document.getElementById('prayer-face-fullscreen-toolbar')?.classList.add('hidden')
    const result = document.getElementById('prayer-face-match-result')
    if (result) result.removeAttribute('style')
    document.getElementById('prayer-face-video')?.classList.replace('object-contain', 'object-cover')
  }

  function prayerFaceFullscreenStatus(message) {
    const status = document.getElementById('prayer-face-fullscreen-status')
    if (status) status.textContent = message
  }

  function updateCancelledFacePresence(seenIds) {
    for (const id of prayerFaceCancelledIds) {
      if (seenIds.has(id)) { prayerFaceCancelledMisses.delete(id); continue }
      const missedFrames = (prayerFaceCancelledMisses.get(id) || 0) + 1
      if (missedFrames >= 2) {
        prayerFaceCancelledIds.delete(id)
        prayerFaceCancelledMisses.delete(id)
        prayerFaceProcessedIds.delete(id)
      } else prayerFaceCancelledMisses.set(id, missedFrames)
    }
  }

  function showPrayerFaceMatches() {
    const result = document.getElementById('prayer-face-match-result')
    if (!result) return
    const status = document.getElementById('prayer-face-fullscreen-status')
    const successes = [...prayerFaceSuccesses.values()].sort((left, right) => left.recordedAt - right.recordedAt)
    if (!successes.length) {
      result.classList.add('hidden')
      result.dataset.renderKey = ''
      if (status) status.textContent = prayerFaceCancelledIds.size
        ? 'รายการยกเลิกแล้ว · ให้นักเรียนออกจากภาพก่อนสแกนต่อ'
        : prayerFaceHasDetection && prayerFaceMatchRejected
        ? 'พบใบหน้า แต่ยังไม่พบแม่แบบที่ตรง · ตรวจสอบว่าลงทะเบียนคนนี้แล้ว'
        : prayerFaceHasDetection ? 'กำลังยืนยันผลจับคู่ใบหน้า…' : 'กำลังค้นหาใบหน้าที่ลงทะเบียน…'
      return
    }
    result.classList.remove('hidden')
    if (status) status.textContent = `บันทึกแล้ว ${successes.length} คน · กด × ภายใน 3 วินาทีเพื่อยกเลิก`
    const renderKey = successes.map(item => `${item.student.id}:${item.recordedAt}`).join('|')
    if (result.dataset.renderKey === renderKey) return
    const previousTops = new Map([...result.children].map(card => [card.dataset.prayerFaceCard, card.getBoundingClientRect().top]))
    result.dataset.renderKey = renderKey
    result.innerHTML = successes.map(item => {
      const name = _htmlEsc(item.student.full_name || 'นักเรียน')
      const photo = item.student.image_url
        ? `<img src="${_htmlEsc(item.student.image_url)}" alt="รูป${name}" class="h-14 w-14 shrink-0 rounded-xl border border-white/40 object-cover object-top">`
        : `<div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-xl font-extrabold text-emerald-800">${name.charAt(0) || 'น'}</div>`
      return `<div data-prayer-face-card="${item.student.id}" class="pointer-events-auto flex items-center gap-2.5 rounded-2xl bg-emerald-700 p-2.5 text-white shadow-lg shadow-emerald-950/20">${photo}<div class="min-w-0 flex-1"><p class="truncate text-sm font-extrabold">${name}</p><p class="mt-0.5 truncate text-[11px] text-emerald-50">${_htmlEsc(item.student.student_code)} · ${_roomDisplay(item.student.main_room)}</p></div><span class="rounded-full bg-white/20 px-2 py-1 text-[10px] font-bold text-white">สำเร็จ</span><button type="button" data-prayer-face-undo="${_htmlEsc(item.student.id)}" class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/95 text-2xl font-bold leading-none text-rose-700 shadow-sm hover:bg-white disabled:opacity-60" aria-label="ยกเลิกการสแกน ${name}">×</button></div>`
    }).join('')
    for (const card of result.children) {
      const previousTop = previousTops.get(card.dataset.prayerFaceCard)
      if (previousTop == null) continue
      const offset = previousTop - card.getBoundingClientRect().top
      if (offset && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) card.animate([{ transform: `translateY(${offset}px)` }, { transform: 'translateY(0)' }], { duration: 180, easing: 'cubic-bezier(.2,.8,.2,1)' })
    }
    result.querySelectorAll('[data-prayer-face-undo]').forEach(button => button.addEventListener('click', async event => {
      const cancelButton = event.currentTarget
      const id = Number(cancelButton.dataset.prayerFaceUndo)
      const item = prayerFaceSuccesses.get(id)
      if (!item) return
      clearTimeout(prayerFaceSuccessTimers.get(id))
      prayerFaceSuccessTimers.delete(id)
      cancelButton.disabled = true
      cancelButton.textContent = '…'
      const cancelled = await undoScan(id, item.student.full_name)
      if (cancelled) {
        prayerFaceSuccesses.delete(id)
        prayerFaceCancelledIds.add(id)
        prayerFaceCancelledMisses.delete(id)
      } else {
        prayerFaceSuccessTimers.set(id, setTimeout(() => removePrayerFaceSuccess(id, item), 3000))
      }
      showPrayerFaceMatches()
    }))
  }

  function removePrayerFaceSuccess(id, item) {
    prayerFaceSuccessTimers.delete(id)
    if (prayerFaceSuccesses.get(id) !== item) return
    prayerFaceSuccesses.delete(id)
    showPrayerFaceMatches()
  }

  function addPrayerFaceSuccess(id, student, similarity) {
    clearTimeout(prayerFaceSuccessTimers.get(id))
    const item = { student, similarity, recordedAt: Date.now() }
    prayerFaceSuccesses.set(id, item)
    prayerFaceSuccessTimers.set(id, setTimeout(() => removePrayerFaceSuccess(id, item), 3000))
    showPrayerFaceMatches()
  }

  async function startPrayerFaceMode() {
    if (scanWindowExpired || inputMode !== 'camera') return
    const requestId = ++prayerFaceStartRequestId
    const start = document.getElementById('prayer-face-start')
    const stop = document.getElementById('prayer-face-stop')
    const report = message => {
      if (start) start.textContent = message
      const status = document.getElementById('prayer-face-fullscreen-status')
      if (status) status.textContent = message
    }
    if (start) { start.disabled = true; report('กำลังเตรียมโมเดลใบหน้า…') }
    try {
      await assertScanMethodEnabled('prayer_dhuhr', 'face')
      stopCamera()
      enterPrayerFaceFullscreen()
      document.getElementById('scanner-view-camera')?.classList.replace('aspect-square', 'aspect-[4/3]')
      const video = document.getElementById('prayer-face-video')
      video?.classList.remove('hidden')
      document.getElementById('camera-reader')?.classList.add('hidden')
      document.getElementById('prayer-qr-overlay')?.classList.add('hidden')
      window._activePrayerScannerState.faceStop = () => stopPrayerFaceMode({ restartQR: false })
      const stream = await startPrayerFaceCamera(video)
      if (requestId !== prayerFaceStartRequestId) { stopPrayerFaceCamera(video, stream); return }
      prayerFaceStream = stream
      prayerFaceFullscreenStatus('กล้องเปิดแล้ว · กำลังเตรียมโมเดลตรวจจับใบหน้า…')
      prayerFaceModel = await getPrayerFaceModel({ onProgress: report })
      if (requestId !== prayerFaceStartRequestId) return
      await preparePrayerFaceLiveness(report)
      if (requestId !== prayerFaceStartRequestId) return
      prayerFaceActiveMatchMode = document.getElementById('prayer-face-match-mode')?.value === 'local' ? 'local' : 'server-cache'
      prayerFaceRecentMatches.clear()
      prayerFaceTemplates = []
      if (prayerFaceActiveMatchMode === 'local') {
        try {
          prayerFaceTemplates = await loadPrayerFaceMatchTemplates(supabase, report)
          if (requestId !== prayerFaceStartRequestId) { prayerFaceTemplates = []; return }
          report(`โหลดแม่แบบใบหน้า ${prayerFaceTemplates.length} คนแล้ว · กำลังเปิดกล้องสแกน`)
        } catch (error) {
          if (requestId !== prayerFaceStartRequestId) return
          console.warn('Local face templates unavailable; using server matching:', error)
          prayerFaceActiveMatchMode = 'server-cache'
          const modeSelect = document.getElementById('prayer-face-match-mode')
          if (modeSelect) modeSelect.value = 'server-cache'
          localStorage.setItem(PRAYER_FACE_MATCH_MODE_KEY, 'server-cache')
          showToast('โหลดแม่แบบในเครื่องไม่สำเร็จ · กลับไปใช้การเทียบผ่านฐานข้อมูล', 'warning')
        }
      }
      startScannerGun()
      if (start) start.classList.add('hidden')
      stop?.classList.remove('hidden')
      prayerFaceTimer = setInterval(async () => {
        if (prayerFaceBusy || !prayerFaceStream || video.readyState < 2) return
        prayerFaceBusy = true
        try {
          const detected = await getPrayerFaceEmbeddings(prayerFaceModel, video)
          if (!detected.length) {
            prayerFaceHasDetection = false
            prayerFaceMatchRejected = false
            renderPrayerFaceOverlays(document.getElementById('prayer-face-overlays'), [], video)
            prayerFaceCandidates.clear()
            prayerFaceRecentMatches.clear()
            for (const id of prayerFaceProcessedIds) if (!prayerFaceCancelledIds.has(id)) prayerFaceProcessedIds.delete(id)
            updateCancelledFacePresence(new Set())
            showPrayerFaceMatches()
            return
          }
          const embeddings = detected.map(face => face.embedding)
          let data
          if (prayerFaceActiveMatchMode === 'local') {
            data = matchPrayerFaceEmbeddingsLocally(embeddings, prayerFaceTemplates)
          } else {
            const cached = matchRecentPrayerFaceTracks(detected, [...prayerFaceRecentMatches.values()])
            const unresolved = cached.map((row, index) => row.matched ? -1 : index).filter(index => index >= 0)
            const remoteRows = new Map()
            if (unresolved.length) {
              const { data: remoteData, error } = await supabase.rpc('prayer_face_match_candidates', {
                p_embeddings: unresolved.map(index => embeddings[index]),
                p_prayer_period: 'dhuhr',
              })
              if (error) throw error
              for (const row of remoteData ?? []) {
                const originalIndex = unresolved[Number(row.face_index)]
                if (originalIndex !== undefined) remoteRows.set(originalIndex, { ...row, face_index: originalIndex })
              }
            }
            const cachedIds = new Set(cached.filter(row => row.matched).map(row => Number(row.student?.id)))
            const assignedIds = new Set()
            data = cached.map((row, index) => {
              let result = row.matched ? row : (remoteRows.get(index) ?? { face_index: index, matched: false })
              const id = Number(result.student?.id)
              if (result.matched && Number.isFinite(id)) {
                if (assignedIds.has(id) || (!row.matched && cachedIds.has(id))) result = { face_index: index, matched: false, similarity: result.similarity, reason: 'ambiguous' }
                else assignedIds.add(id)
              }
              return { ...result, face_index: index }
            })
          }
          prayerFaceHasDetection = true
          prayerFaceMatchRejected = !data.some(row => row.matched && row.student)
          const results = new Map((data ?? []).map(row => [Number(row.face_index), row]))
          const matches = new Map((data ?? []).filter(row => row.matched && row.student).map(row => [Number(row.face_index), row]))
          renderPrayerFaceOverlays(document.getElementById('prayer-face-overlays'), detected.map((face, index) => ({ ...face, matchResult: results.get(index), student: matches.get(index)?.student })), video)
          const seenIds = new Set()
          for (const row of data ?? []) {
            if (!row.matched || !row.student) continue
            const id = Number(row.student.id)
            seenIds.add(id)
            const previous = prayerFaceCandidates.get(id)
            const count = previous ? previous.count + 1 : 1
            prayerFaceCandidates.set(id, { student: row.student, similarity: row.similarity, count, seenAt: Date.now() })
            prayerFaceRecentMatches.set(id, { student: row.student, embedding: Float32Array.from(embeddings[row.face_index] ?? []), box: detected[row.face_index]?.box })
            if (count >= 2 && !prayerFaceProcessedIds.has(id) && !prayerFaceCancelledIds.has(id)) {
              prayerFaceProcessedIds.add(id)
              const recorded = await processCheckIn(row.student.student_code, { inputMethod: 'face' })
              if (recorded) addPrayerFaceSuccess(id, row.student, row.similarity)
              else prayerFaceFullscreenStatus('รายการนี้บันทึกไม่ได้หรือสแกนไปแล้ว · ตรวจสอบสถานะก่อนลองใหม่')
            }
          }
          for (const [id, item] of prayerFaceCandidates) {
            if (!seenIds.has(id) || Date.now() - item.seenAt >= 8000) {
              prayerFaceCandidates.delete(id)
              if (!prayerFaceCancelledIds.has(id)) prayerFaceProcessedIds.delete(id)
            }
          }
          for (const id of prayerFaceRecentMatches.keys()) if (!seenIds.has(id)) prayerFaceRecentMatches.delete(id)
          updateCancelledFacePresence(seenIds)
          showPrayerFaceMatches()
        } catch (error) {
          renderPrayerFaceOverlays(document.getElementById('prayer-face-overlays'), [], video)
          prayerFaceFullscreenStatus(error.message || 'ตรวจจับใบหน้าไม่สำเร็จ')
          showPrayerFaceMatches()
        }
        finally { prayerFaceBusy = false }
      }, 1400)
      prayerFaceFullscreenStatus('กล้องพร้อมแล้ว · หันหน้าเข้ากล้อง ระบบจะบันทึกอัตโนมัติเมื่อจับคู่ตรงกันต่อเนื่อง')
      showToast('เปิดกล้องสแกนใบหน้าแล้ว', 'success')
    } catch (error) {
      if (requestId !== prayerFaceStartRequestId) return
      stopPrayerFaceMode({ restartQR: true })
      if (start) { start.classList.remove('hidden'); start.disabled = false; start.textContent = 'ลองเปิดกล้องสแกนใบหน้าอีกครั้ง' }
      showToast(error.message || 'เปิดกล้องสแกนใบหน้าไม่สำเร็จ', 'error')
    }
  }

  function stopPrayerFaceMode({ restartQR = true } = {}) {
    prayerFaceStartRequestId += 1
    if (prayerFaceTimer) clearInterval(prayerFaceTimer)
    prayerFaceTimer = null
    stopScannerGun()
    exitPrayerFaceFullscreen()
    prayerFaceHasDetection = false
    prayerFaceMatchRejected = false
    stopPrayerFaceCamera(document.getElementById('prayer-face-video'), prayerFaceStream)
    prayerFaceStream = null
    prayerFaceCandidates.clear()
    prayerFaceRecentMatches.clear()
    prayerFaceTemplates = []
    prayerFaceActiveMatchMode = 'server-cache'
    prayerFaceProcessedIds.clear()
    prayerFaceCancelledIds.clear()
    prayerFaceCancelledMisses.clear()
    for (const timeout of prayerFaceSuccessTimers.values()) clearTimeout(timeout)
    prayerFaceSuccessTimers.clear()
    prayerFaceSuccesses.clear()
    renderPrayerFaceOverlays(document.getElementById('prayer-face-overlays'), [], null)
    document.getElementById('camera-reader')?.classList.remove('hidden')
    document.getElementById('prayer-qr-overlay')?.classList.remove('hidden')
    document.getElementById('scanner-view-camera')?.classList.replace('aspect-[4/3]', 'aspect-square')
    document.getElementById('prayer-face-match-result')?.classList.add('hidden')
    document.getElementById('prayer-face-start')?.classList.remove('hidden')
    const start = document.getElementById('prayer-face-start')
    if (start) { start.disabled = false; start.textContent = 'สแกนด้วยใบหน้า' }
    document.getElementById('prayer-face-stop')?.classList.add('hidden')
    if (restartQR && inputMode === 'camera' && !scanWindowExpired) startCamera()
  }

  // ─── Scanner Gun Wedge Handler ─────────────────────────────────────────────
  function startScannerGun() {
    if (scanWindowExpired) return
    const gunInput = document.getElementById('scanner-gun-input')
    if (!gunInput) return
    if (gunInput.dataset.prayerGunBound !== 'true') {
      let scanBuffer = ''
      gunInput.dataset.prayerGunBound = 'true'
      gunInput.addEventListener('keydown', (e) => {
        if (scanWindowExpired) {
          e.preventDefault()
          return
        }
        if (e.key === 'Enter') {
          e.preventDefault()
          const code = (scanBuffer || gunInput.value).trim()
          scanBuffer = ''
          gunInput.value = ''
          if (code) processCheckIn(code)
          return
        }
        if (e.code && /^(?:Digit|Numpad)[0-9]$/.test(e.code)) {
          e.preventDefault()
          scanBuffer += e.code.slice(-1)
          return
        }
        if (e.key?.length === 1) {
          e.preventDefault()
          scanBuffer += e.key
        }
      })
    }

    // Keep wedge input auto-focused continuously
    gunInput.focus()
    const focusInterval = setInterval(() => {
      const activeElement = document.activeElement
      const isUserEditingControl = activeElement !== gunInput &&
        (activeElement?.matches('select, input, textarea') || activeElement?.isContentEditable)
      if (activeElement !== gunInput && !isUserEditingControl && document.getElementById('scanner-gun-input')) {
        gunInput.focus()
      }
    }, 1000)
    window._activePrayerScannerState.focusInterval = focusInterval
  }

  function stopScannerGun() {
    if (window._activePrayerScannerState && window._activePrayerScannerState.focusInterval) {
      clearInterval(window._activePrayerScannerState.focusInterval)
      window._activePrayerScannerState.focusInterval = null
    }
  }

  function expirePrayerScanWindow() {
    if (isOperatorTeacher || scanWindowExpired) return
    scanWindowExpired = true
    if (prayerFaceStream || prayerFaceFullscreenPlaceholder) stopPrayerFaceMode({ restartQR: false })
    stopCamera()
    stopScannerGun()
    const resultPopup = document.getElementById('scanner-result-popup')
    resultPopup?.classList.add('hidden')
    resultPopup?.classList.remove('flex')
    const expiredModal = document.getElementById('scanner-expired-modal')
    expiredModal?.classList.remove('hidden')
    expiredModal?.classList.add('flex')
    const manualInput = document.getElementById('scanner-manual-code-input')
    const manualButton = document.getElementById('btn-submit-manual-scan')
    const gunInput = document.getElementById('scanner-gun-input')
    document.getElementById('opt-input-camera')?.setAttribute('disabled', 'true')
    document.getElementById('opt-input-gun')?.setAttribute('disabled', 'true')
    if (gunInput) gunInput.disabled = true
    if (manualInput) manualInput.disabled = true
    if (manualButton) manualButton.disabled = true
  }

  // ─── Main Check-in Handler ──────────────────────────────────────────────────
  async function processCheckIn(studentRawCode, options = {}) {
    console.log('[Scanner] Raw scanned text:', studentRawCode)
    if (!studentRawCode) return false
    const inputMethod = ['manual', 'face'].includes(options.inputMethod) ? options.inputMethod : 'qr'
    if (inputMethod === 'qr') {
      try { await assertScanMethodEnabled('prayer_dhuhr', 'qr') }
      catch (error) { showToast(error.message, 'warning'); return false }
    }

    if (scanWindowExpired) return false
    if (!isOperatorTeacher && !_isPrayerTimeWindow(systemConfig, hasExtendedScanWindow)) {
      expirePrayerScanWindow()
      return false
    }

    let studentCode = String(studentRawCode).trim()
    let isQrCodeExpired = false

    if (studentCode.startsWith('SQ:')) {
      const parts = studentCode.split(':')
      if (parts.length === 3) {
        const [, actualCode, timestampStr] = parts
        const qrTime = parseInt(timestampStr, 10)
        const nowTime = Math.floor(Date.now() / 1000)
        const timeDiff = nowTime - qrTime
        const expiryLimit = parseInt(systemConfig.studentQrExpirySeconds || '60', 10)
        console.log(`[Scanner] Dynamic QR parsed - Code: ${actualCode}, QR Time: ${qrTime}, Now: ${nowTime}, Diff: ${timeDiff}s, Allowed Expiry: ${expiryLimit}s`)

        if (isNaN(qrTime) || timeDiff > expiryLimit || timeDiff < -expiryLimit) {
          isQrCodeExpired = true
          studentCode = actualCode.trim()
        } else {
          studentCode = actualCode.trim()
        }
      } else {
        console.warn('[Scanner] Invalid SQ payload parts count:', parts.length)
        playBeep('error')
        showScanFeedback(null, studentRawCode, 'รูปแบบ QR Code ไม่ถูกต้อง')
        return false
      }
    }

    // Roster Lookup (instant offline lookup)
    const student = roster.find(s => String(s.student_code).trim() === studentCode)
    console.log('[Scanner] Lookup result for code:', studentCode, student ? student.full_name : 'not found')

    if (isQrCodeExpired) {
      console.warn('[Scanner] QR Code has expired')
      const expiryLimit = parseInt(systemConfig.studentQrExpirySeconds || '60', 10)
      playBeep('error', student?.gender)
      showScanFeedback(student, studentCode, `QR Code นี้หมดอายุแล้ว (เกิน ${expiryLimit} วินาที)`)
      return false
    }

    if (!student) {
      playBeep('error')
      showScanFeedback(null, studentCode, 'ไม่พบข้อมูลนักเรียนรหัสนี้')
      return false
    }

    const locationError = _malePrayerLocationError(student, activeLocation)
    if (locationError) {
      playBeep('error', student.gender)
      showScanFeedback(student, studentCode, locationError)
      return false
    }

    const today = _localDateValue(new Date())
    const operatorRoom = _sameRoomValue(operatorUser.main_room)
    const targetRoom = _sameRoomValue(student.main_room)
    const sameRoomFlag = !!operatorRoom && !!targetRoom && operatorRoom === targetRoom
    if (!isOperatorTeacher && sameRoomFlag && _sameRoomGuardEnabledForGender(student.gender, systemConfig)) {
      playBeep('error', student.gender)
      showScanFeedback(student, studentCode, 'ระบบป้องกันการบันทึกนักเรียนห้องเดียวกับผู้สแกนกำลังเปิดอยู่')
      return false
    }

    // Prevent Double Checks in same session/queue
    const queue = JSON.parse(localStorage.getItem('prayer_scan_queue') || '[]')
    const isAlreadyQueued = queue.some(r => r.student_id === student.id && r.check_date === today)
    if (isAlreadyQueued) {
      playBeep('duplicate', student.gender)
      showScanFeedback(student, studentCode, 'เช็คชื่อซ้ำ! มีชื่อในคิวรอส่งขึ้นเซิร์ฟเวอร์แล้ว')
      return false
    }

    if (window._syncedStudentIdsToday.has(student.id)) {
      playBeep('duplicate', student.gender)
      showScanFeedback(student, studentCode, 'เช็คชื่อซ้ำ! บันทึกข้อมูลวันนี้ไปแล้ว')
      return false
    }

    if (inputMethod === 'manual') {
      const limitRaw = parseInt(systemConfig.prayerManualEntryMonthlyLimit ?? '2', 10)
      const limit = Number.isFinite(limitRaw) ? Math.max(0, limitRaw) : 2
      if (limit === 0) {
        playBeep('error', student.gender)
        showScanFeedback(student, studentCode, 'ระบบปิดการบันทึกด้วยการกรอกรหัสอยู่')
        return false
      }
      const queuedManualCount = queue.filter(r => {
        if (r.student_id !== student.id || r.input_method !== 'manual' || !r.check_date) return false
        return String(r.check_date).slice(0, 7) === today.slice(0, 7)
      }).length
      try {
        const usedCount = await getMonthlyManualPrayerEntryCount(student.id, today)
        if (usedCount + queuedManualCount >= limit) {
          playBeep('error', student.gender)
          showScanFeedback(student, studentCode, `ใช้สิทธิ์กรอกรหัสครบ ${limit} ครั้งในเดือนนี้แล้ว`)
          return false
        }
      } catch (err) {
        console.warn('Manual prayer count check failed:', err)
        playBeep('error', student.gender)
        showScanFeedback(student, studentCode, 'ตรวจสอบจำนวนครั้งกรอกรหัสไม่สำเร็จ กรุณาเช็กว่าได้รัน patch_prayer_scanner_safety.sql แล้ว')
        return false
      }
    }

    if (scanWindowExpired || (!isOperatorTeacher && !_isPrayerTimeWindow(systemConfig, hasExtendedScanWindow))) {
      expirePrayerScanWindow()
      return false
    }

    const weekN = getWeekNumber(today, systemConfig)
    let finalStatus = recordStatus
    let statusWarning = ''
    if (finalStatus === 'usor' && student.gender === 'ชาย') {
      finalStatus = 'pray'
      statusWarning = ' (เปลี่ยนเป็นละหมาดเนื่องจากเป็นนักเรียนชาย)'
    }

    const scannerName = operatorUser.teacher_code
      ? `${operatorUser.full_name} (ครู)`
      : `${operatorUser.full_name} (รหัส ${operatorUser.student_code || '—'})`

    const newRecord = {
      student_id: student.id,
      main_room: student.main_room,
      check_date: today,
      status: finalStatus,
      week_number: weekN,
      location: activeLocation,
      full_name: student.full_name,
      student_code: student.student_code,
      scanned_by: scannerName,
      input_method: inputMethod,
      scanner_code: operatorUser.teacher_code || operatorUser.student_code || null,
      scanner_name: operatorUser.full_name || null,
      scanner_room: operatorUser.main_room || null,
      scanner_gender: operatorUser.gender || null,
      same_room_flag: sameRoomFlag
    }

    // Append queue
    queue.push(newRecord)

    // นักเรียนแกนนำที่รับหน้าที่สแกนอยู่ที่จุดละหมาด ให้บันทึกสถานะของตนเองเป็นละหมาด
    // เมื่อมีการสแกนนักเรียนสำเร็จครั้งแรกของวัน โดยใช้คิวเดิมเพื่อรองรับกรณีออฟไลน์
    const scannerId = Number(operatorUser?.id)
    const scannerAlreadyQueued = queue.some(item => Number(item.student_id) === scannerId && item.check_date === today)
    const scannerAlreadyRecorded = window._syncedStudentIdsToday.has(scannerId)
    if (!isOperatorTeacher && operatorUser?.can_scan_prayer && scannerId && scannerId !== Number(student.id) && !scannerAlreadyQueued && !scannerAlreadyRecorded) {
      queue.push({
        student_id: scannerId,
        main_room: operatorUser.main_room,
        check_date: today,
        status: 'pray',
        week_number: weekN,
        location: activeLocation,
        full_name: operatorUser.full_name,
        student_code: operatorUser.student_code,
        scanned_by: null,
        input_method: 'qr',
        scanner_code: null,
        scanner_name: null,
        scanner_room: null,
        scanner_gender: null,
        same_room_flag: false,
      })
      window._syncedStudentIdsToday.add(scannerId)
    }
    localStorage.setItem('prayer_scan_queue', JSON.stringify(queue))

    // Add to device history
    let deviceHistory = JSON.parse(localStorage.getItem('prayer_scan_history_today') || '[]')
    deviceHistory = deviceHistory.filter(r => r.check_date === today)
    if (!deviceHistory.some(r => r.student_id === student.id)) {
      deviceHistory.unshift({
        student_id: student.id,
        full_name: student.full_name,
        student_code: student.student_code,
        main_room: student.main_room,
        check_date: today,
        status: finalStatus,
        input_method: inputMethod,
        same_room_flag: sameRoomFlag
      })
      localStorage.setItem('prayer_scan_history_today', JSON.stringify(deviceHistory))
    }
    
    // Save locally synced cache
    window._syncedStudentIdsToday.add(student.id)

    // Feedbacks
    playBeep('success', student.gender)
    triggerScreenFlash()
    const methodLabel = inputMethod === 'manual' ? ' (กรอกรหัส)' : inputMethod === 'face' ? ' (สแกนใบหน้า)' : ''
    showScanFeedback(student, studentCode, `บันทึกสำเร็จลงเครื่องแล้ว${methodLabel}${statusWarning}`, true, finalStatus)
    
    updateQueueUI()

    // Trigger sync in background
    triggerBackgroundSync()
    return true
  }

  // ─── Feedback Panel Layouts ────────────────────────────────────────────────
  function showScanFeedback(student, code, message, isSuccess = false, status = 'pray') {
    const container = document.getElementById('scanner-feedback-container')
    if (!container) return
    if (scanWindowExpired) return

    const resultPopup = document.getElementById('scanner-result-popup')
    if (inputMode === 'gun' && student && resultPopup) {
      const isDuplicate = String(message).includes('เช็คชื่อซ้ำ')
      const badgeStyle = isSuccess
        ? 'bg-emerald-100 text-emerald-800'
        : isDuplicate ? 'bg-amber-100 text-amber-900' : 'bg-rose-100 text-rose-900'
      const borderStyle = isSuccess ? 'border-emerald-400' : isDuplicate ? 'border-amber-300' : 'border-rose-300'
      const messageStyle = isSuccess ? 'text-emerald-700' : isDuplicate ? 'text-amber-800' : 'text-rose-700'
      const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      })[char])
      const studentName = escapeHtml(student.full_name || 'นักเรียน')
      const studentCode = escapeHtml(student.student_code || code || '')
      const studentRoom = escapeHtml(_roomDisplay(student.main_room))
      const photo = student.image_url
        ? `<img src="${escapeHtml(student.image_url)}" alt="รูป${studentName}" class="w-full h-full object-cover object-top" />`
        : `<div class="w-full h-full flex items-center justify-center bg-emerald-50 text-emerald-700 text-7xl font-extrabold">${studentName.charAt(0) || 'น'}</div>`
      const today = _localDateValue(new Date())
      const pendingStudentIds = new Set(JSON.parse(localStorage.getItem('prayer_scan_queue') || '[]').map(item => item.student_id))
      const previousScans = JSON.parse(localStorage.getItem('prayer_scan_history_today') || '[]')
        .filter(item => item.check_date === today && item.student_id !== student.id)
        .slice(0, 10)
      const previousScansHtml = previousScans.length
        ? previousScans.map((item, index) => {
            const previousStudent = roster.find(candidate => candidate.id === item.student_id)
            const previousName = escapeHtml(item.full_name || previousStudent?.full_name || 'นักเรียน')
            const previousCode = escapeHtml(item.student_code || previousStudent?.student_code || '')
            const previousRoom = escapeHtml(_roomDisplay(item.main_room || previousStudent?.main_room))
            const previousPhoto = previousStudent?.image_url
              ? `<img src="${escapeHtml(previousStudent.image_url)}" alt="" class="h-full w-full object-cover object-top" loading="lazy" />`
              : `<span class="text-lg font-extrabold text-emerald-700">${previousName.charAt(0) || 'น'}</span>`
            const wasQueued = pendingStudentIds.has(item.student_id)
            const statusLabel = wasQueued ? 'รอซิงก์' : item.status === 'usor' ? 'อูโซร' : 'สำเร็จ'
            const statusStyle = wasQueued ? 'bg-amber-100 text-amber-800' : item.status === 'usor' ? 'bg-purple-100 text-purple-800' : 'bg-emerald-100 text-emerald-800'
            return `<div class="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-3 py-2.5 text-left shadow-sm">
              <span class="w-7 flex-shrink-0 text-center font-mono text-xs font-bold text-slate-400">${index + 1}</span>
              <div class="h-12 w-10 flex-shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-emerald-50 flex items-center justify-center">${previousPhoto}</div>
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-bold text-slate-800">${previousName}</p>
                <p class="truncate text-[11px] text-slate-500">${previousCode} · ${previousRoom}</p>
              </div>
              <span class="flex-shrink-0 rounded-full px-2 py-1 text-[10px] font-bold ${statusStyle}">${statusLabel}</span>
              <button type="button" data-result-undo-history data-sid="${item.student_id}" data-name="${escapeHtml(item.full_name || previousStudent?.full_name || 'นักเรียน')}" class="flex-shrink-0 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-2 text-[11px] font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-50" aria-label="ยกเลิกการสแกน ${previousName}">ยกเลิก</button>
            </div>`
          }).join('')
        : '<div class="rounded-2xl border border-dashed border-slate-200 px-4 py-10 text-center text-sm text-slate-400">ยังไม่มีรายการสแกนก่อนหน้าในวันนี้</div>'
      resultPopup.innerHTML = `
        <div id="scanner-result-popup-card" class="relative flex h-[94vh] w-full flex-col ${scannerResultColumns === 'two' ? 'max-w-6xl' : 'max-w-xl'} overflow-hidden rounded-3xl bg-white p-4 pt-16 sm:p-6 sm:pt-16 text-center shadow-2xl border-4 ${borderStyle}">
          <div class="absolute right-3 top-3 z-10 flex items-center gap-2">
            <div class="flex rounded-xl border border-slate-200 bg-slate-50 p-1" role="group" aria-label="รูปแบบการแสดงผล">
              <button type="button" data-result-columns="one" aria-pressed="${scannerResultColumns === 'one'}" class="rounded-lg px-3 py-2 text-xs font-extrabold transition ${scannerResultColumns === 'one' ? 'bg-emerald-600 text-white shadow' : 'text-slate-600 hover:bg-white'}">1 คอลัมน์</button>
              <button type="button" data-result-columns="two" aria-pressed="${scannerResultColumns === 'two'}" class="rounded-lg px-3 py-2 text-xs font-extrabold transition ${scannerResultColumns === 'two' ? 'bg-emerald-600 text-white shadow' : 'text-slate-600 hover:bg-white'}">2 คอลัมน์</button>
            </div>
            <button id="scanner-result-popup-close" type="button" aria-label="ปิดผลการสแกน" class="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-3xl font-bold leading-none text-gray-600 shadow hover:bg-gray-100 active:scale-95">×</button>
          </div>
          <div id="scanner-result-popup-grid" class="grid min-h-0 flex-1 ${scannerResultColumns === 'two' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'} gap-4">
            <section class="flex min-h-0 flex-col items-center justify-center overflow-y-auto rounded-2xl bg-slate-50 p-3 sm:p-5">
              <p class="inline-flex items-center gap-2 rounded-full px-5 py-3 text-base sm:text-lg font-extrabold ${badgeStyle}">
                <span class="text-xl">${isSuccess ? '✓' : isDuplicate ? '↻' : '!'}</span>${isSuccess ? 'สแกนสำเร็จ' : isDuplicate ? 'ตรวจพบการสแกนซ้ำ' : 'สแกนไม่ผ่าน'}
              </p>
              <div class="mx-auto mt-3 ${scannerResultColumns === 'two' ? 'h-[min(54vh,560px)] w-[min(38vw,440px)]' : 'h-[min(52vh,520px)] w-[min(72vw,360px)]'} max-w-full overflow-hidden rounded-3xl border-4 border-white bg-white shadow-lg">${photo}</div>
              <h2 class="mt-4 text-3xl sm:text-4xl lg:text-5xl leading-tight font-extrabold text-slate-900">${studentName}</h2>
              <p class="mt-2 text-xl sm:text-2xl font-bold text-slate-600">รหัส ${studentCode} · ห้อง ${studentRoom}</p>
              <p class="mt-3 text-lg sm:text-xl font-bold ${messageStyle}">${escapeHtml(message)}</p>
              ${isSuccess ? `<button type="button" data-result-undo-current data-sid="${student.id}" data-name="${studentName}" class="mt-4 min-h-12 w-full max-w-sm rounded-xl border-2 border-rose-300 bg-rose-50 px-5 py-3 text-base font-extrabold text-rose-700 shadow-sm hover:bg-rose-100 active:scale-[.99]">✕ ยกเลิกการสแกนรายการนี้</button>` : ''}
              <p class="mt-3 text-sm text-gray-400">ผลการสแกนจะแสดงค้างไว้จนกว่าจะสแกนรายการถัดไปหรือหมดเวลาสแกน</p>
            </section>
            <section id="scanner-result-popup-history" class="${scannerResultColumns === 'two' ? 'flex' : 'hidden'} min-h-0 flex-col rounded-2xl bg-slate-50 p-3 sm:p-4 text-left">
              <div class="mb-3 flex items-center justify-between gap-2">
                <h3 class="font-extrabold text-slate-800">รายการสแกนก่อนหน้า</h3>
                <span class="text-xs font-semibold text-slate-500">สูงสุด 10 รายการ · วันนี้</span>
              </div>
              <div class="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pr-1">${previousScansHtml}</div>
            </section>
          </div>
        </div>`
      resultPopup.classList.remove('hidden')
      resultPopup.classList.add('flex')
      resultPopup.querySelectorAll('[data-result-columns]').forEach(button => {
        button.addEventListener('click', () => {
          scannerResultColumns = button.dataset.resultColumns === 'one' ? 'one' : 'two'
          localStorage.setItem('prayer_scan_result_columns', scannerResultColumns)
          const card = resultPopup.querySelector('#scanner-result-popup-card')
          const grid = resultPopup.querySelector('#scanner-result-popup-grid')
          const history = resultPopup.querySelector('#scanner-result-popup-history')
          card?.classList.toggle('max-w-6xl', scannerResultColumns === 'two')
          card?.classList.toggle('max-w-xl', scannerResultColumns === 'one')
          grid?.classList.toggle('md:grid-cols-2', scannerResultColumns === 'two')
          history?.classList.toggle('hidden', scannerResultColumns === 'one')
          history?.classList.toggle('flex', scannerResultColumns === 'two')
          resultPopup.querySelectorAll('[data-result-columns]').forEach(option => {
            const selected = option.dataset.resultColumns === scannerResultColumns
            option.setAttribute('aria-pressed', String(selected))
            option.className = `rounded-lg px-3 py-2 text-xs font-extrabold transition ${selected ? 'bg-emerald-600 text-white shadow' : 'text-slate-600 hover:bg-white'}`
          })
        })
      })
      resultPopup.querySelector('#scanner-result-popup-close')?.addEventListener('click', () => {
        resultPopup.classList.add('hidden')
        resultPopup.classList.remove('flex')
      })
      resultPopup.querySelector('[data-result-undo-current]')?.addEventListener('click', async event => {
        const button = event.currentTarget
        button.disabled = true
        button.textContent = 'กำลังยกเลิก…'
        const cancelled = await undoScan(Number(button.dataset.sid), button.dataset.name || 'นักเรียน')
        if (!cancelled) { button.disabled = false; button.textContent = '✕ ยกเลิกการสแกนรายการนี้'; return }
        resultPopup.classList.add('hidden')
        resultPopup.classList.remove('flex')
      })
      resultPopup.querySelectorAll('[data-result-undo-history]').forEach(button => {
        button.addEventListener('click', async event => {
          const cancelButton = event.currentTarget
          cancelButton.disabled = true
          cancelButton.textContent = 'กำลังยกเลิก…'
          const cancelled = await undoScan(Number(cancelButton.dataset.sid), cancelButton.dataset.name || 'นักเรียน')
          if (!cancelled) { cancelButton.disabled = false; cancelButton.textContent = 'ยกเลิก'; return }
          showScanFeedback(student, code, message, isSuccess, status)
        })
      })
    } else if (!student && resultPopup) {
      resultPopup.classList.add('hidden')
      resultPopup.classList.remove('flex')
      resultPopup.innerHTML = ''
    }

    if (window._feedbackTimeout) clearTimeout(window._feedbackTimeout)

    if (isSuccess && student) {
      const isUsor = status === 'usor'
      const photoHTML = student.image_url
        ? `<img src="${student.image_url}" class="w-16 h-20 object-cover object-top rounded-xl border border-gray-200" />`
        : `<div class="w-16 h-20 rounded-xl ${isUsor ? 'bg-purple-50 border-purple-100 text-purple-600' : 'bg-emerald-50 border-emerald-100 text-emerald-600'} font-bold text-2xl flex items-center justify-center">${student.full_name.charAt(0)}</div>`

      const badgeHTML = isUsor
        ? `<span class="inline-block px-2 py-0.5 rounded-full bg-purple-50 border border-purple-100 text-purple-700 text-[10px] font-bold">บันทึกอูโซรสำเร็จ</span>`
        : `<span class="inline-block px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-bold">บันทึกผ่านสำเร็จ</span>`

      container.innerHTML = `
        <div class="bg-white/95 border ${isUsor ? 'border-purple-200' : 'border-emerald-200'} rounded-2xl p-3 shadow-lg flex items-center gap-3 animate-slide-up">
          ${photoHTML}
          <div class="flex-1 min-w-0">
            ${badgeHTML}
            <h4 class="font-extrabold text-gray-800 text-sm mt-1 truncate">${student.full_name}</h4>
            <p class="text-xs text-gray-500 truncate">รหัส ${student.student_code} · ห้อง ${_roomDisplay(student.main_room)}</p>
            <p class="text-[10px] text-gray-400 mt-1.5 font-mono">${message}</p>
          </div>
          <button id="btn-undo-scan" data-sid="${student.id}" data-name="${student.full_name}" class="px-2.5 py-2.5 rounded-xl bg-red-50 text-red-600 border border-red-100 hover:bg-red-500 hover:text-white transition-all text-xs font-bold active:scale-95 flex-shrink-0 flex items-center gap-0.5">
            ✕ ยกเลิก
          </button>
        </div>`

      // Store HTML to revert back to if an error scan happens
      window._lastSuccessFeedbackHTML = container.innerHTML
      bindUndoButtonListener(container)

    } else {
      const name = student ? student.full_name : 'ไม่พบข้อมูล'
      const detail = student ? `รหัส ${student.student_code} · ห้อง ${_roomDisplay(student.main_room)}` : `สแกนพบ: ${code}`
      container.innerHTML = `
        <div class="bg-white/95 border border-red-200 rounded-2xl p-3 shadow-lg flex items-center gap-3 animate-slide-up">
          <div class="w-16 h-20 rounded-xl bg-red-50 border border-red-100 text-red-500 font-bold text-2xl flex items-center justify-center">❌</div>
          <div class="flex-1 min-w-0">
            <span class="inline-block px-2 py-0.5 rounded-full bg-red-50 border border-red-100 text-red-700 text-[10px] font-bold">เกิดข้อผิดพลาด</span>
            <h4 class="font-bold text-gray-800 text-sm mt-1 truncate">${name}</h4>
            <p class="text-xs text-gray-500 truncate">${detail}</p>
            <p class="text-xs font-bold text-red-600 mt-1.5">${message}</p>
          </div>
        </div>`

      container.classList.remove('hidden')

      // Auto-revert to last success card or hide after 3.5 seconds
      window._feedbackTimeout = setTimeout(() => {
        if (window._lastSuccessFeedbackHTML) {
          container.innerHTML = window._lastSuccessFeedbackHTML
          bindUndoButtonListener(container)
        } else {
          container.innerHTML = ''
          container.classList.add('hidden')
        }
      }, 3500)
      return
    }

    container.classList.remove('hidden')
  }

  function bindUndoButtonListener(container) {
    const btn = container.querySelector('#btn-undo-scan')
    if (!btn) return
    btn.addEventListener('click', () => {
      const sid = parseInt(btn.dataset.sid, 10)
      const name = btn.dataset.name
      undoScan(sid, name)
    })
  }

  async function undoScan(studentId, fullName) {
    const today = _localDateValue(new Date())

    // Let an in-flight upload finish first so it cannot recreate the row after deletion.
    const syncWaitStartedAt = Date.now()
    while (isSyncing && Date.now() - syncWaitStartedAt < 30000) {
      await new Promise(resolve => setTimeout(resolve, 100))
    }
    if (isSyncing) {
      showToast('รายการยังซิงก์อยู่ รอสักครู่แล้วกดยกเลิกอีกครั้ง', 'warning')
      return false
    }

    // 1. Remove from local queue
    let queue = JSON.parse(localStorage.getItem('prayer_scan_queue') || '[]')
    queue = queue.filter(r => !(r.student_id === studentId && r.check_date === today))
    localStorage.setItem('prayer_scan_queue', JSON.stringify(queue))

    // 2. Remove from local history
    let deviceHistory = JSON.parse(localStorage.getItem('prayer_scan_history_today') || '[]')
    deviceHistory = deviceHistory.filter(r => !(r.student_id === studentId && r.check_date === today))
    localStorage.setItem('prayer_scan_history_today', JSON.stringify(deviceHistory))

    // 3. Remove from local synced cache
    window._syncedStudentIdsToday.delete(studentId)

    // 4. Reset the last success feedback HTML
    window._lastSuccessFeedbackHTML = ''
    const container = document.getElementById('scanner-feedback-container')
    if (container) {
      container.innerHTML = ''
      container.classList.add('hidden')
    }

    // 5. Update UI list and badge counts
    updateQueueUI()

    // 6. Delete from Supabase server
    showToast(`กำลังยกเลิกรายการของ ${fullName}...`, 'info')
    try {
      const { error } = await supabase
        .from('prayer_records')
        .delete()
        .eq('student_id', studentId)
        .eq('check_date', today)
        .is('teacher_id', null)
      if (error) throw error
      showToast(`ยกเลิกบันทึกของ ${fullName} สำเร็จ ✕`, 'success')
    } catch (err) {
      console.warn('Failed to delete from server (offline?):', err)
      showToast(`ยกเลิกในเครื่องสำเร็จ (จะปรับปรุงบนเซิร์ฟเวอร์เมื่อออนไลน์)`, 'warning')
    }
    return true
  }

  function triggerScreenFlash() {
    const flash = document.getElementById('scanner-flash')
    if (!flash) return
    flash.classList.remove('hidden', 'opacity-0')
    flash.classList.add('opacity-40')
    setTimeout(() => {
      flash.classList.remove('opacity-40')
      flash.classList.add('opacity-0')
      setTimeout(() => flash.classList.add('hidden'), 150)
    }, 120)
  }

  // ─── Queue Sync Handling ───────────────────────────────────────────────────
  function updateQueueUI(syncing = false) {
    const queue = JSON.parse(localStorage.getItem('prayer_scan_queue') || '[]')
    let deviceHistory = JSON.parse(localStorage.getItem('prayer_scan_history_today') || '[]')
    const today = _localDateValue(new Date())
    deviceHistory = deviceHistory.filter(r => r.check_date === today)

    // UI badge
    const badge = document.getElementById('scan-count-badge')
    if (badge) {
      badge.textContent = `${deviceHistory.length} คน`
    }

    const indicator = document.getElementById('sync-indicator')
    const title = document.getElementById('sync-title')
    const desc = document.getElementById('sync-desc')

    if (!indicator || !title || !desc) return

    if (syncing) {
      indicator.className = 'w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse'
      title.textContent = 'กำลังซิงก์ประวัติเวลากิจกรรม...'
      desc.textContent = `กำลังส่งข้อมูล ${queue.length} คนขึ้นเซิร์ฟเวอร์`
    } else if (queue.length > 0) {
      indicator.className = `w-2.5 h-2.5 rounded-full ${lastPrayerSyncError ? 'bg-rose-500' : 'bg-amber-500'}`
      title.textContent = lastPrayerSyncError
        ? `ส่งไม่สำเร็จ ${queue.length} รายการ`
        : !navigator.onLine ? `ค้างส่ง ${queue.length} รายการ (ไม่มีอินเทอร์เน็ต)` : `ค้างส่ง ${queue.length} รายการ`
      desc.textContent = lastPrayerSyncError || (!navigator.onLine
        ? 'ข้อมูลยังเก็บในเครื่องและจะลองส่งอีกครั้งเมื่อเชื่อมต่อได้'
        : 'เชื่อมต่อเครือข่ายแล้ว · กำลังรอส่งข้อมูลไปยังเซิร์ฟเวอร์')
    } else {
      indicator.className = 'w-2.5 h-2.5 rounded-full bg-emerald-500'
      title.textContent = 'ซิงก์ข้อมูลทั้งหมดเรียบร้อยแล้ว'
      desc.textContent = 'พร้อมบันทึกประวัติละหมาด'
    }

    // Render list preview using deviceHistory
    const scanList = document.getElementById('scan-list')
    if (scanList) {
      if (deviceHistory.length === 0) {
        scanList.innerHTML = `<div class="text-center py-6 text-xs text-gray-400">ยังไม่มีประวัติสแกนวันนี้</div>`
      } else {
        scanList.innerHTML = deviceHistory.map((r, i) => {
          const isOffline = queue.some(q => q.student_id === r.student_id)
          const isUsor = r.status === 'usor'
          const methodBadgeHTML = r.input_method === 'manual'
            ? `<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-slate-50 text-slate-700 text-[10px] font-bold border border-slate-200">กรอกรหัส</span>`
            : r.input_method === 'face'
              ? `<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-200">สแกนใบหน้า</span>`
              : ''
          const sameRoomBadgeHTML = r.same_room_flag
            ? `<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-100">ห้องเดียวกัน</span>`
            : ''
          const badgeHTML = isOffline
            ? `<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-100 animate-pulse">ออฟไลน์</span>`
            : (isUsor
                ? `<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[10px] font-bold border border-purple-100">อูโซร 🟣</span>`
                : `<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100">✓ สำเร็จ</span>`)

          return `
            <div class="px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
              <span class="text-gray-400 font-mono">${deviceHistory.length - i}</span>
              <div class="flex-1 min-w-0">
                <p class="font-bold text-gray-800 truncate">${r.full_name}</p>
                <p class="text-[10px] text-gray-400 truncate">รหัส ${r.student_code} · ห้อง ${_roomDisplay(r.main_room)}</p>
              </div>
              ${methodBadgeHTML}
              ${sameRoomBadgeHTML}
              ${badgeHTML}
              <button class="btn-cancel-scan-row px-2 py-1 rounded-lg bg-red-50 text-red-600 border border-red-100 hover:bg-red-500 hover:text-white transition text-[10px] font-bold"
                data-sid="${r.student_id}" data-name="${r.full_name}">
                ยกเลิก
              </button>
            </div>
          `
        }).join('')
        scanList.querySelectorAll('.btn-cancel-scan-row').forEach(btn => {
          btn.addEventListener('click', () => {
            const sid = parseInt(btn.dataset.sid, 10)
            const name = btn.dataset.name || 'นักเรียน'
            undoScan(sid, name)
          })
        })
      }
    }
  }

  async function triggerBackgroundSync() {
    if (isSyncing) return
    const queue = JSON.parse(localStorage.getItem('prayer_scan_queue') || '[]')
    if (!queue.length) return

    isSyncing = true
    updateQueueUI(true)

    try {
      const result = await saveScannedPrayerRecords(queue)
      localStorage.setItem('prayer_scan_queue', JSON.stringify([]))
      lastPrayerSyncError = null
      if (result?.skippedCount) {
        showToast(`ซิงก์สำเร็จ (ข้าม ${result.skippedCount} รายการที่ครูบันทึกไว้แล้ว)`, 'warning')
      } else {
        showToast('ซิงก์บันทึกสแกนละหมาดสำเร็จ', 'success')
      }
    } catch (err) {
      lastPrayerSyncError = err?.code === '23514'
        ? 'เซิร์ฟเวอร์ปฏิเสธรูปแบบข้อมูลบางรายการ · ข้อมูลยังเก็บในเครื่อง'
        : navigator.onLine
          ? 'เชื่อมต่ออินเทอร์เน็ตได้ แต่เซิร์ฟเวอร์ยังไม่รับข้อมูล'
          : 'ข้อมูลยังเก็บในเครื่องและจะลองส่งอีกครั้งเมื่อมีอินเทอร์เน็ต'
      console.warn('Sync failed, offline backup kept:', err)
    } finally {
      isSyncing = false
      updateQueueUI()
    }
  }

  // Setup periodic sync retry every 8 seconds in background
  const syncInterval = setInterval(() => {
    triggerBackgroundSync()
  }, 8000)
  window._activePrayerScannerState.syncInterval = syncInterval

  renderUI()
}

// ─── ประวัติการสแกนของฉัน (สภานักเรียน/แกนนำ) ──────────────────────────────────
// ดูย้อนหลังว่าแต่ละวันตัวเองสแกนให้ใครไว้บ้าง ค้นหาด้วยรหัส/กล้อง บันทึกซ้ำถ้าตรวจพบว่าหาย
// หรือส่งเรื่องต่อแอดมินผ่านระบบ Feedback ถ้าไม่มั่นใจ
export async function renderStudentPrayerScanHistory(student) {
  if (!student?.can_scan_prayer) {
    setContent(`
      <div class="max-w-lg mx-auto px-4 py-16 text-center text-gray-400">
        <p class="text-4xl mb-3">⚠️</p>
        <p class="font-medium text-gray-600">ขออภัย คุณไม่มีสิทธิ์เข้าใช้งานหน้านี้</p>
      </div>`)
    return
  }

  setContent(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`)

  let cfg = {}
  let selectedDate = _localDateValue(new Date())
  let records = []

  const _fmtTime = (iso) => {
    if (!iso) return '—'
    const d = new Date(iso)
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  }
  const _shiftDate = (dateStr, days) => {
    const d = new Date(dateStr + 'T00:00:00')
    d.setDate(d.getDate() + days)
    return _localDateValue(d)
  }

  async function _load() {
    try {
      records = await getMyScannedPrayerHistory(student.student_code, selectedDate)
    } catch (err) {
      records = []
      showToast('โหลดข้อมูลไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
    }
    const searchInput = document.getElementById('sh-search-input')
    _renderList(searchInput?.value.trim() ?? '')
  }

  function _renderList(filterCode = '') {
    const listEl = document.getElementById('sh-list')
    const countEl = document.getElementById('sh-count')
    if (!listEl) return
    if (countEl) countEl.textContent = `${records.length} คน`

    const filtered = filterCode
      ? records.filter(r => String(r.students?.student_code ?? '').includes(filterCode))
      : records

    if (filterCode && !filtered.length) {
      listEl.innerHTML = `
        <div class="py-8 text-center">
          <p class="text-3xl mb-2">🔍</p>
          <p class="text-sm text-gray-500 mb-1">ไม่พบข้อมูลการสแกนของรหัส "<b>${_esc(filterCode)}</b>" ในวันที่เลือก</p>
          <p class="text-xs text-gray-400 mb-4">ถ้าตรวจสอบแล้วว่านักเรียนคนนี้ละหมาดจริง บันทึกซ้ำได้เลย หรือถ้าไม่มั่นใจให้ส่งแอดมินตรวจสอบ</p>
          <div class="flex flex-col sm:flex-row gap-2 justify-center">
            <button id="sh-resave-btn" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">✏️ บันทึกซ้ำ</button>
            <button id="sh-report-btn" class="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-bold transition">🚩 ไม่มั่นใจ ส่งแอดมิน</button>
          </div>
        </div>`
      document.getElementById('sh-resave-btn')?.addEventListener('click', () => _openResaveModal(filterCode))
      document.getElementById('sh-report-btn')?.addEventListener('click', () => _reportToAdmin(filterCode))
      return
    }

    if (!filtered.length) {
      listEl.innerHTML = `<div class="py-10 text-center text-gray-300 text-sm">ยังไม่มีข้อมูลการสแกนในวันที่เลือก</div>`
      return
    }

    listEl.innerHTML = filtered.map(r => {
      const s = r.students ?? {}
      const st = PRAYER_SCORE[r.status] ?? { label: '?', cls: 'bg-gray-50 text-gray-400 border-gray-100', title: r.status ?? '—' }
      return `
      <div class="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-gray-100 bg-gray-50/60 mb-1.5">
        <div class="w-9 h-9 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0 flex items-center justify-center text-xs font-bold text-gray-500">
          ${s.image_url ? `<img src="${s.image_url}" class="w-full h-full object-cover"/>` : _esc((s.full_name ?? '?').charAt(0))}
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-sm font-semibold text-gray-700 truncate">${_esc(s.full_name ?? '—')}</p>
          <p class="text-[11px] text-gray-400">รหัส ${_esc(s.student_code ?? '—')} · ${_esc(s.religion_room ?? s.main_room ?? '—')}</p>
        </div>
        <div class="text-right flex-shrink-0">
          <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg border text-xs font-bold ${st.cls}" title="${_esc(st.title)}">${st.label}</span>
          <p class="text-[10px] text-gray-400 mt-0.5">${_fmtTime(r.created_at)}</p>
        </div>
      </div>`
    }).join('')
  }

  async function _startSearchCamera() {
    window._activePrayerScannerState = { html5Qrcode: null }
    try {
      const html5Qrcode = await startPrayerCamera('sh-camera-reader', (decodedText) => {
        let code = String(decodedText).trim()
        if (code.startsWith('SQ:')) code = code.split(':')[1] ?? code
        _stopSearchCamera()
        document.getElementById('sh-camera-wrap')?.classList.add('hidden')
        const input = document.getElementById('sh-search-input')
        if (input) input.value = code
        _renderList(code)
      })
      window._activePrayerScannerState.html5Qrcode = html5Qrcode
    } catch (err) {
      showToast('ไม่สามารถเปิดกล้องได้: ' + (err.message || 'ไม่มีสิทธิ์เข้าถึง'), 'error')
    }
  }

  function _stopSearchCamera() {
    if (window._activePrayerScannerState?.html5Qrcode) {
      window._activePrayerScannerState.html5Qrcode.stop().catch(() => {})
      window._activePrayerScannerState.html5Qrcode = null
    }
  }

  async function _openResaveModal(code) {
    let target = null
    try { target = await findStudentByCode(code) } catch {}
    if (!target) { showToast('ไม่พบนักเรียนรหัสนี้ในระบบ', 'error'); return }

    document.getElementById('sh-resave-modal')?.remove()
    const modal = document.createElement('div')
    modal.id = 'sh-resave-modal'
    modal.className = 'fixed inset-0 z-[700] flex items-center justify-center bg-black/40 p-4'
    const statusEntries = Object.entries(PRAYER_SCORE)
    modal.innerHTML = `
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5">
        <h4 class="font-bold text-gray-800 mb-1">✏️ บันทึกซ้ำ</h4>
        <p class="text-xs text-gray-500 mb-3">${_esc(target.full_name)} (รหัส ${_esc(target.student_code)})<br/>${_esc(target.religion_room ?? target.main_room ?? '—')} · วันที่ ${selectedDate}</p>
        <p class="text-xs font-medium text-gray-600 mb-1.5">สถานะ</p>
        <div class="grid grid-cols-2 gap-1.5 mb-4" id="sh-status-grid">
          ${statusEntries.map(([key, v], i) => `
            <button class="sh-status-btn px-3 py-2 rounded-xl border text-xs font-bold transition ${i === 0 ? 'border-emerald-400 bg-emerald-50 text-emerald-700' : 'border-gray-200 text-gray-500'}" data-status="${key}">${v.title}</button>
          `).join('')}
        </div>
        <div class="flex gap-2">
          <button id="sh-resave-cancel" class="flex-1 py-2 rounded-xl border border-gray-200 text-gray-600 text-xs font-semibold">ยกเลิก</button>
          <button id="sh-resave-confirm" class="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">บันทึก</button>
        </div>
      </div>`
    document.body.appendChild(modal)

    let chosenStatus = statusEntries[0][0]
    modal.querySelectorAll('.sh-status-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        chosenStatus = btn.dataset.status
        modal.querySelectorAll('.sh-status-btn').forEach(b => {
          b.classList.remove('border-emerald-400', 'bg-emerald-50', 'text-emerald-700')
          b.classList.add('border-gray-200', 'text-gray-500')
        })
        btn.classList.remove('border-gray-200', 'text-gray-500')
        btn.classList.add('border-emerald-400', 'bg-emerald-50', 'text-emerald-700')
      })
    })
    modal.querySelector('#sh-resave-cancel').addEventListener('click', () => modal.remove())
    modal.querySelector('#sh-resave-confirm').addEventListener('click', async () => {
      const btn = modal.querySelector('#sh-resave-confirm')
      btn.disabled = true; btn.textContent = 'กำลังบันทึก...'
      try {
        const record = {
          student_id: target.id,
          main_room: target.main_room,
          check_date: selectedDate,
          status: chosenStatus,
          week_number: getWeekNumber(selectedDate, cfg),
          location: null,
          scanned_by: `${student.full_name} (รหัส ${student.student_code || '—'})`,
          input_method: 'manual',
          scanner_code: student.student_code,
          scanner_name: student.full_name,
          scanner_room: student.main_room,
          scanner_gender: student.gender,
          same_room_flag: false,
        }
        await saveScannedPrayerRecords([record])
        showToast('บันทึกสำเร็จ ✅', 'success')
        modal.remove()
        await _load()
      } catch (err) {
        showToast('บันทึกไม่สำเร็จ: ' + (getFriendlyErrorMessage(err)), 'error')
        btn.disabled = false; btn.textContent = 'บันทึก'
      }
    })
  }

  async function _reportToAdmin(code) {
    let target = null
    try { target = await findStudentByCode(code) } catch {}
    const nameInfo = target
      ? `${target.full_name} (รหัส ${target.student_code}) ห้องศาสนา ${target.religion_room ?? target.main_room ?? '—'}`
      : `รหัสนักเรียน ${code} (ไม่พบชื่อในระบบ)`
    const msg = `[รายงานการสแกนละหมาด] ไม่พบข้อมูลการสแกนของ ${nameInfo} วันที่ ${selectedDate} — ${student.full_name} (รหัส ${student.student_code}) ไม่แน่ใจว่าตนเองสแกนไว้หรือไม่ รบกวนแอดมินช่วยตรวจสอบให้ด้วยครับ`
    if (window._openFeedbackWidget) window._openFeedbackWidget(msg)
    else showToast('ไม่พบระบบ Feedback กรุณาติดต่อแอดมินโดยตรง', 'error')
  }

  async function renderUI() {
    cfg = await getSystemConfig().catch(() => ({}))
    setContent(`
      <div class="flex items-center gap-2 mb-4">
        <button id="sh-back" class="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 flex-shrink-0">←</button>
        <div class="min-w-0">
          <h2 class="font-bold text-gray-800 text-base">🕌 ประวัติการสแกนของฉัน</h2>
          <p class="text-[11px] text-gray-400">ดูย้อนหลังว่าแต่ละวันสแกนให้ใครไว้บ้าง</p>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 mb-4">
        <div class="flex items-center gap-2 mb-3">
          <button id="sh-prev-day" class="w-8 h-8 rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 flex-shrink-0">‹</button>
          <input type="date" id="sh-date" value="${selectedDate}" class="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-400"/>
          <button id="sh-next-day" class="w-8 h-8 rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 flex-shrink-0">›</button>
        </div>
        <div class="flex gap-2">
          <input type="text" id="sh-search-input" placeholder="พิมพ์รหัสนักเรียนเพื่อค้นหา..." class="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-400"/>
          <button id="sh-camera-btn" class="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm flex-shrink-0">📷</button>
        </div>
        <div id="sh-camera-wrap" class="hidden mt-3">
          <div id="sh-camera-reader" class="rounded-xl overflow-hidden border border-gray-200"></div>
          <button id="sh-camera-close" class="mt-2 w-full py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-500 text-xs font-semibold">ปิดกล้อง</button>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
        <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
          <h3 class="font-bold text-gray-800 text-sm">รายชื่อที่สแกน</h3>
          <span id="sh-count" class="text-[11px] text-gray-400">0 คน</span>
        </div>
        <div id="sh-list" class="p-3"></div>
      </div>
    `)

    document.getElementById('sh-back').addEventListener('click', () => window._stuNav('overview'))
    document.getElementById('sh-date').addEventListener('change', async (e) => {
      selectedDate = e.target.value
      document.getElementById('sh-search-input').value = ''
      await _load()
    })
    document.getElementById('sh-prev-day').addEventListener('click', async () => {
      selectedDate = _shiftDate(selectedDate, -1)
      document.getElementById('sh-date').value = selectedDate
      document.getElementById('sh-search-input').value = ''
      await _load()
    })
    document.getElementById('sh-next-day').addEventListener('click', async () => {
      selectedDate = _shiftDate(selectedDate, 1)
      document.getElementById('sh-date').value = selectedDate
      document.getElementById('sh-search-input').value = ''
      await _load()
    })
    document.getElementById('sh-search-input').addEventListener('input', (e) => {
      _renderList(e.target.value.trim())
    })
    document.getElementById('sh-camera-btn').addEventListener('click', () => {
      const wrap = document.getElementById('sh-camera-wrap')
      wrap.classList.toggle('hidden')
      if (!wrap.classList.contains('hidden')) _startSearchCamera()
      else _stopSearchCamera()
    })
    document.getElementById('sh-camera-close').addEventListener('click', () => {
      _stopSearchCamera()
      document.getElementById('sh-camera-wrap')?.classList.add('hidden')
    })

    await _load()
  }

  renderUI()
}
