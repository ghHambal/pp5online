// ศูนย์จัดระเบียบเมนูแอดมิน: จัดกลุ่ม 9 หมวดพับ/กางได้ + ปักหมุดเมนูที่ใช้บ่อย + ค้นหาพิมพ์อะไรก็เจอ (⌘K)
import { supabase } from './supabase.js'
import { showToast } from './ui.js'

const PIN_SVG = '<svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M16 9V4h1V2H7v2h1v5c0 1.66-1.34 3-3 3v2h7v7l1 1 1-1v-7h7v-2c-1.66 0-3-1.34-3-3z"/></svg>'
const LIST_ICON = '<svg aria-hidden="true" viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" d="M7 5h9M7 10h9M7 15h9"/><circle cx="3.5" cy="5" r=".7" fill="currentColor" stroke="none"/><circle cx="3.5" cy="10" r=".7" fill="currentColor" stroke="none"/><circle cx="3.5" cy="15" r=".7" fill="currentColor" stroke="none"/></svg>'
const GRID_ICON = '<svg aria-hidden="true" viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="2.5" width="6" height="6" rx="1.2"/><rect x="11.5" y="2.5" width="6" height="6" rx="1.2"/><rect x="2.5" y="11.5" width="6" height="6" rx="1.2"/><rect x="11.5" y="11.5" width="6" height="6" rx="1.2"/></svg>'

const ADMIN_MENU_GROUPS = [
  {
    key: 'overview',
    icon: '📊',
    title: 'ภาพรวม',
    defaultOpen: true,
    selectors: ['[data-nav="overview"]', '[data-nav="exec-overview"]'],
  },
  {
    key: 'people',
    icon: '👥',
    title: 'ครูและนักเรียน',
    defaultOpen: true,
    selectors: [
      '[data-nav="teachers"]',
      '[data-nav="registered-teachers"]',
      '[data-nav="homeroom"]',
      '[data-nav="students"]',
      '[data-nav="classroom-leaders"]',
      '[data-nav="student-qr-print"]',
    ],
  },
  {
    key: 'requests',
    icon: '📬',
    title: 'คำร้องและติดตามเรื่อง',
    defaultOpen: true,
    selectors: [
      '[data-nav="student-requests-admin"]',
      '[data-nav="subject-group-requests"]',
      '[data-nav="teacher-feedback"]',
      '[data-nav="feedback-admin"]',
    ],
  },
  {
    key: 'academic',
    icon: '📚',
    title: 'หลักสูตรและตารางสอน',
    defaultOpen: false,
    selectors: [
      '[data-nav="departments"]',
      '[data-nav="religion-groups"]',
      '[data-nav="subjects"]',
      '[data-nav="subject-admin"]',
      '[data-nav="curriculum"]',
      '[data-nav="course-doc-lang"]',
      '[data-nav="periods"]',
      '[data-nav="schedule-admin"]',
    ],
  },
  {
    key: 'grading',
    icon: '📝',
    title: 'คะแนนและการวัดผล',
    defaultOpen: false,
    selectors: [
      '[data-nav="score-col-config"]',
      '[data-nav="vocational-scores"]',
      '[data-nav="life-skill-admin"]',
      '[data-nav="reading-admin"]',
      '[data-nav="prayer-admin"]',
      '[data-nav="regrade"]',
    ],
  },
  {
    key: 'activities',
    icon: '🏆',
    title: 'กิจกรรมและกีฬาสี',
    defaultOpen: false,
    selectors: [
      '[data-nav="house-colors"]',
      '[data-nav="sports-admin"]',
      '[data-nav="sports-overview-admin"]',
      '[data-nav="sports-fund-admin"]',
      '[data-nav="sports-shirt-summary"]',
      '[data-nav="sports-evaluation"]',
      '[data-nav="shirt-vote-dashboard"]',
      '[data-nav="azfutsal"]',
      '[data-nav="council-rep-nominations"]',
      'a[href="terangganu.html"]',
      '[data-nav="certificates"]',
    ],
  },
  {
    key: 'school_data',
    icon: '🗓️',
    title: 'ข้อมูลพื้นฐานและปฏิทิน',
    defaultOpen: false,
    selectors: [
      '[data-nav="import"]',
      '[data-nav="classrooms-admin"]',
      '[data-nav="holidays"]',
      '[data-nav="work-calendar"]',
      '[data-nav="announcements"]',
    ],
  },
  {
    key: 'finance',
    icon: '💳',
    title: 'การเงินและผู้สนับสนุน',
    defaultOpen: false,
    selectors: [
      '[data-nav="payments"]',
      '[data-nav="donations"]',
      '[data-nav="donor-chat-admin"]',
    ],
  },
  {
    key: 'system',
    icon: '⚙️',
    title: 'ตั้งค่าและระบบ',
    defaultOpen: false,
    selectors: [
      '[data-nav="settings"]',
      '[data-nav="feature-hub"]',
      '[data-nav="scan-methods"]',
      '[data-nav="role-permissions"]',
      '[data-nav="usage-stats"]',
      '[data-nav="autoscale-history"]',
      '[data-nav="autoscale-settings"]',
      '[data-nav="tutorial-admin"]',
    ],
  },
]

