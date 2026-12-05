// js/install-prompt.js — แนะนำติดตั้งเว็บแอปเป็นแอป (PWA) อัตโนมัติเมื่อยังไม่ได้ติดตั้ง
// Android/Chrome/Edge: ดักจับ beforeinstallprompt แล้วเด้งปุ่มติดตั้งในคลิกเดียว
// iOS/iPadOS (Safari ไม่รองรับ beforeinstallprompt เลย): โชว์ขั้นตอนสอนมือแทน
const LS_DISMISS_KEY = 'pp5_install_guide_dismissed_at'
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

export function openInstallGuide() {
  if (_isStandalone()) return
  document.getElementById('pp5-install-guide')?.remove()
  const dialog = document.createElement('div')
  dialog.id = 'pp5-install-guide'
  dialog.className = 'fixed inset-0 z-[130] flex items-end justify-center bg-slate-950/45 p-0 sm:items-center sm:p-4'
  dialog.innerHTML = `
    <section role="dialog" aria-modal="true" aria-labelledby="pp5-install-title" class="flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-2xl">
      <header class="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <div><h2 id="pp5-install-title" class="text-lg font-bold text-gray-900">ติดตั้งแอป ปพ.5 ออนไลน์</h2><p class="mt-0.5 text-xs text-gray-500">เปิดใช้งานได้สะดวกจากหน้าจอหลักหรือเดสก์ท็อป</p></div>
        <button type="button" data-close aria-label="ปิด" class="rounded-xl px-3 py-2 text-xl leading-none text-gray-500 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600">×</button>
      </header>
      <div class="space-y-4 overflow-y-auto px-5 py-5">
        <div><p class="text-sm font-semibold text-emerald-800">ติดตั้งแล้วเปิดจากไอคอน PP5 ได้เหมือนแอป</p><p class="mt-1 text-xs leading-5 text-gray-500">ไม่ต้องดาวน์โหลดจาก App Store หรือ Play Store</p></div>
        <section><h3 class="mb-2 font-semibold text-gray-900">iPhone / iPad</h3><ol class="list-decimal space-y-1.5 pl-5 text-sm leading-6 text-gray-700"><li>เปิดหน้านี้ด้วย <b>Safari</b></li><li>แตะปุ่ม <b>แชร์</b> ที่แถบด้านล่าง (iPad อาจอยู่ด้านบน)</li><li>เลือก <b>เพิ่มไปยังหน้าจอโฮม</b> แล้วแตะ “เพิ่ม”</li><li>เปิด PP5 จากไอคอนบนหน้าจอโฮม</li></ol><p class="mt-2 text-xs leading-5 text-gray-500">บน iOS/iPadOS 16.4 ขึ้นไป ต้องเปิดจากไอคอนที่เพิ่มไว้ก่อน จึงจะอนุญาตการแจ้งเตือนได้</p></section>
        <section><h3 class="mb-2 font-semibold text-gray-900">Android</h3><ol class="list-decimal space-y-1.5 pl-5 text-sm leading-6 text-gray-700"><li>เปิดหน้านี้ด้วย <b>Chrome</b></li><li>แตะเมนู <b>⋮</b> แล้วเลือก <b>ติดตั้งแอป</b> หรือ <b>เพิ่มลงในหน้าจอหลัก</b></li><li>ยืนยัน แล้วเปิดจากไอคอน PP5</li></ol></section>
        <section><h3 class="mb-2 font-semibold text-gray-900">คอมพิวเตอร์</h3><ol class="list-decimal space-y-1.5 pl-5 text-sm leading-6 text-gray-700"><li>เปิดด้วย <b>Chrome</b> หรือ <b>Microsoft Edge</b></li><li>คลิกไอคอนติดตั้งด้านขวาของแถบที่อยู่ หรือเปิดเมนูเบราว์เซอร์</li><li>เลือก <b>ติดตั้ง ปพ.5 ออนไลน์</b> แล้วกดยืนยัน</li></ol></section>
      </div>
      <footer class="flex gap-2 border-t border-gray-100 px-5 py-4"><button type="button" data-close class="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50">ภายหลัง</button>${canPromptInstall() ? '<button type="button" data-install class="flex-1 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600">ติดตั้งเลย</button>' : ''}</footer>
    </section>`
  document.body.appendChild(dialog)
  const close = () => { dialog.remove(); _markDismissed() }
  dialog.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', close))
  dialog.addEventListener('click', event => { if (event.target === dialog) close() })
  dialog.addEventListener('keydown', event => { if (event.key === 'Escape') close() })
  dialog.querySelector('[data-install]')?.addEventListener('click', async event => {
    event.currentTarget.disabled = true
    const accepted = await promptInstall()
    if (accepted) close()
    else event.currentTarget.disabled = false
  })
  dialog.querySelector('[data-close]')?.focus()
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault()
  _deferredPrompt = e
})
window.addEventListener('appinstalled', () => {
  _deferredPrompt = null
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
