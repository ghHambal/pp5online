import { pollRegradeEvents } from './regrade-notifications.js'
import { supabase } from './supabase.js'
import { getMyStudentProfile, getMyExamRequests, getHouseColorHex } from './student-api.js'
import {
  renderStudentOverview,
  renderStudentSubjects,
  renderStudentMyScores,
  renderStudentSubjectDetail,
  renderStudentRequests,
  renderStudentLeaveRequests,
  renderExamRequestForm,
  renderStudentProfile,
  renderStudentPrayerScanner,
  renderStudentPrayerScanHistory,
  renderStudentAllAssignments,
  openEmailLinkPrompt,
  completeGoogleEmailLink,
} from './student-views.js'
import { getSystemConfig, getAcademicTerms, updateLastSeen, logLogin, getActiveAnnouncements, getDepartments, getMyPendingQrPickupNotice } from './api.js'
import { academicTermKey, collectAcademicTerms, renderAcademicTermOptions } from './academic-term-switcher.js'
import { getRegradeConfig, getMyRegradeSubjects } from './regrade-api.js'
import { showRegradeOverviewPopup } from './regrade-overview-notice.js'
import { getMyTerangganuSurveyStatus } from './terangganu-api.js'
import { applyThemeForRole } from './theme.js'
import { injectFeedbackWidget, showToast, showAnnouncementPopups, showTerangganuUrgentModal, initHeavyLoadBanner } from './ui.js'
import { ensurePushSubscription } from './push-notify.js'
import { blockPullToRefresh } from './anti-pull-refresh.js'
import { renderStudentSportsHome } from './sports-portals.js'
import { openAzfutsalModal } from './azfutsal-modal.js'
import { initInstallPrompt, setInstallShortcutVisible } from './install-prompt.js'
import { initCouncilCampaignPopup } from './council-campaign-popup.js'
import { initCouncilElectionResultsPopup } from './council-election-results-popup.js'
import { getFeatureHubFlags } from './feature-hub.js?v=10.22.1289'

let _student = null
let _activeClassId = null
let _studentNavigationToken = 0
let _activeSubjectTab = 'todo'
let _activeScoreTab = 'life'
let _activeSportsTab = 'overview'
let _futsalRegistered = false
let _studentPollingTimer = null
let _studentPollingVisibilityHandler = null
let _studentAcademicTerms = []

function _studentCurrentTermKey(cfg = {}) {
  return academicTermKey({
    academic_year: Number(cfg.academicYear ?? cfg.academic_year ?? 2568),
    semester: Number(cfg.semester ?? 1),
  })
}

function _studentSelectedTermKey(cfg = {}) {
  const currentKey = _studentCurrentTermKey(cfg)
  let saved = null
  try { saved = localStorage.getItem(`pp5_student_score_term_${_student?.id}`) } catch {}
  return _studentAcademicTerms.some(term => academicTermKey(term) === saved) ? saved : currentKey
}

function _handleStudentTermSelection(value) {
  if (!value || !_student?.id) return
  try { localStorage.setItem(`pp5_student_score_term_${_student.id}`, value) } catch {}
  if (value === _studentCurrentTermKey(window._pp5StudentSystemCfg ?? {})) navigate('overview')
  else navigate('scores')
}

function _renderStudentTermSwitcher(cfg) {
  const wrap = document.getElementById('stu-term-switcher-wrap')
  if (!wrap || !_studentAcademicTerms.length) return
  const currentKey = _studentCurrentTermKey(cfg)
  wrap.classList.remove('hidden')
  wrap.innerHTML = `<label class="flex items-center gap-1.5 text-[10px] font-semibold text-indigo-700">
    <span class="hidden sm:inline">ดูคะแนน</span>
    <select id="stu-term-switcher" aria-label="เลือกภาคเรียนที่ต้องการดู"
      class="max-w-[128px] rounded-lg border border-indigo-200 bg-indigo-50 px-2 py-1 text-[10px] font-bold text-indigo-700 outline-none focus:ring-2 focus:ring-indigo-200">
      ${renderAcademicTermOptions(_studentAcademicTerms, _studentSelectedTermKey(cfg), currentKey)}
    </select>
  </label>`
  wrap.querySelector('select')?.addEventListener('change', event => _handleStudentTermSelection(event.target.value))
}

