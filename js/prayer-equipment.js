import { supabase } from './supabase.js'
import { showDangerConfirm } from './ui.js'
import QRCode from 'qrcode'

const BUCKET_DEVICE = 'prayer-equipment-photos'
const BUCKET_PROOF = 'prayer-equipment-return-proofs'
const KIT_ITEMS = ['เครื่องสแกน 1 เครื่อง', 'อะแด็ปเตอร์ Type-C 1 ตัว', 'อะแด็ปเตอร์ Lightning 1 ตัว']
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]))
const fmtDate = value => value ? new Intl.DateTimeFormat('th-TH', { dateStyle:'medium', timeStyle:'short' }).format(new Date(value)) : '—'
const call = async (name, args = {}) => {
  const { data, error } = await supabase.rpc(name, args)
  if (error) throw error
  return data
}
const toast = (message, tone = 'info') => {
  const colors = { info:'bg-slate-900', success:'bg-emerald-700', error:'bg-rose-700', warning:'bg-amber-700' }
  const el = document.createElement('div')
  el.className = `fixed left-1/2 top-4 z-[300] -translate-x-1/2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-xl ${colors[tone] || colors.info}`
  el.textContent = message
  document.body.append(el)
  setTimeout(() => el.remove(), 3200)
}

async function signedUrl(bucket, path) {
  if (!path) return ''
  const { data, error } = await supabase.storage.from(bucket).createSignedUrl(path, 60 * 30)
  if (error) return ''
  return data?.signedUrl || ''
}

async function compressImage(file, maxSide = 1500, quality = 0.78) {
  if (!file?.type?.startsWith('image/')) throw new Error('กรุณาเลือกรูปภาพ')
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(bitmap.width * scale))
  canvas.height = Math.max(1, Math.round(bitmap.height * scale))
  canvas.getContext('2d', { alpha:false }).drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close?.()
  return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('บีบอัดรูปไม่สำเร็จ')), 'image/jpeg', quality))
}

function photoCard(url, alt, className = 'h-28 w-full') {
  return url
    ? `<img src="${esc(url)}" alt="${esc(alt)}" class="${className} rounded-xl border border-slate-200 bg-slate-50 object-cover" loading="lazy">`
    : `<div class="${className} flex items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-3xl text-slate-300" aria-label="ไม่มีรูป">📦</div>`
}

function setRoot(root, html) {
  if (root) root.innerHTML = html
}

