import { updateTeacher } from './api.js'
import { applyThemeForRole } from './theme.js'
import { ensurePushSubscription } from './push-notify.js'
import { canPromptInstall, promptInstall } from './install-prompt.js'
import { showToast } from './ui.js'

const COLORS = [
  { name: 'เขียว PP5', value: '#059669' },
  { name: 'ชมพู', value: '#db2777' },
  { name: 'ม่วง', value: '#7c3aed' },
  { name: 'ฟ้าน้ำทะเล', value: '#0891b2' },
  { name: 'น้ำเงิน', value: '#2563eb' },
  { name: 'ส้ม', value: '#ea580c' },
]

function platformInstructions() {
  const ua = navigator.userAgent
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (ua.includes('Macintosh') && 'ontouchend' in document)
  const isAndroid = /Android/i.test(ua)
  const isStandalone = matchMedia?.('(display-mode: standalone)')?.matches || navigator.standalone === true

  if (isStandalone) return '<p class="text-sm leading-6 text-emerald-800">กำลังใช้งาน PP5 ในโหมดแอปอยู่แล้ว</p>'
  if (isIOS) return '<ol class="list-decimal space-y-2 pl-5 text-sm leading-6 text-gray-700"><li>เปิดหน้านี้ด้วย <b>Safari</b></li><li>แตะปุ่ม <b>แชร์</b> ที่แถบด้านล่าง (iPad อาจอยู่ด้านบน)</li><li>เลือก <b>เพิ่มไปยังหน้าจอโฮม</b> แล้วแตะ “เพิ่ม”</li><li>เปิด PP5 จากไอคอนบนหน้าจอโฮมเพื่อใช้เป็นแอป</li></ol><p class="mt-3 text-xs leading-5 text-gray-500">การแจ้งเตือนบน iPhone/iPad ต้องเปิด PP5 จากไอคอนที่เพิ่มไว้ก่อน แล้วจึงกดอนุญาตใน PP5 (iOS/iPadOS 16.4 ขึ้นไป)</p>'
  if (isAndroid) return '<ol class="list-decimal space-y-2 pl-5 text-sm leading-6 text-gray-700"><li>เปิด PP5 ด้วย <b>Chrome</b></li><li>แตะเมนู <b>⋮</b> มุมขวาบน</li><li>เลือก <b>ติดตั้งแอป</b> หรือ <b>เพิ่มลงในหน้าจอหลัก</b></li><li>ยืนยัน แล้วเปิด PP5 จากไอคอน</li></ol>'
  return '<ol class="list-decimal space-y-2 pl-5 text-sm leading-6 text-gray-700"><li>เปิด PP5 ด้วย <b>Chrome</b> หรือ <b>Microsoft Edge</b></li><li>กดไอคอนติดตั้งที่ด้านขวาของแถบที่อยู่ หรือเปิดเมนูเบราว์เซอร์</li><li>เลือก <b>ติดตั้ง ปพ.5 ออนไลน์</b> แล้วกดยืนยัน</li></ol><p class="mt-3 text-xs leading-5 text-gray-500">หากไม่เห็นปุ่มติดตั้ง ให้เปิดเมนูเบราว์เซอร์แล้วเลือก “ติดตั้งแอป” หรือ “แอป → ติดตั้งเว็บไซต์นี้เป็นแอป”</p>'
}

function permissionLabel() {
  if (!('Notification' in window)) return 'เบราว์เซอร์นี้ยังไม่รองรับการแจ้งเตือน'
  if (Notification.permission === 'granted') return 'อนุญาตแล้วบนอุปกรณ์นี้'
  if (Notification.permission === 'denied') return 'ถูกปิดกั้นในเบราว์เซอร์ — เปลี่ยนสิทธิ์เว็บไซต์ในการตั้งค่าเบราว์เซอร์'
  return 'ยังไม่ได้อนุญาต'
}