async function _loadFutsalVisibility() {
  if (!_student?.id) return
  try {
    const { data } = await supabase.from('azfutsal_players').select('id').eq('student_id', _student.id).maybeSingle()
    _futsalRegistered = !!data
  } catch {
    _futsalRegistered = false
  }
}

// ── เตือนแจ้งไซซ์เสื้อกีฬาสี (ยังไม่แจ้ง) ──────────────────────────────────────
// เด้งทุกครั้งหลังล็อกอินจนกว่าจะแจ้งไซซ์สำเร็จ (เช็คเงื่อนไขใหม่ทุกครั้ง ไม่มีปุ่ม "ไม่ต้องเตือนอีก"
// เพราะฝ่ายที่รับผิดชอบต้องสรุปยอดด่วนภายในสัปดาห์หน้า — ไม่โชว์ถ้าแอดมินปิดสวิตช์รับแจ้งไซซ์ไว้)
async function _checkStudentShirtSizePopup() {
  try {
    const { data: event } = await supabase.from('events').select('id').eq('status', 'active').order('academic_year', { ascending: false }).limit(1).maybeSingle()
    if (!event) return
    const { data: cfg } = await supabase.from('sports_portal_settings').select('shirt_request_enabled').eq('event_id', event.id).maybeSingle()
    if (!cfg?.shirt_request_enabled) return
    const { data: existing } = await supabase.from('sports_shirt_requests').select('id').eq('event_id', event.id).eq('student_id', _student.id).maybeSingle()
    if (existing) return
    _showShirtSizeReminderPopup()
  } catch {}
}

function _showShirtSizeReminderPopup() {
  document.getElementById('shirt-size-reminder-popup')?.remove()
  const wrap = document.createElement('div')
  wrap.id = 'shirt-size-reminder-popup'
  wrap.className = 'fixed inset-0 z-[85] flex items-center justify-center bg-black/50 backdrop-blur-sm p-6'
  wrap.innerHTML = `
    <div class="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden">
      <div class="bg-gradient-to-br from-pink-500 to-rose-500 px-6 py-6 text-center">
        <div class="text-4xl mb-2">👕</div>
        <h3 class="text-white font-bold text-base">ยังไม่ได้แจ้งไซซ์เสื้อกีฬาสี</h3>
        <p class="text-white/80 text-xs mt-1">ฝ่ายที่รับผิดชอบต้องการสรุปยอดภายในสัปดาห์หน้า กรุณาแจ้งไซซ์โดยเร็ว</p>
      </div>
      <div class="p-6">
        <button id="ssrp-go"
          class="w-full py-3 rounded-2xl bg-pink-600 hover:bg-pink-700 text-white font-bold text-sm shadow-md transition mb-2">
          👕 แจ้งไซซ์เสื้อตอนนี้
        </button>
        <button id="ssrp-close"
          class="w-full py-2.5 rounded-2xl border border-gray-200 text-gray-500 text-sm hover:bg-gray-50 transition">
          ภายหลัง
        </button>
      </div>
    </div>`
  document.body.appendChild(wrap)
  wrap.querySelector('#ssrp-go').addEventListener('click', () => {
    wrap.remove()
    _activeSportsTab = 'shirt'
    navigate('sports')
  })
  wrap.querySelector('#ssrp-close').addEventListener('click', () => wrap.remove())
}

// ── ประกาศ (ป๊อบอัพกลางจอ) ───────────────────────────────────────────────────
async function _loadAnnouncementBanners() {
  try {
    const items = (await getActiveAnnouncements('student', _student?.id ?? null))
      .filter(a => a.audience !== 'futsal_player' || _futsalRegistered)
      .filter(a => a.requires_ack || (Number(a.priority) >= 5 && a.ann_type !== 'system'))
    showAnnouncementPopups(items, `pp5_ann_dismissed_stu_${_student?.id ?? ''}`)
  } catch { /* ไม่ block */ }
}

// ป๊อบอัพเตือนกรอกแบบสำรวจค่ายลูกเสือ TERANGGANU — โชว์เฉพาะนักเรียนที่เป็นผู้เข้าร่วมค่ายจริงและยังไม่กรอก
async function _checkTerangganuSurveyNudge() {
  try {
    const status = await getMyTerangganuSurveyStatus()
    if (status?.is_participant && !status.completed) showTerangganuUrgentModal('student')
  } catch { /* ไม่ block */ }
}

