import { getMyClasses, getPendingStudentRoomLeaveRequests } from './api.js'
import { supabase } from './supabase.js'

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]))

let activeProfileId = null
let requestChannel = null
let refreshQueue = null

export async function initTeacherRoomLeaveQueue(teacher) {
  if (!teacher?.id || !teacher?.profile_id || activeProfileId === teacher.profile_id) return
  if (requestChannel) await supabase.removeChannel(requestChannel)
  activeProfileId = teacher.profile_id

  const classes = await getMyClasses(teacher.id).catch(() => [])
  const classById = new Map((classes ?? []).map(row => [Number(row.id), row]))
  const classIds = [...classById.keys()]
  if (!classIds.length) return

  const renderQueue = async (shouldOpen = false) => {
    const requests = await getPendingStudentRoomLeaveRequests(classIds).catch(() => [])
    let modal = document.getElementById('teacher-room-leave-queue-modal')
    if (!requests.length) {
      modal?.remove()
      return
    }
    if (!modal && !shouldOpen) return
    if (!modal) {
      modal = document.createElement('div')
      modal.id = 'teacher-room-leave-queue-modal'
      modal.className = 'fixed inset-0 z-[75] flex items-center justify-center bg-black/50 p-4'
      document.body.append(modal)
    }
    const rows = requests.map((request, index) => {
      const cls = classById.get(Number(request.class_id)) ?? request.classes ?? {}
      const student = request.students ?? {}
      const subject = cls.master_subjects?.subject_name ?? request.classes?.master_subjects?.subject_name ?? ''
      const time = new Date(request.created_at).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
      return `<article class="rounded-2xl border border-gray-200 p-3">
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0"><p class="text-[10px] font-bold text-indigo-600">คิวที่ ${index + 1} · ส่ง ${time} น.</p>
            <p class="mt-1 truncate text-sm font-bold text-gray-800">${esc(student.full_name || 'นักเรียน')}</p>
            <p class="mt-0.5 text-xs text-gray-500">${esc(cls.class_name ?? request.classes?.class_name ?? 'ห้องเรียน')}${subject ? ` · ${esc(subject)}` : ''}</p>
          </div>
          <button type="button" data-review-room-leave="${esc(request.id)}" class="shrink-0 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white hover:bg-indigo-700">พิจารณา</button>
        </div>
      </article>`
    }).join('')
    modal.innerHTML = `<section class="max-h-[85dvh] w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
      <header class="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <div><h3 class="font-bold text-gray-800">🚪 คำขอออกจากห้อง</h3><p class="mt-1 text-xs text-gray-500">${requests.length} คำขอ · เรียงตามเวลาที่ส่ง</p></div>
        <button type="button" data-close-queue class="rounded-full px-3 py-2 text-2xl leading-none text-gray-400">×</button>
      </header>
      <div class="max-h-[68dvh] space-y-2 overflow-y-auto p-4">${rows}</div>
      <footer class="border-t border-gray-100 px-4 py-3"><p class="text-center text-[11px] text-gray-400">คำขอจองโควต้าไว้แล้ว อนุมัติตามลำดับคิว</p></footer>
    </section>`
    modal.querySelector('[data-close-queue]')?.addEventListener('click', () => modal.remove())
    modal.querySelectorAll('[data-review-room-leave]').forEach(button => button.addEventListener('click', async () => {
      const request = requests.find(row => row.id === button.dataset.reviewRoomLeave)
      if (!request) return
      const cls = classById.get(Number(request.class_id))
      if (!cls) return
      button.disabled = true
      try {
        const { openQueuedStudentRoomLeaveRequest } = await import('./teacher-views-attendance.js')
        await openQueuedStudentRoomLeaveRequest(teacher, cls, request, () => renderQueue(true))
      } catch (error) {
        button.disabled = false
        window.showToast?.(error?.message || 'เปิดคำขอไม่สำเร็จ', 'error')
      }
    }))
  }

  refreshQueue = renderQueue
  await renderQueue(true)
  requestChannel = supabase.channel(`teacher-room-leave-requests-${teacher.profile_id}`)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'student_room_leave_requests' }, payload => {
      if (classById.has(Number(payload.new?.class_id))) renderQueue(true)
    })
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'student_room_leave_requests' }, () => renderQueue(false))
    .subscribe()
}