// คำพ้อง/คีย์เวิร์ดไทย-อังกฤษ สำหรับค้นหาแบบพิมพ์อะไรก็เจอ
const ADMIN_MENU_ALIASES = {
  'nav:overview': 'dashboard home สรุป หน้าแรก ภาพรวม',
  'nav:exec-overview': 'executive director ผอ ผู้บริหาร สถิติ รายงาน',
  'nav:teachers': 'teacher staff ครู บุคลากร อาจารย์ พนักงาน รายชื่อ',
  'nav:registered-teachers': 'account login user email password บัญชี ล็อกอิน รหัสผ่าน สิทธิ์ครู',
  'nav:homeroom': 'advisor ครูประจำชั้น ที่ปรึกษา ห้องประจำ',
  'nav:students': 'student pupil นักเรียน เด็ก รายชื่อ รหัสนักเรียน',
  'nav:classroom-leaders': 'head vice president หัวหน้าห้อง รองหัวหน้า ตัวแทนห้อง',
  'nav:student-qr-print': 'qr code card print reissue บัตร พิมพ์ คิวอาร์ สแกน ทำบัตรใหม่',
  'nav:student-requests-admin': 'request exam leave password คำร้อง นักเรียน ใบลา รีเซ็ตรหัสผ่าน',
  'nav:subject-group-requests': 'move group transfer ย้ายกลุ่ม กลุ่มวิชา สามัญ ศาสนา คำขอ',
  'nav:teacher-feedback': 'evaluation complaint report ประเมินครู ประเมินการสอน ร้องเรียน ข้อร้องเรียน แจ้งเรื่อง',
  'nav:feedback-admin': 'feedback bug issue app ข้อเสนอแนะ แจ้งปัญหา บั๊ก แอป',
  'nav:departments': 'department dept กลุ่มสาระ แผนก ฝ่าย หัวหน้ากลุ่ม',
  'nav:religion-groups': 'religion islam sasana ศาสนา กลุ่มวิชาศาสนา',
  'nav:subjects': 'course class ห้องเรียน คอร์ส ชั้นเรียน รายวิชาที่เปิดสอน',
  'nav:subject-admin': 'master subject code course จัดการรายวิชา รหัสวิชา หน่วยกิต',
  'nav:curriculum': 'curriculum plan หลักสูตร โครงสร้าง',
  'nav:course-doc-lang': 'description lang ปพ5 คำอธิบายรายวิชา ภาษา',
  'nav:periods': 'period time slot คาบเรียน เวลาเรียน ชั่วโมง',
  'nav:schedule-admin': 'timetable schedule ตารางสอน ตารางเรียน จัดตาราง',
  'nav:score-col-config': 'score column mid final คอลัมน์คะแนน กลางภาค ปลายภาค สัดส่วน',
  'nav:vocational-scores': 'vocational moral ปวช คุณธรรม อาชีวะ คะแนนปวช',
  'nav:life-skill-admin': 'life skill cleanliness parade ทักษะชีวิต ความสะอาด สวนสนาม zerowaste',
  'nav:reading-admin': 'reading thinking อ่านคิดวิเคราะห์ คณลักษณะ',
  'nav:prayer-admin': 'prayer salah asr ละหมาด เช็คชื่อละหมาด อัซรี ศาสนา',
  'nav:regrade': 'regrade fix 0 ร มส มผ แก้ตัว แก้เกรด ค้างเก่า ซ่อม',
  'nav:house-colors': 'house color สีนักเรียน สีประจำบ้าน กีฬาสี',
  'nav:sports-admin': 'sports azizgames กีฬาสี แข่งขัน เกม อาซิซเกมส์',
  'nav:sports-overview-admin': 'sports overview dashboard สรุป ภาพรวมกีฬาสี ผลคะแนน',
  'nav:sports-fund-admin': 'sports fund money budget บัญชี เงิน กีฬาสี รายรับรายจ่าย งบ',
  'nav:sports-shirt-summary': 'shirt size order เสื้อ เสื้อกีฬาสี ไซซ์เสื้อ สรุปยอดเสื้อ',
  'nav:sports-evaluation': 'sports judge evaluation กรรมการ ประเมินกีฬาสี พาเหรด',
  'nav:shirt-vote-dashboard': 'vote shirt poll โหวต แบบเสื้อ ผลโหวต',
  'nav:azfutsal': 'futsal football cup ฟุตซอล บอล แข่งขัน',
  'nav:council-rep-nominations': 'council nominate student สภา สภานักเรียน เสนอชื่อ ตัวแทน',
  'href:terangganu.html': 'camp scout terangganu ค่าย ลูกเสือ มาเลเซีย ตรังกานู',
  'nav:certificates': 'certificate award เกียรติบัตร ใบประกาศ รางวัล',
  'nav:import': 'import csv excel upload นำเข้า ข้อมูล ไฟล์ อัปโหลด',
  'nav:classrooms-admin': 'room map classroom layout ห้องเรียน แผนผัง อาคาร',
  'nav:holidays': 'holiday calendar day วันหยุด ปิดเทอม ปฏิทิน',
  'nav:work-calendar': 'work calendar event ปฏิทินปฏิบัติงาน กิจกรรม ตารางงาน',
  'nav:announcements': 'announcement news popup ประกาศ ข่าวสาร แจ้งเตือน ป๊อบอัพ',
  'nav:payments': 'payment slip approve bank การชำระเงิน สลิป โอนเงิน อนุมัติ เงิน',
  'nav:donations': 'donation donor tier sticker ผู้สนับสนุน โดเนท บริจาค สติกเกอร์ แพ็กเกจ',
  'nav:donor-chat-admin': 'chat donor message แชท ครูผู้สนับสนุน ข้อความ คุย',
  'nav:settings': 'settings config term year semester ตั้งค่าระบบ ปีการศึกษา ภาคเรียน โลโก้',
  'nav:feature-hub': 'feature flag toggle hide show เปิดปิด ซ่อนปุ่ม ฟีเจอร์ ฮับ',
  'nav:scan-methods': 'scan qr face method สแกน ใบหน้า คิวอาร์ วิธีสแกน',
  'nav:role-permissions': 'role permission access position สิทธิ์ บทบาท ตำแหน่ง แอดมิน',
  'nav:usage-stats': 'stats analytics log สถิติ การใช้งาน ผู้ใช้ ออนไลน์',
  'nav:autoscale-history': 'autoscale server cpu ram history ประวัติ กำลังเครื่อง เซิร์ฟเวอร์ db',
  'nav:autoscale-settings': 'autoscale schedule server cpu ตั้งค่า กำลังเครื่อง เซิร์ฟเวอร์ ตารางปรับ',
  'nav:tutorial-admin': 'tutorial guide help manual คู่มือ วิธีใช้ ช่วยเหลือ',
}

const _esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[ch]))

const _normalize = s => String(s ?? '').normalize('NFKC').toLocaleLowerCase()