async function _checkQrPickupNotice() {
  try {
    const pending = await getMyPendingQrPickupNotice(_student?.id)
    if (!pending || document.getElementById('qr-pickup-notice')) return

    const overlay = document.createElement('div')
    overlay.id = 'qr-pickup-notice'
    overlay.className = 'fixed inset-0 z-[210] flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4'
    overlay.setAttribute('role', 'alertdialog')
    overlay.setAttribute('aria-modal', 'true')
    overlay.setAttribute('aria-labelledby', 'qr-pickup-notice-title')
    overlay.innerHTML = `
      <section class="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
        <button type="button" data-close-qr-pickup aria-label="ปิด" class="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-2xl text-gray-400 hover:bg-gray-100">×</button>
        <div class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-3xl">🪪</div>
        <h2 id="qr-pickup-notice-title" class="text-center text-xl font-extrabold text-slate-900">QR Code ใหม่พร้อมรับแล้ว</h2>
        <p class="mt-3 text-center text-sm leading-relaxed text-slate-600">กรุณาไปรับ QR Code ที่ห้องปกครอง และเตรียมค่าบริการ <strong class="text-emerald-700">5 บาท</strong></p>
        <p class="mt-2 text-center text-xs text-gray-400">ข้อความนี้จะแสดงอีกครั้งจนกว่าครูหรือแอดมินจะยืนยันว่ารับบัตรแล้ว</p>
        <button type="button" data-close-qr-pickup class="mt-6 w-full rounded-xl bg-emerald-600 px-4 py-3 font-bold text-white hover:bg-emerald-700">รับทราบ</button>
      </section>`
    document.body.append(overlay)
    overlay.querySelectorAll('[data-close-qr-pickup]').forEach(button => button.addEventListener('click', () => overlay.remove()))
  } catch (error) {
    console.warn('Could not load QR pickup notice:', error)
  }
}

// ── Web Push Notifications ────────────────────────────────────────────────────
async function _registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return
  try { await navigator.serviceWorker.register('/pp5online/sw.js', { scope: '/pp5online/' }) } catch {}
}

function _showNotifyPermissionBanner() {
  if (document.getElementById('notify-banner')) return
  const banner = document.createElement('div')
  banner.id = 'notify-banner'
  banner.className = 'fixed bottom-20 left-1/2 -translate-x-1/2 z-[80] w-[90vw] max-w-sm bg-white rounded-2xl shadow-2xl border border-indigo-100 p-4 flex items-center gap-3 animate-fade'
  banner.innerHTML = `
    <div class="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-xl flex-shrink-0">🔔</div>
    <div class="flex-1 min-w-0">
      <p class="text-sm font-bold text-gray-800">เปิดการแจ้งเตือน?</p>
      <p class="text-xs text-gray-400 mt-0.5">รับแจ้งเตือนผลคำร้อง/ประกาศสำคัญ แม้ปิดแท็บอยู่</p>
    </div>
    <div class="flex gap-2 flex-shrink-0">
      <button id="notify-deny" class="text-xs text-gray-400 hover:text-gray-600 px-2 py-1.5 rounded-lg hover:bg-gray-50 transition">ไม่</button>
      <button id="notify-allow" class="text-xs bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg font-semibold transition">เปิด</button>
    </div>`
  document.body.appendChild(banner)

  banner.querySelector('#notify-deny').addEventListener('click', () => {
    banner.remove()
    localStorage.setItem('pp5_notify_dismissed_student', '1')
  })
  banner.querySelector('#notify-allow').addEventListener('click', async () => {
    banner.remove()
    const result = await Notification.requestPermission()
    if (result === 'granted') {
      showToast('เปิดการแจ้งเตือนแล้ว ✅', 'success')
      if (_student?.profile_id) ensurePushSubscription(_student.profile_id)
    }
  })

  setTimeout(() => banner.remove(), 12000)
}

async function _initNotifications() {
  if (!('Notification' in window)) return
  await _registerServiceWorker()
  if (Notification.permission === 'granted') {
    if (_student?.profile_id) ensurePushSubscription(_student.profile_id)
  } else if (Notification.permission === 'default') {
    const dismissed = localStorage.getItem('pp5_notify_dismissed_student')
    if (!dismissed) setTimeout(_showNotifyPermissionBanner, 2000)
  }
}