export function openTeacherAppSettings(teacher, { refreshReminders } = {}) {
  if (!teacher?.id) {
    showToast('ไม่พบข้อมูลบัญชีครู', 'error')
    return
  }
  document.getElementById('teacher-app-settings')?.remove()
  const prefs = teacher.overview_prefs || {}
  const currentColor = prefs.appThemeColor || ''
  const reminders = prefs.classReminders || {}
  const enabled = reminders.enabled !== false
  const minutes = Number.isInteger(Number(reminders.minutes)) ? Number(reminders.minutes) : 10
  const modal = document.createElement('div')
  modal.id = 'teacher-app-settings'
  modal.className = 'fixed inset-0 z-[120] flex items-end justify-center bg-slate-950/45 p-0 sm:items-center sm:p-4'
  modal.innerHTML = `
    <section role="dialog" aria-modal="true" aria-labelledby="teacher-app-settings-title" class="flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-2xl">
      <header class="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <div><h2 id="teacher-app-settings-title" class="text-lg font-bold text-gray-900">การใช้งานแอป PP5</h2><p class="mt-0.5 text-xs text-gray-500">ตั้งค่าสำหรับบัญชีครูนี้ ใช้ได้ทุกอุปกรณ์</p></div>
        <button type="button" data-close aria-label="ปิด" class="rounded-xl px-3 py-2 text-xl leading-none text-gray-500 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600">×</button>
      </header>
      <div class="space-y-5 overflow-y-auto px-5 py-5">
        <section>
          <div class="mb-2 flex items-center justify-between gap-3"><div><h3 class="font-semibold text-gray-900">ติดตั้งบนอุปกรณ์</h3><p class="text-xs text-gray-500">iPhone/iPad, Android และคอมพิวเตอร์</p></div>${canPromptInstall() ? '<button type="button" data-install class="shrink-0 rounded-xl bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600">ติดตั้งเลย</button>' : ''}</div>
          <div class="rounded-2xl border border-gray-200 bg-gray-50 p-4">${platformInstructions()}</div>
        </section>
        <section>
          <h3 class="font-semibold text-gray-900">สีธีมของฉัน</h3><p class="mb-3 text-xs text-gray-500">สีนี้ใช้กับหน้าครูของคุณ และซิงก์ตามบัญชี</p>
          <div class="flex flex-wrap gap-2" role="group" aria-label="เลือกสีธีม">${COLORS.map(color => `<button type="button" data-color="${color.value}" aria-pressed="${currentColor === color.value}" title="${color.name}" class="flex min-h-10 items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium ${currentColor === color.value ? 'border-gray-900 bg-white text-gray-900' : 'border-gray-200 bg-white text-gray-600 hover:border-gray-400'} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"><span aria-hidden="true" class="h-4 w-4 rounded-full" style="background:${color.value}"></span>${color.name}${currentColor === color.value ? ' ✓' : ''}</button>`).join('')}<button type="button" data-color="" aria-pressed="${!currentColor}" class="min-h-10 rounded-xl border px-3 py-2 text-xs font-medium ${!currentColor ? 'border-gray-900 bg-white text-gray-900' : 'border-gray-200 bg-white text-gray-600 hover:border-gray-400'} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600">ใช้สีตามกลุ่มวิชา</button></div>
        </section>
        <section>
          <div class="flex items-start justify-between gap-4"><div><h3 class="font-semibold text-gray-900">เตือนก่อนเข้าคาบ</h3><p class="mt-0.5 text-xs text-gray-500">ทำงานเมื่อ PP5 เปิดอยู่บนอุปกรณ์นี้</p></div><label class="inline-flex cursor-pointer items-center gap-2 text-sm"><input id="teacher-reminders-enabled" type="checkbox" class="h-4 w-4 accent-emerald-700" ${enabled ? 'checked' : ''}><span>เปิด</span></label></div>
          <div class="mt-3 grid grid-cols-4 gap-2" role="group" aria-label="เวลาแจ้งเตือนก่อนเข้าคาบ">${[0, 5, 10, 15].map(value => `<button type="button" data-minutes="${value}" aria-pressed="${minutes === value}" class="rounded-xl border px-2 py-2.5 text-sm font-medium ${minutes === value ? 'border-emerald-700 bg-emerald-50 text-emerald-800' : 'border-gray-200 text-gray-600 hover:bg-gray-50'} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600">${value === 0 ? 'ตรงเวลา' : `${value} นาที`}</button>`).join('')}</div>
          <p class="mt-2 text-xs leading-5 text-gray-500">สิทธิ์แจ้งเตือน: <span data-permission>${permissionLabel()}</span></p>
          ${'Notification' in window && Notification.permission !== 'granted' ? '<button type="button" data-permission-request class="mt-2 rounded-xl border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600">อนุญาตการแจ้งเตือนบนอุปกรณ์นี้</button>' : ''}
          <p class="mt-2 text-[11px] leading-5 text-gray-400">ตัวเลือกนี้ปรับเฉพาะการเตือนก่อนเข้าคาบ ส่วนแจ้งเตือนจากคำร้อง ประกาศ และงานในระบบยังเป็นไปตามการทำงานเดิมของ PP5</p>
        </section>
      </div>
      <footer class="flex gap-2 border-t border-gray-100 bg-white px-5 py-4"><button type="button" data-close class="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50">ปิด</button><button type="button" data-save class="flex-1 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600">บันทึกการตั้งค่า</button></footer>
    </section>`
  document.body.appendChild(modal)
  let selectedColor = currentColor
  let selectedMinutes = minutes
  const close = () => modal.remove()
  modal.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', close))
  modal.addEventListener('click', event => { if (event.target === modal) close() })
  modal.addEventListener('keydown', event => { if (event.key === 'Escape') close() })
  modal.querySelectorAll('[data-color]').forEach(button => button.addEventListener('click', () => {
    selectedColor = button.dataset.color
    modal.querySelectorAll('[data-color]').forEach(item => {
      const active = item.dataset.color === selectedColor
      item.setAttribute('aria-pressed', String(active))
      item.classList.toggle('border-gray-900', active)
      item.classList.toggle('bg-white', active)
      item.classList.toggle('text-gray-900', active)
      item.classList.toggle('border-gray-200', !active)
      item.classList.toggle('text-gray-600', !active)
    })
  }))
  modal.querySelectorAll('[data-minutes]').forEach(button => button.addEventListener('click', () => {
    selectedMinutes = Number(button.dataset.minutes)
    modal.querySelectorAll('[data-minutes]').forEach(item => {
      const active = Number(item.dataset.minutes) === selectedMinutes
      item.setAttribute('aria-pressed', String(active))
      item.classList.toggle('border-emerald-700', active)
      item.classList.toggle('bg-emerald-50', active)
      item.classList.toggle('text-emerald-800', active)
      item.classList.toggle('border-gray-200', !active)
      item.classList.toggle('text-gray-600', !active)
    })
  }))
  modal.querySelector('[data-install]')?.addEventListener('click', async event => {
    event.currentTarget.disabled = true
    const installed = await promptInstall()
    event.currentTarget.disabled = false
    if (installed) showToast('เริ่มติดตั้ง PP5 แล้ว', 'success')
  })
  modal.querySelector('[data-permission-request]')?.addEventListener('click', async event => {
    const button = event.currentTarget
    button.disabled = true
    try {
      const result = await Notification.requestPermission()
      if (result === 'granted') {
        const registration = await navigator.serviceWorker?.register('/pp5online/sw.js', { scope: '/pp5online/' })
        if (registration && teacher.profile_id) await ensurePushSubscription(teacher.profile_id)
        modal.querySelector('[data-permission]').textContent = permissionLabel()
        button.remove()
        showToast('อนุญาตการแจ้งเตือนบนอุปกรณ์นี้แล้ว', 'success')
      } else {
        modal.querySelector('[data-permission]').textContent = permissionLabel()
        showToast('ยังไม่ได้อนุญาตการแจ้งเตือน', 'warning')
      }
    } catch {
      showToast('เปิดการแจ้งเตือนไม่สำเร็จ กรุณาตรวจสิทธิ์เว็บไซต์ในเบราว์เซอร์', 'error')
    } finally { button.disabled = false }
  })
  modal.querySelector('[data-save]').addEventListener('click', async event => {
    const button = event.currentTarget
    button.disabled = true
    button.textContent = 'กำลังบันทึก…'
    try {
      const nextPrefs = {
        ...(teacher.overview_prefs || {}),
        appThemeColor: selectedColor || null,
        classReminders: { enabled: modal.querySelector('#teacher-reminders-enabled').checked, minutes: selectedMinutes },
      }
      await updateTeacher(teacher.id, { overview_prefs: nextPrefs })
      teacher.overview_prefs = nextPrefs
      await applyThemeForRole('teacher', teacher, true)
      await refreshReminders?.()
      showToast('บันทึกการตั้งค่าแล้ว', 'success')
      close()
    } catch (error) {
      console.error('Cannot save teacher app preferences:', error)
      showToast('บันทึกไม่สำเร็จ กรุณาลองใหม่', 'error')
      button.disabled = false
      button.textContent = 'บันทึกการตั้งค่า'
    }
  })
  modal.querySelector('[data-close]')?.focus()
}