export async function renderStudentPrayerEquipment(student) {
  window._cleanupPrayerEquipmentQr?.()
  const root = document.getElementById('stu-content') || document.getElementById('main-content')
  if (!root) return
  setRoot(root, '<div class="mx-auto max-w-xl py-14 text-center text-slate-400">กำลังตรวจสอบสิทธิ์…</div>')
  try {
    if (!student?.can_scan_prayer) throw new Error('หน้านี้เปิดได้เฉพาะนักเรียนที่ได้รับสิทธิ์สแกนละหมาด')
    const access = await call('prayer_equipment_access')
    if (!access?.can_borrow) throw new Error('ไม่พบสิทธิ์เบิกอุปกรณ์ในบัญชีนี้')
    const params = new URLSearchParams(location.search)
    const token = params.get('prayer_equipment')
    const handoffToken = params.get('prayer_handoff')
    const [loans, target, handoff] = await Promise.all([
      call('prayer_equipment_my_loans'),
      token ? call('prayer_equipment_get_for_student', { p_qr_token: token }).catch(error => ({ error: error.message })) : null,
      handoffToken ? call('prayer_equipment_get_handoff', { p_token: handoffToken }).catch(error => ({ error: error.message })) : null,
    ])
    const active = loans || []
    const devicePhoto = (target?.photo_path || handoff?.photo_path) ? await signedUrl(BUCKET_DEVICE, target?.photo_path || handoff.photo_path) : ''
    const activePhotoUrls = await Promise.all(active.map(loan => signedUrl(BUCKET_DEVICE, loan.photo_path)))
    const targetError = target?.error
    setRoot(root, `
      <div class="mx-auto max-w-xl space-y-4 px-4 py-4 pb-8">
        <button id="pe-student-back" class="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-emerald-700">← กลับหน้าโปรไฟล์</button>
        <header class="rounded-3xl bg-gradient-to-br from-emerald-700 to-teal-600 p-5 text-white shadow-lg">
          <p class="text-xs font-semibold uppercase tracking-[.16em] text-emerald-100">Prayer scanner kit</p>
          <h1 class="mt-1 text-2xl font-extrabold">ยืมคืนเครื่องสแกนละหมาด</h1>
          <p class="mt-2 text-sm text-emerald-50">สแกน QR บนเครื่อง แล้วยืนยันรายการอุปกรณ์ก่อนรับไปใช้</p>
        </header>
        ${active.length ? active.map((loan, index) => `
          <article class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div class="flex gap-4">${photoCard(activePhotoUrls[index], loan.label, 'h-24 w-28 shrink-0')}
              <div class="min-w-0 flex-1"><h2 class="font-bold text-slate-900">${esc(loan.label)}</h2>
                <p class="mt-1 text-xs text-slate-500">ยืมเมื่อ ${fmtDate(loan.borrowed_at)}</p>
                <span class="mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${loan.status === 'return_pending' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">${loan.status === 'return_pending' ? 'รอตรวจรับคืน' : 'กำลังยืม'}</span>
              </div>
            </div>
            ${loan.status === 'borrowed' ? `<button data-handoff-loan="${loan.loan_id}" class="mt-4 w-full rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800 hover:bg-emerald-100">สร้าง QR ส่งต่อเครื่องให้นักเรียนคนถัดไป</button>
              <label class="mt-4 block text-sm font-semibold text-slate-700">ถ่ายรูปหลักฐานอุปกรณ์ทั้งชุด</label>
              <p class="mb-2 text-xs text-slate-500">จัดวางเครื่องและอะแด็ปเตอร์ทั้งสองชิ้นให้เห็นครบในภาพเดียว ระบบจะบีบอัดรูปและลบหลัง 14 วัน</p>
              <input id="pe-return-photo-${loan.loan_id}" type="file" accept="image/*" capture="environment" class="block w-full text-sm text-slate-600 file:mr-3 file:rounded-xl file:border-0 file:bg-emerald-50 file:px-4 file:py-2 file:font-bold file:text-emerald-800">
              <button data-return-loan="${loan.loan_id}" class="mt-3 w-full rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-800">ส่งหลักฐานเพื่อคืนอุปกรณ์</button>` : '<p class="mt-3 text-sm text-amber-800">ส่งหลักฐานแล้ว รอผู้ดูแลตรวจอุปกรณ์ก่อนปิดรายการ</p>'}
          </article>`).join('') : ''}
        ${!active.length ? `<section class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          ${handoff && !handoff.error ? `<div class="flex items-center justify-between gap-3"><div><h2 class="font-bold text-slate-900">รับช่วงต่อเครื่องสแกน</h2><p class="mt-1 text-xs text-slate-500">${esc(handoff.label)} · จาก ${esc(handoff.from_student_name)} (${esc(handoff.from_student_code)})</p></div><span class="text-3xl">📦</span></div>
            <div class="mt-4 grid grid-cols-[112px_1fr] gap-4">${photoCard(devicePhoto, handoff.label, 'h-28 w-28')}<div><p class="text-sm font-semibold text-slate-700">ในชุดประกอบด้วย</p><ul class="mt-2 space-y-1 text-sm text-slate-600">${KIT_ITEMS.map(item => `<li>✓ ${item}</li>`).join('')}</ul></div></div>
            <p class="mt-3 text-xs text-slate-500">QR นี้ใช้ได้ถึง ${fmtDate(handoff.expires_at)} และรับช่วงต่อได้ครั้งเดียว</p>
            <label class="mt-3 flex gap-2 text-sm text-slate-700"><input id="pe-confirm-kit" type="checkbox" class="mt-0.5 accent-emerald-700"><span>ยืนยันว่าได้รับอุปกรณ์ครบทั้ง 3 รายการ</span></label>
            <button id="pe-handoff-accept" class="mt-3 w-full rounded-xl bg-emerald-700 px-4 py-3 font-bold text-white hover:bg-emerald-800">ยืนยันรับช่วงต่อ</button>`
          : handoff?.error ? `<div class="rounded-xl bg-rose-50 p-3 text-sm text-rose-800">${esc(handoff.error)}</div><button id="pe-clear-handoff" class="mt-3 rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700">กลับไปสแกน QR</button>`
          : `<div class="flex items-center justify-between gap-3"><div><h2 class="font-bold text-slate-900">${target && !targetError ? 'ยืนยันยืมอุปกรณ์' : 'สแกน QR ประจำเครื่อง'}</h2><p class="mt-1 text-xs text-slate-500">${target?.label ? `รหัสชุด ${esc(target.label)}` : 'สแกน QR บนเครื่อง หรือ QR ส่งต่อจากผู้ยืมคนก่อน'}</p></div><span class="text-3xl">📷</span></div>
          ${target && !targetError ? `<div class="mt-4 grid grid-cols-[112px_1fr] gap-4">${photoCard(devicePhoto, target.label, 'h-28 w-28')}
            <div><p class="text-sm font-semibold text-slate-700">ในชุดประกอบด้วย</p><ul class="mt-2 space-y-1 text-sm text-slate-600">${KIT_ITEMS.map(item => `<li>✓ ${item}</li>`).join('')}</ul></div></div>
            <p class="mt-3 rounded-xl ${target.is_active && target.is_available ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'} px-3 py-2 text-sm font-semibold">${!target.is_active ? 'เครื่องนี้ปิดใช้งาน' : target.is_available ? 'พร้อมให้ยืม' : 'เครื่องนี้มีผู้ยืมอยู่แล้ว'}</p>
            ${target.is_active && target.is_available && !active.length ? `<label class="mt-3 flex gap-2 text-sm text-slate-700"><input id="pe-confirm-kit" type="checkbox" class="mt-0.5 accent-emerald-700"><span>ยืนยันว่าได้รับอุปกรณ์ครบทั้ง 3 รายการ</span></label><button id="pe-borrow-confirm" class="mt-3 w-full rounded-xl bg-emerald-700 px-4 py-3 font-bold text-white hover:bg-emerald-800">ยืนยันการยืม</button>` : ''}`
            : `<div class="mt-4"><div id="pe-reader" class="overflow-hidden rounded-xl bg-slate-950"></div>
              <button id="pe-start-scan" class="w-full rounded-xl bg-emerald-700 px-4 py-3 font-bold text-white hover:bg-emerald-800">เปิดกล้องสแกน QR</button>
              ${targetError ? `<p class="mt-2 text-sm text-rose-700">${esc(targetError)}</p>` : ''}
              <p class="mt-2 text-xs text-slate-500">อนุญาตให้ใช้กล้อง แล้วเล็งไปที่ QR บนเครื่องหรือ QR ส่งต่อ</p></div>`}`}
        </section>` : ''}
        <aside class="rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-500">รายการอุปกรณ์ในชุด: ${KIT_ITEMS.join(' · ')}. หากพบของไม่ครบ ให้แจ้งผู้ดูแลก่อนยืนยันรับเครื่อง</aside>
      </div>`)
    root.querySelector('#pe-student-back')?.addEventListener('click', () => window._stuNav?.('profile'))

    let scanner = null
    root.querySelector('#pe-start-scan')?.addEventListener('click', async event => {
      const button = event.currentTarget
      button.disabled = true; button.textContent = 'กำลังเปิดกล้อง…'
      try {
        if (!window.Html5Qrcode) {
          await new Promise((resolve, reject) => {
            const script = document.createElement('script')
            script.src = 'https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js'
            script.onload = resolve; script.onerror = () => reject(new Error('โหลดตัวอ่าน QR ไม่สำเร็จ'))
            document.head.appendChild(script)
          })
        }
        scanner = new window.Html5Qrcode('pe-reader')
        window._cleanupPrayerEquipmentQr = () => {
          const current = scanner
          scanner = null
          window._cleanupPrayerEquipmentQr = null
          if (!current) return
          try { current.stop().then(() => current.clear()).catch(() => {}) } catch {}
        }
        await scanner.start({ facingMode:'environment' }, { fps:10, qrbox:{ width:240, height:240 } }, async decoded => {
          const scanned = readQrToken(decoded)
          if (!scanned) { toast('QR นี้ไม่ใช่รหัสเครื่องสแกนละหมาด', 'warning'); return }
          window._cleanupPrayerEquipmentQr?.()
          const url = new URL(location.href)
          url.searchParams.delete('prayer_equipment'); url.searchParams.delete('prayer_handoff')
          url.searchParams.set(scanned.type === 'handoff' ? 'prayer_handoff' : 'prayer_equipment', scanned.token)
          history.replaceState({}, '', url)
          renderStudentPrayerEquipment(student)
        }, () => {})
        button.textContent = 'กำลังสแกน QR…'
      } catch (error) { button.disabled = false; button.textContent = 'เปิดกล้องสแกน QR'; toast(error.message || 'เปิดกล้องไม่สำเร็จ', 'error') }
    })
    root.querySelector('#pe-borrow-confirm')?.addEventListener('click', async event => {
      const button = event.currentTarget
      if (!root.querySelector('#pe-confirm-kit')?.checked) { toast('กรุณายืนยันว่าได้รับอุปกรณ์ครบก่อน', 'warning'); return }
      button.disabled = true; button.textContent = 'กำลังบันทึก…'
      try {
        const result = await call('prayer_equipment_borrow', { p_qr_token:target.qr_token })
        toast(`ยืม ${result.label} สำเร็จ`, 'success')
        const url = new URL(location.href); url.searchParams.delete('prayer_equipment'); history.replaceState({}, '', url)
        renderStudentPrayerEquipment(student)
      } catch (error) { button.disabled = false; button.textContent = 'ยืนยันการยืม'; toast(error.message || 'บันทึกการยืมไม่สำเร็จ', 'error') }
    })
    root.querySelector('#pe-clear-handoff')?.addEventListener('click', () => {
      const url = new URL(location.href); url.searchParams.delete('prayer_handoff'); history.replaceState({}, '', url)
      renderStudentPrayerEquipment(student)
    })
    root.querySelector('#pe-handoff-accept')?.addEventListener('click', async event => {
      const button = event.currentTarget
      if (!root.querySelector('#pe-confirm-kit')?.checked) { toast('กรุณายืนยันว่าได้รับอุปกรณ์ครบก่อน', 'warning'); return }
      button.disabled = true; button.textContent = 'กำลังรับช่วงต่อ…'
      try {
        const result = await call('prayer_equipment_accept_handoff', { p_token:handoffToken })
        toast(`รับช่วงต่อ ${result.label} สำเร็จ`, 'success')
        const url = new URL(location.href); url.searchParams.delete('prayer_handoff'); history.replaceState({}, '', url)
        renderStudentPrayerEquipment(student)
      } catch (error) { button.disabled = false; button.textContent = 'ยืนยันรับช่วงต่อ'; toast(error.message || 'รับช่วงต่อไม่สำเร็จ', 'error') }
    })
    root.querySelectorAll('[data-handoff-loan]').forEach(button => button.addEventListener('click', async event => {
      const trigger = event.currentTarget
      trigger.disabled = true; trigger.textContent = 'กำลังสร้าง QR ส่งต่อ…'
      try {
        const handoffResult = await call('prayer_equipment_create_handoff', { p_loan_id:Number(trigger.dataset.handoffLoan) })
        const handoffUrl = new URL('./student.html', location.href)
        handoffUrl.searchParams.set('prayer_handoff', handoffResult.token)
        const qr = await QRCode.toDataURL(handoffUrl.href, { width:320, margin:2, errorCorrectionLevel:'H' })
        const overlay = document.createElement('div')
        overlay.className = 'fixed inset-0 z-[390] flex items-center justify-center bg-slate-950/65 p-4'
        overlay.innerHTML = `<section role="dialog" aria-modal="true" aria-labelledby="pe-handoff-title" class="w-full max-w-sm rounded-2xl bg-white p-5 text-center shadow-2xl"><h2 id="pe-handoff-title" class="text-xl font-extrabold text-slate-900">QR สำหรับส่งต่อเครื่อง</h2><p class="mt-2 text-sm text-slate-600">ให้นักเรียนคนถัดไปเปิดหน้ารับเครื่องใน ปพ.5 แล้วสแกน QR นี้</p><img src="${qr}" alt="QR ส่งต่อเครื่องสแกน" class="mx-auto mt-4 h-64 w-64"><p class="mt-2 text-xs font-semibold text-amber-700">ใช้ได้ถึง ${fmtDate(handoffResult.expires_at)} · ใช้ได้ครั้งเดียว</p><button type="button" class="mt-4 w-full rounded-xl bg-emerald-700 px-4 py-3 font-bold text-white">ปิด</button></section>`
        let handoffPoll = null
        const close = () => { document.removeEventListener('keydown', onKey); clearInterval(handoffPoll); overlay.remove() }
        const onKey = keyEvent => { if (keyEvent.key === 'Escape') close() }
        overlay.querySelector('button').addEventListener('click', close)
        overlay.addEventListener('click', e => { if (e.target === overlay) close() })
        document.addEventListener('keydown', onKey)
        document.body.append(overlay)
        handoffPoll = setInterval(async () => {
          try {
            const currentLoans = await call('prayer_equipment_my_loans')
            if (!(currentLoans || []).some(loan => Number(loan.loan_id) === Number(trigger.dataset.handoffLoan))) {
              close()
              toast('นักเรียนคนถัดไปรับช่วงต่อแล้ว', 'success')
              renderStudentPrayerEquipment(student)
            }
          } catch { /* The QR remains usable until its expiry. */ }
        }, 4000)
      } catch (error) { toast(error.message || 'สร้าง QR ส่งต่อไม่สำเร็จ', 'error') }
      finally { trigger.disabled = false; trigger.textContent = 'สร้าง QR ส่งต่อเครื่องให้นักเรียนคนถัดไป' }
    }))
    root.querySelectorAll('[data-return-loan]').forEach(button => button.addEventListener('click', async event => {
      const loanId = event.currentTarget.dataset.returnLoan
      const input = root.querySelector(`#pe-return-photo-${loanId}`)
      const file = input?.files?.[0]
      if (!file) { toast('กรุณาถ่ายหรือเลือกรูปหลักฐานก่อนคืน', 'warning'); return }
      const btn = event.currentTarget; btn.disabled = true; btn.textContent = 'กำลังบีบอัดและส่งรูป…'
      let path = null
      try {
        const blob = await compressImage(file)
        path = `${loanId}/${crypto.randomUUID()}.jpg`
        const { error } = await supabase.storage.from(BUCKET_PROOF).upload(path, blob, { contentType:'image/jpeg', upsert:false })
        if (error) throw error
        await call('prayer_equipment_submit_return', { p_loan_id:Number(loanId), p_photo_path:path })
        toast('ส่งรูปหลักฐานแล้ว รอผู้ดูแลตรวจรับ', 'success')
        renderStudentPrayerEquipment(student)
      } catch (error) {
        if (path) await supabase.storage.from(BUCKET_PROOF).remove([path]).catch(() => {})
        btn.disabled = false; btn.textContent = 'ส่งหลักฐานเพื่อคืนอุปกรณ์'; toast(error.message || 'ส่งหลักฐานไม่สำเร็จ', 'error')
      }
    }))
  } catch (error) {
    setRoot(root, `<div class="mx-auto max-w-xl px-4 py-14 text-center"><div class="text-4xl">🔒</div><h1 class="mt-3 text-lg font-bold text-slate-800">เข้าใช้งานไม่ได้</h1><p class="mt-2 text-sm text-slate-500">${esc(error.message || 'ไม่สามารถเปิดหน้าการยืมคืนได้')}</p><button id="pe-denied-back" class="mt-5 rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700">กลับหน้าโปรไฟล์</button></div>`)
    root.querySelector('#pe-denied-back')?.addEventListener('click', () => window._stuNav?.('profile'))
  }
}