// ─── Auth Guard ───────────────────────────────────────────────────────────────
async function init() {
  blockPullToRefresh()

  const { data: { session } } = await supabase.auth.getSession()
  if (!session) { window.location.replace('student-login.html'); return }
  window._pp5AuthLoginKey = `${session.user?.id ?? 'student'}-${session.user?.last_sign_in_at ?? ''}`

  const { data: profile } = await supabase
    .from('profiles').select('role').eq('id', session.user.id).single()

  if (profile?.role !== 'student') { window.location.replace('student-login.html'); return }
  await applyThemeForRole('student')

  _student = await getMyStudentProfile()
  if (_student?.id) {
    Promise.all([
      getRegradeConfig(),
      getMyRegradeSubjects(_student.id),
      getDepartments().catch(() => []),
    ]).then(([config, rows, departments]) => showRegradeOverviewPopup(config, 'student', {
      rows, departments, student: _student,
      loginKey: window._pp5AuthLoginKey || _student.profile_id || _student.id,
    })).catch(() => {})
  }
  await _loadFutsalVisibility()
  updateLastSeen('students').catch(() => {})
  logLogin('student').catch(() => {})

  if (_student?.house_color) {
    const hex = await getHouseColorHex(_student.house_color).catch(() => null)
    if (hex) {
      await applyThemeForRole('student', { houseColor: hex })
      // ใช้ soft color (88% white) เป็นพื้นหลังทุกหน้า
      document.body.style.background = `var(--theme-primary-soft)`
    }
  }
  if (!_student) {
    document.getElementById('stu-content').innerHTML = `
      <div class="max-w-lg mx-auto px-4 py-16 text-center text-gray-400">
        <p class="text-4xl mb-3">⚠️</p>
        <p class="font-medium text-gray-600">ยังไม่ได้เชื่อมบัญชีกับข้อมูลนักเรียน</p>
        <p class="text-xs mt-1">ติดต่อผู้ดูแลระบบ</p>
      </div>`
    return
  }

  await _loadHeader()
  _bindNav()
  initInstallPrompt()
  const equipmentParams = new URLSearchParams(location.search)
  navigate(equipmentParams.has('prayer_equipment') || equipmentParams.has('prayer_handoff') ? 'prayer_equipment' : 'overview')
  _checkQrPickupNotice()

  _startStudentPolling()   // polling 30 วิ
  if (_student?.profile_id) injectFeedbackWidget({ profileId: _student.profile_id, role: 'student', name: _student.full_name })
  _initNotifications()
  if (_student?.id) _checkStudentShirtSizePopup()
  _loadAnnouncementBanners()
  _checkTerangganuSurveyNudge()
  initHeavyLoadBanner()
  initCouncilCampaignPopup().catch(() => {}).then(() => initCouncilElectionResultsPopup({ role: 'student', gender: _student?.gender }).catch(() => {}))

  // เพิ่งเด้งกลับจาก Google (ux_mode:'redirect' ผ่าน supabase/functions/google-oauth-redirect)
  // — จัดการก่อนเช็คเด้งป๊อปอัพขอเชื่อมอีเมลตามปกติ แล้วล้าง query param ทิ้งกันเด้งซ้ำตอนรีเฟรช
  const googleRedirectResult = _consumeGoogleEmailRedirectParams()
  if (googleRedirectResult?.email) {
    await completeGoogleEmailLink(googleRedirectResult.email)
  } else if (googleRedirectResult?.error) {
    showToast('เชื่อมอีเมลผ่าน Google ไม่สำเร็จ กรุณาลองใหม่หรือพิมพ์อีเมลเอง', 'error')
  }

  // เด้งขอเชื่อมอีเมลส่วนตัวทุกครั้งหลัง login จนกว่าจะเชื่อม (ยังเป็นอีเมลปลอมเริ่มต้นอยู่)
  if (!googleRedirectResult?.email && session.user.email?.endsWith('@student.pp5.local')) {
    openEmailLinkPrompt()
  }
}

// อ่าน ?google_email=... หรือ ?google_email_error=... จาก URL (เด้งกลับจาก Google) แล้วล้างออก
// จาก URL ทันทีด้วย history.replaceState กันรีเฟรชหน้าแล้วเด้งเชื่อมอีเมลซ้ำ
function _consumeGoogleEmailRedirectParams() {
  const params = new URLSearchParams(window.location.search)
  const email = params.get('google_email')
  const error = params.get('google_email_error')
  if (!email && !error) return null
  params.delete('google_email')
  params.delete('google_email_error')
  const query = params.toString()
  const cleanUrl = window.location.pathname + (query ? `?${query}` : '') + window.location.hash
  window.history.replaceState({}, '', cleanUrl)
  return { email, error }
}

