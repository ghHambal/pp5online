import { getSystemConfig } from './api.js'

export const SCAN_METHOD_CONFIG_KEY = 'pp5ScanMethodSettings'

export const SCAN_METHOD_GROUPS = [
  {
    title: 'ละหมาด',
    rows: [
      ['prayer_dhuhr', 'ละหมาดดุฮรี', 'เช็คชื่อช่วงเที่ยง'],
      ['prayer_asr', 'ติดตามละหมาดอัศรี', 'เช็คชื่อช่วงเย็น'],
    ],
  },
  {
    title: 'ห้องเรียนและนักเรียน',
    rows: [
      ['class_attendance', 'เช็คชื่อเข้าเรียน', 'สแกนรายชื่อนักเรียนในห้องที่รับผิดชอบ'],
      ['grade_selection', 'เลือกนักเรียนก่อนกรอกคะแนน', 'ค้นหานักเรียนจากรายชื่อห้องเรียน'],
      ['room_leave', 'อนุญาตออกนอกห้อง', 'ตรวจสอบตัวนักเรียนก่อนบันทึกใบอนุญาต'],
    ],
  },
  {
    title: 'สภานักเรียนและกิจกรรม',
    rows: [
      ['council_attendance', 'เช็คชื่อสภาและเวร', 'กิจกรรมและเวรตามสิทธิ์ของผู้สแกน'],
      ['council_savings', 'บันทึกเงินออมสภา', 'ค้นหาสมาชิกก่อนบันทึกรายการ'],
      ['council_yla_attendance', 'เช็คชื่อกิจกรรม YLA', 'รายชื่อผู้ลงทะเบียนกิจกรรม'],
    ],
  },
  {
    title: 'กีฬาและฟุตซอล',
    rows: [
      ['sports_attendance', 'รายงานตัวกีฬา', 'เช็คชื่อผู้เข้าร่วมตามกิจกรรม'],
      ['sports_transactions', 'รับชำระค่าเสื้อกีฬา', 'ค้นหานักเรียนในห้องที่ปรึกษา'],
      ['futsal_attendance', 'เช็คชื่อกิจกรรมกีฬา', 'เช็คชื่อผู้เข้าร่วมกิจกรรมกีฬา'],
      ['futsal_match_attendance', 'รายงานตัวฟุตซอล', 'เช็คชื่อผู้เล่นในแมตช์'],
      ['futsal_event_attendance', 'เช็คอินกิจกรรมฟุตซอล', 'เช็คชื่อผู้เล่นในกิจกรรม'],
    ],
  },
]

export const SCAN_METHOD_DEFAULTS = Object.fromEntries(
  SCAN_METHOD_GROUPS.flatMap(group => group.rows.map(([key]) => [key, { qr: true, face: true }]))
)

const PURPOSE_METHOD_KEYS = {
  class_attendance: 'class_attendance',
  grade_selection: 'grade_selection',
  room_leave: 'room_leave',
  council_attendance: 'council_attendance',
  council_savings: 'council_savings',
  council_yla_attendance: 'council_yla_attendance',
  sports_attendance: 'sports_attendance',
  sports_transactions: 'sports_transactions',
  futsal_attendance: 'futsal_attendance',
  futsal_match_attendance: 'futsal_match_attendance',
  futsal_event_attendance: 'futsal_event_attendance',
}

export function scanMethodKeyForPurpose(purpose) {
  return PURPOSE_METHOD_KEYS[purpose] ?? null
}

let cachedSettings = null
let cachedAt = 0
const CACHE_MS = 20_000

function parseSettings(value) {
  if (typeof value === 'string') {
    try { value = JSON.parse(value) } catch { value = null }
  }
  const settings = {}
  for (const [key, defaults] of Object.entries(SCAN_METHOD_DEFAULTS)) {
    const saved = value?.[key]
    settings[key] = {
      qr: saved?.qr !== false && defaults.qr,
      face: saved?.face !== false && defaults.face,
    }
  }
  return settings
}

export function normalizeScanMethodSettings(value) {
  return parseSettings(value)
}

export async function getScanMethodSettings({ force = false } = {}) {
  if (!force && cachedSettings && Date.now() - cachedAt < CACHE_MS) return cachedSettings
  try {
    const config = await getSystemConfig()
    cachedSettings = parseSettings(config?.[SCAN_METHOD_CONFIG_KEY])
    cachedAt = Date.now()
  } catch {
    // Preserve the existing QR/face options if central settings are temporarily unavailable.
    cachedSettings = parseSettings(null)
    cachedAt = Date.now()
  }
  return cachedSettings
}

export async function isScanMethodEnabled(key, method) {
  const settings = await getScanMethodSettings()
  return settings[key]?.[method] !== false
}

export async function assertScanMethodEnabled(key, method) {
  if (await isScanMethodEnabled(key, method)) return true
  const label = method === 'face' ? 'สแกนใบหน้า' : 'สแกน QR Code'
  const area = SCAN_METHOD_GROUPS.flatMap(group => group.rows).find(([rowKey]) => rowKey === key)?.[1] ?? 'งานนี้'
  throw new Error(`ผู้ดูแลปิด${label}สำหรับ${area}ไว้`)
}

export function invalidateScanMethodSettings() {
  cachedSettings = null
  cachedAt = 0
}
