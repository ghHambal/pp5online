import { supabase } from './supabase.js'
import { _htmlEsc } from './teacher-views-utils.js'
import { getFriendlyErrorMessage } from './ui.js'

const fence = '`'.repeat(3)

function examplePayload(year, semester) {
  return {
    academic_year: year,
    semester,
    rooms: [{ room: 'ม.1/1 Amanah', score: 8 }],
    students: [{ student_code: '01234', score: 7.5 }],
  }
}

export function buildParadeImportPrompt(year, semester, maxScore) {
  return [
    `อ่านไฟล์ Excel คะแนนเดินสวนสนามที่แนบทั้งหมด รวมทุกแผ่นงานที่เกี่ยวข้อง สำหรับภาคเรียน ${semester}/${year} คะแนนเต็ม ${maxScore} คะแนน`,
    'ถ้าตารางให้คะแนนเดียวกันทั้งห้อง ให้ใส่ชื่อห้องตามไฟล์และคะแนนหนึ่งรายการใน rooms ต่อห้อง ถ้าให้คะแนนแยกรายคน ให้ใส่รหัสนักเรียนและคะแนนใน students เท่านั้น',
    'ใส่ student_code เป็นข้อความและเก็บเลขศูนย์นำหน้า ใช้ชื่อห้องเต็มเมื่อมี ระบุคะแนนเป็นตัวเลขทศนิยมไม่เกินสองตำแหน่ง คงคะแนนที่เป็น 0 และข้ามช่องว่าง',
    `คัดคะแนนจากไฟล์ตามจริง ห้ามประเมินเอง ห้ามปรับสเกลหรือปัดคะแนนเอง ถ้าคะแนนอ่านไม่ได้ ขัดแย้ง เกินช่วง 0–${maxScore} หรือไม่มีชื่อห้องหรือรหัสที่ใช้จับคู่ ให้ข้ามรายการนั้น`,
    'ห้ามใส่นักเรียนซ้ำหรือใส่คะแนนรายคนซ้ำกับคะแนนของห้อง ไม่ต้องส่งชื่อบุคคลหรือข้อมูลอื่น หากไม่มีข้อมูลประเภทใดให้ใช้ []',
    'ตัวอย่างรูปแบบด้านล่างใช้ข้อมูลสมมติ ห้ามนำรายการตัวอย่างมาปนกับคะแนนจากไฟล์',
    'ตอบด้วยกล่องโค้ด Markdown ชนิด json เพียงกล่องเดียว ห้ามมีข้อความนอกกล่องโค้ด และห้ามใส่คำอธิบายหรือคอมเมนต์ใน JSON',
    `${fence}json\n${JSON.stringify(examplePayload(year, semester), null, 2)}\n${fence}`,
  ].join('\n')
}

export function parseParadeImportJson(text, year, semester) {
  const value = text.trim()
  if (!value) throw new Error('วางกล่องโค้ด JSON จาก AI ก่อนตรวจ')
  const fenced = value.match(/^```(?:json)?[ \t]*\r?\n([\s\S]+?)\s*```$/i)
  let parsed
  try {
    parsed = JSON.parse(fenced ? fenced[1] : value)
  } catch {
    throw new Error('อ่าน JSON ไม่ได้ ให้วางเฉพาะกล่องโค้ด JSON หนึ่งกล่องหรือ JSON ดิบ')
  }
  if (Number(parsed?.academic_year) !== year || Number(parsed?.semester) !== semester) {
    throw new Error(`ภาคเรียนใน JSON ต้องเป็น ${semester}/${year}`)
  }
  if (!Array.isArray(parsed.rooms) || !Array.isArray(parsed.students)) {
    throw new Error('JSON ต้องมีรายการ rooms และ students ใช้ [] สำหรับส่วนที่ไม่มีข้อมูล')
  }
  if (parsed.rooms.length + parsed.students.length < 1) throw new Error('ไม่พบรายการคะแนนใน JSON')
  return { academic_year: year, semester, rooms: parsed.rooms, students: parsed.students }
}