// ─── Load header info ─────────────────────────────────────────────────────────
async function _loadHeader() {
  const [cfg, terms] = await Promise.all([
    getSystemConfig().catch(()=>({})),
    getAcademicTerms().catch(()=>[]),
  ])
  window._pp5StudentSystemCfg = cfg
  _studentAcademicTerms = collectAcademicTerms(terms, cfg)
  window._pp5StudentAcademicTerms = _studentAcademicTerms
  _renderStudentTermSwitcher(cfg)
  const name = _student?.full_name ?? 'นักเรียน'

  // school logo by class/room: contains "ปวช." = ปวช, otherwise มัธยม
  const roomText = `${_student?.main_room ?? ''} ${_student?.religion_room ?? ''}`
  const isVocStudent = roomText.includes('ปวช.')
  const logo = isVocStudent
    ? (cfg.porworLogoUrl || cfg.porworLogoBwUrl)
    : (cfg.samaiLogoUrl || cfg.samaiLogoBwUrl)
  if (logo) {
    document.getElementById('stu-logo').src = logo
    document.getElementById('stu-logo').classList.remove('hidden')
    document.getElementById('stu-logo-fallback').classList.add('hidden')
  } else {
    document.getElementById('stu-logo').classList.add('hidden')
    document.getElementById('stu-logo-fallback').classList.remove('hidden')
  }
  const room = (_student?.main_room || _student?.religion_room || '—').replace(/\/\d+/, '').trim()
  document.getElementById('stu-school-name').textContent = name
  const yr = cfg.academicYear ?? '—', sem = cfg.semester ?? '—'
  document.getElementById('stu-term').textContent = `รหัส ${_student?.student_code ?? '—'} · ห้อง ${room} · ภาค ${sem} / ${yr}`

  // avatar
  const avatarEl = document.getElementById('stu-avatar')
  if (_student?.image_url) {
    avatarEl.innerHTML = `<img src="${_student.image_url}" class="w-full h-full object-cover"/>`
  } else {
    avatarEl.textContent = name.charAt(0).toUpperCase()
  }

  // house color + shirt size badges
  const houseInfoEl = document.getElementById('stu-house-info')
  if (houseInfoEl) {
    const hc = _student?.house_color
    const sz = _student?.sports_shirt_size
    if (hc || sz) {
      houseInfoEl.classList.remove('hidden')
      const hex = hc ? (await getHouseColorHex(hc).catch(() => null)) : null
      const colorBadge = hc
        ? `<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-semibold text-white"
               style="background:${hex ?? 'var(--theme-primary)'}">
             <span class="w-1.5 h-1.5 rounded-full bg-white/60 inline-block"></span>สี${hc}
           </span>`
        : ''
      const shirtBadge = sz
        ? `<span class="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/70 text-gray-600 border border-gray-200">
             เสื้อ ${sz}
           </span>`
        : ''
      houseInfoEl.innerHTML = colorBadge + shirtBadge
    }
  }
}

// ─── Navigation ───────────────────────────────────────────────────────────────
const ROUTES = {
  overview: navigationToken => renderStudentOverview(_student, navigationToken),
  subjects: () => renderStudentSubjects(_student),
  scores:   () => renderStudentMyScores(_student, _activeScoreTab),
  sports:   () => renderStudentSportsHome(_student, _activeSportsTab),
  requests: () => renderStudentRequests(_student),
  'student-leaves': () => renderStudentLeaveRequests(_student),
  profile:  navigationToken => renderStudentProfile(_student, _handleLogout, navigationToken),
  prayer_scanner: () => renderStudentPrayerScanner(_student),
  asr_prayer: () => renderStudentPrayerScanner(_student, { prayerType: 'asr' }),
  prayer_scan_history: () => renderStudentPrayerScanHistory(_student),
  prayer_equipment: () => import('./prayer-equipment.js?v=10.22.1230').then(m => m.renderStudentPrayerEquipment(_student)),
  assignments: () => renderStudentAllAssignments(_student),
  'classroom-chat': () => import('./chat-classroom.js').then(m => m.renderStudentClassroomChat(_student)),
  attendance_delegate: () => import('./student-views-attendance-delegate.js').then(m => m.renderStudentAttendanceDelegate(_student)),
  'mini-games': () => import('./student-minigames.js?v=10.22.1289').then(m => m.renderStudentMiniGames(_student)),
  'active-battle': () => import('./student-active-battle.js?v=10.22.1245').then(m => m.renderStudentActiveBattle(_student)),
  'teacher-feedback': () => {
    const opts = window._stuPendingTfbOpts || {}
    window._stuPendingTfbOpts = null
    return import('./student-teacher-feedback.js').then(m => m.renderStudentTeacherFeedback(_student, opts))
  },
}