function readQrToken(value) {
  try {
    const url = new URL(value, location.origin)
    const handoff = url.searchParams.get('prayer_handoff')
    const equipment = url.searchParams.get('prayer_equipment')
    if (handoff) return { type:'handoff', token:handoff }
    if (equipment) return { type:'equipment', token:equipment }
    return null
  } catch { return '' }
}

export async function renderPrayerEquipmentAdmin(root) {
  if (!root) return
  setRoot(root, '<div class="py-12 text-center text-slate-400">กำลังโหลดรายการอุปกรณ์…</div>')
  try {
    const access = await call('prayer_equipment_access')
    if (!access?.can_manage) throw new Error('เฉพาะแอดมินหรือผู้รับผิดชอบงานสแกนละหมาดเท่านั้น')
    const [assets, history] = await Promise.all([
      call('prayer_equipment_staff_overview'),
      call('prayer_equipment_staff_history', { p_limit:150 }),
    ])
    const assetsWithUrls = await Promise.all((assets || []).map(async row => ({
      ...row,
      photo_url: await signedUrl(BUCKET_DEVICE, row.photo_path),
      proof_url: await signedUrl(BUCKET_PROOF, row.return_photo_path),
    })))
    const historyWithUrls = await Promise.all((history || []).map(async row => ({ ...row, proof_url: await signedUrl(BUCKET_PROOF, row.return_photo_path) })))
    root.innerHTML = `
      <div class="space-y-4">
        <header class="flex flex-wrap items-end justify-between gap-3"><div><h2 class="text-lg font-extrabold text-slate-900">ยืมคืนเครื่องสแกน</h2><p class="mt-1 text-sm text-slate-500">ติดตามสถานะเครื่องและตรวจหลักฐานการคืน</p></div><div class="flex flex-wrap gap-2"><button id="pe-print-all" aria-label="พิมพ์ QR Code ของอุปกรณ์ทั้งหมด จำนวน ${assetsWithUrls.length} เครื่อง" class="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4"><path stroke-linecap="round" stroke-linejoin="round" d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-4a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z"/><path stroke-linecap="round" d="M18 11h.01"/></svg>พิมพ์ QR ทุกเครื่อง <span class="rounded-full bg-white/15 px-2 py-0.5 text-xs">${assetsWithUrls.length}</span></button><button id="pe-refresh" class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500">↻ รีเฟรช</button></div></header>
        <section class="grid grid-cols-2 gap-3 sm:grid-cols-4"><div class="rounded-xl bg-white p-3 shadow-sm"><p class="text-xs text-slate-500">เครื่องทั้งหมด</p><p class="mt-1 text-xl font-extrabold">${assetsWithUrls.length}</p></div><div class="rounded-xl bg-emerald-50 p-3"><p class="text-xs text-emerald-800">ว่าง</p><p class="mt-1 text-xl font-extrabold text-emerald-800">${assetsWithUrls.filter(a => a.is_active && !a.loan_id).length}</p></div><div class="rounded-xl bg-indigo-50 p-3"><p class="text-xs text-indigo-800">กำลังยืม</p><p class="mt-1 text-xl font-extrabold text-indigo-800">${assetsWithUrls.filter(a => a.loan_status === 'borrowed').length}</p></div><div class="rounded-xl bg-amber-50 p-3"><p class="text-xs text-amber-800">รอตรวจคืน</p><p class="mt-1 text-xl font-extrabold text-amber-800">${assetsWithUrls.filter(a => a.loan_status === 'return_pending').length}</p></div></section>
        <form id="pe-new-form" class="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[1fr_1fr_auto] sm:items-end"><div><label for="pe-new-label" class="mb-1 block text-xs font-bold text-slate-600">ชื่อชุดอุปกรณ์</label><input id="pe-new-label" required maxlength="80" placeholder="เช่น เครื่องสแกน 01" class="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"></div><div><label for="pe-new-photo" class="mb-1 block text-xs font-bold text-slate-600">รูปประจำเครื่อง</label><input id="pe-new-photo" type="file" accept="image/*" class="w-full text-xs text-slate-600"></div><button class="rounded-xl bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-800">เพิ่มอุปกรณ์</button></form>
        <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">${assetsWithUrls.map(asset => {
          const busy = !!asset.loan_id
          const status = asset.loan_status === 'return_pending' ? 'รอตรวจรับคืน' : asset.loan_status === 'borrowed' ? 'กำลังยืม' : asset.is_active ? 'ว่าง' : 'ปิดใช้งาน'
          const badge = asset.loan_status === 'return_pending' ? 'bg-amber-100 text-amber-800' : busy ? 'bg-indigo-100 text-indigo-800' : 'bg-emerald-100 text-emerald-800'
          return `<article class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div class="relative">${photoCard(asset.photo_url, asset.label, 'h-44 w-full rounded-none border-0')}${busy ? `<div class="absolute inset-0 flex items-end bg-gradient-to-t from-slate-950/80 via-transparent to-transparent p-3"><div class="flex items-center gap-2 text-white">${asset.student_image_url ? `<img src="${esc(asset.student_image_url)}" alt="" class="h-11 w-11 rounded-full border-2 border-white object-cover">` : '<span class="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-indigo-700 font-bold">น</span>'}<div><p class="font-bold">${esc(asset.student_name)}</p><p class="text-xs text-white/80">${esc(asset.student_code)} · ${esc(asset.student_room)}</p></div></div></div>` : ''}</div><div class="space-y-3 p-4"><div class="flex items-start justify-between gap-3"><div><h3 class="font-bold text-slate-900">${esc(asset.label)}</h3><p class="mt-1 text-xs text-slate-500">${busy ? `ยืม ${fmtDate(asset.borrowed_at)}` : 'ไม่มีรายการยืมค้าง'}</p></div><span class="rounded-full px-2.5 py-1 text-xs font-bold ${badge}">${status}</span></div>${asset.return_photo_path ? `<div class="rounded-xl bg-slate-50 p-3"><p class="mb-2 text-xs font-bold text-slate-600">รูปหลักฐานคืน · ลบ ${fmtDate(asset.proof_delete_after)}</p>${photoCard(asset.proof_url, 'หลักฐานคืนอุปกรณ์', 'h-36 w-full')}<button data-proof-view="${asset.loan_id}" class="mt-2 text-xs font-semibold text-indigo-700">เปิดรูปหลักฐาน</button></div>` : ''}<div class="flex flex-wrap gap-2"><button data-edit-asset="${asset.id}" class="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700">แก้ชื่อ/รูป</button><button data-print-qr="${asset.id}" class="rounded-lg bg-slate-900 px-3 py-2 text-xs font-bold text-white">พิมพ์ QR</button>${asset.loan_status === 'return_pending' ? `<button data-confirm-return="${asset.loan_id}" class="rounded-lg bg-emerald-700 px-3 py-2 text-xs font-bold text-white">ยืนยันรับคืน</button>` : ''}</div></div></article>`
        }).join('')}</div>
        <section class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 p-4"><div><h3 class="font-bold text-slate-900">ประวัติการยืมคืน</h3><p class="mt-1 text-xs text-slate-500">แสดงรายการล่าสุด ${historyWithUrls.length} รายการ</p></div><input id="pe-history-date" type="date" class="rounded-lg border border-slate-300 px-2 py-1.5 text-xs"></div>
          ${historyWithUrls.length ? `<div class="divide-y divide-slate-100">${historyWithUrls.map(row => `<article data-history-date="${new Date(row.borrowed_at).toISOString().slice(0,10)}" class="grid gap-3 p-4 sm:grid-cols-[1fr_auto] sm:items-center"><div class="flex min-w-0 items-center gap-3">${row.student_image_url ? `<img src="${esc(row.student_image_url)}" alt="" class="h-10 w-10 rounded-full object-cover">` : '<span class="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100">👤</span>'}<div class="min-w-0"><p class="truncate text-sm font-bold text-slate-900">${esc(row.label)} · ${esc(row.student_name)}</p><p class="mt-0.5 text-xs text-slate-500">${esc(row.student_code)} · ${esc(row.student_room)} · ยืม ${fmtDate(row.borrowed_at)}${row.return_submitted_at ? ` · ส่งคืน ${fmtDate(row.return_submitted_at)}` : ''}${row.returned_at ? ` · รับคืน ${fmtDate(row.returned_at)}` : ''}</p>${row.handoff_history?.length ? `<p class="mt-1 text-xs font-semibold text-emerald-700">ส่งต่อ: ${row.handoff_history.map(h => `${esc(h.from_student_name)} → ${esc(h.to_student_name)} (${fmtDate(h.accepted_at)})`).join(' · ')}</p>` : ''}${row.return_photo_path ? `<button data-history-proof="${row.loan_id}" class="mt-1 text-xs font-semibold text-indigo-700">เปิดรูปหลักฐาน · ลบ ${fmtDate(row.proof_delete_after)}</button>` : row.status !== 'borrowed' ? '<p class="mt-1 text-xs text-slate-400">รูปหลักฐานถูกลบหรือไม่มีไฟล์แล้ว</p>' : ''}</div></div><span class="w-fit rounded-full px-2.5 py-1 text-xs font-bold ${row.status==='returned'?'bg-emerald-100 text-emerald-800':row.status==='return_pending'?'bg-amber-100 text-amber-800':'bg-indigo-100 text-indigo-800'}">${row.status==='returned'?'คืนแล้ว':row.status==='return_pending'?'รอตรวจรับ':'กำลังยืม'}</span></article>`).join('')}</div>` : '<p class="p-8 text-center text-sm text-slate-500">ยังไม่มีประวัติการยืม</p>'}
        </section>
        ${assetsWithUrls.length ? '' : '<div class="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">ยังไม่มีชุดอุปกรณ์ เพิ่มเครื่องแรกได้จากแบบฟอร์มด้านบน</div>'}
      </div>`
    root.querySelector('#pe-refresh')?.addEventListener('click', () => renderPrayerEquipmentAdmin(root))
    root.querySelector('#pe-new-form')?.addEventListener('submit', async event => {
      event.preventDefault()
      const form = event.currentTarget, label = root.querySelector('#pe-new-label').value.trim(), file = root.querySelector('#pe-new-photo').files[0]
      const submit = form.querySelector('button[type="submit"]') || form.querySelector('button'); submit.disabled = true; submit.textContent = 'กำลังบันทึก…'
      const id = crypto.randomUUID()
      let path = null
      try {
        await call('prayer_equipment_save', { p_id:id, p_label:label, p_photo_path:null, p_is_active:true })
        if (file) {
          const blob = await compressImage(file, 1400, 0.8); path = `${id}/${crypto.randomUUID()}.jpg`
          const { error } = await supabase.storage.from(BUCKET_DEVICE).upload(path, blob, { contentType:'image/jpeg', upsert:false })
          if (error) throw error
          await call('prayer_equipment_save', { p_id:id, p_label:label, p_photo_path:path, p_is_active:true })
        }
        toast('เพิ่มชุดอุปกรณ์แล้ว', 'success'); renderPrayerEquipmentAdmin(root)
      } catch (error) { toast(error.message || 'บันทึกอุปกรณ์ไม่สำเร็จ', 'error'); submit.disabled = false; submit.textContent = 'เพิ่มอุปกรณ์' }
    })
    root.querySelectorAll('[data-edit-asset]').forEach(button => button.addEventListener('click', async () => {
      const asset = assetsWithUrls.find(a => a.id === button.dataset.editAsset)
      const label = prompt('ชื่อชุดอุปกรณ์', asset.label)
      if (label === null || !label.trim()) return
      const input = document.createElement('input'); input.type='file'; input.accept='image/*'; input.click()
      let path = null
      input.onchange = async () => {
        try {
          if (input.files[0]) {
            const blob = await compressImage(input.files[0], 1400, 0.8); path = `${asset.id}/${crypto.randomUUID()}.jpg`
            const { error } = await supabase.storage.from(BUCKET_DEVICE).upload(path, blob, { contentType:'image/jpeg', upsert:false })
            if (error) throw error
          }
          await call('prayer_equipment_save', { p_id:asset.id, p_label:label.trim(), p_photo_path:path, p_is_active:asset.is_active })
          toast('บันทึกข้อมูลเครื่องแล้ว', 'success'); renderPrayerEquipmentAdmin(root)
        } catch (error) { toast(error.message || 'บันทึกไม่สำเร็จ', 'error') }
      }
    }))
    root.querySelectorAll('[data-confirm-return]').forEach(button => button.addEventListener('click', async () => {
      const confirmed = await showDangerConfirm({
        title: 'ยืนยันรับคืนเครื่องสแกน',
        message: 'ตรวจอุปกรณ์ครบทั้งเครื่องสแกนและอะแด็ปเตอร์ Type-C กับ Lightning แล้วใช่หรือไม่?',
        confirmText: 'ยืนยันรับคืน',
        cancelText: 'กลับไปตรวจ',
      })
      if (!confirmed) return
      button.disabled = true
      try { await call('prayer_equipment_confirm_return', { p_loan_id:Number(button.dataset.confirmReturn) }); toast('ยืนยันรับคืนแล้ว', 'success'); renderPrayerEquipmentAdmin(root) }
      catch (error) { button.disabled = false; toast(error.message || 'ยืนยันรับคืนไม่สำเร็จ', 'error') }
    }))
    root.querySelectorAll('[data-proof-view]').forEach(button => button.addEventListener('click', () => {
      const asset = assetsWithUrls.find(a => String(a.loan_id) === button.dataset.proofView)
      if (!asset?.proof_url) return toast('ไม่มีรูปหลักฐานหรือหมดอายุแล้ว', 'warning')
      const modal = document.createElement('div'); modal.className='fixed inset-0 z-[350] flex items-center justify-center bg-slate-950/80 p-4'; modal.innerHTML=`<button class="absolute right-4 top-4 rounded-full bg-white px-4 py-2 font-bold">ปิด</button><img src="${esc(asset.proof_url)}" alt="หลักฐานคืน" class="max-h-[85vh] max-w-full rounded-xl object-contain">`; modal.onclick=()=>modal.remove(); document.body.append(modal)
    }))
    root.querySelectorAll('[data-history-proof]').forEach(button => button.addEventListener('click', () => {
      const row = historyWithUrls.find(item => String(item.loan_id) === button.dataset.historyProof)
      if (!row?.proof_url) return toast('รูปหลักฐานถูกลบแล้วตามกำหนด 14 วัน', 'warning')
      const modal = document.createElement('div'); modal.className='fixed inset-0 z-[350] flex items-center justify-center bg-slate-950/80 p-4'; modal.innerHTML=`<button class="absolute right-4 top-4 rounded-full bg-white px-4 py-2 font-bold">ปิด</button><img src="${esc(row.proof_url)}" alt="หลักฐานคืน" class="max-h-[85vh] max-w-full rounded-xl object-contain">`; modal.onclick=()=>modal.remove(); document.body.append(modal)
    }))
    root.querySelector('#pe-history-date')?.addEventListener('change', event => {
      const value = event.currentTarget.value
      root.querySelectorAll('[data-history-date]').forEach(row => { row.style.display = value && row.dataset.historyDate !== value ? 'none' : '' })
    })
    root.querySelectorAll('[data-print-qr]').forEach(button => button.addEventListener('click', () => printLabels(assetsWithUrls.filter(a => a.id === button.dataset.printQr))))
    root.querySelector('#pe-print-all')?.addEventListener('click', () => printLabels(assetsWithUrls))
  } catch (error) {
    setRoot(root, `<div class="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800">โหลดหน้าติดตามอุปกรณ์ไม่ได้: ${esc(error.message || 'เกิดข้อผิดพลาด')}</div>`)
  }
}

