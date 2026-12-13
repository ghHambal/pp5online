import { getSystemConfig, updateSystemConfig } from './api.js'
import { showToast } from './ui.js'
import {
  SCAN_METHOD_CONFIG_KEY,
  SCAN_METHOD_GROUPS,
  normalizeScanMethodSettings,
  invalidateScanMethodSettings,
} from './scan-methods.js'

const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch]))

export async function renderScanMethodHub() {
  document.querySelectorAll('[data-nav]').forEach(el => {
    const active = el.dataset.nav === 'scan-methods'
    el.classList.toggle('bg-indigo-800', active)
    el.classList.toggle('text-white', active)
    el.classList.toggle('text-indigo-200', !active)
  })
  document.getElementById('page-title').textContent = 'ฮับวิธีสแกน'
  const content = document.getElementById('main-content')
  content.innerHTML = '<div class="mx-auto max-w-5xl rounded-xl border border-gray-200 bg-white p-5 text-sm text-gray-500">กำลังโหลดการตั้งค่าวิธีสแกน…</div>'

  let settings
  let configLoaded = true
  try {
    const config = await getSystemConfig()
    settings = normalizeScanMethodSettings(config?.[SCAN_METHOD_CONFIG_KEY])
  } catch {
    configLoaded = false
    settings = normalizeScanMethodSettings(null)
    showToast('อ่านค่ากลางไม่สำเร็จ ปุ่มจะยังไม่ให้บันทึกจนกว่าจะโหลดค่าได้', 'warning')
  }
  let saving = false

  const renderToggle = (id, method, enabled) => `<button type="button" role="switch" aria-checked="${enabled}" aria-label="${method === 'qr' ? 'สแกน QR Code' : 'สแกนใบหน้า'} · ${esc(id)}" data-scan-toggle="${id}" data-method="${method}" class="inline-flex min-h-11 min-w-[104px] items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-wait disabled:opacity-60 ${enabled ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100' : 'border-gray-200 bg-gray-50 text-gray-500 hover:bg-gray-100'}" ${saving || !configLoaded ? 'disabled' : ''}>
    <span class="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full ${enabled ? 'bg-emerald-600' : 'bg-gray-400'}"><span class="inline-block h-4 w-4 rounded-full bg-white shadow-sm transition ${enabled ? 'translate-x-4' : 'translate-x-0.5'}"></span></span>
    <span>${method === 'qr' ? 'QR Code' : 'ใบหน้า'} · ${enabled ? 'เปิด' : 'ปิด'}</span>
  </button>`

  const render = () => {
    const all = Object.values(settings).flatMap(row => [row.qr, row.face])
    const enabledCount = all.filter(Boolean).length
    const totalCount = all.length
    content.innerHTML = `<div class="mx-auto max-w-5xl space-y-5 pb-8">
      <section class="rounded-2xl border border-indigo-100 bg-indigo-50 p-5 sm:p-6">
        <h2 class="text-xl font-bold text-gray-900">ฮับวิธีสแกน</h2>
        <p class="mt-2 max-w-3xl text-sm leading-relaxed text-gray-700">กำหนดวิธีสแกนแยกตามงานที่เชื่อมระบบแล้ว ครูจะเห็นและใช้ได้เฉพาะวิธีที่เปิดไว้ การสแกนใบหน้ายังต้องผ่านสิทธิ์ รายชื่อนักเรียน และความยินยอมของงานนั้น</p>
        <p class="mt-3 text-sm font-semibold text-indigo-800">เปิดใช้งาน ${enabledCount} จาก ${totalCount} วิธี</p>
      </section>
      <div class="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-xs font-semibold text-gray-600" aria-label="คำอธิบายวิธีสแกน">
        <span>สลับปุ่มเพื่อเปิดหรือปิดวิธีของงานนั้น</span>
        <span class="text-gray-400">ค่าเริ่มต้นคือ QR และใบหน้าเปิดอยู่</span>
      </div>
      ${!configLoaded ? '<p class="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">ยังอ่านค่ากลางไม่ได้ โปรดโหลดหน้านี้ใหม่ก่อนปรับ เพื่อป้องกันการเขียนทับค่าที่ตั้งไว้</p>' : ''}
      ${SCAN_METHOD_GROUPS.map(group => `<section class="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <header class="border-b border-gray-100 px-4 py-4 sm:px-5"><h3 class="font-bold text-gray-900">${esc(group.title)}</h3></header>
        <div class="divide-y divide-gray-100">${group.rows.map(([id, title, detail]) => `<article class="grid gap-3 px-4 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:px-5">
          <div class="min-w-0"><h4 class="font-semibold text-gray-800">${esc(title)}</h4><p class="mt-1 text-sm leading-relaxed text-gray-500">${esc(detail)}</p></div>
          <div class="grid grid-cols-2 gap-2 sm:flex sm:justify-end">${renderToggle(id, 'qr', settings[id]?.qr !== false)}${renderToggle(id, 'face', settings[id]?.face !== false)}</div>
        </article>`).join('')}</div>
      </section>`).join('')}
      <p class="rounded-xl bg-gray-50 px-4 py-3 text-xs leading-relaxed text-gray-600">การปิดวิธีสแกนจะไม่เปลี่ยนสิทธิ์ครูหรือข้อมูลเดิม และไม่ปิดการกรอกรหัสด้วยตนเอง ส่วนที่ยังไม่เชื่อมสแกนใบหน้าจะไม่ปรากฏในรายการนี้</p>
    </div>`
    content.querySelectorAll('[data-scan-toggle]').forEach(button => button.addEventListener('click', async () => {
      if (saving) return
      const id = button.dataset.scanToggle
      const method = button.dataset.method
      const next = { ...settings, [id]: { ...settings[id], [method]: settings[id]?.[method] === false } }
      saving = true
      render()
      try {
        await updateSystemConfig(SCAN_METHOD_CONFIG_KEY, JSON.stringify(next))
        settings = next
        invalidateScanMethodSettings()
        showToast(`บันทึก “${button.getAttribute('aria-label')}” แล้ว`, 'success')
      } catch (error) {
        showToast(`บันทึกไม่สำเร็จ: ${error?.message || 'เกิดข้อผิดพลาด'}`, 'error')
      } finally {
        saving = false
        render()
      }
    }))
  }
  render()
}