function _navButtonHTML(view, icon, label, mode = 'main') {
  return `<button class="stu-nav-btn flex-1 flex flex-col items-center justify-center py-2.5 gap-0.5" data-view="${view}" data-mode="${mode}">
    <span class="text-xl">${icon}</span>
    <span class="text-[10px] font-medium text-gray-500">${label}</span>
  </button>`
}

function _renderMainNav(activeView = 'overview') {
  const nav = document.getElementById('stu-bottom-nav')
  if (!nav) return
  const items = [
    _navButtonHTML('overview', '🏠', 'ภาพรวม'),
    _navButtonHTML('subjects', '📚', 'รายวิชา'),
    _navButtonHTML('scores', '📊', 'คะแนน'),
  ]
  if (getFeatureHubFlags(window._pp5StudentSystemCfg).student_mini_games !== false) {
    items.push(_navButtonHTML('mini-games', '🎮', 'มินิเกม'))
  }
  items.push(_navButtonHTML('profile', '👤', 'โปรไฟล์'))
  nav.innerHTML = items.join('')
  _bindNav()
  _setBottomNavActive(activeView)
}

function _renderSubjectNav(activeTab = 'todo') {
  const nav = document.getElementById('stu-bottom-nav')
  if (!nav) return
  nav.innerHTML = [
    _navButtonHTML('overview', '🏠', 'ภาพรวม', 'subject'),
    _navButtonHTML('todo', '✅', 'ต้องทำ', 'subject'),
    _navButtonHTML('scores', '📊', 'คะแนน', 'subject'),
    _navButtonHTML('requests', '📝', 'คำร้อง', 'subject'),
  ].join('')
  _bindNav()
  _setBottomNavActive(activeTab)
}

function _renderScoreNav(activeTab = 'life') {
  const nav = document.getElementById('stu-bottom-nav')
  if (!nav) return
  nav.innerHTML = [
    _navButtonHTML('overview', '🏠', 'ภาพรวม', 'score'),
    _navButtonHTML('life', '🌱', 'ทักษะชีวิต', 'score'),
    _navButtonHTML('prayer', '🕌', 'ละหมาด', 'score'),
    _navButtonHTML('reading', '📖', 'อ่านฯ', 'score'),
  ].join('')
  _bindNav()
  _setBottomNavActive(activeTab)
}

function _renderSportsNav(activeTab = 'overview') {
  const nav = document.getElementById('stu-bottom-nav')
  if (!nav) return
  nav.innerHTML = [
    _navButtonHTML('overview', '🏠', 'ภาพรวม', 'sports'),
    _navButtonHTML('shirt', '👕', 'เสื้อกีฬาสี', 'sports'),
    _navButtonHTML('compete', '🏃', 'แข่งขัน', 'sports'),
    _navButtonHTML('together', '🤝', 'ร่วมมือ', 'sports'),
  ].join('')
  _bindNav()
  _setBottomNavActive(activeTab)
}

function _setBottomNavActive(activeView) {
  document.querySelectorAll('.stu-nav-btn').forEach(btn => {
    const isActive = btn.dataset.view === activeView
    const span = btn.querySelector('span:last-child')
    btn.classList.toggle('text-emerald-600', isActive)
    if (span) span.classList.toggle('text-emerald-600', isActive)
  })
}