function _injectStyles() {
  if (document.getElementById('adm-menu-hub-styles')) return
  const style = document.createElement('style')
  style.id = 'adm-menu-hub-styles'
  style.textContent = `
    .adm-sidebar-tools { padding: 10px 12px 8px; border-bottom: 1px solid rgba(255,255,255,.08); flex-shrink: 0; }
    .adm-search-wrap { position: relative; display: flex; align-items: center; }
    .adm-search-icon { position: absolute; left: 10px; font-size: 12px; opacity: .65; pointer-events: none; }
    .adm-sidebar-search { width: 100%; background: rgba(255,255,255,.1); color: #fff; border: 1px solid rgba(255,255,255,.12); border-radius: 10px; padding: 7px 28px 7px 30px; font-size: 12.5px; outline: none; transition: background .15s, border-color .15s; }
    .adm-sidebar-search::placeholder { color: rgba(199,210,254,.65); }
    .adm-sidebar-search:focus { background: rgba(255,255,255,.16); border-color: rgba(165,180,252,.7); }
    .adm-search-clear { position: absolute; right: 6px; width: 20px; height: 20px; border-radius: 6px; border: 0; background: transparent; color: rgba(224,231,255,.75); cursor: pointer; font-size: 14px; line-height: 1; display: grid; place-items: center; }
    .adm-search-clear:hover { background: rgba(255,255,255,.15); color: #fff; }
    .adm-sidebar-actions { display: flex; justify-content: space-between; align-items: center; margin-top: 6px; font-size: 11px; color: rgba(199,210,254,.7); }
    .adm-sidebar-actions button { border: 0; background: none; color: rgba(199,210,254,.8); font-size: 11px; padding: 2px 4px; border-radius: 6px; cursor: pointer; }
    .adm-sidebar-actions button:hover { background: rgba(255,255,255,.1); color: #fff; }
    .adm-nav-group { margin-bottom: 4px; }
    .adm-nav-group-toggle { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 7px 10px; border: 0; border-radius: 10px; background: transparent; color: #a5b4fc; font-size: 11.5px; font-weight: 700; letter-spacing: .01em; cursor: pointer; transition: background .15s, color .15s; text-align: left; }
    .adm-nav-group-toggle:hover { background: rgba(255,255,255,.07); color: #e0e7ff; }
    .adm-nav-group-toggle:focus-visible { outline: 2px solid #a5b4fc; outline-offset: -2px; }
    .adm-nav-group-label { display: flex; align-items: center; gap: 7px; min-width: 0; flex: 1; }
    .adm-nav-group-label > span:last-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .adm-group-badge { min-width: 18px; height: 18px; padding: 0 5px; border-radius: 999px; background: #ef4444; color: #fff; font-size: 10px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .adm-group-badge.hidden { display: none; }
    .adm-nav-group-chevron { font-size: 12px; opacity: .75; transition: transform .16s ease; flex-shrink: 0; }
    .adm-nav-group.is-collapsed .adm-nav-group-chevron { transform: rotate(-90deg); }
    .adm-nav-group-items { display: flex; flex-direction: column; gap: 2px; padding: 2px 0 4px 2px; }
    .adm-nav-group.is-collapsed .adm-nav-group-items { display: none; }
    .adm-nav-item { position: relative; padding-right: 30px !important; }
    .adm-pin-btn { position: absolute; right: 5px; top: 50%; transform: translateY(-50%); width: 22px; height: 22px; border: 0; border-radius: 7px; background: transparent; color: rgba(199,210,254,.4); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; opacity: 0; transition: opacity .14s, color .14s, background .14s; }
    .adm-nav-item:hover .adm-pin-btn, .adm-nav-item:focus-within .adm-pin-btn, .adm-pin-btn.is-pinned { opacity: 1; }
    .adm-pin-btn:hover { background: rgba(255,255,255,.14); color: #fcd34d; }
    .adm-pin-btn.is-pinned { color: #fbbf24; }
    .adm-pin-btn:focus-visible { outline: 2px solid #fbbf24; opacity: 1; }
    .adm-nav-item .adm-orig-badge-shifted { margin-left: auto; margin-right: 2px; }
    .adm-pinned-section { margin-bottom: 8px; padding-bottom: 8px; border-bottom: 1px solid rgba(255,255,255,.1); }
    .adm-pinned-title { display: flex; align-items: center; gap: 6px; padding: 2px 10px 6px; font-size: 11px; font-weight: 700; color: #fcd34d; }
    .adm-pinned-row { display: flex; align-items: center; gap: 8px; width: 100%; padding: 7px 28px 7px 12px; border-radius: 10px; border: 0; background: transparent; color: #e0e7ff; font-size: 13px; font-weight: 500; text-align: left; cursor: pointer; position: relative; transition: background .15s, color .15s; }
    .adm-pinned-row:hover { background: rgba(255,255,255,.1); color: #fff; }
    .adm-pinned-row.is-active { background: #3730a3; color: #fff; }
    .adm-pinned-row .adm-pinned-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .adm-no-results { padding: 22px 12px; text-align: center; font-size: 12.5px; color: rgba(199,210,254,.75); }
    .adm-popover { position: fixed; z-index: 120; top: max(68px, calc(env(safe-area-inset-top) + 12px)); right: max(12px, env(safe-area-inset-right)); width: min(26rem, calc(100vw - 24px)); max-height: calc(100dvh - 88px); display: flex; flex-direction: column; border-radius: 18px; border: 1px solid #e2e8f0; background: #fff; box-shadow: 0 22px 55px rgba(15,23,42,.22); padding: 12px; transform-origin: top right; }
    .adm-popover.hidden { display: none; }
    .adm-pop-item.is-focused { background: #eef2ff; outline: 2px solid #818cf8; outline-offset: -2px; }
    @media (hover: none) { .adm-pin-btn { opacity: .6; } }
    @media (prefers-reduced-motion: reduce) { .adm-nav-group-chevron, .adm-pin-btn, .adm-sidebar-search { transition: none !important; } }
  `
  document.head.appendChild(style)
}

