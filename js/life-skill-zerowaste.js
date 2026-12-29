import { supabase } from './supabase.js'

const labels = { students: 'รายนักเรียน', classes: 'รายห้อง' }

function connectionMessage(check) {
  if (check.ok) return `เชื่อมต่อสำเร็จ (HTTP ${check.httpStatus})`
  if ([401, 403].includes(check.httpStatus)) return `ZeroWaste ไม่อนุญาตให้เข้าถึง (HTTP ${check.httpStatus}) กรุณาตรวจโทเคนและสิทธิ์`
  if (check.httpStatus === 530) return 'ZeroWaste ยังไม่พร้อมให้บริการ (HTTP 530)'
  if (check.reason === 'invalid_response') return `รูปแบบคำตอบจาก ZeroWaste ไม่ถูกต้อง (HTTP ${check.httpStatus})`
  if (check.reason === 'timeout') return 'ZeroWaste ใช้เวลาตอบกลับนานเกินไป'
  if (check.httpStatus) return `ZeroWaste ตอบ HTTP ${check.httpStatus}`
  return 'เชื่อมต่อ ZeroWaste ไม่สำเร็จ'
}

async function invokeZeroWaste(operation, term, endpoints) {
  const { data, error } = await supabase.functions.invoke('zerowaste-life-skill', { body: { operation, term, endpoints } })
  if (error) {
    if (error.context?.status === 404) throw new Error('ระบบจัดการ ZeroWaste ยังไม่ได้เผยแพร่')
    const detail = await error.context?.json?.().catch(() => null)
    throw new Error(detail?.error || 'เรียกระบบ ZeroWaste ไม่สำเร็จ กรุณาลองใหม่')
  }
  return data
}

function urlForSave(value, label) {
  const url = new URL(value.trim())
  if (url.username || url.password) throw new Error(`กรุณานำข้อมูลเข้าสู่ระบบออกจาก URL ${label}`)
  url.search = '?format=json'
  url.hash = ''
  return url.toString()
}

