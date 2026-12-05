// js/install-prompt.js — แนะนำติดตั้งเว็บแอปเป็นแอป (PWA) อัตโนมัติเมื่อยังไม่ได้ติดตั้ง
// Android/Chrome/Edge: ดักจับ beforeinstallprompt แล้วเด้งปุ่มติดตั้งในคลิกเดียว
// iOS/iPadOS (Safari ไม่รองรับ beforeinstallprompt เลย): โชว์ขั้นตอนสอนมือแทน
const LS_DISMISS_KEY = 'pp5_install_guide_dismissed_at_v2'
const DISMISS_COOLDOWN_DAYS = 14
const SHOW_DELAY_MS = 3000

let _deferredPrompt = null

export function canPromptInstall() {
  return Boolean(_deferredPrompt)
}

export async function promptInstall() {
  if (!_deferredPrompt) return false
  const promptEvent = _deferredPrompt
  _deferredPrompt = null
  promptEvent.prompt()
  const { outcome } = await promptEvent.userChoice
  return outcome === 'accepted'
}

export function setInstallShortcutVisible(visible) {
  const existing = document.getElementById('pp5-install-shortcut')
  if (!visible || _isStandalone()) {
    existing?.remove()
    return
  }
  if (existing) return

  const button = document.createElement('button')
  button.id = 'pp5-install-shortcut'
  button.type = 'button'
  button.setAttribute('aria-label', 'เปิดวิธีติดตั้งแอป ปพ.5 ออนไลน์')
  button.className = 'fixed left-3 z-[75] inline-flex min-h-11 items-center gap-2 rounded-full border border-emerald-700 bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2'
  button.style.cssText = 'bottom:calc(max(0.75rem, env(safe-area-inset-bottom)) + 76px + 12px);left:max(0.75rem, env(safe-area-inset-left));'
  button.innerHTML = '<svg aria-hidden="true" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="2.75" width="14" height="18.5" rx="2.5"/><path d="M12 7v7m-3-3 3 3 3-3M10 18h4"/></svg><span>ติดตั้งแอป</span>'
  button.addEventListener('click', openInstallGuide)
  document.body.appendChild(button)
}