async function navigate(view) {
  const navigationToken = ++_studentNavigationToken
  window._cleanupStudentMiniGames?.()
  window._cleanupStudentMiniGames = null
  window._cleanupStudentActiveBattle?.()
  window._cleanupStudentActiveBattle = null
  window._pp5StudentNavigationToken = navigationToken
  setInstallShortcutVisible(view === 'overview')
  // กันคลิกช่วงที่ _student ยังโหลดไม่เสร็จ/หลุดชั่วคราว (บั๊กคลาสเดียวกับหน้าครู — การ์ด/ปุ่มลัดที่
  // กดเร็วกว่าโปรไฟล์นักเรียนโหลดเสร็จ จะเจอหน้าโล่ง/error เพราะ ROUTES อ่าน _student เป็น null)
  if (!_student?.id) {
    try { _student = (await getMyStudentProfile().catch(() => null)) ?? _student } catch {}
    if (navigationToken !== _studentNavigationToken) return
  }
  if ((view === 'mini-games' || view === 'active-battle') && getFeatureHubFlags(window._pp5StudentSystemCfg).student_mini_games === false) {
    showToast('มินิเกมเรียนรู้ปิดการใช้งานโดยผู้ดูแลระบบ', 'warning')
    if (view !== 'overview') return navigate('overview')
    return
  }
  window._cleanupPrayerEquipmentQr?.()
  if (view !== 'prayer_equipment' && (new URLSearchParams(location.search).has('prayer_equipment') || new URLSearchParams(location.search).has('prayer_handoff'))) {
    const params = new URLSearchParams(location.search)
    params.delete('prayer_equipment')
    params.delete('prayer_handoff')
    const query = params.toString()
    history.replaceState({}, '', location.pathname + (query ? `?${query}` : '') + location.hash)
  }
  window._activeAsrPrayerCleanup?.()
  window._activeAsrPrayerCleanup = null
  if (typeof window._cleanupClassroomChat === 'function') {
    try { window._cleanupClassroomChat() } catch (e) {}
  }
  // Cleanup active scanner if navigating away from prayer_scanner
  if (window._activePrayerScannerState) {
    try {
      if (window._activePrayerScannerState.html5Qrcode) {
        window._activePrayerScannerState.html5Qrcode.stop().catch(() => {})
      }
    } catch (e) {}
    if (window._activePrayerScannerState.focusInterval) clearInterval(window._activePrayerScannerState.focusInterval)
    if (window._activePrayerScannerState.syncInterval) clearInterval(window._activePrayerScannerState.syncInterval)
    window._activePrayerScannerState = null
  }

  if (view === 'futsal') { openAzfutsalModal(_student?.student_code); return }

  _activeClassId = null
  _activeSubjectTab = 'todo'
  if (view === 'scores') {
    _activeScoreTab = 'life'
    _renderScoreNav(_activeScoreTab)
    ROUTES.scores()
    return
  }
  if (view === 'sports') {
    _activeSportsTab = 'overview'
    _renderSportsNav(_activeSportsTab)
    ROUTES.sports()
    return
  }
  _renderMainNav(view)
  const fn = ROUTES[view]
  if (fn) await fn(navigationToken)
}

function _bindNav() {
  document.querySelectorAll('.stu-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.mode === 'subject') {
        if (btn.dataset.view === 'overview') {
          navigate('overview')
        } else if (_activeClassId) {
          setInstallShortcutVisible(false)
          openClassTab(_activeClassId, btn.dataset.view)
        }
        return
      }
      if (btn.dataset.mode === 'score') {
        if (btn.dataset.view === 'overview') {
          navigate('overview')
        } else {
          setInstallShortcutVisible(false)
          _activeScoreTab = btn.dataset.view
          _renderScoreNav(_activeScoreTab)
          renderStudentMyScores(_student, _activeScoreTab)
        }
        return
      }
      if (btn.dataset.mode === 'sports') {
        // ต่างจากโหมด subject/score — แท็บ "ภาพรวม" ที่นี่คือภาพรวมของหน้ากีฬาสีเอง ไม่ใช่กลับหน้าแรกของแอป
        setInstallShortcutVisible(false)
        _activeSportsTab = btn.dataset.view
        _renderSportsNav(_activeSportsTab)
        renderStudentSportsHome(_student, _activeSportsTab)
        return
      }
      navigate(btn.dataset.view)
    })
  })
}

async function _handleLogout() {
  await supabase.auth.signOut()
  window.location.replace('student-login.html')
}

// ─── Global window handlers ───────────────────────────────────────────────────
window._stuNav = navigate

function openClassTab(classId, tab = 'todo') {
  setInstallShortcutVisible(false)
  _activeClassId = classId
  _activeSubjectTab = tab
  _renderSubjectNav(tab)
  const selectedTerm = window._stuPendingClassTerm ?? null
  window._stuPendingClassTerm = null
  renderStudentSubjectDetail(_student, classId, tab, selectedTerm)
}

window._stuOpenClass = (classId) => {
  openClassTab(classId, 'todo')
}

window._stuOpenClassTab = (classId, tab = 'todo') => {
  openClassTab(classId, tab)
}

