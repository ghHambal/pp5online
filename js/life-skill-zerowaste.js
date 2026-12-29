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

async function invokeZeroWaste(operation, term, options = {}) {
  const { data, error } = await supabase.functions.invoke('zerowaste-life-skill', { body: { operation, term, ...options } })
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
      <label class="block text-sm font-medium text-gray-800">
        แหล่งคะแนนสำหรับนำเข้า
        <select name="source" class="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm sm:w-auto">
          <option value="classes">รายห้อง · ใช้คะแนนห้องเดียวกันสำหรับนักเรียนในห้อง</option>
          <option value="students">รายนักเรียน · จับคู่ตามรหัสนักเรียน</option>
        </select>
      </label>
      <div class="flex flex-wrap gap-2">
        <button type="submit" class="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">บันทึกลิงก์และแหล่งคะแนน</button>
        <button type="button" data-zerowaste-test class="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-100 disabled:opacity-60">ตรวจการเชื่อมต่อ</button>
      </div>
    </form>
    <p role="status" class="mt-3 text-sm text-gray-700"></p>
    <div data-zerowaste-checks class="space-y-2"></div>
    <section aria-labelledby="zw-import-title" class="mt-5 space-y-3 border-t border-gray-200 pt-5">
      <h3 id="zw-import-title" class="font-semibold text-gray-900">นำเข้าคะแนนความสะอาด</h3>
      <p data-zerowaste-source class="text-sm text-gray-600"></p>
      <label class="block text-sm font-medium text-gray-800">
        ชุดคะแนน
        <select data-zerowaste-period class="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm sm:w-auto">
          <option value="latest">รอบล่าสุดที่ยืนยันแล้ว</option>
          <option value="term">คะแนนรวมภาคเรียน</option>
        </select>
      </label>
      <label class="flex gap-2 text-sm text-gray-700">
        <input data-zerowaste-overwrite type="checkbox" class="mt-0.5 h-4 w-4 rounded border-gray-300 accent-indigo-600" />
        <span>เขียนทับคะแนนเดิมที่ต่างจาก ZeroWaste <span class="block text-xs text-gray-500">ถ้าไม่เลือก ระบบจะเติมเฉพาะช่องว่าง</span></span>
      </label>
      <div class="flex flex-wrap gap-2">
        <button type="button" data-zerowaste-preview class="rounded-xl border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-50 disabled:opacity-60">ตรวจตัวอย่างคะแนน</button>
        <button type="button" data-zerowaste-import disabled class="rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60">ยืนยันนำเข้า</button>
      </div>
      <p data-zerowaste-import-status role="status" class="text-sm text-gray-700"></p>
      <div data-zerowaste-review></div>
    </section>`
  container.append(panel)

  const form = panel.querySelector('form')
  const saveButton = form.querySelector('[type="submit"]')
  const testButton = form.querySelector('[data-zerowaste-test]')
  const inputs = Object.fromEntries(Object.keys(labels).map(resource => [resource, form.elements.namedItem(resource)]))
  const sourceInput = form.elements.namedItem('source')
  const status = panel.querySelector('[role="status"]')
  const results = panel.querySelector('[data-zerowaste-checks]')
  const sourceLabel = panel.querySelector('[data-zerowaste-source]')
  const period = panel.querySelector('[data-zerowaste-period]')
  const overwrite = panel.querySelector('[data-zerowaste-overwrite]')
  const previewButton = panel.querySelector('[data-zerowaste-preview]')
  const importButton = panel.querySelector('[data-zerowaste-import]')
  const importStatus = panel.querySelector('[data-zerowaste-import-status]')
  const review = panel.querySelector('[data-zerowaste-review]')
  let lastLoaded = null
  let savedSource = 'classes'
  let pending = null
  const currentValues = () => Object.fromEntries(Object.entries(inputs).map(([resource, input]) => [resource, input.value.trim()]))
  const sameAsLoaded = () => lastLoaded && sourceInput.value === savedSource &&
    Object.keys(inputs).every(resource => inputs[resource].value.trim() === lastLoaded[resource])
  const applySettings = data => {
    lastLoaded = data.endpoints
    savedSource = data.source === 'students' ? 'students' : 'classes'
    sourceInput.value = savedSource
    sourceLabel.textContent = `ใช้คะแนน${labels[savedSource]}จากการตั้งค่าที่บันทึกไว้`
    for (const [resource, input] of Object.entries(inputs)) input.value = lastLoaded?.[resource] ?? ''
  }
  const clearPreview = () => {
    pending = null
    importButton.disabled = true
    importButton.textContent = 'ยืนยันนำเข้า'
    importStatus.textContent = ''
    review.replaceChildren()
  }
  const setBusy = busy => {
    for (const input of Object.values(inputs)) input.disabled = busy
    sourceInput.disabled = busy
    period.disabled = busy
    overwrite.disabled = busy
    saveButton.disabled = busy
    testButton.disabled = busy || !sameAsLoaded()
    previewButton.disabled = busy || !sameAsLoaded()
    importButton.disabled = busy || !pending || !sameAsLoaded()
  }

  form.addEventListener('input', () => {
    results.replaceChildren()
    clearPreview()
    status.textContent = sameAsLoaded() ? '' : 'กรุณาบันทึกการตั้งค่าก่อนตรวจการเชื่อมต่อหรือนำเข้า'
    setBusy(false)
  })
  period.addEventListener('change', clearPreview)
  overwrite.addEventListener('change', clearPreview)
  form.addEventListener('submit', async event => {
    event.preventDefault()
    if (saveButton.disabled) return
    setBusy(true)
    results.replaceChildren()
    clearPreview()
    status.textContent = 'กำลังบันทึกการตั้งค่า ZeroWaste…'
    try {
      const endpoints = Object.fromEntries(Object.entries(currentValues()).map(([resource, value]) =>
        [resource, urlForSave(value, labels[resource])]))
      const data = await invokeZeroWaste('save', term, { endpoints, source: sourceInput.value })
      if (!data?.saved || !data.endpoints) throw new Error('เซิร์ฟเวอร์ยังไม่รองรับการบันทึกลิงก์')
      applySettings(data)
      status.textContent = `บันทึกลิงก์และตั้งให้นำเข้าคะแนน${labels[savedSource]}แล้ว`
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

  function showRows(rows) {
    if (!rows.length) return
    const table = document.createElement('table')
    table.className = 'w-full text-left text-xs sm:text-sm'
    table.innerHTML = '<thead class="sticky top-0 bg-gray-50"><tr><th class="p-2">ห้อง / รหัส</th><th class="p-2">คะแนน</th><th class="p-2">ผลตรวจ</th></tr></thead><tbody class="divide-y divide-gray-100"></tbody>'
    const tbody = table.tBodies[0]
    const scroll = document.createElement('div')
    scroll.className = 'max-h-72 overflow-auto rounded-lg border border-gray-200'
    scroll.append(table)
    const more = document.createElement('button')
    more.type = 'button'
    more.className = 'mt-2 px-2 text-sm font-medium text-indigo-700 hover:underline'
    const problemText = { unmatched: 'จับคู่ใน ปพ.5 ไม่ได้ · ข้าม', missing_identifier: 'ไม่มีรหัสสำหรับจับคู่',
      invalid_score: 'คะแนนไม่อยู่ในช่วงที่ตั้งไว้', duplicate: 'จับคู่ซ้ำหรือพบมากกว่าหนึ่งห้อง' }
    let shown = 0
    const addPage = () => {
      for (const row of rows.slice(shown, shown + 50)) {
        const tr = tbody.insertRow()
        tr.insertCell().textContent = row.identifier ?? '—'
        tr.insertCell().textContent = row.score ?? '—'
        tr.insertCell().textContent = problemText[row.problem] ?? [`${row.matched} คน`, row.added && `เติม ${row.added}`,
          row.replaced && `เขียนทับ ${row.replaced}`, row.skipped && `คงเดิม ${row.skipped}`, row.unchanged && `เท่าเดิม ${row.unchanged}`].filter(Boolean).join(' · ')
        for (const td of tr.cells) td.className = row.problem ? 'p-2 text-amber-800' : 'p-2 text-gray-700'
      }
      shown = tbody.rows.length
      more.textContent = `แสดง ${shown}/${rows.length} · ดูเพิ่ม`
      more.hidden = shown >= rows.length
    }
    more.addEventListener('click', addPage)
    review.append(scroll, more)
    addPage()
  }

  previewButton.addEventListener('click', async () => {
    if (!sameAsLoaded()) return
    clearPreview()
    setBusy(true)
    const scoreSet = period.value
    const replace = overwrite.checked
    importStatus.textContent = 'กำลังอ่านและตรวจคะแนน…'
    try {
      const data = await invokeZeroWaste('preview', term, { scoreSet, overwrite: replace })
      for (const option of [...period.options].filter(option => option.value.startsWith('round:'))) option.remove()
      for (const round of data.rounds ?? []) period.add(new Option(`รอบ ${round} ที่ยืนยันแล้ว`, `round:${round}`))
      period.value = scoreSet
      const roundNumber = data.period?.startsWith('round:') ? data.period.slice(6) : null
      const scoreLabel = roundNumber ? `รอบ ${roundNumber}` : 'คะแนนรวมภาคเรียน'
      const ready = data.added + data.replaced
      if (data.preview && ready && !data.blocked) {
        pending = { scoreSet, overwrite: replace, preview: data.preview }
        importButton.textContent = `ยืนยันนำเข้า ${ready} คน`
      }
      if (!data.rows.length) {
        importStatus.textContent = scoreSet === 'term' && !data.termComplete
          ? 'ZeroWaste ยังไม่สรุปคะแนนรวมภาคเรียน ลองเลือกคะแนนจากรอบที่ยืนยันแล้ว'
          : 'ชุดที่เลือกยังไม่มีคะแนนพร้อมนำเข้า'
      } else {
        importStatus.textContent = `คะแนน${labels[data.source]} · ${scoreLabel} · เติม ${data.added} คน · เขียนทับ ${data.replaced} คน · คงคะแนนเดิม ${data.skipped + data.unchanged} คน${data.unmatched ? ` · จับคู่ไม่ได้ ${data.unmatched} รายการ` : ''}${data.noScore ? ` · ไม่มีคะแนนจากต้นทาง ${data.noScore} รายการ` : ''}${data.blocked ? ` · ต้องตรวจแก้ ${data.blocked} รายการก่อนนำเข้า` : ''}`
        showRows(data.rows)
      }
    } catch (error) {
      importStatus.textContent = error.message
    } finally { setBusy(false) }
  })

  importButton.addEventListener('click', async () => {
    if (!pending || !sameAsLoaded()) return
    setBusy(true)
    importStatus.textContent = 'กำลังนำเข้าคะแนน…'
    try {
      const data = await invokeZeroWaste('import', term, pending)
      importStatus.textContent = `นำเข้าคะแนนความสะอาดแล้ว ${data.saved} คน`
    } catch (error) { importStatus.textContent = error.message }
    finally {
      pending = null
      importButton.textContent = 'ยืนยันนำเข้า'
      setBusy(false)
    }
  })

  setBusy(true)
  status.textContent = 'กำลังโหลดลิงก์ ZeroWaste…'
  invokeZeroWaste('load', term).then(data => {
    if (!data || !Object.hasOwn(data, 'endpoints')) throw new Error('เซิร์ฟเวอร์ยังไม่รองรับการตั้งค่าลิงก์')
    applySettings(data)
    status.textContent = data.saved ? '' : data.endpoints ? 'แสดงลิงก์ที่เตรียมไว้ให้ภาคเรียนนี้' : 'ยังไม่มีลิงก์ ZeroWaste ของภาคเรียนนี้'
  }).catch(error => {
    status.textContent = error.message
  }).finally(() => setBusy(false))
}
