import { supabase } from './supabase.js'
import { getFriendlyErrorMessage } from './ui.js'
import { openStudentFaceScan } from './student-face-scan.js'
import { assertScanMethodEnabled } from './scan-methods.js'

const PW = 'azreg26'
const ALL_CHECKIN_CODE = 'azreg2026'
const PW_KEY = 'sports_checkin_pw'
const OFFLINE_QUEUE_KEY = 'sports_checkin_offline_queue'
const OFFLINE_DATA_KEY = 'sports_checkin_roster_cache'
const DEFAULT_EVENT = '00000000-0000-0000-0000-000000000001'
const root = document.getElementById('checkin-root')

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const hexToRgba = (hex, alpha = 0.08) => {
  const value = String(hex || '').trim().replace(/^#/, '')
  const normalized = value.length === 3
    ? value.split('').map(char => char + char).join('')
    : value
  if (!/^[0-9a-f]{6}$/i.test(normalized)) return `rgba(100,116,139,${alpha})`
  const number = Number.parseInt(normalized, 16)
  return `rgba(${number >> 16},${(number >> 8) & 255},${number & 255},${alpha})`
}
// ห้ามใช้ new Date().toISOString().slice(0,10) หาวันที่ "วันนี้" — คืนวันที่ตาม UTC ทำให้ช่วง
// เที่ยงคืน-ตี 7 เวลาไทยเพี้ยนไปเป็นเมื่อวาน
const todayLocal = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
const photoOf = s => s?.image_url || s?.photo_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(s?.full_name || 'AZ')}&background=e2e8f0&color=334155`

const readOfflineQueue = () => {
  try {
    const value = JSON.parse(localStorage.getItem(OFFLINE_QUEUE_KEY) || '[]')
    return Array.isArray(value) ? value : []
  } catch (e) {
    return []
  }
}

const saveOfflineQueue = queue => {
  try { localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queue)) } catch (e) {}
}

const readCachedData = () => {
  try {
    const cached = JSON.parse(localStorage.getItem(OFFLINE_DATA_KEY) || 'null')
    return cached?.data || null
  } catch (e) {
    return null
  }
}

const saveCachedData = data => {
  try { localStorage.setItem(OFFLINE_DATA_KEY, JSON.stringify({ savedAt: new Date().toISOString(), data })) } catch (e) {}
}

const queueKey = item => `${item.eventId}|${item.studentId}|${item.checkInDate}`
const isTransientNetworkError = error => {
  const message = String(error?.message || error || '').toLowerCase()
  return navigator.onLine === false || /failed to fetch|network|offline|timeout|timed out|load failed|connection/i.test(message)
}

const writeDailyCheckin = async (action, payload) => {
  const accessCode = sessionStorage.getItem(PW_KEY) || PW
  const { data, error } = await supabase.rpc('sports_checkin_write', {
    p_access_code: accessCode,
    p_action: action,
    p_payload: payload,
  })
  return { data, error }
}

async function _fetchAllRows(table, build, pageSize = 1000) {
  let all = [], from = 0
  while (true) {
    const { data, error } = await build(supabase.from(table)).range(from, from + pageSize - 1)
    if (error) throw error
    all = all.concat(data || [])
    if (!data || data.length < pageSize) break
    from += pageSize
  }
  return all
}

function renderGate(onSuccess) {
  root.innerHTML = `
    <div class="max-w-sm mx-auto mt-10 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
      <div class="text-center">
        <span class="text-3xl">🔒</span>
        <h2 class="font-bold text-slate-800 mt-2">กรุณาใส่รหัสผ่าน</h2>
        <p class="text-xs text-slate-500 mt-1">สำหรับทีมงานรับรายงานตัวนักกีฬาหน้างานเท่านั้น</p>
      </div>
      <input id="gate-password" type="password" autocomplete="current-password" placeholder="รหัสผ่าน" class="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm text-center tracking-widest" autofocus>
      <button id="gate-submit" class="w-full py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-sm font-bold">เข้าสู่ระบบ</button>
      <p id="gate-error" class="text-xs text-red-500 text-center hidden">รหัสผ่านไม่ถูกต้อง กรุณาลองใหม่</p>
    </div>`
  const input = root.querySelector('#gate-password')
  const errEl = root.querySelector('#gate-error')
  const submit = () => {
    const pw = input.value.trim()
    if (!pw) return
    if (pw === PW) {
      sessionStorage.setItem(PW_KEY, pw)
      onSuccess()
    } else {
      errEl.classList.remove('hidden')
    }
  }
  root.querySelector('#gate-submit').onclick = submit
  input.addEventListener('keydown', e => { if (e.key === 'Enter') submit() })
}

let html5QrcodeLoader = null
async function _loadHtml5Qrcode() {
  if (window.Html5Qrcode) return window.Html5Qrcode
  if (html5QrcodeLoader) return html5QrcodeLoader
  html5QrcodeLoader = new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = 'https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js'
    s.onload = () => window.Html5Qrcode ? resolve(window.Html5Qrcode) : reject(new Error('โหลดตัวอ่าน QR Code ไม่สำเร็จ'))
    s.onerror = () => reject(new Error('โหลดตัวอ่าน QR Code ไม่สำเร็จ'))
    document.head.appendChild(s)
  })
  try { return await html5QrcodeLoader } catch (e) { html5QrcodeLoader = null; throw e }
}

function playBeep(success) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const osc = ctx.createOscillator(), gain = ctx.createGain()
    osc.connect(gain); gain.connect(ctx.destination)
    if (success) { osc.type = 'sine'; osc.frequency.setValueAtTime(880, ctx.currentTime); gain.gain.setValueAtTime(0.08, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12); osc.start(); osc.stop(ctx.currentTime + 0.12) }
    else { osc.type = 'sawtooth'; osc.frequency.setValueAtTime(150, ctx.currentTime); gain.gain.setValueAtTime(0.12, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3); osc.start(); osc.stop(ctx.currentTime + 0.3) }
  } catch (e) {}
}

async function loadData() {
  const [colors, sports, matches] = await Promise.all([
    _fetchAllRows('team_colors', q => q.select('id,name,hex_color').eq('event_id', DEFAULT_EVENT).order('display_order')),
    _fetchAllRows('sports', q => q.select('id,name').eq('event_id', DEFAULT_EVENT)),
    _fetchAllRows('matches', q => q.select('id,sport_id,scheduled_date,scheduled_time,venue,status').eq('event_id', DEFAULT_EVENT).order('scheduled_date').order('scheduled_time')),
  ])
  const registrations = await _fetchAllRows('registrations', q => q.select('student_id,sport_id,team_color_id').eq('event_id', DEFAULT_EVENT))
  const studentIds = [...new Set(registrations.map(r => r.student_id))]
  let students = []
  for (let i = 0; i < studentIds.length; i += 1000) {
    const chunk = studentIds.slice(i, i + 1000)
    const { data, error } = await supabase.from('students').select('id,student_code,full_name,main_room,gender,image_url,photo_url').in('id', chunk)
    if (error) throw error
    students = students.concat(data || [])
  }
  const dailyCheckins = await _fetchAllRows('daily_checkins', q => q.select('id,student_id,check_in_date,checked_in_at,checked_in_by').eq('event_id', DEFAULT_EVENT))
  return { colors, sports, matches, registrations, students, dailyCheckins }
}

function renderApp(data, { fromCache = false } = {}) {
  let { colors, sports, matches, registrations, students, dailyCheckins } = data
  let checkInDate = todayLocal()
  let lastLocalDate = checkInDate
  let autoFollowToday = true
  let activeTab = 'matches'
  let selectedSportId = null
  let search = '', competitionSearch = '', colorFilter = '', sportFilter = '', genderFilter = ''
  let showScanner = false
  let scannerSportId = null
  let html5Qrcode = null, scanning = false, cameraStarting = false, cameraSession = 0
  let refreshing = false
  let syncingOfflineQueue = false
  let reportingAllSports = false
  let realtimeChannel = null
  let offlineQueue = readOfflineQueue()
  let usingCachedData = fromCache
  let feedback = { text: 'ยกกล้องส่อง QR ของนักกีฬาเพื่อรายงานตัว', tone: 'muted', retryCamera: false }

  const studentById = new Map(students.map(s => [s.id, s]))
  const sportById = new Map(sports.map(s => [s.id, s]))
  const colorById = new Map(colors.map(c => [c.id, c]))

  const rosterForDate = () => {
    const sportIdsForCheckin = new Set(registrations.map(row => row.sport_id).filter(Boolean))
    const bySport = new Map()
    registrations.filter(r => sportIdsForCheckin.has(r.sport_id)).forEach(r => {
      const student = studentById.get(r.student_id)
      if (!student) return
      if (!bySport.has(student.id)) bySport.set(student.id, { student, sportNames: new Set(), teamColorId: r.team_color_id })
      const sport = sportById.get(r.sport_id)
      if (sport) bySport.get(student.id).sportNames.add(sport.name)
    })
    return [...bySport.values()].map(row => ({ ...row, sportNames: [...row.sportNames] }))
  }

  const checkedIdsToday = () => new Set([
    ...dailyCheckins.filter(c => c.check_in_date === checkInDate).map(c => c.student_id),
    ...offlineQueue.filter(c => c.checkInDate === checkInDate).map(c => c.studentId),
  ])

  root.innerHTML = `
    <div class="space-y-4">
      <div class="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center gap-3">
        <div>
          <label class="block text-[10px] text-slate-500 font-bold mb-1">วันที่รายงานตัว</label>
          <input id="ci-date" type="date" value="${checkInDate}" class="border border-slate-300 rounded-xl px-3 py-2 text-sm">
        </div>
        <div id="ci-summary" class="flex-1 min-w-[160px] rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-700 font-bold"></div>
        <button id="ci-refresh" class="px-3 py-2.5 rounded-xl text-xs font-bold bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200">↻ รีเฟรช</button>
        <button id="ci-scan-toggle" class="px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all bg-pink-600 text-white shadow-sm hover:bg-pink-700">✅ รับรายงานตัว</button>
        <button id="ci-report-all" type="button" class="px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all bg-emerald-600 text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60 disabled:cursor-not-allowed">✅ รายงานตัวทุกกีฬา</button>
      </div>

      <div class="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs text-blue-800">
        <div class="font-bold">📍 จุดรับรายงานตัวหลายจุดใช้ข้อมูลชุดเดียวกัน</div>
        <div class="mt-1">เจ้าหน้าที่แต่ละจุดสามารถสแกนหรือกดรายงานตัวแทนได้ ระบบจะกันการรายงานซ้ำ และกดรีเฟรชเพื่อดูสถานะล่าสุดจากจุดอื่นได้</div>
        <div class="mt-1 font-semibold">กรณีวัน 4 ให้เลือกวันที่ 4 ได้ตั้งแต่ช่วงเย็นวัน 3 เพื่อรับรายงานตัวล่วงหน้า</div>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-2">
        <div class="flex gap-1" role="tablist" aria-label="มุมมองหน้ารับรายงานตัว">
          <button type="button" data-ci-tab="matches" class="px-4 py-2 rounded-lg text-xs font-bold">🗓️ รายการแข่งขัน</button>
          <button type="button" data-ci-tab="athletes" class="px-4 py-2 rounded-lg text-xs font-bold">👥 รายชื่อนักกีฬา</button>
        </div>
        <div id="ci-realtime-status" class="text-[11px] font-bold text-emerald-600">🟢 กำลังติดตามสถานะสด</div>
      </div>

      <section id="ci-matches-panel" class="space-y-3">
        <div class="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-3">
          <input id="ci-match-search" placeholder="🔍 ค้นหารายการแข่งขัน ชื่อนักกีฬา รหัส สนาม เวลา หรือเพศ..." class="flex-1 min-w-[240px] border border-slate-300 rounded-xl px-3 py-2 text-sm">
          <span id="ci-match-count" class="px-3 py-2 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-bold whitespace-nowrap"></span>
        </div>
        <div id="ci-match-list" class="space-y-2"></div>
      </section>

      <section id="ci-athletes-panel" class="hidden space-y-3">
        <div id="ci-offline-status" class="hidden"></div>
        <div id="ci-scanner-wrap"></div>
        <div class="flex flex-wrap gap-2">
          <input id="ci-search" placeholder="🔍 ค้นหาชื่อ/รหัส/ห้อง..." class="flex-1 min-w-[180px] border border-slate-300 rounded-xl px-3 py-2 text-sm">
          <div id="ci-gender-filter" class="flex items-center rounded-xl border border-slate-300 bg-white p-1 gap-1" aria-label="กรองตามเพศ">
            <button type="button" data-gender-filter="" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-pink-600 text-white shadow-sm">ทุกเพศ</button>
            <button type="button" data-gender-filter="ชาย" class="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100">ชาย</button>
            <button type="button" data-gender-filter="หญิง" class="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100">หญิง</button>
          </div>
          <select id="ci-color-filter" class="border border-slate-300 rounded-xl px-3 py-2 text-sm"><option value="">ทุกสี</option>${colors.map(c => `<option value="${esc(c.id)}">สี${esc(c.name)}</option>`).join('')}</select>
          <select id="ci-sport-filter" class="border border-slate-300 rounded-xl px-3 py-2 text-sm"><option value="">ทุกกีฬา</option></select>
        </div>
        <div id="ci-list" class="bg-white rounded-xl border border-slate-200 overflow-hidden"></div>
      </section>
    </div>`

  // สำคัญ: modal กล้องถูกสร้างครั้งเดียวต่อการเปิดรับรายงานตัว และอัปเดตเฉพาะสถานะด้านล่าง
  // เพื่อไม่ให้การ render ซ้ำทำให้สตรีมกล้องเดิมค้างหรือเปิดซ้อนกันบนมือถือ
  const updateFeedback = () => {
    const el = root.querySelector('#ci-feedback')
    if (!el) return
    const feedbackColor = { muted: '#64748b', success: '#059669', pending: '#0284c7', warn: '#d97706', error: '#dc2626' }[feedback.tone] || '#64748b'
    el.style.color = feedbackColor
    el.innerHTML = `<div>${esc(feedback.text)}</div>${feedback.retryCamera ? '<button type="button" id="ci-camera-retry" class="mt-2 px-3 py-1.5 rounded-xl border border-red-300 bg-white text-red-700 text-xs font-bold">🔁 ขออนุญาต/ลองเปิดกล้องอีกครั้ง</button>' : ''}`
    el.querySelector('#ci-camera-retry')?.addEventListener('click', () => {
      feedback = { text: 'กำลังขออนุญาตใช้กล้อง… หากเบราว์เซอร์ถาม ให้กด “อนุญาต”', tone: 'pending', retryCamera: false }
      updateFeedback()
      void startCamera(cameraSession)
    })
  }

  const updateOfflineStatus = () => {
    const status = root.querySelector('#ci-offline-status')
    if (!status) return
    if (usingCachedData) {
      status.className = 'rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800'
      status.innerHTML = '<div class="font-bold">📦 กำลังใช้ข้อมูลสำรองในเครื่อง</div><div class="mt-1">ระบบจะรีเฟรชข้อมูลล่าสุดเมื่อเชื่อมต่ออินเทอร์เน็ตได้อีกครั้ง</div>'
    } else if (offlineQueue.length) {
      status.className = 'rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800'
      status.innerHTML = `<div class="font-bold">⏳ มีรายการรอส่งข้อมูล ${offlineQueue.length} รายการ</div><div class="mt-1">ระบบจะส่งให้อัตโนมัติเมื่ออินเทอร์เน็ตกลับมา กรุณาอย่าล้างข้อมูลเว็บไซต์หรือปิดเบราว์เซอร์ก่อนเห็นข้อความว่าส่งสำเร็จ</div>`
    } else if (navigator.onLine === false) {
      status.className = 'rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800'
      status.innerHTML = '<div class="font-bold">📡 ขณะนี้ออฟไลน์</div><div class="mt-1">สามารถสแกนต่อได้ ระบบจะเก็บรายการไว้ในเครื่องและส่งภายหลัง</div>'
    } else {
      status.className = 'hidden'
      status.innerHTML = ''
    }
  }

  const showScanResult = (student, tone = 'success') => {
    const card = root.querySelector('#ci-scan-result')
    const panel = root.querySelector('#ci-scanner-panel')
    if (!card) return
    panel?.classList.remove('ci-success-popup-glow')
    if (!student) { card.className = 'hidden'; card.innerHTML = ''; return }
    const styles = {
      success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
      pending: 'border-sky-200 bg-sky-50 text-sky-800',
      warn: 'border-amber-200 bg-amber-50 text-amber-800',
    }
    card.className = `rounded-2xl border px-4 py-3 ${styles[tone] || styles.success}`
    if (tone === 'success' && panel) {
      panel.classList.remove('ci-success-popup-glow')
      void panel.offsetWidth
      panel.classList.add('ci-success-popup-glow')
    }
    card.innerHTML = `
      <div class="flex items-center gap-3">
        <img src="${esc(photoOf(student))}" alt="รูป ${esc(student.full_name)}" class="w-14 h-16 rounded-xl object-cover border border-white/80 shadow-sm flex-shrink-0">
        <div class="min-w-0">
          <div class="text-[11px] font-bold uppercase tracking-wide opacity-70">${tone === 'warn' ? 'รายงานตัวแล้ว' : tone === 'pending' ? 'บันทึกไว้ รอส่งข้อมูล' : 'รายงานตัวสำเร็จ'}</div>
          <div class="font-extrabold text-base truncate">${esc(student.full_name)}</div>
          <div class="text-xs opacity-80">รหัส ${esc(student.student_code)} · ${esc(student.main_room || 'ไม่ระบุห้อง')}</div>
        </div>
        <div class="ml-auto text-3xl">${tone === 'warn' ? '⚠️' : tone === 'pending' ? '⏳' : '✅'}</div>
      </div>`
  }

  const openScanner = (sportId = null) => {
    const wrap = root.querySelector('#ci-scanner-wrap')
    scannerSportId = sportId
    const session = ++cameraSession
    wrap.innerHTML = `
      <div id="ci-scanner-modal" class="fixed inset-0 z-[300] flex items-end sm:items-center justify-center bg-slate-950/75 backdrop-blur-sm p-2 sm:p-6">
        <style>
          @keyframes ci-success-popup-glow {
            0%, 100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0), 0 0 0 rgba(16, 185, 129, 0); }
            22% { box-shadow: 0 0 0 5px rgba(16, 185, 129, .16), 0 0 28px rgba(16, 185, 129, .48); }
            52% { box-shadow: 0 0 0 2px rgba(16, 185, 129, .10), 0 0 16px rgba(16, 185, 129, .28); }
          }
          .ci-success-popup-glow { animation: ci-success-popup-glow 1.45s ease-out; border: 2px solid #34d399; }
          @media (prefers-reduced-motion: reduce) {
            .ci-success-popup-glow { animation: none; box-shadow: 0 0 0 4px rgba(16, 185, 129, .18), 0 0 18px rgba(16, 185, 129, .28); }
          }
        </style>
        <div id="ci-scanner-panel" class="w-full max-w-2xl max-h-[calc(100vh-1rem)] sm:max-h-[calc(100vh-3rem)] overflow-y-auto bg-white rounded-3xl shadow-2xl">
          <div class="sticky top-0 z-10 flex items-center justify-between gap-3 px-4 py-3 sm:px-5 bg-pink-600 text-white">
            <div>
              <div class="font-extrabold">✅ รับรายงานตัวนักกีฬา</div>
              <div class="text-[11px] text-pink-100">${sportId ? 'เฉพาะรายการที่เลือก · ' : ''}ส่อง QR แล้วรอผลยืนยันด้านล่าง</div>
            </div>
            <button id="ci-modal-close" type="button" class="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-xl" aria-label="ปิดหน้ารับรายงานตัว">×</button>
          </div>
          <div class="p-3 sm:p-5 space-y-3">
            <div class="relative overflow-hidden rounded-2xl bg-slate-950 aspect-[4/3] sm:aspect-[16/9] border-4 border-slate-100 shadow-inner">
              <div id="ci-camera-reader" class="w-full h-full"></div>
            </div>
            <div id="ci-feedback" class="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm font-bold text-slate-600">กำลังขออนุญาตใช้กล้อง…</div>
            <div id="ci-scan-result" class="hidden"></div>
            <form id="ci-manual-form" class="flex gap-2">
              <input id="ci-manual-code" placeholder="หรือพิมพ์รหัสนักเรียน" class="min-w-0 flex-1 border border-slate-300 rounded-xl px-3 py-2.5 text-sm">
              <button type="submit" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold whitespace-nowrap">รายงานตัว</button>
            </form>
            <button type="button" id="ci-face-scan" class="w-full rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-bold text-emerald-800">หรือสลับไปสแกนใบหน้า</button>
            <div class="text-center text-[11px] text-slate-400">ครั้งแรกให้กด “อนุญาต” เมื่อเบราว์เซอร์ถาม และเลือกใช้กล้องหลังของมือถือ</div>
          </div>
        </div>
      </div>`
    showScanner = true
    const toggleBtn = root.querySelector('#ci-scan-toggle')
    if (toggleBtn) { toggleBtn.textContent = '⏹ ปิดหน้ารับรายงานตัว'; toggleBtn.className = 'px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all bg-slate-700 text-white shadow-sm hover:bg-slate-800' }
    wrap.querySelector('#ci-manual-form').onsubmit = e => {
      e.preventDefault()
      const input = wrap.querySelector('#ci-manual-code')
      const code = input.value.trim()
      if (code) { void tryCheckin(code); input.value = '' }
    }
    wrap.querySelector('#ci-modal-close').onclick = () => { void closeScanner() }
    wrap.querySelector('#ci-scanner-modal').addEventListener('click', e => { if (e.target.id === 'ci-scanner-modal') void closeScanner() })
    feedback = { text: 'กำลังขออนุญาตใช้กล้อง… หากเบราว์เซอร์ถาม ให้กด “อนุญาต”', tone: 'pending', retryCamera: false }
    updateFeedback()
    wrap.querySelector('#ci-face-scan').onclick = async () => {
      await stopCamera()
      const roster = scannerSportId ? competitionRoster(scannerSportId) : rosterForDate()
      const studentsForScan = roster.map(row => row.student).filter(student => student?.id)
      try {
        await openStudentFaceScan({
          purpose: 'futsal_attendance', contextKind: 'sports_event', contextKey: DEFAULT_EVENT,
          students: studentsForScan, title: sportId ? 'สแกนใบหน้า · รายงานตัวกีฬา' : 'สแกนใบหน้า · รายงานตัวการแข่งขัน',
          onMatch: student => tryCheckin(student.student_code),
          onClose: () => { if (showScanner) void startCamera(cameraSession) },
        })
      } catch (error) {
        feedback = { text: getFriendlyErrorMessage(error), tone: 'error' }; updateFeedback()
        if (showScanner) void startCamera(cameraSession)
      }
    }
    void startCamera(session)
  }

  const closeScanner = async () => {
    cameraSession += 1
    await stopCamera()
    root.querySelector('#ci-scanner-wrap').innerHTML = ''
    showScanner = false
    scannerSportId = null
    const toggleBtn = root.querySelector('#ci-scan-toggle')
    if (toggleBtn) { toggleBtn.textContent = '✅ รับรายงานตัว'; toggleBtn.className = 'px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all bg-pink-600 text-white shadow-sm hover:bg-pink-700' }
  }

  const stopCamera = async () => {
    const scanner = html5Qrcode
    html5Qrcode = null
    scanning = false
    if (scanner) { try { await scanner.stop() } catch (e) {} }
  }

  const cameraErrorMessage = error => {
    const name = String(error?.name || '')
    if (name === 'NotAllowedError' || name === 'PermissionDeniedError') return 'ยังไม่ได้รับอนุญาตใช้กล้อง — กดไอคอนแม่กุญแจ/การตั้งค่าเว็บไซต์ข้างที่อยู่เว็บ แล้วตั้งค่า “กล้อง” เป็น “อนุญาต” จากนั้นกดปุ่มลองเปิดกล้องอีกครั้ง'
    if (name === 'NotFoundError' || name === 'DevicesNotFoundError') return 'ไม่พบกล้องในอุปกรณ์นี้ — ตรวจสอบว่ามือถือมีกล้องและไม่ได้ถูกปิดใช้งาน'
    if (name === 'NotReadableError' || name === 'TrackStartError') return 'กล้องถูกใช้งานโดยแอปหรือแท็บอื่น — ปิดกล้องจากแอป/แท็บอื่น แล้วกดปุ่มลองเปิดกล้องอีกครั้ง'
    if (name === 'SecurityError' || name === 'SecureContextError') return 'หน้านี้ต้องเปิดผ่าน HTTPS จึงจะใช้กล้องได้ — กรุณาเปิดลิงก์เว็บไซต์ตัวจริงที่ขึ้นต้นด้วย https://'
    if (name === 'TypeError' || !navigator.mediaDevices?.getUserMedia) return 'เบราว์เซอร์นี้ไม่รองรับการเปิดกล้อง กรุณาใช้ Chrome หรือ Safari รุ่นล่าสุดบนมือถือ'
    return `เปิดกล้องไม่สำเร็จ: ${getFriendlyErrorMessage(error)}`
  }

  const requestCameraPermission = async () => {
    const isLocalhost = ['localhost', '127.0.0.1'].includes(location.hostname)
    if (!window.isSecureContext && !isLocalhost) {
      const error = new Error('ต้องเปิดผ่าน HTTPS')
      error.name = 'SecureContextError'
      throw error
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      const error = new Error('ไม่รองรับ getUserMedia')
      error.name = 'TypeError'
      throw error
    }
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false })
    stream.getTracks().forEach(track => track.stop())
    await new Promise(resolve => setTimeout(resolve, 100))
  }

  const startCamera = async (session = cameraSession) => {
    if (cameraStarting || scanning) return
    cameraStarting = true
    const isActive = () => showScanner && session === cameraSession && !!root.querySelector('#ci-camera-reader')
    try {
      await assertScanMethodEnabled('futsal_attendance', 'qr')
      await requestCameraPermission()
      if (!isActive()) return
      const Html5Qrcode = await _loadHtml5Qrcode()
      if (!isActive()) return
      const scanner = new Html5Qrcode('ci-camera-reader')
      html5Qrcode = scanner
      let lastCode = null, lastTime = 0
      await scanner.start({ facingMode: 'environment' }, { fps: 15, aspectRatio: 1 }, decodedText => {
        if (decodedText === lastCode && Date.now() - lastTime < 2000) return
        lastCode = decodedText; lastTime = Date.now()
        let code = decodedText
        if (code.startsWith('SQ:')) code = code.split(':')[1]
        tryCheckin(code)
      }, () => {})
      if (!isActive()) { try { await scanner.stop() } catch (e) {} ; return }
      scanning = true
      feedback = { text: 'กล้องพร้อมแล้ว — หันกล้องหลังไปที่ QR ของนักกีฬา', tone: 'success', retryCamera: false }
      updateFeedback()
    } catch (e) {
      if (!isActive()) return
      if (html5Qrcode) { try { await html5Qrcode.stop() } catch (stopError) {} }
      html5Qrcode = null
      scanning = false
      feedback = { text: cameraErrorMessage(e), tone: 'error', retryCamera: true }
      updateFeedback()
    } finally {
      cameraStarting = false
    }
  }

  const enqueueOfflineCheckin = (studentId, { render = true } = {}) => {
    const item = {
      id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${studentId}`,
      eventId: DEFAULT_EVENT,
      studentId,
      checkInDate,
      checkedInAt: new Date().toISOString(),
      queuedAt: new Date().toISOString(),
    }
    const key = queueKey(item)
    if (!offlineQueue.some(existing => queueKey(existing) === key)) offlineQueue = [...offlineQueue, item]
    saveOfflineQueue(offlineQueue)
    updateOfflineStatus()
    if (render) renderList()
    return item
  }

  const flushOfflineQueue = async () => {
    if (syncingOfflineQueue || !offlineQueue.length || navigator.onLine === false) return
    syncingOfflineQueue = true
    try {
      const remaining = []
      for (const item of offlineQueue) {
        const { data, error } = await writeDailyCheckin('upsert', {
          event_id: item.eventId,
          student_id: item.studentId,
          check_in_date: item.checkInDate,
          checked_in_at: item.checkedInAt,
        })
        if (error) {
          remaining.push(item)
          if (isTransientNetworkError(error)) break
          continue
        }
        dailyCheckins = [...dailyCheckins.filter(c => !(c.student_id === item.studentId && c.check_in_date === item.checkInDate)), data]
      }
      offlineQueue = remaining
      saveOfflineQueue(offlineQueue)
      updateOfflineStatus()
      renderList()
    } finally {
      syncingOfflineQueue = false
    }
  }

  const tryCheckin = async (code) => {
    const roster = scannerSportId ? competitionRoster(scannerSportId) : rosterForDate()
    const row = roster.find(r => r.student.student_code === code)
    if (!row) { playBeep(false); feedback = { text: `ไม่พบรหัส ${code} ในนักกีฬาของรายการที่เลือกหรือวันที่รายงานตัวนี้`, tone: 'error' }; updateFeedback(); showScanResult(null); return }
    if (checkedIdsToday().has(row.student.id)) { playBeep(false); feedback = { text: `${row.student.full_name} รายงานตัวไปแล้ว`, tone: 'warn' }; updateFeedback(); showScanResult(row.student, 'warn'); return }
    const saved = await doCheckin(row.student.id)
    if (!saved) return
    if (saved.queued) {
      playBeep(true)
      feedback = { text: `บันทึกไว้ในเครื่อง รอส่งข้อมูล · ${row.student.full_name}`, tone: 'pending' }
      updateFeedback()
      showScanResult(row.student, 'pending')
      return
    }
    playBeep(true)
    feedback = { text: `✓ รายงานตัวแล้ว · ${row.student.full_name}`, tone: 'success' }
    updateFeedback()
    showScanResult(row.student, 'success')
  }

  const doCheckin = async (studentId, { render = true, notifyError = true } = {}) => {
    const { data, error } = await writeDailyCheckin('upsert', {
      event_id: DEFAULT_EVENT,
      student_id: studentId,
      check_in_date: checkInDate,
      checked_in_at: new Date().toISOString(),
    })
    if (error) {
      if (isTransientNetworkError(error)) {
        enqueueOfflineCheckin(studentId, { render })
        return { queued: true }
      }
      if (notifyError) alert(error.message)
      return false
    }
    const key = `${DEFAULT_EVENT}|${studentId}|${checkInDate}`
    offlineQueue = offlineQueue.filter(item => queueKey(item) !== key)
    saveOfflineQueue(offlineQueue)
    dailyCheckins = [...dailyCheckins.filter(c => !(c.student_id === studentId && c.check_in_date === checkInDate)), data]
    updateOfflineStatus()
    if (render) renderList()
    return { queued: false }
  }

  const reportAllSports = async () => {
    const roster = rosterForDate()
    const pendingRows = roster.filter(row => !checkedIdsToday().has(row.student.id))
    if (!pendingRows.length) {
      alert('นักกีฬาทุกประเภทได้รายงานตัวครบแล้ว')
      return
    }
    const accessCode = window.prompt('กรอกรหัสยืนยันการรายงานตัวทุกประเภทกีฬา')
    if (accessCode === null) return
    if (accessCode.trim() !== ALL_CHECKIN_CODE) {
      alert('รหัสยืนยันไม่ถูกต้อง — ยังไม่มีการบันทึกข้อมูล')
      return
    }
    if (!confirm(`ยืนยันรายงานตัวนักกีฬาทุกประเภทกีฬา ${pendingRows.length} คนหรือไม่?\nระบบจะข้ามคนที่รายงานตัวไปแล้วโดยอัตโนมัติ`)) return

    const button = root.querySelector('#ci-report-all')
    reportingAllSports = true
    if (button) { button.disabled = true; button.textContent = `กำลังบันทึก 0/${pendingRows.length} คน…` }
    let saved = 0
    let queued = 0
    let failed = 0
    const batchSize = 20
    try {
      for (let start = 0; start < pendingRows.length; start += batchSize) {
        const batch = pendingRows.slice(start, start + batchSize)
        const results = await Promise.all(batch.map(row => doCheckin(row.student.id, { render: false, notifyError: false })))
        results.forEach(result => {
          if (!result) failed += 1
          else { saved += 1; if (result.queued) queued += 1 }
        })
        if (button) button.textContent = `กำลังบันทึก ${Math.min(start + batch.length, pendingRows.length)}/${pendingRows.length} คน…`
      }
    } finally {
      reportingAllSports = false
      renderList()
      updateOfflineStatus()
    }
    const details = [`บันทึกสำเร็จ ${saved} คน`]
    if (queued) details.push(`รอส่งข้อมูล ${queued} คน`)
    if (failed) details.push(`ไม่สำเร็จ ${failed} คน`)
    alert(`รายงานตัวทุกประเภทกีฬาเสร็จแล้ว\n${details.join(' · ')}`)
  }

  const undoCheckin = async (id) => {
    const pending = offlineQueue.find(item => `pending:${item.id}` === String(id))
    if (pending) {
      offlineQueue = offlineQueue.filter(item => item.id !== pending.id)
      saveOfflineQueue(offlineQueue)
      updateOfflineStatus()
      renderList()
      return true
    }
    const { error } = await writeDailyCheckin('delete', { id, event_id: DEFAULT_EVENT })
    if (error) { alert(error.message); return false }
    dailyCheckins = dailyCheckins.filter(c => c.id !== id)
    renderList()
    return true
  }

  const refreshDailyCheckins = async (silent = false) => {
    if (refreshing) return
    refreshing = true
    const refreshBtn = root.querySelector('#ci-refresh')
    if (refreshBtn) { refreshBtn.disabled = true; refreshBtn.textContent = 'กำลังรีเฟรช…' }
    try {
      dailyCheckins = await _fetchAllRows('daily_checkins', q => q.select('id,student_id,check_in_date,checked_in_at,checked_in_by').eq('event_id', DEFAULT_EVENT))
      renderList()
    } catch (e) {
      if (!silent) alert('รีเฟรชข้อมูลไม่สำเร็จ: ' + getFriendlyErrorMessage(e))
    } finally {
      refreshing = false
      if (refreshBtn) { refreshBtn.disabled = false; refreshBtn.textContent = '↻ รีเฟรช' }
    }
  }

  const competitionRoster = sportId => {
    const seen = new Set()
    return registrations
      .filter(row => row.sport_id === sportId && !seen.has(row.student_id) && seen.add(row.student_id))
      .map(row => ({ student: studentById.get(row.student_id), teamColorId: row.team_color_id }))
      .filter(row => row.student)
      .sort((a, b) => (a.student.full_name || '').localeCompare(b.student.full_name || '', 'th'))
  }

  const renderCompetitionModal = () => {
    const modal = root.querySelector('#ci-competition-modal')
    const sport = sportById.get(selectedSportId)
    const competitionMatches = matches.filter(row => row.sport_id === selectedSportId && row.scheduled_date === checkInDate)
    const allCompetitionMatches = matches.filter(row => row.sport_id === selectedSportId)
    if (!modal || !sport) return
    const roster = competitionRoster(sport.id)
    const checked = checkedIdsToday()
    const came = roster.filter(row => checked.has(row.student.id)).length
    const pendingRoster = roster.filter(row => !checked.has(row.student.id))
    const colorGroups = [...roster.reduce((groups, row) => {
      const key = row.teamColorId || '__unassigned__'
      if (!groups.has(key)) groups.set(key, [])
      groups.get(key).push(row)
      return groups
    }, new Map())]
      .sort(([a], [b]) => {
        const aOrder = colors.findIndex(color => color.id === a)
        const bOrder = colors.findIndex(color => color.id === b)
        if (aOrder < 0 && bOrder < 0) return 0
        if (aOrder < 0) return 1
        if (bOrder < 0) return -1
        return aOrder - bOrder
      })
      .map(([key, rows]) => ({
        key,
        rows,
        color: colorById.get(key),
      }))
    const dateLabel = checkInDate === todayLocal() ? 'วันนี้' : checkInDate
    const scheduleMatches = competitionMatches.length ? competitionMatches : allCompetitionMatches
    const scheduledDates = [...new Set(allCompetitionMatches.map(row => row.scheduled_date).filter(Boolean))]
    const times = [...new Set(scheduleMatches.map(row => row.scheduled_time ? String(row.scheduled_time).slice(0, 5) : '').filter(Boolean))]
    const venues = [...new Set(scheduleMatches.map(row => row.venue).filter(Boolean))]
    const scheduleLabel = competitionMatches.length
      ? `${dateLabel} · ${competitionMatches.length} นัด`
      : scheduledDates.length
        ? `${dateLabel} · ไม่มีนัดวันนี้ · มีตาราง ${scheduledDates.join(', ')}`
        : `${dateLabel} · ยังไม่กำหนดวันแข่งขัน`
    modal.innerHTML = `
      <div class="fixed inset-0 z-[120] bg-slate-950/80 backdrop-blur-sm p-2 sm:p-5 flex items-center justify-center">
        <div class="w-full max-w-5xl h-full max-h-[calc(100vh-1rem)] sm:max-h-[calc(100vh-2.5rem)] overflow-hidden rounded-3xl bg-slate-50 shadow-2xl flex flex-col">
          <header class="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 bg-indigo-700 text-white">
            <div class="min-w-0"><div class="text-xs text-indigo-200">${esc(scheduleLabel)}</div><h2 class="text-lg sm:text-2xl font-extrabold truncate">${esc(sport.name)}</h2><div class="text-xs text-indigo-100 mt-0.5">${times.length ? `เวลา ${esc(times.join(', '))}` : 'ไม่ระบุเวลา'}${venues.length ? ` · ${esc(venues.join(', '))}` : ''} · ${came}/${roster.length} คนรายงานตัวแล้ว</div></div>
            <div class="flex items-center gap-2 flex-shrink-0"><button id="ci-competition-report-all" type="button" ${pendingRoster.length ? '' : 'disabled'} class="px-3 py-2 rounded-xl ${pendingRoster.length ? 'bg-emerald-500 hover:bg-emerald-400' : 'bg-white/20'} text-white text-xs font-extrabold disabled:opacity-60 disabled:cursor-not-allowed">✅ รายงานตัวทั้งหมด${pendingRoster.length ? ` (${pendingRoster.length})` : ''}</button><button id="ci-competition-scan" type="button" class="px-3 py-2 rounded-xl bg-white text-indigo-700 text-xs font-extrabold hover:bg-indigo-50">📷 รับรายงานตัว</button><button id="ci-competition-close" type="button" class="w-10 h-10 rounded-xl bg-white/15 hover:bg-white/25 text-2xl" aria-label="ปิด">×</button></div>
          </header>
          <div class="px-4 py-3 sm:px-6 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2"><div class="text-xs text-slate-500">เปิดหน้านี้บนจอใหญ่เพื่อติดตามสถานะแบบ Real-time และใช้มือถืออีกเครื่องสแกน QR ได้</div><div class="text-xs font-bold ${came === roster.length && roster.length ? 'text-emerald-600' : 'text-amber-600'}">${came === roster.length && roster.length ? '✅ ครบทุกคนแล้ว' : `⏳ เหลือ ${roster.length - came} คน`}</div></div>
          <div class="flex-1 overflow-y-auto p-3 sm:p-5 space-y-4">${roster.length ? colorGroups.map(group => {
            const colorName = group.color?.name || 'ไม่ระบุสี'
            const colorHexCandidate = String(group.color?.hex_color || '').trim()
            const colorHex = /^#[0-9a-f]{3,6}$/i.test(colorHexCandidate) ? colorHexCandidate : '#64748b'
            const groupPending = group.rows.filter(row => !checked.has(row.student.id))
            return `<section class="rounded-2xl border p-3 sm:p-4" style="background:${hexToRgba(colorHex, 0.10)};border-color:${hexToRgba(colorHex, 0.35)}"><div class="flex flex-wrap items-center justify-between gap-2 mb-3"><div class="flex items-center gap-2"><span class="w-3 h-3 rounded-full border border-white shadow-sm" style="background:${esc(colorHex)}"></span><h3 class="font-extrabold text-sm text-slate-800">สี${esc(colorName)}</h3><span class="text-[11px] text-slate-600">${group.rows.filter(row => checked.has(row.student.id)).length}/${group.rows.length} คน</span></div>${groupPending.length ? `<button type="button" data-competition-report-color="${esc(group.key)}" class="px-3 py-1.5 rounded-xl bg-white/80 border border-slate-300 text-slate-700 text-[10px] font-extrabold hover:bg-white">✅ รายงานตัวสีนี้ทั้งหมด (${groupPending.length})</button>` : '<span class="text-[10px] font-bold text-emerald-700">✅ ครบแล้ว</span>'}</div><div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">${group.rows.map(row => {
              const student = row.student
              const isChecked = checked.has(student.id)
              const checkin = dailyCheckins.find(item => item.student_id === student.id && item.check_in_date === checkInDate)
              const pending = offlineQueue.find(item => item.studentId === student.id && item.checkInDate === checkInDate)
              return `<div class="rounded-2xl border ${isChecked ? 'border-emerald-300' : 'border-white/80'} p-3 flex items-center gap-3 shadow-sm" style="background:${hexToRgba(colorHex, isChecked ? 0.18 : 0.07)}"><img src="${esc(photoOf(student))}" alt="รูป ${esc(student.full_name)}" class="w-12 h-14 rounded-xl object-cover border border-white/80 flex-shrink-0"><div class="min-w-0 flex-1"><b class="block truncate text-sm text-slate-800">${esc(student.full_name)}</b><div class="text-[11px] text-slate-500 truncate">${esc(student.student_code)} · ${esc(student.main_room || '')}</div>${isChecked ? `<div class="text-[11px] text-emerald-700 font-bold mt-1">✅ รายงานตัวแล้ว${checkin?.checked_in_at ? ` · ${new Date(checkin.checked_in_at).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}` : pending ? ' · รอส่งข้อมูล' : ''}</div>` : '<div class="text-[11px] text-slate-500 mt-1">ยังไม่รายงานตัว</div>'}</div>${isChecked ? `<button type="button" data-competition-cancel="${esc(pending ? `pending:${pending.id}` : (checkin?.id || ''))}" class="px-2 py-1.5 rounded-lg border border-red-200 bg-white/80 text-red-600 text-[10px] font-bold hover:bg-red-50 flex-shrink-0">ยกเลิก</button>` : `<button type="button" data-competition-report="${esc(student.id)}" class="px-2 py-1.5 rounded-lg bg-indigo-600 text-white text-[10px] font-bold hover:bg-indigo-700 flex-shrink-0">รายงานตัว</button>`}</div>`
            }).join('')}</div></section>`
          }).join('') : '<div class="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center text-sm text-amber-800">ยังไม่มีรายชื่อนักกีฬาในรายการนี้</div>'}</div>
        </div>
      </div>`
    const reportStudents = async (rows, button, label = 'นักกีฬาของรายการนี้') => {
      const ids = rows.filter(row => !checkedIdsToday().has(row.student.id)).map(row => row.student.id)
      if (!ids.length) return
      if (!confirm(`ยืนยันรายงานตัว${label}จำนวน ${ids.length} คนหรือไม่?\nระบบจะข้ามคนที่รายงานตัวไปแล้วโดยอัตโนมัติ`)) return
      button.disabled = true
      button.textContent = 'กำลังบันทึก…'
      let saved = 0
      let queued = 0
      for (const studentId of ids) {
        const result = await doCheckin(studentId)
        if (result) { saved += 1; if (result.queued) queued += 1 }
      }
      renderCompetitionModal()
      if (queued) alert(`บันทึกสำเร็จ ${saved} คน และเก็บรอส่งข้อมูล ${queued} คน เนื่องจากเครือข่ายไม่พร้อม`)
    }
    modal.querySelector('#ci-competition-close').onclick = closeCompetitionModal
    modal.querySelector('#ci-competition-scan').onclick = () => { if (!showScanner) openScanner(selectedSportId) }
    modal.querySelector('#ci-competition-report-all')?.addEventListener('click', event => { void reportStudents(roster, event.currentTarget) })
    modal.querySelectorAll('[data-competition-report-color]').forEach(button => {
      button.onclick = () => {
        const group = colorGroups.find(item => String(item.key) === String(button.dataset.competitionReportColor))
        if (group) void reportStudents(group.rows, button, `นักกีฬาสี${group.color?.name || 'ไม่ระบุสี'}`)
      }
    })
    modal.querySelectorAll('[data-competition-report]').forEach(button => {
      button.onclick = async () => {
        button.disabled = true
        await doCheckin(Number(button.dataset.competitionReport))
        renderCompetitionModal()
      }
    })
    modal.querySelectorAll('[data-competition-cancel]').forEach(button => {
      button.onclick = async () => {
        if (!button.dataset.competitionCancel || !confirm('ยืนยันยกเลิกการรายงานตัวของนักกีฬาคนนี้หรือไม่?')) return
        button.disabled = true
        await undoCheckin(button.dataset.competitionCancel)
        renderCompetitionModal()
      }
    })
  }

  const closeCompetitionModal = () => {
    selectedSportId = null
    if (showScanner) void closeScanner()
    root.querySelector('#ci-competition-modal')?.remove()
  }

  const openCompetitionModal = sportId => {
    selectedSportId = sportId
    if (!root.querySelector('#ci-competition-modal')) {
      const modal = document.createElement('div')
      modal.id = 'ci-competition-modal'
      root.appendChild(modal)
    }
    renderCompetitionModal()
  }

  const setActiveTab = tab => {
    activeTab = tab
    root.querySelectorAll('[data-ci-tab]').forEach(button => {
      const active = button.dataset.ciTab === tab
      button.className = active ? 'px-4 py-2 rounded-lg text-xs font-bold bg-pink-600 text-white shadow-sm' : 'px-4 py-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100'
    })
    root.querySelector('#ci-matches-panel')?.classList.toggle('hidden', tab !== 'matches')
    root.querySelector('#ci-athletes-panel')?.classList.toggle('hidden', tab !== 'athletes')
  }

  const renderList = () => {
    const roster = rosterForDate()
    const checked = checkedIdsToday()
    const dayMatches = matches.filter(m => m.scheduled_date === checkInDate)
    const registeredSportIds = new Set(registrations.map(row => row.sport_id).filter(Boolean))
    const scheduleRows = sports.filter(sport => registeredSportIds.has(sport.id)).map(sport => ({
        sport,
        matches: dayMatches.filter(item => item.sport_id === sport.id),
        allMatches: matches.filter(item => item.sport_id === sport.id),
      }))
      .filter(row => row.sport && competitionRoster(row.sport.id).length)
      .sort((a, b) => (a.sport.name || '').localeCompare(b.sport.name || '', 'th'))
    root.querySelectorAll('[data-gender-filter]').forEach(btn => {
      const active = btn.dataset.genderFilter === genderFilter
      btn.className = active
        ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-pink-600 text-white shadow-sm'
        : 'px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100'
    })
    root.querySelector('#ci-summary').textContent = `รายงานตัวแล้ว ${roster.filter(r => checked.has(r.student.id)).length} / ${roster.length} คน`
    const reportAllButton = root.querySelector('#ci-report-all')
    const pendingAllCount = roster.filter(row => !checked.has(row.student.id)).length
    if (reportAllButton && !reportingAllSports) {
      reportAllButton.disabled = pendingAllCount === 0
      reportAllButton.textContent = pendingAllCount ? `✅ รายงานตัวทุกกีฬา (${pendingAllCount})` : '✅ รายงานตัวครบทุกกีฬา'
    }

    const sportOptions = [...new Set(roster.flatMap(r => r.sportNames))].sort((a, b) => a.localeCompare(b, 'th'))
    const sportSel = root.querySelector('#ci-sport-filter')
    const prevSportVal = sportSel.value
    sportSel.innerHTML = `<option value="">ทุกกีฬา</option>${sportOptions.map(n => `<option value="${esc(n)}">${esc(n)}</option>`).join('')}`
    sportSel.value = sportOptions.includes(prevSportVal) ? prevSportVal : ''
    sportFilter = sportSel.value

    const q = search.trim().toLowerCase()
    const filtered = roster.filter(row => {
      if (genderFilter && row.student.gender !== genderFilter) return false
      if (colorFilter && row.teamColorId !== colorFilter) return false
      if (sportFilter && !row.sportNames.includes(sportFilter)) return false
      if (q) {
        const hay = `${row.student.student_code} ${row.student.full_name} ${row.student.main_room}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    }).sort((a, b) => (a.student.full_name || '').localeCompare(b.student.full_name || '', 'th'))

    const listEl = root.querySelector('#ci-list')
    const matchListEl = root.querySelector('#ci-match-list')
    const matchCountEl = root.querySelector('#ci-match-count')
    if (matchListEl) {
      const q = competitionSearch.trim().toLowerCase()
      const filteredScheduleRows = scheduleRows.filter(row => {
        if (!q) return true
        const athleteText = competitionRoster(row.sport.id).map(item => [
          item.student.full_name,
          item.student.student_code,
          item.student.main_room,
          colorById.get(item.teamColorId)?.name,
        ].join(' ')).join(' ')
        const matchText = row.allMatches.map(item => [
          item.scheduled_date,
          item.scheduled_time,
          item.venue,
          item.status,
        ].join(' ')).join(' ')
        return `${row.sport.name} ${athleteText} ${matchText}`.toLowerCase().includes(q)
      })
      if (matchCountEl) matchCountEl.textContent = `แสดง ${filteredScheduleRows.length} รายการ จาก ${scheduleRows.length} รายการ`
      matchListEl.innerHTML = filteredScheduleRows.length ? filteredScheduleRows.map(row => {
        const times = [...new Set(row.matches.map(item => item.scheduled_time ? String(item.scheduled_time).slice(0, 5) : '').filter(Boolean))]
        const venues = [...new Set(row.matches.map(item => item.venue).filter(Boolean))]
        const participants = competitionRoster(row.sport.id).length
        const scheduledDates = [...new Set(row.allMatches.map(item => item.scheduled_date).filter(Boolean))]
        const scheduleText = row.matches.length
          ? `${row.matches.length} นัด${times.length ? ` · เวลา ${esc(times.join(', '))}` : ''}${venues.length ? ` · ${esc(venues.join(', '))}` : ''}`
          : scheduledDates.length
            ? `ไม่มีนัดวันที่เลือก · มีตาราง ${esc(scheduledDates.join(', '))}`
            : 'ยังไม่กำหนดวันแข่งขัน · รับรายงานตัวได้ตามวันที่เลือก'
        return `<button type="button" data-open-competition="${esc(row.sport.id)}" class="w-full text-left bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition p-4 flex flex-wrap items-center gap-3"><span class="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-700 grid place-items-center text-xl flex-shrink-0">🏃</span><span class="min-w-0 flex-1"><b class="block text-sm sm:text-base text-slate-800 truncate">${esc(row.sport.name)}</b><span class="block text-[11px] text-slate-500 mt-1">${scheduleText} · นักกีฬา ${participants} คน</span></span><span class="px-3 py-2 rounded-xl bg-indigo-600 text-white text-[11px] font-bold flex-shrink-0">เปิดรายการ →</span></button>`
      }).join('') : `<div class="rounded-xl border border-amber-200 bg-amber-50 px-4 py-5 text-center text-xs text-amber-800">${scheduleRows.length ? 'ไม่พบรายการที่ตรงกับคำค้นหา' : 'ยังไม่มีรายการที่มีนักกีฬาลงทะเบียน'}</div>`
      matchListEl.querySelectorAll('[data-open-competition]').forEach(button => { button.onclick = () => openCompetitionModal(button.dataset.openCompetition) })
    }
    const selectedDateNote = checkInDate > todayLocal()
      ? `<div class="px-4 py-2 text-[11px] text-amber-800 bg-amber-50 border-b border-amber-100">กำลังเตรียมรายงานตัวล่วงหน้าสำหรับวันที่ ${esc(checkInDate)} — ทุกรายการที่มีนักกีฬาลงทะเบียนสามารถเลือกรับรายงานตัวได้</div>`
      : ''
    if (!filtered.length) {
      listEl.innerHTML = `${selectedDateNote}<div class="p-8 text-center text-xs text-slate-400">${roster.length === 0 ? 'ยังไม่มีนักกีฬาที่ลงทะเบียนในรายการแข่งขัน' : 'ไม่พบนักกีฬาตามตัวกรองนี้'}</div>`
      return
    }
    listEl.innerHTML = `${selectedDateNote}<div class="divide-y divide-slate-100 max-h-[55vh] overflow-y-auto">${filtered.map(row => {
      const isChecked = checked.has(row.student.id)
      const checkin = dailyCheckins.find(c => c.student_id === row.student.id && c.check_in_date === checkInDate)
      const pending = offlineQueue.find(c => c.studentId === row.student.id && c.checkInDate === checkInDate)
      const colorName = colorById.get(row.teamColorId)?.name || ''
      return `<div class="flex items-center gap-3 px-4 py-2.5 ${isChecked ? 'bg-emerald-50' : ''}">
        <img src="${esc(photoOf(row.student))}" alt="รูป ${esc(row.student.full_name)}" class="w-11 h-14 rounded-lg object-cover border border-slate-200 flex-shrink-0">
        <div class="flex-1 min-w-0">
          <div class="text-slate-800 text-xs font-bold truncate">${esc(row.student.full_name)} <span class="text-slate-400 font-normal">(${esc(row.student.student_code)})</span></div>
          <div class="text-slate-500 text-[10.5px] truncate">${esc(row.student.main_room)} · สี${esc(colorName)} · ${esc(row.sportNames.join(', '))}</div>
          ${pending ? `<div class="text-sky-700 text-[10px] mt-0.5">⏳ รอส่งข้อมูล${pending.queuedAt ? ` · ${new Date(pending.queuedAt).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}` : ''}</div>` : isChecked ? `<div class="text-emerald-700 text-[10px] mt-0.5">✓ รายงานตัวแล้ว${checkin?.checked_in_at ? ` · ${new Date(checkin.checked_in_at).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}` : ''}${checkin?.checked_in_by ? ` · ${esc(checkin.checked_in_by)}` : ''}</div>` : '<div class="text-slate-400 text-[10px] mt-0.5">ยังไม่รายงานตัว</div>'}
        </div>
        ${isChecked
          ? `<button data-cancel="${esc(pending ? `pending:${pending.id}` : (checkin?.id || ''))}" class="flex-shrink-0 px-3 py-1.5 rounded-xl text-[11px] font-bold bg-white border border-red-200 text-red-600 hover:bg-red-50">ยกเลิกการรายงานตัว</button>`
          : `<button data-report="${esc(row.student.id)}" class="flex-shrink-0 px-3 py-1.5 rounded-xl text-[11px] font-bold bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200">รายงานตัว</button>`}
      </div>`
    }).join('')}</div>`

    listEl.querySelectorAll('[data-report]').forEach(btn => btn.onclick = async () => {
      btn.disabled = true
      await doCheckin(Number(btn.dataset.report))
    })
    listEl.querySelectorAll('[data-cancel]').forEach(btn => btn.onclick = async () => {
      if (!btn.dataset.cancel || !confirm('ยืนยันยกเลิกการรายงานตัวของนักกีฬาคนนี้หรือไม่?')) return
      btn.disabled = true
      await undoCheckin(btn.dataset.cancel)
    })
  }

  root.querySelectorAll('[data-ci-tab]').forEach(button => { button.onclick = () => setActiveTab(button.dataset.ciTab) })
  root.querySelector('#ci-date').onchange = e => { checkInDate = e.target.value || todayLocal(); autoFollowToday = checkInDate === todayLocal(); closeCompetitionModal(); renderList() }
  root.querySelector('#ci-refresh').onclick = () => { void refreshDailyCheckins(); void flushOfflineQueue() }
  root.querySelector('#ci-search').oninput = e => { search = e.target.value; renderList() }
  root.querySelector('#ci-match-search').oninput = e => { competitionSearch = e.target.value; renderList() }
  root.querySelectorAll('[data-gender-filter]').forEach(btn => btn.onclick = () => {
    genderFilter = btn.dataset.genderFilter || ''
    renderList()
  })
  root.querySelector('#ci-color-filter').onchange = e => { colorFilter = e.target.value; renderList() }
  root.querySelector('#ci-sport-filter').onchange = e => { sportFilter = e.target.value; renderList() }
  root.querySelector('#ci-scan-toggle').onclick = () => {
    showScanner = !showScanner
    if (showScanner) {
      openScanner()
    } else {
      void closeScanner()
    }
  }
  root.querySelector('#ci-report-all').onclick = () => { void reportAllSports() }

  setActiveTab(activeTab)
  renderList()
  realtimeChannel = supabase.channel(`sports-checkin-live-${DEFAULT_EVENT}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'daily_checkins', filter: `event_id=eq.${DEFAULT_EVENT}` }, payload => {
      const row = payload.eventType === 'DELETE' ? payload.old : payload.new
      if (payload.eventType !== 'DELETE' && row?.event_id !== DEFAULT_EVENT) return
      if (payload.eventType === 'DELETE') {
        dailyCheckins = dailyCheckins.filter(item => item.id !== row?.id)
      } else if (row?.id) {
        dailyCheckins = [...dailyCheckins.filter(item => item.id !== row.id), row]
      }
      renderList()
      if (selectedSportId) renderCompetitionModal()
    })
    .subscribe(status => {
      const statusEl = root.querySelector('#ci-realtime-status')
      if (!statusEl) return
      if (status === 'SUBSCRIBED') {
        statusEl.className = 'text-[11px] font-bold text-emerald-600'
        statusEl.textContent = '🟢 Real-time พร้อมใช้งาน'
      } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
        statusEl.className = 'text-[11px] font-bold text-amber-600'
        statusEl.textContent = '🟡 กำลังเชื่อมต่อ Real-time ใหม่'
      }
    })
  window.addEventListener('beforeunload', () => { if (realtimeChannel) supabase.removeChannel(realtimeChannel) }, { once: true })
  updateOfflineStatus()
  window.addEventListener('online', () => { updateOfflineStatus(); void flushOfflineQueue() })
  window.addEventListener('offline', updateOfflineStatus)
  void flushOfflineQueue()

  const syncLocalDate = () => {
    const currentDate = todayLocal()
    if (currentDate === lastLocalDate) return
    const previousDate = lastLocalDate
    lastLocalDate = currentDate
    if (autoFollowToday || checkInDate === previousDate || checkInDate < currentDate) {
      checkInDate = currentDate
      autoFollowToday = true
      const dateInput = root.querySelector('#ci-date')
      if (dateInput) dateInput.value = currentDate
      renderList()
    }
    refreshDailyCheckins(true)
  }
  document.addEventListener('visibilitychange', () => {
    syncLocalDate()
    if (!document.hidden) void flushOfflineQueue()
  })
  window.setInterval(syncLocalDate, 30000)
  window.setInterval(() => {
    if (!document.hidden) {
      refreshDailyCheckins(true)
      void flushOfflineQueue()
    }
  }, 30000)
}

async function init() {
  root.innerHTML = '<div class="py-16 text-center text-slate-400">กำลังโหลด...</div>'
  const cachedPw = sessionStorage.getItem(PW_KEY)
  const boot = async () => {
    try {
      const data = await loadData()
      saveCachedData(data)
      renderApp(data)
    } catch (e) {
      const cached = readCachedData()
      if (cached) {
        renderApp(cached, { fromCache: true })
      } else {
        root.innerHTML = `<div class="p-6 text-center text-red-500 text-sm">โหลดข้อมูลไม่สำเร็จ: ${esc(getFriendlyErrorMessage(e))}</div>`
      }
    }
  }
  if (cachedPw === PW) {
    await boot()
    return
  }
  renderGate(boot)
}

init()