function printLabels(assets) {
  if (!assets?.length) return
  const popup = window.open('', '_blank', 'width=900,height=700')
  if (!popup) return toast('อนุญาตป๊อบอัพเพื่อพิมพ์ QR', 'warning')
  popup.document.write('<!doctype html><meta charset="utf-8"><title>QR อุปกรณ์สแกนละหมาด</title><p style="font:16px Arial;padding:24px">กำลังจัดหน้า QR สำหรับพิมพ์…</p>')
  const base = new URL('./student.html', location.href)
  const rows = assets.map(asset => ({ ...asset, qr: new URL(`?prayer_equipment=${encodeURIComponent(asset.qr_token)}`, base).href }))
  Promise.all(rows.map(row => QRCode.toDataURL(row.qr, { width:260, margin:1, errorCorrectionLevel:'M' }))).then(images => {
    if (popup.closed) return
    popup.document.open()
    popup.document.write(`<!doctype html><html lang="th"><meta charset="utf-8"><title>QR อุปกรณ์สแกนละหมาด</title><style>@page{size:A4;margin:12mm}*{box-sizing:border-box}body{font:14px Arial,sans-serif;margin:0;color:#0f172a}.sheet{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}.label{height:42mm;border:1px dashed #94a3b8;border-radius:3mm;padding:3mm;display:flex;align-items:center;gap:3mm;break-inside:avoid}.label img{width:31mm;height:31mm}.name{font-size:15px;font-weight:bold}.hint{font-size:10px;line-height:1.4;margin-top:2mm}.code{font-size:8px;color:#64748b;margin-top:2mm}@media print{button{display:none}.label{border:1px solid #cbd5e1}}</style><button onclick="print()">พิมพ์สติกเกอร์</button><div class="sheet">${rows.map((row,i)=>`<article class="label"><img src="${images[i]}" alt="QR"><div><div class="name">${esc(row.label)}</div><div class="hint">สแกนเพื่อยืม<br>ในระบบ ปพ.5 ออนไลน์</div><div class="code">PRAYER KIT</div></div></article>`).join('')}</div></html>`)
    popup.document.close()
  }).catch(error => { popup.close(); toast(error.message || 'สร้าง QR ไม่สำเร็จ', 'error') })
}