export function mountLifeSkillZeroWasteCheck(container, term) {
  const panel = document.createElement('section')
  panel.className = 'mt-4 max-w-2xl rounded-2xl border border-gray-200 bg-white p-5 sm:p-6'
  panel.innerHTML = `
    <h2 class="font-semibold text-gray-900">เชื่อมต่อ ZeroWaste</h2>
    <p class="mt-1 text-sm text-gray-600">บันทึกลิงก์ API ของภาคเรียนนี้ ระบบใช้โทเคนจาก Supabase และขอข้อมูลรูปแบบ JSON</p>
    <form class="mt-4 space-y-4">
      <div class="space-y-3">
        <label class="block text-sm font-medium text-gray-800">
          URL API รายนักเรียน
          <input name="students" type="url" required spellcheck="false" autocomplete="off"
            class="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 font-mono text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200" placeholder="https://zerowaste.azizstan.net/…/students?format=json" />
        </label>
        <label class="block text-sm font-medium text-gray-800">
          URL API รายห้อง
          <input name="classes" type="url" required spellcheck="false" autocomplete="off"
            class="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 font-mono text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200" placeholder="https://zerowaste.azizstan.net/…/classes?format=json" />
        </label>
      </div>
      <p class="text-xs text-gray-500">วางลิงก์ที่ผู้พัฒนาให้มาได้เลย เว้นค่า token ว่างไว้</p>
      <div class="flex flex-wrap gap-2">
        <button type="submit" class="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">บันทึกลิงก์ API</button>
        <button type="button" data-zerowaste-test class="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-100 disabled:opacity-60">ตรวจการเชื่อมต่อ</button>
      </div>
    </form>
    <p role="status" class="mt-3 text-sm text-gray-700"></p>
    <div data-zerowaste-checks class="space-y-2"></div>`
  container.append(panel)

  const form = panel.querySelector('form')
  const saveButton = form.querySelector('[type="submit"]')
  const testButton = form.querySelector('[data-zerowaste-test]')
  const inputs = Object.fromEntries(Object.keys(labels).map(resource => [resource, form.elements.namedItem(resource)]))
  const status = panel.querySelector('[role="status"]')
  const results = panel.querySelector('[data-zerowaste-checks]')
  let lastLoaded = null
  const currentValues = () => Object.fromEntries(Object.entries(inputs).map(([resource, input]) => [resource, input.value.trim()]))
  const sameAsLoaded = () => lastLoaded && Object.keys(inputs).every(resource => inputs[resource].value.trim() === lastLoaded[resource])
  const applyEndpoints = endpoints => {
    lastLoaded = endpoints
    for (const [resource, input] of Object.entries(inputs)) input.value = endpoints?.[resource] ?? ''
  }
  const setBusy = busy => {
    for (const input of Object.values(inputs)) input.disabled = busy
    saveButton.disabled = busy
    testButton.disabled = busy || !sameAsLoaded()
  }

  form.addEventListener('input', () => {
    results.replaceChildren()
    status.textContent = sameAsLoaded() ? '' : 'บันทึกลิงก์ก่อนตรวจการเชื่อมต่อ'
    testButton.disabled = !sameAsLoaded()
  })
  form.addEventListener('submit', async event => {
    event.preventDefault()
    if (saveButton.disabled) return
    setBusy(true)
    results.replaceChildren()
    status.textContent = 'กำลังบันทึกลิงก์…'
    try {
      const endpoints = Object.fromEntries(Object.entries(currentValues()).map(([resource, value]) =>
        [resource, urlForSave(value, labels[resource])]))
      const data = await invokeZeroWaste('save', term, endpoints)
      if (!data?.saved || !data.endpoints) throw new Error('เซิร์ฟเวอร์ยังไม่รองรับการบันทึกลิงก์')
      applyEndpoints(data.endpoints)
      status.textContent = 'บันทึกลิงก์ ZeroWaste ทั้งสองรายการแล้ว'
    } catch (error) {
      status.textContent = error.message
    } finally {
      setBusy(false)
    }
  })

  testButton.addEventListener('click', async () => {
    if (!sameAsLoaded()) return
    setBusy(true)
    status.textContent = 'กำลังตรวจการเชื่อมต่อ…'
    results.replaceChildren()
    try {
      const data = await invokeZeroWaste('check', term)
      if (data?.checks?.length !== 2 || !data.checks.every(check => Object.hasOwn(labels, check.resource))) {
        throw new Error('ข้อมูลผลตรวจจากเซิร์ฟเวอร์ไม่ครบ')
      }
      for (const check of data.checks) {
        const row = document.createElement('div')
        row.className = check.ok ? 'rounded-xl bg-emerald-50 p-3 text-sm text-emerald-900' : 'rounded-xl bg-amber-50 p-3 text-sm text-amber-900'
        const summary = document.createElement('p')
        summary.textContent = `${labels[check.resource]} · ${connectionMessage(check)}`
        row.append(summary)
        if (check.ok && check.shape) {
          const details = document.createElement('details')
          details.className = 'mt-2 text-xs'
          const label = document.createElement('summary')
          label.className = 'cursor-pointer font-medium'
          label.textContent = 'ดูโครงสร้างข้อมูล'
          const outline = document.createElement('pre')
          outline.className = 'mt-2 max-h-48 overflow-auto rounded-lg bg-white/70 p-2'
          outline.textContent = JSON.stringify(check.shape, null, 2)
          details.append(label, outline)
          row.append(details)
        }
        results.append(row)
      }
      status.textContent = 'ตรวจเสร็จแล้ว การตรวจนี้ไม่เปลี่ยนคะแนน'
    } catch (error) {
      status.textContent = error.message
    } finally {
      setBusy(false)
    }
  })

  setBusy(true)
  status.textContent = 'กำลังโหลดลิงก์ ZeroWaste…'
  invokeZeroWaste('load', term).then(data => {
    if (!data || !Object.hasOwn(data, 'endpoints')) throw new Error('เซิร์ฟเวอร์ยังไม่รองรับการตั้งค่าลิงก์')
    applyEndpoints(data.endpoints)
    status.textContent = data.saved ? '' : data.endpoints ? 'แสดงลิงก์ที่เตรียมไว้ให้ภาคเรียนนี้' : 'ยังไม่มีลิงก์ ZeroWaste ของภาคเรียนนี้'
  }).catch(error => {
    status.textContent = error.message
  }).finally(() => setBusy(false))
}