window._stuNavSportsTab = (tab) => {
  setInstallShortcutVisible(false)
  _activeSportsTab = tab
  _renderSportsNav(_activeSportsTab)
  renderStudentSportsHome(_student, _activeSportsTab)
}

window._stuOpenRequest = (classId) => {
  _activeClassId = classId
  _activeSubjectTab = 'requests'
  _renderSubjectNav('requests')
  renderExamRequestForm(_student, classId)
}

window._stuOpenTeacherFeedback = (classId = null, intent = null) => {
  window._stuPendingTfbOpts = { initialClassId: classId, initialIntent: intent }
  navigate('teacher-feedback')
}

// ─── Polling: ตรวจสถานะคำร้องทุก 30 วินาที ───────────────────────────────────
let _lastRequestStatuses = null  // null = ยังไม่เคยโหลด

function _showStuToast(msg, type = 'info') {
  const colors = { success:'bg-emerald-500', error:'bg-red-500', warning:'bg-amber-500', info:'bg-indigo-500' }
  const t = document.createElement('div')
  t.className = `fixed top-4 left-1/2 -translate-x-1/2 z-[999] px-4 py-2.5 rounded-xl text-white text-sm
                 font-medium shadow-lg ${colors[type]??colors.info}`
  t.textContent = msg
  document.body.appendChild(t)
  setTimeout(() => t.remove(), 3000)
}

async function _pollStudentRequests() {
  if (!_student || document.visibilityState !== 'visible') return
  try {
    const requests = await getMyExamRequests(_student.id)

    if (_lastRequestStatuses === null) {
      // load ครั้งแรก — จำสถานะไว้ ไม่ toast
      _lastRequestStatuses = Object.fromEntries(requests.map(r => [r.id, r.status]))
      return
    }

    for (const r of requests) {
      const prev = _lastRequestStatuses[r.id]
      if (prev === undefined) {
        // คำร้องใหม่ที่ยังไม่เคยเห็น (ไม่น่าเกิด แต่ handle ไว้)
        _lastRequestStatuses[r.id] = r.status
        continue
      }
      if (prev !== r.status) {
        // สถานะเปลี่ยน!
        const subj = r.classes?.master_subjects?.subject_name ?? 'รายวิชา'
        if (r.status === 'approved') {
          _showStuToast(`✅ คำร้อง "${subj}" ได้รับการอนุมัติแล้ว`, 'success')
        } else if (r.status === 'rejected') {
          _showStuToast(`❌ คำร้อง "${subj}" ถูกปฏิเสธ`, 'warning')
        }
        _lastRequestStatuses[r.id] = r.status
      }
    }
  } catch { /* ไม่ crash */ }
}

let _lastStudentRegradeCount = null
async function _pollStudentRegrade() {
  if (!_student?.id) return
  try {
    const current = await pollRegradeEvents('student', _student.id)
    const tile = document.getElementById('student-regrade-tile')
    tile?.querySelector('[data-icon-tile-badge]')?.remove()
    if (tile && current > 0) {
      tile.insertAdjacentHTML('afterbegin', `<span data-icon-tile-badge class="absolute -top-1 right-1 z-10 min-w-[20px] h-5 px-1 rounded-full bg-red-500 text-white text-[10px] font-extrabold flex items-center justify-center shadow">${current > 99 ? '99+' : current}</span>`)
    }
    _lastStudentRegradeCount = current
  } catch { /* ไม่ block หน้าหลัก */ }
}

function _startStudentPolling() {
  if (_studentPollingTimer) return
  _pollStudentRegrade()
  const INTERVAL = 30000
  _studentPollingTimer = setInterval(() => {
    if (document.visibilityState === 'visible') { _pollStudentRequests(); _pollStudentRegrade() }
  }, INTERVAL)
  _studentPollingVisibilityHandler = () => {
    if (document.visibilityState === 'visible') { _pollStudentRequests(); _pollStudentRegrade() }
  }
  document.addEventListener('visibilitychange', _studentPollingVisibilityHandler)
  window._cleanupStudentPolling = _stopStudentPolling
}

function _stopStudentPolling() {
  if (_studentPollingTimer) clearInterval(_studentPollingTimer)
  _studentPollingTimer = null
  if (_studentPollingVisibilityHandler) document.removeEventListener('visibilitychange', _studentPollingVisibilityHandler)
  _studentPollingVisibilityHandler = null
}

// ─── Start ────────────────────────────────────────────────────────────────────
init()