function _detectInstallPlatform() {
  const ua = navigator.userAgent || ''
  const platform = navigator.platform || ''
  const isIPad = /iPad/i.test(ua) || (platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  if (/iPhone|iPod/i.test(ua) || isIPad) {
    const isSafari = /Safari/i.test(ua) && !/(CriOS|FxiOS|EdgiOS|OPiOS)/i.test(ua)
    return {
      key: 'ios',
      name: isIPad ? 'iPad' : 'iPhone',
      browser: isSafari ? 'Safari' : 'เบราว์เซอร์อื่น',
      browserWarning: isSafari ? '' : 'กำลังเปิดด้วยเบราว์เซอร์อื่น โปรดเปิดลิงก์นี้ใน Safari ก่อน เพื่อเพิ่ม PP5 ไปยังหน้าจอโฮม',
      steps: [
        'เปิดหน้านี้ด้วย Safari',
        'แตะปุ่ม แชร์ ที่แถบเครื่องมือ (บน iPad อาจอยู่ด้านบน)',
        'เลือก “เพิ่มไปยังหน้าจอโฮม” แล้วแตะ “เพิ่ม”',
        'กลับไปหน้าจอหลัก แล้วเปิด PP5 จากไอคอน',
      ],
      note: 'iOS/iPadOS 16.4 ขึ้นไป ต้องเปิด PP5 จากไอคอนที่เพิ่มไว้ก่อน จึงจะอนุญาตการแจ้งเตือนได้',
    }
  }
  if (/Android/i.test(ua)) {
    const isSamsung = /SamsungBrowser/i.test(ua)
    return {
      key: 'android',
      name: 'Android',
      browser: isSamsung ? 'Samsung Internet' : /EdgA/i.test(ua) ? 'Microsoft Edge' : /Chrome/i.test(ua) ? 'Chrome' : 'เบราว์เซอร์ปัจจุบัน',
      browserWarning: '',
      steps: isSamsung
        ? ['แตะเมนู ☰ ของ Samsung Internet', 'เลือก “เพิ่มหน้าไปยัง” แล้วเลือก “หน้าจอหลัก”', 'ยืนยันการเพิ่ม แล้วเปิด PP5 จากไอคอน']
        : ['แตะเมนู ⋮ ของ Chrome หรือ Edge', 'เลือก “ติดตั้งแอป” หรือ “เพิ่มลงในหน้าจอหลัก”', 'ยืนยัน แล้วเปิด PP5 จากไอคอน'],
      note: '',
    }
  }
  const browser = /Edg\//i.test(ua) ? 'Microsoft Edge' : /Chrome\//i.test(ua) ? 'Google Chrome' : 'คอมพิวเตอร์'
  return {
    key: 'desktop',
    name: 'คอมพิวเตอร์',
    browser,
    browserWarning: !/(Edg|Chrome)\//i.test(ua) ? 'หากไม่พบปุ่มติดตั้ง แนะนำให้เปิดหน้านี้ด้วย Google Chrome หรือ Microsoft Edge' : '',
    steps: [
      'เปิด PP5 ด้วย Google Chrome หรือ Microsoft Edge',
      'คลิกไอคอนติดตั้งที่ด้านขวาของแถบที่อยู่ หรือเปิดเมนูเบราว์เซอร์',
      'เลือก “ติดตั้ง ปพ.5 ออนไลน์” แล้วกดยืนยัน',
    ],
    note: '',
  }
}

function _bindInstallButton(dialog) {
  dialog.querySelector('[data-install]')?.addEventListener('click', async event => {
    const button = event.currentTarget
    button.disabled = true
    const accepted = await promptInstall()
    if (accepted) {
      dialog.remove()
      _markDismissed()
    } else {
      button.remove()
    }
  })
}

export function openInstallGuide() {
  if (_isStandalone()) return
  document.getElementById('pp5-install-guide')?.remove()
  const platform = _detectInstallPlatform()
  const returnFocusTo = document.activeElement
  const dialog = document.createElement('div')
  dialog.id = 'pp5-install-guide'
  dialog.className = 'fixed inset-0 z-[130] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm'
  dialog.innerHTML = `
    <section role="dialog" aria-modal="true" aria-labelledby="pp5-install-title" aria-describedby="pp5-install-description" class="flex max-h-[88dvh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-2xl">
      <header class="flex items-start justify-between gap-3 bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-600 px-5 py-4 text-white">
        <div class="flex min-w-0 items-start gap-3">
          <span class="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-white/15" aria-hidden="true"><svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="2.75" width="14" height="18.5" rx="2.5"/><path d="M9 6h6M10 18h4"/></svg></span>
          <div class="min-w-0"><h2 id="pp5-install-title" class="text-lg font-bold leading-6">ติดตั้งแอป ปพ.5 ออนไลน์</h2><p id="pp5-install-description" class="mt-1 text-xs leading-5 text-emerald-50">เปิดจากไอคอนบนอุปกรณ์ได้สะดวกทุกวัน</p></div>
        </div>
        <button type="button" data-close aria-label="ปิด" class="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-2xl leading-none text-white/90 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">×</button>
      </header>
      <div class="space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
        <div class="flex items-center justify-between gap-3 rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-teal-50 p-4">
          <div><p class="text-sm font-bold text-emerald-950">ติดตั้งแล้วเปิด PP5 ได้เหมือนแอป</p><p class="mt-1 text-xs leading-5 text-emerald-900/75">ไม่ต้องดาวน์โหลดจาก App Store หรือ Play Store · ${platform.browser}</p></div>
          <span class="flex-shrink-0 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-xs font-bold text-emerald-800">${platform.name}</span>
        </div>
        ${platform.browserWarning ? `<div class="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950">${platform.browserWarning}</div>` : ''}
        <section aria-labelledby="pp5-install-platform-title"><div class="mb-3 flex items-center gap-2"><span class="h-2.5 w-2.5 rounded-full bg-emerald-500" aria-hidden="true"></span><h3 id="pp5-install-platform-title" class="text-base font-bold text-gray-900">${platform.key === 'ios' ? 'ขั้นตอนบน ' + platform.name : 'วิธีติดตั้งบน ' + platform.name}</h3></div><ol class="space-y-2">${platform.steps.map((step, index) => `<li class="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3"><span class="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white">${index + 1}</span><span class="pt-0.5 text-sm leading-6 text-gray-800">${step}</span></li>`).join('')}</ol>${platform.note ? `<p class="mt-3 rounded-xl bg-amber-50 px-3 py-2.5 text-xs leading-5 text-amber-950">${platform.note}</p>` : ''}</section>
      </div>
      <footer data-install-footer class="flex flex-shrink-0 gap-2 border-t border-gray-100 bg-white px-5 py-4 sm:px-6"><button type="button" data-close class="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600">ภายหลัง</button>${canPromptInstall() && platform.key !== 'ios' ? '<button type="button" data-install class="flex-1 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600">ติดตั้งเลย</button>' : ''}</footer>
    </section>`
  document.body.appendChild(dialog)
  const close = () => { dialog.remove(); _markDismissed(); returnFocusTo?.focus?.() }
  dialog.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', close))
  dialog.addEventListener('click', event => { if (event.target === dialog) close() })
  dialog.addEventListener('keydown', event => { if (event.key === 'Escape') close() })
  dialog.querySelector('[data-close]')?.focus()
  _bindInstallButton(dialog)
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault()
  _deferredPrompt = e
  const dialog = document.getElementById('pp5-install-guide')
  const footer = dialog?.querySelector('[data-install-footer]')
  if (footer && _detectInstallPlatform().key !== 'ios' && !footer.querySelector('[data-install]')) {
    const button = document.createElement('button')
    button.type = 'button'
    button.dataset.install = ''
    button.className = 'flex-1 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600'
    button.textContent = 'ติดตั้งเลย'
    footer.appendChild(button)
    _bindInstallButton(dialog)
  }
})
window.addEventListener('appinstalled', () => {
  _deferredPrompt = null
  document.getElementById('pp5-install-shortcut')?.remove()
  localStorage.removeItem(LS_DISMISS_KEY)
  localStorage.removeItem('pp5_install_dismissed_at')
})

function _isStandalone() {
  return window.matchMedia?.('(display-mode: standalone)')?.matches || window.navigator.standalone === true
}

function _dismissedRecently() {
  const ts = parseInt(localStorage.getItem(LS_DISMISS_KEY) || '0', 10)
  if (!ts) return false
  return (Date.now() - ts) / 86400000 < DISMISS_COOLDOWN_DAYS
}

function _markDismissed() {
  localStorage.setItem(LS_DISMISS_KEY, String(Date.now()))
}

export function initInstallPrompt({ immediate = false } = {}) {
  if (_isStandalone() || _dismissedRecently()) return
  if (immediate) {
    requestAnimationFrame(() => {
      if (!_isStandalone() && !_dismissedRecently()) openInstallGuide()
    })
    return
  }
  setTimeout(() => {
    if (!_isStandalone() && !_dismissedRecently()) openInstallGuide()
  }, SHOW_DELAY_MS)
}