function _getMenuKey(el) {
  if (el.dataset.nav) return `nav:${el.dataset.nav}`
  const href = el.getAttribute('href') || ''
  if (href && href !== '#') return `href:${href}`
  return el.id ? `id:${el.id}` : ''
}

function _extractBadgeValue(el) {
  const badge = el.querySelector('[id^="badge-"]')
  if (!badge || badge.classList.contains('hidden')) return 0
  const txt = badge.textContent.trim()
  if (txt === '9+') return 10
  const n = parseInt(txt, 10)
  return Number.isFinite(n) && n > 0 ? n : 0
}

function _extractBadgeText(el) {
  const badge = el.querySelector('[id^="badge-"]')
  if (!badge || badge.classList.contains('hidden')) return ''
  return badge.textContent.trim()
}

function _safeReadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function _safeWriteJson(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch {}
}

export function initAdminMenuHub({ userId = null } = {}) {
  const sidebar = document.getElementById('sidebar')
  const nav = sidebar?.querySelector('nav')
  if (!sidebar || !nav) return { onNavigate: () => {}, syncGroupBadges: () => {} }
  if (nav.dataset.admMenuHubInit === '1') return window._admMenuHubApi || { onNavigate: () => {}, syncGroupBadges: () => {} }
  nav.dataset.admMenuHubInit = '1'

  _injectStyles()

  const pinStorageKey = `pp5_admin_pinned_menus_${userId || 'default'}`
  const recentStorageKey = `pp5_admin_recent_menus_${userId || 'default'}`
  const viewStorageKey = `pp5_admin_menu_popover_view_${userId || 'default'}`

  let pins = _safeReadJson(pinStorageKey, [])
  if (!Array.isArray(pins)) pins = []
  let recents = _safeReadJson(recentStorageKey, [])
  if (!Array.isArray(recents)) recents = []
  let popoverView = localStorage.getItem(viewStorageKey) === 'grid' ? 'grid' : 'list'
  let activeNavKey = 'nav:overview'
  let teacherRowForSync = null
  let focusedIndex = -1

  // ── 1) เก็บและจัดกลุ่มลิงก์เมนูเดิม (รักษา event listener และ #badge-* ทั้งหมด) ──
  const assigned = new Set()
  const allItems = []
  const groupSections = []

  const extractItemMeta = (el, groupKey, groupTitle) => {
    const key = _getMenuKey(el)
    const iconSpan = [...el.children].find(c => c.tagName === 'SPAN' && !c.id?.startsWith('badge-'))
    const icon = iconSpan?.textContent.trim() || '▣'
    const clone = el.cloneNode(true)
    clone.querySelectorAll('.adm-pin-btn, [id^="badge-"]').forEach(n => n.remove())
    if (iconSpan) clone.querySelector(':scope > span')?.remove()
    const label = clone.textContent.replace(/\s+/g, ' ').trim()
    const navName = el.dataset.nav || ''
    const aliases = ADMIN_MENU_ALIASES[key] || ''
    const searchBlob = _normalize(`${label} ${groupTitle} ${navName} ${aliases}`)
    return { key, navName, label, icon, groupKey, groupTitle, element: el, searchBlob }
  }

  const normalizeLinkClass = el => {
    el.classList.add('adm-nav-item')
    // ปรับ gap-4 ในเมนูเดิมให้เท่ากันเป็น gap-3
    el.classList.remove('gap-4', 'py-2.5')
    el.classList.add('gap-3', 'py-2')
    const badge = el.querySelector('[id^="badge-"]')
    if (badge) badge.classList.add('adm-orig-badge-shifted')
  }

  const addPinButton = (item) => {
    if (item.element.querySelector('.adm-pin-btn')) return
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'adm-pin-btn'
    btn.dataset.admSidebarPin = item.key
    btn.setAttribute('aria-label', `ปักหมุด ${item.label}`)
    btn.title = 'ปักหมุดเมนู'
    btn.innerHTML = PIN_SVG
    btn.addEventListener('click', e => {
      e.preventDefault()
      e.stopPropagation()
      togglePin(item.key)
    })
    item.element.appendChild(btn)
  }

  // สร้างกล่องแต่ละหมวด
  ADMIN_MENU_GROUPS.forEach(cfg => {
    const section = document.createElement('section')
    section.className = 'adm-nav-group'
    section.dataset.admGroup = cfg.key

    const toggle = document.createElement('button')
    toggle.type = 'button'
    toggle.className = 'adm-nav-group-toggle'
    toggle.innerHTML = `<span class="adm-nav-group-label"><span aria-hidden="true">${cfg.icon}</span><span>${_esc(cfg.title)}</span></span><span class="adm-group-badge hidden" data-adm-group-badge="${cfg.key}">0</span><span class="adm-nav-group-chevron" aria-hidden="true">⌄</span>`

    const itemsWrap = document.createElement('div')
    itemsWrap.className = 'adm-nav-group-items'

    cfg.selectors.forEach(sel => {
      const node = nav.querySelector(sel)
      if (!node || assigned.has(node)) return
      assigned.add(node)
      normalizeLinkClass(node)
      const meta = extractItemMeta(node, cfg.key, cfg.title)
      if (!meta.key || !meta.label) return
      addPinButton(meta)
      allItems.push(meta)
      itemsWrap.appendChild(node)
    })

    section.append(toggle, itemsWrap)
    groupSections.push({ cfg, section, toggle, itemsWrap })
  })

  // Fallback: เมนู <a> ใดที่ไม่ได้อยู่ใน list จะถูกย้ายเข้ากลุ่ม system กันตกหล่น
  const systemGroup = groupSections.find(g => g.cfg.key === 'system')
  if (systemGroup) {
    [...nav.querySelectorAll('a[href]')].forEach(node => {
      if (assigned.has(node)) return
      assigned.add(node)
      normalizeLinkClass(node)
      const meta = extractItemMeta(node, 'system', systemGroup.cfg.title)
      if (!meta.key || !meta.label) return
      addPinButton(meta)
      allItems.push(meta)
      systemGroup.itemsWrap.appendChild(node)
    })
  }

  const itemByKey = new Map(allItems.map(it => [it.key, it]))
  const groupByKey = new Map(groupSections.map(g => [g.cfg.key, g]))

  // ล้างป้ายหัวข้อและเส้นคั่นเดิม แล้ววางส่วนปักหมุด + 9 กลุ่ม + ข้อความไม่พบผลลัพธ์
  const pinnedSection = document.createElement('section')
  pinnedSection.className = 'adm-pinned-section hidden'
  pinnedSection.id = 'adm-sidebar-pinned'

  const noResultsEl = document.createElement('div')
  noResultsEl.className = 'adm-no-results hidden'
  noResultsEl.textContent = 'ไม่พบเมนูที่ตรงกับคำค้น'

  nav.replaceChildren(pinnedSection, ...groupSections.map(g => g.section), noResultsEl)

  // ── 2) จัดการสถานะเปิด/พับแต่ละกลุ่ม ─────────────────────────────────────────
  const isGroupStoredOpen = cfg => {
    try {
      const val = localStorage.getItem(`pp5_admin_sidebar_group_${cfg.key}`)
      return val === null ? !!cfg.defaultOpen : val === '1'
    } catch {
      return !!cfg.defaultOpen
    }
  }

  const setGroupOpen = (groupObj, open, persist = true) => {
    groupObj.section.classList.toggle('is-collapsed', !open)
    groupObj.toggle.setAttribute('aria-expanded', open ? 'true' : 'false')
    if (persist) {
      try { localStorage.setItem(`pp5_admin_sidebar_group_${groupObj.cfg.key}`, open ? '1' : '0') } catch {}
    }
  }

  groupSections.forEach(g => {
    setGroupOpen(g, isGroupStoredOpen(g.cfg), false)
    g.toggle.addEventListener('click', () => {
      const open = g.toggle.getAttribute('aria-expanded') === 'true'
      setGroupOpen(g, !open, true)
    })
  })

  // ── 3) กล่องค้นหาและปุ่มกาง/พับทั้งหมดบนสุดของ Sidebar ──────────────────────
  const tools = document.createElement('div')
  tools.className = 'adm-sidebar-tools'
  tools.innerHTML = `
    <div class="adm-search-wrap">
      <span class="adm-search-icon" aria-hidden="true">🔍</span>
      <input id="admin-sidebar-search" type="search" autocomplete="off"
        class="adm-sidebar-search" placeholder="ค้นหาเมนู... (⌘K)" aria-label="ค้นหาเมนูแอดมิน" />
      <button type="button" id="admin-sidebar-search-clear" class="adm-search-clear hidden" aria-label="ล้างคำค้น">×</button>
    </div>
    <div class="adm-sidebar-actions">
      <span id="admin-sidebar-count">${allItems.length} เมนู</span>
      <div style="display:flex;gap:4px">
        <button type="button" id="admin-sidebar-expand-all">กางทั้งหมด</button>
        <button type="button" id="admin-sidebar-collapse-all">พับทั้งหมด</button>
      </div>
    </div>`
  nav.before(tools)

  const sidebarSearch = tools.querySelector('#admin-sidebar-search')
  const sidebarClear = tools.querySelector('#admin-sidebar-search-clear')
  const sidebarCount = tools.querySelector('#admin-sidebar-count')

  const matchItems = rawQuery => {
    const tokens = _normalize(rawQuery).trim().split(/\s+/).filter(Boolean)
    if (!tokens.length) return null
    return allItems.filter(it => tokens.every(tok => it.searchBlob.includes(tok)))
  }

  const applySidebarFilter = rawQuery => {
    const matched = matchItems(rawQuery)
    const hasQuery = matched !== null
    sidebarClear?.classList.toggle('hidden', !rawQuery)

    if (!hasQuery) {
      allItems.forEach(it => it.element.classList.remove('hidden'))
      groupSections.forEach(g => {
        g.section.classList.remove('hidden')
        setGroupOpen(g, isGroupStoredOpen(g.cfg), false)
      })
      noResultsEl.classList.add('hidden')
      sidebarCount.textContent = `${allItems.length} เมนู`
      renderPinnedSidebar()
      return
    }

    pinnedSection.classList.add('hidden')
    const matchedSet = new Set(matched.map(m => m.key))
    let visibleGroups = 0
    groupSections.forEach(g => {
      let countInGroup = 0
      allItems.filter(it => it.groupKey === g.cfg.key).forEach(it => {
        const hit = matchedSet.has(it.key)
        it.element.classList.toggle('hidden', !hit)
        if (hit) countInGroup++
      })
      g.section.classList.toggle('hidden', countInGroup === 0)
      if (countInGroup > 0) {
        visibleGroups++
        setGroupOpen(g, true, false)
      }
    })
    noResultsEl.classList.toggle('hidden', visibleGroups > 0)
    sidebarCount.textContent = `พบ ${matched.length} เมนู`
  }

  sidebarSearch?.addEventListener('input', () => applySidebarFilter(sidebarSearch.value))
  sidebarSearch?.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const matched = matchItems(sidebarSearch.value)
      const target = matched?.[0]
      if (target) {
        e.preventDefault()
        target.element.click()
      }
    } else if (e.key === 'Escape') {
      sidebarSearch.value = ''
      applySidebarFilter('')
      sidebarSearch.blur()
    }
  })
  sidebarClear?.addEventListener('click', () => {
    sidebarSearch.value = ''
    applySidebarFilter('')
    sidebarSearch.focus()
  })
  tools.querySelector('#admin-sidebar-expand-all')?.addEventListener('click', () => {
    groupSections.forEach(g => setGroupOpen(g, true, true))
  })
  tools.querySelector('#admin-sidebar-collapse-all')?.addEventListener('click', () => {
    groupSections.forEach(g => setGroupOpen(g, false, true))
  })

  // ── 4) Badge รวมบนหัวหมวด ────────────────────────────────────────────────────
  const syncGroupBadges = () => {
    groupSections.forEach(g => {
      const total = allItems
        .filter(it => it.groupKey === g.cfg.key)
        .reduce((sum, it) => sum + _extractBadgeValue(it.element), 0)
      const badgeEl = g.section.querySelector('[data-adm-group-badge]')
      if (!badgeEl) return
      if (total > 0) {
        badgeEl.textContent = total > 9 ? '9+' : String(total)
        badgeEl.classList.remove('hidden')
      } else {
        badgeEl.classList.add('hidden')
      }
    })
    renderPinnedSidebar()
    if (popover && !popover.classList.contains('hidden')) renderPopover()
  }

  // เฝ้า badge ต้นทางทั้ง 3 ตัวให้รวมขึ้นหัวหมวดและแถวปักหมุดอัตโนมัติ
  ;['badge-payments', 'badge-feedback', 'badge-subject-group'].forEach(id => {
    const el = document.getElementById(id)
    if (!el) return
    const obs = new MutationObserver(() => syncGroupBadges())
    obs.observe(el, { attributes: true, attributeFilter: ['class'], childList: true, characterData: true, subtree: true })
  })

  // ── 5) ปักหมุดเมนูที่ใช้บ่อย (ซิงก์ localStorage + teachers.overview_prefs ถ้ามี) ──
  const validPins = () => pins.filter(k => itemByKey.has(k))

  const syncSidebarPinButtons = () => {
    const pinSet = new Set(validPins())
    allItems.forEach(it => {
      const btn = it.element.querySelector('.adm-pin-btn')
      if (!btn) return
      const pinned = pinSet.has(it.key)
      btn.classList.toggle('is-pinned', pinned)
      btn.title = pinned ? 'เลิกปักหมุด' : 'ปักหมุดเมนู'
      btn.setAttribute('aria-label', `${pinned ? 'เลิกปักหมุด' : 'ปักหมุด'} ${it.label}`)
      btn.setAttribute('aria-pressed', pinned ? 'true' : 'false')
    })
  }

  const renderPinnedSidebar = () => {
    const currentPins = validPins()
    syncSidebarPinButtons()
    const headerCount = document.getElementById('adm-menu-pin-count')
    if (headerCount) headerCount.textContent = String(currentPins.length)

    if (!currentPins.length || sidebarSearch?.value.trim()) {
      pinnedSection.classList.add('hidden')
      pinnedSection.innerHTML = ''
      return
    }
    pinnedSection.classList.remove('hidden')
    pinnedSection.innerHTML = `<div class="adm-pinned-title"><span aria-hidden="true">📌</span><span>ปักหมุดที่ใช้บ่อย</span><span style="margin-left:auto;opacity:.7;font-size:10px">${currentPins.length}</span></div>` +
      currentPins.map(key => {
        const it = itemByKey.get(key)
        const bText = _extractBadgeText(it.element)
        return `<div style="position:relative">
          <button type="button" class="adm-pinned-row ${activeNavKey === key ? 'is-active' : ''}" data-adm-pinned-open="${_esc(key)}">
            <span aria-hidden="true">${_esc(it.icon)}</span>
            <span class="adm-pinned-label">${_esc(it.label)}</span>
            ${bText ? `<span class="adm-group-badge">${_esc(bText)}</span>` : ''}
          </button>
          <button type="button" class="adm-pin-btn is-pinned" style="opacity:.8" data-adm-unpin="${_esc(key)}" title="เลิกปักหมุด" aria-label="เลิกปักหมุด ${_esc(it.label)}">${PIN_SVG}</button>
        </div>`
      }).join('')

    pinnedSection.querySelectorAll('[data-adm-pinned-open]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = itemByKey.get(btn.dataset.admPinnedOpen)
        item?.element.click()
      })
    })
    pinnedSection.querySelectorAll('[data-adm-unpin]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation()
        togglePin(btn.dataset.admUnpin)
      })
    })
  }

  const persistPinsToRemote = async nextPins => {
    if (!teacherRowForSync?.id) return
    try {
      const nextPrefs = { ...(teacherRowForSync.overview_prefs || {}), adminPinnedMenuKeys: nextPins }
      const { error } = await supabase.from('teachers').update({ overview_prefs: nextPrefs }).eq('id', teacherRowForSync.id)
      if (!error) teacherRowForSync.overview_prefs = nextPrefs
    } catch {}
  }

  const togglePin = key => {
    if (!itemByKey.has(key)) return
    const next = [...pins]
    const idx = next.indexOf(key)
    const wasPinned = idx >= 0
    if (wasPinned) next.splice(idx, 1)
    else next.unshift(key)
    pins = next
    _safeWriteJson(pinStorageKey, pins)
    renderPinnedSidebar()
    if (popover && !popover.classList.contains('hidden')) renderPopover()
    persistPinsToRemote(pins)
    showToast(wasPinned ? 'นำเมนูออกจากรายการปักหมุดแล้ว' : 'ปักหมุดเมนูไว้ด้านบนแล้ว', 'success')
  }

  // โหลด pin จาก teachers.overview_prefs แบบ non-blocking (รองรับแอดมินที่สลับใช้งานข้ามอุปกรณ์)
  if (userId) {
    supabase.from('teachers')
      .select('id, overview_prefs')
      .eq('profile_id', userId)
      .maybeSingle()
      .then(({ data }) => {
        if (!data?.id) return
        teacherRowForSync = data
        const remotePins = data.overview_prefs?.adminPinnedMenuKeys
        if (Array.isArray(remotePins) && remotePins.length && !pins.length) {
          pins = remotePins
          _safeWriteJson(pinStorageKey, pins)
          renderPinnedSidebar()
        }
      })
      .catch(() => {})
  }

  // ── 6) ปุ่ม "เมนูที่ใช้บ่อย" + Quick Launcher Popover (⌘K / Ctrl+K) มุมขวาบน ───
  const headerRight = document.getElementById('header-right')
  let popover = null
  let popSearch = null
  let popList = null
  let toggleBtn = null

  const renderPopover = () => {
    if (!popList || !popSearch) return
    const q = popSearch.value
    const matched = matchItems(q)
    const hasQuery = matched !== null
    const pinSet = new Set(validPins())

    const renderEntry = it => {
      const pinned = pinSet.has(it.key)
      const bText = _extractBadgeText(it.element)
      if (popoverView === 'grid') {
        return `<div class="adm-pop-item group flex items-center gap-1 rounded-xl border border-gray-100 bg-white p-1.5 hover:border-indigo-200 hover:bg-indigo-50/50 transition" data-adm-pop-row>
          <button type="button" data-adm-pop-open="${_esc(it.key)}" class="flex min-h-[3.5rem] min-w-0 flex-1 items-center gap-2 rounded-lg px-1.5 py-1 text-left focus-visible:outline-none">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-base">${_esc(it.icon)}</span>
            <span class="min-w-0 flex-1">
              <span class="block truncate text-xs font-bold text-gray-800">${_esc(it.label)}</span>
              <span class="block truncate text-[10px] text-gray-400">${_esc(it.groupTitle)}</span>
            </span>
            ${bText ? `<span class="adm-group-badge">${_esc(bText)}</span>` : ''}
          </button>
          <button type="button" data-adm-pop-pin="${_esc(it.key)}" title="${pinned ? 'เลิกปักหมุด' : 'ปักหมุด'}"
            class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${pinned ? 'text-amber-500' : 'text-gray-300 hover:bg-amber-50 hover:text-amber-500'}">${PIN_SVG}</button>
        </div>`
      }
      return `<div class="adm-pop-item flex items-center gap-1 px-2 py-1 hover:bg-indigo-50/70 transition" data-adm-pop-row>
        <button type="button" data-adm-pop-open="${_esc(it.key)}" class="flex min-h-[2.75rem] min-w-0 flex-1 items-center gap-2.5 rounded-lg px-1.5 py-1 text-left focus-visible:outline-none">
          <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-base">${_esc(it.icon)}</span>
          <span class="min-w-0 flex-1">
            <span class="block truncate text-sm font-semibold text-gray-800">${_esc(it.label)}</span>
            <span class="block truncate text-[11px] text-gray-400">${_esc(it.groupTitle)}</span>
          </span>
          ${bText ? `<span class="adm-group-badge">${_esc(bText)}</span>` : ''}
        </button>
        <button type="button" data-adm-pop-pin="${_esc(it.key)}" title="${pinned ? 'เลิกปักหมุด' : 'ปักหมุด'}"
          class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${pinned ? 'text-amber-500' : 'text-gray-300 hover:bg-amber-50 hover:text-amber-500'}">${PIN_SVG}</button>
      </div>`
    }

    const viewBtn = (val, label, icon) => `<button type="button" data-adm-pop-view="${val}" aria-pressed="${popoverView === val}"
      class="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${popoverView === val ? 'bg-white text-indigo-800 shadow-sm' : 'text-gray-500 hover:text-gray-800'}">${icon}<span>${label}</span></button>`

    const headerBar = `<div class="mb-2 flex items-center justify-between gap-2">
      <span class="text-[11px] font-semibold text-gray-500">${hasQuery ? `ผลการค้นหา ${matched.length} เมนู` : `ปักหมุด ${validPins().length} เมนู`}</span>
      <div class="inline-flex rounded-xl bg-gray-100 p-0.5">${viewBtn('list', 'รายการ', LIST_ICON)}${viewBtn('grid', 'กริด', GRID_ICON)}</div>
    </div>`

    const containerCls = popoverView === 'grid' ? 'grid grid-cols-2 gap-1.5 p-1.5' : 'divide-y divide-gray-100'
    let bodyHtml = ''

    if (hasQuery) {
      bodyHtml = matched.length
        ? `<div class="rounded-xl border border-gray-200 overflow-y-auto max-h-[min(56vh,24rem)]"><div class="${containerCls}">${matched.map(renderEntry).join('')}</div></div>`
        : `<p class="rounded-xl border border-dashed border-gray-200 px-4 py-8 text-center text-sm text-gray-500">ไม่พบเมนูที่ตรงกับ “${_esc(q.trim())}”</p>`
    } else {
      const pinnedItems = validPins().map(k => itemByKey.get(k)).filter(Boolean)
      const recentItems = recents.map(k => itemByKey.get(k)).filter(it => it && !pinSet.has(it.key)).slice(0, 5)
      bodyHtml = `<div class="space-y-3 overflow-y-auto max-h-[min(56vh,24rem)] pr-0.5">
        <div class="rounded-xl border border-gray-200 overflow-hidden">
          ${pinnedItems.length
            ? `<div class="${containerCls}">${pinnedItems.map(renderEntry).join('')}</div>`
            : `<p class="px-4 py-5 text-center text-xs text-gray-500">ยังไม่มีเมนูที่ปักหมุด — พิมพ์ค้นหาด้านบนหรือกดรูปหมุดข้างเมนูในแถบซ้ายเพื่อเพิ่มได้เลย</p>`}
        </div>
        ${recentItems.length ? `<div>
          <p class="mb-1 px-1 text-[11px] font-semibold text-gray-400">เพิ่งเปิดล่าสุด</p>
          <div class="rounded-xl border border-gray-200 overflow-hidden"><div class="${containerCls}">${recentItems.map(renderEntry).join('')}</div></div>
        </div>` : ''}
      </div>`
    }

    popList.innerHTML = headerBar + bodyHtml
    focusedIndex = -1
  }

  const setFocused = nextIdx => {
    const rows = [...(popList?.querySelectorAll('[data-adm-pop-row]') || [])]
    if (!rows.length) { focusedIndex = -1; return }
    focusedIndex = ((nextIdx % rows.length) + rows.length) % rows.length
    rows.forEach((r, i) => r.classList.toggle('is-focused', i === focusedIndex))
    rows[focusedIndex]?.scrollIntoView({ block: 'nearest' })
  }

  const openPopover = () => {
    if (!popover || !toggleBtn) return
    popover.classList.remove('hidden')
    toggleBtn.setAttribute('aria-expanded', 'true')
    renderPopover()
    popSearch?.focus()
    popSearch?.select()
    if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches && typeof popover.animate === 'function') {
      popover.animate([
        { transform: 'scale(.95) translateY(-6px)', opacity: 0 },
        { transform: 'scale(1) translateY(0)', opacity: 1 },
      ], { duration: 160, easing: 'cubic-bezier(.16,1,.3,1)' })
    }
  }

  const closePopover = () => {
    if (!popover || !toggleBtn) return
    popover.classList.add('hidden')
    toggleBtn.setAttribute('aria-expanded', 'false')
  }

  if (headerRight && !document.getElementById('adm-menu-launcher')) {
    const launcher = document.createElement('div')
    launcher.id = 'adm-menu-launcher'
    launcher.className = 'relative flex items-center'
    launcher.innerHTML = `
      <button type="button" id="adm-menu-toggle" aria-haspopup="dialog" aria-expanded="false" aria-controls="adm-menu-popover"
        class="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50/60 px-2.5 sm:px-3 py-1.5 text-xs font-bold text-indigo-800 hover:bg-indigo-100 hover:border-indigo-300 transition">
        <span aria-hidden="true" class="text-sm leading-none">☆</span>
        <span class="hidden sm:inline">เมนูที่ใช้บ่อย</span>
        <span id="adm-menu-pin-count" class="rounded-full bg-indigo-200/80 px-1.5 py-0.5 text-[10px] leading-none text-indigo-900">${validPins().length}</span>
        <kbd class="hidden lg:inline-block rounded border border-indigo-200 bg-white px-1 py-0.5 text-[9px] font-semibold text-indigo-500">⌘K</kbd>
      </button>
      <div id="adm-menu-popover" role="dialog" aria-label="ค้นหาเมนูและเมนูที่ใช้บ่อย" class="adm-popover hidden">
        <div class="mb-2 flex items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-gray-800">เมนูที่ใช้บ่อย / ค้นหาด่วน</h3>
          <button type="button" id="adm-menu-close" aria-label="ปิดหน้าต่าง" class="flex h-7 w-7 items-center justify-center rounded-lg text-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700">×</button>
        </div>
        <input id="adm-menu-search" type="search" autocomplete="off"
          placeholder="พิมพ์อะไรก็เจอ เช่น กีฬาสี, QR, ปวช, โดเนท, สิทธิ์..."
          class="mb-2 w-full rounded-xl border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100" />
        <div id="adm-menu-list" aria-live="polite"></div>
        <p class="mt-2 text-[10px] text-gray-400 text-center">↑↓ เลือก · Enter เปิดเมนู · Esc ปิด · ⌘K เปิด/ปิด</p>
      </div>`
    const refreshBtn = headerRight.querySelector('#btn-refresh')
    if (refreshBtn) headerRight.insertBefore(launcher, refreshBtn)
    else headerRight.prepend(launcher)

    toggleBtn = launcher.querySelector('#adm-menu-toggle')
    popover = launcher.querySelector('#adm-menu-popover')
    popSearch = launcher.querySelector('#adm-menu-search')
    popList = launcher.querySelector('#adm-menu-list')

    toggleBtn.addEventListener('click', e => {
      e.stopPropagation()
      if (popover.classList.contains('hidden')) openPopover()
      else closePopover()
    })
    launcher.querySelector('#adm-menu-close')?.addEventListener('click', closePopover)
    popSearch.addEventListener('input', () => renderPopover())
    popSearch.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setFocused(focusedIndex + 1) }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setFocused(focusedIndex - 1) }
      else if (e.key === 'Enter') {
        const rows = [...(popList.querySelectorAll('[data-adm-pop-row]') || [])]
        const targetRow = rows[focusedIndex >= 0 ? focusedIndex : 0]
        const openBtn = targetRow?.querySelector('[data-adm-pop-open]')
        if (openBtn) {
          e.preventDefault()
          const item = itemByKey.get(openBtn.dataset.admPopOpen)
          closePopover()
          item?.element.click()
        }
      } else if (e.key === 'Escape') {
        e.preventDefault()
        closePopover()
      }
    })
    popList.addEventListener('click', e => {
      const pinBtn = e.target.closest('[data-adm-pop-pin]')
      if (pinBtn) {
        e.stopPropagation()
        togglePin(pinBtn.dataset.admPopPin)
        return
      }
      const openBtn = e.target.closest('[data-adm-pop-open]')
      if (openBtn) {
        const item = itemByKey.get(openBtn.dataset.admPopOpen)
        closePopover()
        item?.element.click()
        return
      }
      const viewBtn = e.target.closest('[data-adm-pop-view]')
      if (viewBtn) {
        const v = viewBtn.dataset.admPopView === 'grid' ? 'grid' : 'list'
        if (v !== popoverView) {
          popoverView = v
          try { localStorage.setItem(viewStorageKey, popoverView) } catch {}
          renderPopover()
        }
      }
    })
    document.addEventListener('click', e => {
      if (!popover.classList.contains('hidden') && !launcher.contains(e.target)) closePopover()
    })
    document.addEventListener('keydown', e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (popover.classList.contains('hidden')) openPopover()
        else closePopover()
      } else if (e.key === 'Escape' && !popover.classList.contains('hidden')) {
        closePopover()
      }
    })
  }

  // ── 7) Hook เมื่อมีการเปลี่ยนหน้า ────────────────────────────────────────────
  const onNavigate = view => {
    const key = `nav:${view}`
    activeNavKey = key
    const item = itemByKey.get(key)
    if (item) {
      const grp = groupByKey.get(item.groupKey)
      if (grp && !sidebarSearch?.value.trim()) setGroupOpen(grp, true, false)
      recents = [key, ...recents.filter(k => k !== key)].slice(0, 8)
      _safeWriteJson(recentStorageKey, recents)
    }
    renderPinnedSidebar()
  }

  renderPinnedSidebar()
  syncGroupBadges()

  const api = { onNavigate, syncGroupBadges }
  window._admMenuHubApi = api
  return api
}
