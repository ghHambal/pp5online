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

export function mountLifeSkillZeroWasteCheck(container) {
  const panel = document.createElement('section')
  panel.className = 'mt-4 max-w-2xl rounded-2xl border border-gray-200 bg-white p-5 sm:p-6'
  panel.innerHTML = `
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2 class="font-semibold text-gray-900">เชื่อมต่อ ZeroWaste</h2>
        <p class="mt-1 text-sm text-gray-600">ตรวจ API รายนักเรียนและรายห้องโดยใช้โทเคนที่เก็บใน Supabase</p>
      </div>
      <button type="button" class="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-100 disabled:opacity-60">ตรวจการเชื่อมต่อ</button>
    </div>
    <p role="status" class="mt-3 text-sm text-gray-700"></p>
    <div data-zerowaste-checks class="space-y-2"></div>`
  container.append(panel)

  const button = panel.querySelector('button')
  const status = panel.querySelector('[role="status"]')
  const results = panel.querySelector('[data-zerowaste-checks]')
  button.addEventListener('click', async () => {
    button.disabled = true
    status.textContent = 'กำลังตรวจการเชื่อมต่อ…'
    results.replaceChildren()
    try {
      const { data, error } = await supabase.functions.invoke('zerowaste-life-skill', { body: {} })
      if (error) {
        const http = error.context?.status
        if (http === 404) throw new Error('ระบบตรวจ ZeroWaste ยังไม่ได้เผยแพร่')
        const detail = await error.context?.json?.().catch(() => null)
        throw new Error(detail?.error || 'เรียกตัวตรวจ ZeroWaste ไม่สำเร็จ กรุณาลองใหม่')
      }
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
      button.disabled = false
    }
  })
}
