import { getSystemConfig, updateSystemConfig } from './api.js'
import { showToast, getFriendlyErrorMessage } from './ui.js'
import { VOCATIONAL_MORAL_GROUPS, vocationalMoralVisible } from './vocational-moral.js'

export async function renderAdminVocationalScores() {
  const content = document.getElementById('main-content')
  document.getElementById('page-title').textContent = 'จัดการคะแนน ปวช.'
  for (const link of document.querySelectorAll('[data-nav]')) {
    const active = link.dataset.nav === 'vocational-scores'
    link.classList.toggle('bg-indigo-800', active)
    link.classList.toggle('text-white', active)
    link.classList.toggle('text-indigo-200', !active)
  }

  const page = document.createElement('section')
  page.className = 'mx-auto max-w-3xl space-y-5'
  page.innerHTML = '<p role="status" class="text-sm text-gray-500">กำลังโหลดการตั้งค่า…</p>'
  content.replaceChildren(page)

  try {
    const config = await getSystemConfig()
    page.innerHTML = `
      <div class="space-y-1">
        <h2 class="text-xl font-bold text-gray-900">คะแนนคุณธรรมในหน้าบันทึกคะแนน</h2>
        <p class="text-sm text-gray-600">เลือกกลุ่มวิชาที่ต้องการแสดงคะแนนความสะอาดและคะแนนละหมาดให้ครูผู้สอนเห็น</p>
      </div>
      <div class="divide-y divide-gray-100 rounded-2xl border border-gray-200 bg-white">
        ${Object.entries(VOCATIONAL_MORAL_GROUPS).map(([group, settings]) => `
          <label class="flex cursor-pointer items-center justify-between gap-5 p-4 sm:p-5">
            <span>
              <span class="block font-semibold text-gray-900">${settings.label}</span>
              <span class="mt-1 block text-sm text-gray-600">${group === 'ACDMVOC'
                ? 'รวมคะแนนรายวิชาตามคะแนนเต็มที่ตั้งไว้ · ความสะอาด 15 · ละหมาด 5'
                : 'แสดงคะแนนจากระบบกลางเพื่อประกอบการพิจารณา โดยใช้เกณฑ์ตัดเกรดเดิม'}</span>
            </span>
            <span class="flex shrink-0 items-center gap-2 text-sm font-medium text-gray-700">
              <input type="checkbox" role="switch" class="h-5 w-5 accent-indigo-600" data-group="${group}"
                aria-label="แสดงคะแนนคุณธรรม ${settings.label}" ${vocationalMoralVisible(config, group) ? 'checked' : ''}>
              <span data-status>${vocationalMoralVisible(config, group) ? 'แสดง' : 'ซ่อน'}</span>
            </span>
          </label>`).join('')}
      </div>
      <p class="text-sm text-gray-600">สวิตช์มีผลกับการแสดงคอลัมน์ในหน้าบันทึกคะแนน เกณฑ์คำนวณผลการเรียนของแต่ละกลุ่มใช้ตามเดิมเมื่อซ่อนคอลัมน์</p>`

    page.querySelectorAll('[data-group]').forEach(toggle => {
      toggle.addEventListener('change', async () => {
        const enabled = toggle.checked
        const group = VOCATIONAL_MORAL_GROUPS[toggle.dataset.group]
        const status = toggle.nextElementSibling
        toggle.disabled = true
        status.textContent = 'กำลังบันทึก'
        try {
          await updateSystemConfig(group.key, String(enabled))
          showToast('บันทึกการแสดงคะแนนคุณธรรมแล้ว', 'success')
        } catch (error) {
          toggle.checked = !enabled
          showToast(getFriendlyErrorMessage(error), 'error')
        } finally {
          status.textContent = toggle.checked ? 'แสดง' : 'ซ่อน'
          toggle.disabled = false
        }
      })
    })
  } catch (error) {
    page.querySelector('[role="status"]').textContent = getFriendlyErrorMessage(error)
  }
}