export async function initializePrayerEquipmentNotifications() {
  try {
    const access = await call('prayer_equipment_access')
    if (!access?.can_manage || window._prayerEquipmentChannel) return
    window._prayerEquipmentChannel = supabase.channel('prayer-equipment-staff-alerts')
      .on('postgres_changes', { event:'*', schema:'public', table:'prayer_scanner_equipment_loans' }, async event => {
        const row = event.new || {}
        if (!row.id || !['borrowed','return_pending'].includes(row.status)) return
        const seenKey = `${row.id}:${row.student_id}:${row.status}`
        window._prayerEquipmentSeen ||= new Set()
        if (window._prayerEquipmentSeen.has(seenKey)) return
        window._prayerEquipmentSeen.add(seenKey)
        try {
          const overview = await call('prayer_equipment_staff_overview')
          const asset = (overview || []).find(item => Number(item.loan_id) === Number(row.id))
          if (!asset) return
          const label = row.status === 'return_pending' ? 'มีรายการคืนรอตรวจรับ' : event.eventType === 'UPDATE' ? 'มีการรับช่วงต่อเครื่องสแกน' : 'มีการยืมเครื่องสแกน'
          const overlay = document.createElement('div')
          overlay.className='fixed inset-0 z-[380] flex items-center justify-center bg-slate-950/60 p-4'
          overlay.innerHTML=`<section class="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl"><p class="text-xs font-bold uppercase tracking-wide text-emerald-700">แจ้งเตือนอุปกรณ์</p><h2 class="mt-1 text-xl font-extrabold text-slate-900">${label}</h2><div class="mt-4 flex items-center gap-3"><img src="${esc(asset.student_image_url || '')}" alt="" class="h-14 w-14 rounded-full border border-slate-200 bg-slate-100 object-cover"><div><p class="font-bold text-slate-900">${esc(asset.student_name)}</p><p class="text-sm text-slate-500">${esc(asset.label)} · ${fmtDate(row.borrowed_at || row.return_submitted_at)}</p></div></div><button class="mt-5 w-full rounded-xl bg-emerald-700 px-4 py-3 font-bold text-white">รับทราบ</button></section>`
          overlay.querySelector('button').onclick=()=>overlay.remove(); overlay.onclick=e=>{if(e.target===overlay)overlay.remove()}; document.body.append(overlay)
        } catch (error) { console.warn('Prayer equipment alert details unavailable', error) }
      }).subscribe()
  } catch { /* Non-responsible users do not subscribe. */ }
}

export function cleanupPrayerEquipmentNotifications() {
  if (window._prayerEquipmentChannel) supabase.removeChannel(window._prayerEquipmentChannel)
  window._prayerEquipmentChannel = null
}