export function mountLifeSkillParadeImport(container, { year, semester, maxScore }) {
  const panel = document.createElement('section')
  panel.className = 'space-y-5 rounded-2xl border border-gray-200 bg-white p-4 sm:p-6'
  panel.innerHTML = `
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2 class="font-semibold text-gray-900">เพิ่มคะแนนเดินสวนสนามด้วย AI</h2>
        <p class="mt-1 text-sm text-gray-600">ภาคเรียน ${semester}/${year} · เต็ม ${maxScore} คะแนน</p>
      </div>
      <button type="button" data-copy-prompt class="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-100">คัดลอกคำสั่ง AI</button>
    </div>
    <p class="text-sm text-gray-600">แนบไฟล์ Excel หลายห้องพร้อมคำสั่งใน AI ที่ใช้อยู่ แล้วนำกล่องโค้ด JSON ที่ได้มาวางด้านล่าง</p>
    <details class="rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm">
      <summary class="cursor-pointer font-medium text-gray-700">ดูคำสั่งและรูปแบบ JSON</summary>
      <textarea data-prompt readonly rows="8" aria-label="คำสั่ง AI" class="mt-2 w-full rounded-lg border border-gray-200 bg-white p-3 text-sm"></textarea>
    </details>
    <label class="block text-sm font-medium text-gray-800">
      วาง JSON คะแนน
      <textarea data-payload rows="8" spellcheck="false" class="mt-2 w-full rounded-xl border border-gray-300 p-3 font-mono text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200" placeholder="วางกล่องโค้ด JSON ที่ AI ส่งกลับมา"></textarea>
    </label>
    <label class="flex items-start gap-2 rounded-xl border border-gray-200 p-3 text-sm text-gray-700">
      <input data-overwrite type="checkbox" class="mt-0.5 h-4 w-4 rounded border-gray-300 accent-indigo-600" />
      <span>เขียนทับคะแนนเดิมที่ต่างจาก JSON <span class="mt-1 block text-xs text-gray-500">ถ้าไม่เลือก ระบบจะเติมเฉพาะคนที่ยังไม่มีคะแนน</span></span>
    </label>
    <div class="flex flex-wrap gap-2">
      <button type="button" data-preview class="rounded-xl border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-50 disabled:opacity-50">ตรวจตัวอย่างคะแนน</button>
      <button type="button" data-save disabled class="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50">บันทึกคะแนน</button>
    </div>
    <p data-status role="status" aria-live="polite" class="text-sm text-gray-700"></p>
    <div data-results></div>`
  container.replaceChildren(panel)

  const prompt = panel.querySelector('[data-prompt]')
  const payloadInput = panel.querySelector('[data-payload]')
  const overwrite = panel.querySelector('[data-overwrite]')
  const previewButton = panel.querySelector('[data-preview]')
  const saveButton = panel.querySelector('[data-save]')
  const results = panel.querySelector('[data-results]')
  const status = panel.querySelector('[data-status]')
  prompt.value = buildParadeImportPrompt(year, semester, maxScore)

  let pending = null
  const invalidate = () => {
    pending = null
    saveButton.disabled = true
    status.textContent = ''
    results.replaceChildren()
  }
  payloadInput.addEventListener('input', invalidate)
  overwrite.addEventListener('change', invalidate)

  panel.querySelector('[data-copy-prompt]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(prompt.value)
      status.textContent = 'คัดลอกคำสั่งแล้ว'
    } catch {
      prompt.closest('details').open = true
      prompt.select()
      status.textContent = 'คัดลอกข้อความที่เลือกแล้วนำไปใช้กับ AI ได้เลย'
    }
  })

  const setBusy = busy => {
    payloadInput.disabled = busy
    overwrite.disabled = busy
    previewButton.disabled = busy
    saveButton.disabled = busy || !pending
  }

  const renderPreview = data => {
    const summary = `${data.added} คนเติมใหม่ · ${data.replaced} คนเขียนทับ · ${data.unchanged} คนคะแนนเท่าเดิม · ${data.skipped} คนเก็บค่าเดิม`
    const visibleRows = data.errors ? data.rows.filter(row => row.problem) : data.rows
    results.innerHTML = `
      <p class="mb-3 text-sm font-medium text-gray-800">${data.errors ? `มี ${data.errors} รายการที่ต้องแก้ก่อนบันทึก` : _htmlEsc(summary)}</p>
      <div class="max-h-96 overflow-auto rounded-xl border border-gray-200">
        <table class="w-full text-left text-sm">
          <thead class="sticky top-0 bg-gray-50 text-gray-700"><tr>
            <th class="px-3 py-2 font-medium">รายการ / ห้องที่จับคู่</th>
            <th class="px-3 py-2 font-medium whitespace-nowrap">คะแนนเดิม</th>
            <th class="px-3 py-2 font-medium whitespace-nowrap">จาก JSON</th>
            <th class="px-3 py-2 font-medium">ผลตรวจ</th>
          </tr></thead>
          <tbody class="divide-y divide-gray-100">${visibleRows.map(row => {
            const before = row.old_min == null ? '—' : row.old_min === row.old_max ? row.old_min : `${row.old_min}–${row.old_max}`
            const actions = [row.added && `เติม ${row.added}`, row.replaced && `เขียนทับ ${row.replaced}`,
              row.unchanged && `เท่าเดิม ${row.unchanged}`, row.skipped && `เก็บเดิม ${row.skipped}`].filter(Boolean).join(' · ')
            return `<tr>
              <td class="px-3 py-2">${_htmlEsc(row.label || 'ไม่มีชื่อห้องหรือรหัส')}${row.room && row.room !== row.label ? `<span class="block text-xs text-gray-500">${_htmlEsc(row.room)}</span>` : ''}</td>
              <td class="px-3 py-2 whitespace-nowrap">${_htmlEsc(before)}</td>
              <td class="px-3 py-2 whitespace-nowrap font-medium">${_htmlEsc(row.score ?? '—')}</td>
              <td class="px-3 py-2 ${row.problem ? 'text-red-700' : 'text-gray-700'}">${_htmlEsc(row.problem || `${row.matched} คน · ${actions}`)}</td>
            </tr>`
          }).join('')}</tbody>
        </table>
      </div>`
  }

  previewButton.addEventListener('click', async () => {
    invalidate()
    try {
      const payload = parseParadeImportJson(payloadInput.value, year, semester)
      const replace = overwrite.checked
      setBusy(true)
      status.textContent = 'กำลังจับคู่ห้องและตรวจคะแนน…'
      const { data, error } = await supabase.rpc('import_life_skill_parade', { p_payload: payload, p_overwrite: replace })
      if (error) throw error
      renderPreview(data)
      if (!data.errors && data.added + data.replaced > 0) pending = { payload, replace, version: data.preview }
      status.textContent = data.errors ? 'ยังไม่สามารถบันทึกได้' : pending ? 'ตรวจแล้ว พร้อมบันทึกคะแนน' : 'ไม่มีคะแนนที่ต้องบันทึก'
    } catch (error) {
      status.textContent = getFriendlyErrorMessage(error)
    } finally {
      setBusy(false)
    }
  })

  saveButton.addEventListener('click', async () => {
    if (!pending) return
    const { payload, replace, version } = pending
    setBusy(true)
    status.textContent = 'กำลังบันทึกคะแนน…'
    try {
      const { data, error } = await supabase.rpc('import_life_skill_parade', {
        p_payload: payload, p_overwrite: replace, p_expected_preview: version,
      })
      if (error) throw error
      status.textContent = `บันทึกคะแนนเดินสวนสนามแล้ว ${data.saved} คน`
    } catch (error) {
      status.textContent = `บันทึกไม่สำเร็จ ${getFriendlyErrorMessage(error)}`
    } finally {
      pending = null
      setBusy(false)
    }
  })
}
