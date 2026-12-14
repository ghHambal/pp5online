import { supabase } from './supabase.js'
import { assertScanMethodEnabled, scanMethodKeyForPurpose } from './scan-methods.js'
import {
  getPrayerFaceEmbeddings,
  getPrayerFaceModel,
  renderPrayerFaceOverlays,
  startPrayerFaceCamera,
  stopPrayerFaceCamera,
} from './prayer-face.js'

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]))

/**
 * Shared face alternative for QR workflows whose payload identifies a student.
 * The RPC checks purpose consent and authorization against the supplied class,
 * advisor roster, council term, or sports event before comparing templates.
 * Room-leave scans can instead search all enrolled students in the current term
 * directly on the server, without downloading a roster to the scanning device.
 */
export async function openStudentFaceScan({
  purpose,
  contextKind,
  contextKey = '',
  students = [],
  onMatch,
  onClose,
  closeAfterMatch = false,
  title = 'สแกนใบหน้าเพื่อระบุนักเรียน',
}) {
  const scanMethodKey = scanMethodKeyForPurpose(purpose)
  if (scanMethodKey) await assertScanMethodEnabled(scanMethodKey, 'face')
  const schoolWideRoomLeave = purpose === 'room_leave' && contextKind === 'school_wide'
  const candidateStudentIds = [...new Set(students.map(student => Number(student?.id)).filter(Number.isInteger))]
  if (!candidateStudentIds.length && !schoolWideRoomLeave) throw new Error('ไม่มีรายชื่อนักเรียนที่ใช้สแกนในงานนี้')
  if (candidateStudentIds.length > 500) throw new Error('รายชื่อเกินขีดจำกัดการสแกน กรุณาแบ่งกลุ่มรายชื่อ')
  if (typeof onMatch !== 'function') throw new Error('ไม่พบขั้นตอนดำเนินการหลังจับคู่')

  const overlay = document.createElement('div')
  overlay.className = 'fixed inset-0 z-[11000] flex flex-col bg-slate-950 text-white'
  const scopeDescription = schoolWideRoomLeave
    ? 'ค้นหาอัตโนมัติทั้งโรงเรียน · เฉพาะนักเรียนที่ลงทะเบียนใบหน้าและยินยอมในภาคเรียนปัจจุบัน'
    : `สแกนจากรายชื่อ ${candidateStudentIds.length} คนที่อยู่ในขอบเขตงานนี้`
  overlay.innerHTML = `<header class="flex items-center gap-3 border-b border-white/10 px-4 py-3"><div class="min-w-0 flex-1"><h2 class="truncate text-base font-extrabold">${esc(title)}</h2><p class="text-xs text-slate-400">${esc(scopeDescription)}</p></div><button type="button" data-close class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-2xl" aria-label="ปิด">×</button></header>
    <main class="mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col gap-3 overflow-y-auto p-3 sm:p-5"><div class="relative min-h-0 flex-1 overflow-hidden rounded-2xl bg-black"><video data-video autoplay playsinline muted class="absolute inset-0 h-full w-full object-cover"></video><div data-overlays class="pointer-events-none absolute inset-0"></div><div class="pointer-events-none absolute inset-x-3 bottom-3 rounded-xl bg-black/70 px-3 py-2 text-center text-xs" data-status role="status" aria-live="polite">กำลังเตรียมกล้องและโมเดลใบหน้า…</div></div><section class="max-h-40 shrink-0 overflow-y-auto rounded-xl bg-white/5 p-2" aria-label="ผลการจับคู่"><div data-results class="space-y-2"><p class="py-3 text-center text-xs text-slate-400">ยังไม่พบผลการจับคู่</p></div></section></main>`
  document.body.append(overlay)
  const video = overlay.querySelector('[data-video]')
  const status = overlay.querySelector('[data-status]')
  const results = overlay.querySelector('[data-results]')
  let stream = null
  let closed = false
  let busy = false
  let model = null
  let scanTimer = null
  const seenAt = new Map()
  // Keep only camera-derived descriptors for faces that are still in frame. This
  // avoids asking Supabase to identify the same stationary face every scan tick.
  const liveFaceMatches = []
  const cosine = (left, right) => {
    let dot = 0, leftNorm = 0, rightNorm = 0
    for (let i = 0; i < Math.min(left.length, right.length); i++) {
      const a = Number(left[i]), b = Number(right[i])
      dot += a * b; leftNorm += a * a; rightNorm += b * b
    }
    return leftNorm && rightNorm ? dot / Math.sqrt(leftNorm * rightNorm) : 0
  }
  const close = () => {
    if (closed) return
    closed = true
    if (scanTimer) clearTimeout(scanTimer)
    liveFaceMatches.length = 0
    seenAt.clear()
    stopPrayerFaceCamera(video, stream)
    stream = null
    overlay.remove()
    onClose?.()
  }
  overlay.querySelector('[data-close]').addEventListener('click', close)
  overlay.addEventListener('keydown', event => { if (event.key === 'Escape') close() })

  const addResult = (student, similarity, message = '') => {
    const empty = results.querySelector('p')
    empty?.remove()
    const row = document.createElement('article')
    row.className = 'flex items-center gap-3 rounded-lg border border-emerald-400/40 bg-emerald-950/60 p-2.5'
    row.innerHTML = `${student.image_url ? `<img src="${esc(student.image_url)}" alt="" class="h-12 w-10 rounded-lg object-cover">` : '<div class="grid h-12 w-10 place-items-center rounded-lg bg-emerald-900">👤</div>'}<div class="min-w-0 flex-1"><p class="truncate text-sm font-bold">${esc(student.full_name)}</p><p class="text-xs text-emerald-200">${esc(student.student_code)} · ${Math.round(Number(similarity) * 100)}%</p>${message ? `<p class="text-[10px] text-emerald-100">${esc(message)}</p>` : ''}</div><span class="text-lg text-emerald-300">✓</span>`
    results.prepend(row)
    while (results.children.length > 5) results.lastElementChild.remove()
  }

  const step = async () => {
    if (closed) return
    if (busy) { scanTimer = setTimeout(step, 350); return }
    busy = true
    try {
      const faces = await getPrayerFaceEmbeddings(model, video)
      if (closed) return
      if (!faces.length) {
        liveFaceMatches.length = 0
        status.textContent = 'จัดใบหน้าให้อยู่ในกรอบและมองกล้อง'
      }
      const matchesThisFrame = []
      const fresh = []
      const frameResults = new Map()
      faces.forEach((face, index) => {
        const cached = liveFaceMatches.find(item => cosine(face.embedding, item.embedding) >= 0.94)
        if (cached) { frameResults.set(index, cached.result); matchesThisFrame.push(cached) }
        else fresh.push({ face, index })
      })
      if (fresh.length) {
        const { data: resultsForFrame, error } = schoolWideRoomLeave
          ? await supabase.rpc('prayer_face_match_room_leave_scan_batch', {
              p_embeddings: fresh.map(item => item.face.embedding),
              p_academic_year: Number(String(contextKey).split('|')[0]),
              p_semester: Number(String(contextKey).split('|')[1]),
            })
          : await supabase.rpc('prayer_face_match_scan_roster_batch', {
              p_embeddings: fresh.map(item => item.face.embedding),
              p_purpose: purpose,
              p_context_kind: contextKind,
              p_context_key: String(contextKey ?? ''),
              p_candidate_student_ids: candidateStudentIds,
            })
        if (error) throw error
        for (const result of resultsForFrame || []) {
          const item = fresh[Number(result.face_index)]
          if (!item) continue
          frameResults.set(item.index, result)
          if (result?.matched && result.student) matchesThisFrame.push({ embedding: [...item.face.embedding], result })
        }
      }
      for (let index = 0; index < faces.length; index++) {
        const face = faces[index]
        const data = frameResults.get(index)
        if (closed) return
        if (!data?.matched || !data.student) {
          status.textContent = data?.reason === 'ambiguous'
            ? 'จับคู่ได้ไม่ชัด ลองยืนให้ห่างจากคนอื่น'
            : data?.reason === 'no_consented_candidate'
              ? 'ไม่มีแม่แบบใบหน้าที่ได้รับความยินยอมสำหรับงานนี้'
              : 'ยังจับคู่ไม่ได้ · ลองหันหน้าตรงและเพิ่มแสง'
          continue
        }
        const student = students.find(item => Number(item.id) === Number(data.student.id)) ?? data.student
        const lastSeen = seenAt.get(student.id) || 0
        if (Date.now() - lastSeen < 4500) continue
        seenAt.set(student.id, Date.now())
        status.textContent = `พบ ${student.full_name} · ส่งต่อไปยังรายการนี้แล้ว`
        addResult({ ...data.student, ...student }, data.similarity)
        await onMatch({ ...data.student, ...student }, Number(data.similarity))
        if (closeAfterMatch) { close(); return }
      }
      liveFaceMatches.splice(0, liveFaceMatches.length, ...matchesThisFrame)
      renderPrayerFaceOverlays(overlay.querySelector('[data-overlays]'), faces, video)
      if (!closed) scanTimer = setTimeout(step, 250)
    } catch (error) {
      if (!closed) {
        status.textContent = error.message || 'อ่านใบหน้าไม่สำเร็จ'
        scanTimer = setTimeout(step, 1200)
      }
    } finally { busy = false }
  }

  try {
    model = await getPrayerFaceModel({ onProgress: text => { if (!closed) status.textContent = text } })
    if (closed) return
    stream = await startPrayerFaceCamera(video)
    if (closed) { stopPrayerFaceCamera(video, stream); stream = null; return }
    status.textContent = 'กล้องพร้อม · จัดใบหน้าให้อยู่ในกรอบ · QR และกรอกรหัสยังใช้ได้'
    step()
  } catch (error) {
    if (!closed) {
      status.textContent = error.message || 'เปิดกล้องหรือเตรียมโมเดลไม่สำเร็จ'
      const retry = document.createElement('button')
      retry.type = 'button'; retry.className = 'mx-auto rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold'; retry.textContent = 'ลองเปิดกล้องอีกครั้ง'
      retry.addEventListener('click', async () => {
        retry.disabled = true
        try { stream = await startPrayerFaceCamera(video); status.textContent = 'กล้องพร้อม · จัดใบหน้าให้อยู่ในกรอบ'; step() }
        catch (cameraError) { status.textContent = cameraError.message || 'เปิดกล้องไม่สำเร็จ'; retry.disabled = false }
      })
      status.insertAdjacentElement('afterend', retry)
    }
  }
}
