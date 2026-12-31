// Guided 3-step Print Roster Center for Student Council.
// Accessible to admins, all teachers/advisors, student council chairs, and active/current council members.

import { councilIcon } from './council-member-hub.js'

export const PRINT_DOC_TYPES = [
  {
    id: 'signin',
    title: 'ใบลงชื่อเข้าร่วมกิจกรรม / ประชุม',
    description: 'มีช่องลายเซ็นและเวลา เหมาะสำหรับให้เซ็นชื่อเข้าประชุมหรือกิจกรรม',
    icon: 'clipboard',
    defaultTitle: 'ใบลงชื่อเข้าร่วมกิจกรรมสภานักเรียน',
    supportsAdvancedEditor: true,
  },
  {
    id: 'checklist',
    title: 'ใบเช็คชื่อ / ปฏิบัติหน้าที่',
    description: 'มีช่องติ๊ก มา / สาย / ขาด / ลา เหมาะสำหรับเช็คเวรหรือลงเวลา',
    icon: 'checkCircle',
    defaultTitle: 'ใบเช็คชื่อปฏิบัติหน้าที่สภานักเรียน',
    supportsAdvancedEditor: true,
  },
  {
    id: 'register',
    title: 'ทะเบียนรายชื่อสมาชิกสภา',
    description: 'สรุปรายชื่อ รหัส ห้อง ฝ่าย และบทบาทของสมาชิกทั้งหมด',
    icon: 'users',
    defaultTitle: 'ทะเบียนรายชื่อสมาชิกสภานักเรียน',
    supportsAdvancedEditor: false,
  },
  {
    id: 'candidates',
    title: 'รายชื่อผู้สมัครประธานสภา',
    description: 'หมายเลขผู้สมัคร ชื่อ–สกุล และห้อง แยกสภาชายหรือสภาหญิง',
    icon: 'vote',
    defaultTitle: 'บัญชีรายชื่อผู้สมัครประธานสภานักเรียน',
    supportsAdvancedEditor: false,
  },
]

const GENDER_TEXT = { M: 'ชาย', W: 'หญิง' }
const STATUS_TEXT = { active: 'ปฏิบัติหน้าที่', designate: 'ว่าที่สมาชิก', ended: 'หมดวาระ' }
const METHOD_TEXT = {
  direct: 'แต่งตั้งตรง',
  interview: 'ผ่านสัมภาษณ์',
  election: 'เลือกตั้ง',
  external_import: 'นำเข้ารายชื่อ',
  chair_nomination: 'ประธานเสนอ',
  legacy: 'ข้อมูลเดิม',
}

function normGender(raw) {
  if (raw === 'ชาย' || raw === 'M') return 'M'
  if (raw === 'หญิง' || raw === 'W') return 'W'
  return ''
}

export function filterPrintableMembers({ members = [], gender = '', positionId = '', status = 'active', room = '' } = {}) {
  const roomQuery = String(room || '').trim().toLocaleLowerCase('th')
  return (members || []).filter(m => {
    const mg = normGender(m.council_positions?.gender) || normGender(m.students?.gender)
    if (gender && mg !== gender) return false
    if (positionId && String(m.position_id) !== String(positionId)) return false
    if (status && m.status !== status) return false
    if (roomQuery && !String(m.students?.main_room || '').toLocaleLowerCase('th').includes(roomQuery)) return false
    return true
  }).sort((a, b) =>
    (normGender(a.council_positions?.gender) || '').localeCompare(normGender(b.council_positions?.gender) || '') ||
    (Number(a.council_positions?.sort_order) || 99) - (Number(b.council_positions?.sort_order) || 99) ||
    String(a.students?.full_name || '').localeCompare(String(b.students?.full_name || ''), 'th')
  )
}

export function buildQuickPrintHtml({
  docType = 'signin',
  members = [],
  candidates = [],
  term = null,
  gender = '',
  positionName = '',
  status = 'active',
  room = '',
  groupBy = 'none',
  fontSize = 14,
  pageSize = 'portrait',
  customTitle = '',
  isStaff = false,
  esc,
}) {
  const safeFont = Math.min(18, Math.max(11, Number(fontSize) || 14))
  const safePage = pageSize === 'landscape' ? 'landscape' : 'portrait'
  const meta = PRINT_DOC_TYPES.find(t => t.id === docType) || PRINT_DOC_TYPES[0]
  const heading = String(customTitle || '').trim() || (
    docType === 'candidates'
      ? `${meta.defaultTitle}${GENDER_TEXT[gender] ? GENDER_TEXT[gender] : ''}`
      : meta.defaultTitle
  )
  const filterBits = [
    gender ? `สภา${GENDER_TEXT[gender]}` : '',
    positionName ? `ฝ่าย: ${positionName}` : '',
    docType !== 'candidates' && status ? `สถานะ: ${STATUS_TEXT[status] || status}` : '',
    room ? `ห้อง: ${room}` : '',
  ].filter(Boolean).join(' · ')

  const baseStyle = `
    @page{size:A4 ${safePage};margin:10mm}
    body{font-family:'Sarabun',Tahoma,sans-serif;color:#111;margin:0;padding:0}
    h1{text-align:center;font-size:${safeFont + 4}pt;margin:0 0 4px}
    .sub{text-align:center;font-size:${Math.max(10, safeFont - 1)}pt;color:#444;margin:2px 0}
    h2{font-size:${safeFont + 1}pt;margin:16px 0 6px;break-after:avoid}
    h2 small{font-weight:normal;color:#555}
    table{width:100%;border-collapse:collapse;margin-top:10px;margin-bottom:12px}
    th,td{border:1px solid #444;padding:6px 7px;font-size:${safeFont}pt;line-height:1.35;vertical-align:middle}
    th{background:#f1f3f2;font-weight:bold;text-align:center}
    thead{display:table-header-group}
    tr{break-inside:avoid}
    .c{text-align:center}
    .sig{min-width:110px;height:26px}
    .chk{width:34px;text-align:center;font-size:${safeFont + 1}pt}
    .empty{text-align:center;color:#666;margin-top:36px;font-size:${safeFont}pt}
  `

  if (docType === 'candidates') {
    const rows = (candidates || []).map((c, idx) => `
      <tr>
        <td class="c">${idx + 1}</td>
        <td class="c"><b>${esc(c.ballot_number ?? '—')}</b></td>
        <td class="c">${esc(c.students?.student_code || '')}</td>
        <td>${esc(c.students?.full_name || '—')}</td>
        <td class="c">${esc(c.students?.main_room || '')}</td>
        ${isStaff ? `<td class="c">${esc(c.status || 'published')}</td>` : ''}
        <td></td>
      </tr>`).join('')
    return `<!doctype html><html lang="th"><head><meta charset="utf-8"><title>${esc(heading)}</title><style>${baseStyle}</style></head><body>
      <h1>${esc(heading)}</h1>
      <p class="sub">${esc(term?.term_label || '')} · จำนวน ${(candidates || []).length} คน</p>
      ${filterBits ? `<p class="sub">${esc(filterBits)}</p>` : ''}
      ${(candidates || []).length
        ? `<table><thead><tr><th>ลำดับ</th><th>หมายเลข</th><th>รหัส</th><th>ชื่อ–สกุล</th><th>ห้อง</th>${isStaff ? '<th>สถานะ</th>' : ''}<th>หมายเหตุ</th></tr></thead><tbody>${rows}</tbody></table>`
        : '<p class="empty">ไม่พบรายชื่อผู้สมัครประธานในฝั่งที่เลือก</p>'}
    </body></html>`
  }

  const groupKeyOf = m => {
    const mg = normGender(m.council_positions?.gender) || normGender(m.students?.gender)
    if (groupBy === 'gender') return mg
    if (groupBy === 'position') return String(m.position_id || '')
    if (groupBy === 'room') return m.students?.main_room || 'ไม่ระบุห้อง'
    if (groupBy === 'gender_position') return `${mg}:${m.position_id || ''}`
    return 'all'
  }
  const groupLabelOf = m => {
    const mg = normGender(m.council_positions?.gender) || normGender(m.students?.gender)
    if (groupBy === 'gender') return `สภานักเรียน${GENDER_TEXT[mg] || ''}`
    if (groupBy === 'position') return m.council_positions?.position_name || 'ไม่ระบุฝ่าย'
    if (groupBy === 'room') return `ห้อง ${m.students?.main_room || 'ไม่ระบุ'}`
    if (groupBy === 'gender_position') return `สภานักเรียน${GENDER_TEXT[mg] || ''} — ${m.council_positions?.position_name || 'ไม่ระบุฝ่าย'}`
    return ''
  }

  const groups = new Map()
  for (const member of members || []) {
    const k = groupKeyOf(member)
    if (!groups.has(k)) groups.set(k, { label: groupLabelOf(member), members: [] })
    groups.get(k).members.push(member)
  }

  let rowNo = 0
  const renderTable = group => {
    const rows = group.members.map(m => {
      rowNo += 1
      const mg = normGender(m.council_positions?.gender) || normGender(m.students?.gender)
      const roleLabel = m.position_role === 'head' ? 'หัวหน้าฝ่าย' : m.position_role === 'member' ? 'สมาชิกฝ่าย' : ''
      const posCell = `${esc(m.council_positions?.position_name || 'สมาชิกสภา')}${roleLabel ? `<br><small>${roleLabel}</small>` : ''}`

      if (docType === 'checklist') {
        return `<tr>
          <td class="c">${rowNo}</td>
          <td class="c">${esc(m.students?.student_code || '')}</td>
          <td>${esc(m.students?.full_name || '—')}</td>
          <td class="c">${esc(m.students?.main_room || '')}</td>
          <td>${posCell}</td>
          <td class="chk">☐</td>
          <td class="chk">☐</td>
          <td class="chk">☐</td>
          <td class="chk">☐</td>
          <td></td>
        </tr>`
      }
      if (docType === 'register') {
        return `<tr>
          <td class="c">${rowNo}</td>
          <td class="c">${esc(GENDER_TEXT[mg] || '')}</td>
          <td class="c">${esc(m.students?.student_code || '')}</td>
          <td>${esc(m.students?.full_name || '—')}</td>
          <td class="c">${esc(m.students?.main_room || '')}</td>
          <td>${posCell}</td>
          <td class="c">${esc(STATUS_TEXT[m.status] || m.status || '')}</td>
          ${isStaff ? `<td>${esc(METHOD_TEXT[m.appointment_method] || m.appointment_method || '')}</td><td>${esc(m.appointment_order_ref || '')}</td>` : ''}
        </tr>`
      }
      // signin
      return `<tr>
        <td class="c">${rowNo}</td>
        <td class="c">${esc(m.students?.student_code || '')}</td>
        <td>${esc(m.students?.full_name || '—')}</td>
        <td class="c">${esc(m.students?.main_room || '')}</td>
        <td>${posCell}</td>
        <td class="sig"></td>
        <td></td>
      </tr>`
    }).join('')

    const thead = docType === 'checklist'
      ? '<tr><th>ลำดับ</th><th>รหัส</th><th>ชื่อ–สกุล</th><th>ห้อง</th><th>ฝ่าย/บทบาท</th><th>มา</th><th>สาย</th><th>ขาด</th><th>ลา</th><th>หมายเหตุ</th></tr>'
      : docType === 'register'
        ? `<tr><th>ลำดับ</th><th>เพศ</th><th>รหัส</th><th>ชื่อ–สกุล</th><th>ห้อง</th><th>ฝ่าย/บทบาท</th><th>สถานะ</th>${isStaff ? '<th>ที่มา</th><th>เลขคำสั่ง/อ้างอิง</th>' : ''}</tr>`
        : '<tr><th>ลำดับ</th><th>รหัส</th><th>ชื่อ–สกุล</th><th>ห้อง</th><th>ฝ่าย/บทบาท</th><th>ลงชื่อ / เวลา</th><th>หมายเหตุ</th></tr>'

    return `${group.label ? `<h2>${esc(group.label)} <small>(${group.members.length} คน)</small></h2>` : ''}<table><thead>${thead}</thead><tbody>${rows}</tbody></table>`
  }

  return `<!doctype html><html lang="th"><head><meta charset="utf-8"><title>${esc(heading)}</title><style>${baseStyle}</style></head><body>
    <h1>${esc(heading)}</h1>
    <p class="sub">${esc(term?.term_label || '')} · จำนวน ${(members || []).length} คน</p>
    ${filterBits ? `<p class="sub">${esc(filterBits)}</p>` : ''}
    ${(members || []).length ? [...groups.values()].map(renderTable).join('') : '<p class="empty">ไม่พบรายชื่อตามตัวกรองที่เลือก</p>'}
  </body></html>`
}

export function renderPrintCenterHub({
  ctx,
  terms = [],
  selectedTermId,
  state,
  visibleMembers = [],
  loadingTermMembers = false,
  esc,
}) {
  const activeType = PRINT_DOC_TYPES.find(t => t.id === state.docType) || PRINT_DOC_TYPES[0]
  const isCandidates = activeType.id === 'candidates'
  const activeTermId = state.termId || selectedTermId
  const activeTerm = terms.find(t => String(t.id) === String(activeTermId)) || terms[0]
  const isAdvisorScoped = ctx.isCouncilAdvisor && !ctx.isAdmin
  const advisorIds = new Set((ctx.advisorPositionIds || []).map(Number))

  const positionOptions = (ctx.positions || []).filter(p =>
    p.is_active !== false &&
    (!state.gender || normGender(p.gender) === state.gender) &&
    (!isAdvisorScoped || advisorIds.has(Number(p.id)))
  )

  const matchedMembers = isCandidates ? [] : filterPrintableMembers({
    members: visibleMembers,
    gender: state.gender,
    positionId: state.positionId,
    status: state.status,
    room: state.room,
  })
  const selectedPosName = positionOptions.find(p => String(p.id) === String(state.positionId))?.position_name || ''
  const previewTitle = String(state.customTitle || '').trim() || (
    isCandidates
      ? `${activeType.defaultTitle}${GENDER_TEXT[state.gender] || ''}`
      : activeType.defaultTitle
  )

  const sampleNames = matchedMembers.slice(0, 4).map(m => m.students?.full_name).filter(Boolean)
  const remainingCount = Math.max(0, matchedMembers.length - sampleNames.length)

  return `
    <div class="space-y-4">
      <header class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5">
        <h1 class="text-lg sm:text-xl font-extrabold text-[var(--ink)]">ศูนย์พิมพ์ใบรายชื่อสภานักเรียน</h1>
        <p class="text-xs sm:text-sm text-[var(--muted)] mt-1">ทำตาม 3 ขั้นตอนง่าย ๆ เพื่อสร้างใบรายชื่อพร้อมพิมพ์หรือบันทึกเป็น PDF</p>
      </header>

      <!-- ขั้นที่ 1 -->
      <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5 space-y-3">
        <div class="flex items-center gap-2">
          <span class="w-6 h-6 rounded-full bg-[var(--primary)] text-white text-xs font-extrabold flex items-center justify-center flex-shrink-0">1</span>
          <h2 class="text-sm sm:text-base font-extrabold text-[var(--ink)]">เลือกประเภทใบรายชื่อ</h2>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${PRINT_DOC_TYPES.map(t => {
            const on = t.id === activeType.id
            return `
              <button type="button" data-print-doc-type="${t.id}" class="text-left rounded-2xl border p-3.5 transition flex items-start gap-3 min-h-[76px] ${on ? 'border-[var(--primary)] bg-[var(--primary-soft)] ring-1 ring-[var(--primary)]' : 'border-[var(--line-soft)] bg-[var(--surface-2)] hover:border-[var(--primary-45)]'}">
                <span class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${on ? 'bg-[var(--primary)] text-white' : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--primary)]'}">
                  ${councilIcon(t.icon, 'w-5 h-5')}
                </span>
                <span class="min-w-0 flex-1">
                  <span class="block text-sm font-extrabold text-[var(--ink)] leading-snug">${esc(t.title)}</span>
                  <span class="block text-xs text-[var(--muted)] mt-0.5 leading-relaxed">${esc(t.description)}</span>
                </span>
              </button>`
          }).join('')}
        </div>
      </section>

      <!-- ขั้นที่ 2 -->
      <section class="rounded-2xl border border-[var(--line-soft)] bg-[var(--surface)] p-4 sm:p-5 space-y-4">
        <div class="flex items-center gap-2">
          <span class="w-6 h-6 rounded-full bg-[var(--primary)] text-white text-xs font-extrabold flex items-center justify-center flex-shrink-0">2</span>
          <h2 class="text-sm sm:text-base font-extrabold text-[var(--ink)]">เลือกกลุ่มรายชื่อที่ต้องการ</h2>
        </div>

        <div class="space-y-1.5">
          <p class="text-xs font-bold text-[var(--muted)]">ฝั่งสภานักเรียน</p>
          <div class="flex flex-wrap gap-2">
            ${(isCandidates ? [['M', 'สภาชาย'], ['W', 'สภาหญิง']] : [['', 'ทั้งหมด'], ['M', 'สภาชาย'], ['W', 'สภาหญิง']]).map(([g, label]) => `
              <button type="button" data-print-gender="${g}" class="min-h-10 px-4 rounded-full text-xs font-extrabold border transition ${state.gender === g ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : 'bg-[var(--surface-2)] text-[var(--muted)] border-[var(--line)]'}">${label}</button>`).join('')}
          </div>
        </div>

        ${isCandidates ? `
          <p class="text-xs text-[var(--muted)] rounded-xl bg-[var(--surface-2)] p-3">ระบบจะดึงรายชื่อผู้สมัครประธานสภา${GENDER_TEXT[state.gender] || ''} พร้อมหมายเลขผู้สมัครและห้องเรียนจากวาระที่เลือก</p>
        ` : `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label class="block text-xs font-bold text-[var(--muted)]">
              ฝ่าย / ตำแหน่ง
              <select id="print-member-position" class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface-2)] px-3 py-2.5 text-sm font-normal text-[var(--ink)]">
                <option value="">ทุกฝ่าย / ทุกตำแหน่ง</option>
                ${positionOptions.map(p => `<option value="${p.id}" ${String(state.positionId) === String(p.id) ? 'selected' : ''}>${state.gender ? '' : `${GENDER_TEXT[normGender(p.gender)] || ''} — `}${esc(p.position_name)}</option>`).join('')}
              </select>
            </label>
            <label class="block text-xs font-bold text-[var(--muted)]">
              หัวเรื่องบนใบรายชื่อ (ไม่บังคับ)
              <input id="print-custom-title" type="text" value="${esc(state.customTitle || '')}" placeholder="เช่น ประชุมสภาครั้งที่ 5" class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface-2)] px-3 py-2.5 text-sm font-normal text-[var(--ink)]" />
            </label>
          </div>
        `}

        <details class="rounded-xl border border-[var(--line-soft)] bg-[var(--surface-2)] p-3">
          <summary class="cursor-pointer text-xs font-bold text-[var(--primary)] select-none">ปรับแต่งเพิ่มเติม (วาระ, สถานะ, ห้อง, การจัดกลุ่ม, กระดาษ/ฟอนต์)</summary>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-3">
            <label class="block text-xs font-bold text-[var(--muted)]">
              วาระสภานักเรียน
              <select id="print-member-term" class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-normal text-[var(--ink)]">
                ${terms.map(t => `<option value="${t.id}" ${String(t.id) === String(activeTermId) ? 'selected' : ''}>${esc(t.term_label)}${t.status === 'active' ? ' — วาระปัจจุบัน' : ''}</option>`).join('')}
              </select>
            </label>
            ${isCandidates ? '' : `
              <label class="block text-xs font-bold text-[var(--muted)]">
                สถานะสมาชิก
                <select id="print-member-status" class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-normal text-[var(--ink)]">
                  <option value="active" ${state.status === 'active' ? 'selected' : ''}>เฉพาะที่ปฏิบัติหน้าที่อยู่</option>
                  <option value="designate" ${state.status === 'designate' ? 'selected' : ''}>ว่าที่สมาชิก</option>
                  <option value="ended" ${state.status === 'ended' ? 'selected' : ''}>หมดวาระ</option>
                  <option value="" ${state.status === '' ? 'selected' : ''}>ทุกสถานะ</option>
                </select>
              </label>
              <label class="block text-xs font-bold text-[var(--muted)]">
                กรองเฉพาะห้อง
                <input id="print-member-room" type="text" value="${esc(state.room || '')}" placeholder="เช่น ม.5/1 (เว้นว่าง = ทุกห้อง)" class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-normal text-[var(--ink)]" />
              </label>
              <label class="block text-xs font-bold text-[var(--muted)]">
                การจัดกลุ่มตาราง
                <select id="print-member-group" class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-normal text-[var(--ink)]">
                  <option value="none" ${state.groupBy === 'none' ? 'selected' : ''}>รวมเป็นตารางเดียว</option>
                  <option value="gender" ${state.groupBy === 'gender' ? 'selected' : ''}>แยกตารางตามชาย/หญิง</option>
                  <option value="position" ${state.groupBy === 'position' ? 'selected' : ''}>แยกตารางตามฝ่าย</option>
                  <option value="gender_position" ${state.groupBy === 'gender_position' ? 'selected' : ''}>แยกตามเพศและฝ่าย</option>
                  <option value="room" ${state.groupBy === 'room' ? 'selected' : ''}>แยกตารางตามห้อง</option>
                </select>
              </label>
            `}
            <label class="block text-xs font-bold text-[var(--muted)]">
              ขนาดตัวอักษร
              <select id="print-member-font-size" class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-normal text-[var(--ink)]">
                ${[11, 12, 13, 14, 15, 16, 18].map(sz => `<option value="${sz}" ${Number(state.fontSize) === sz ? 'selected' : ''}>${sz} pt</option>`).join('')}
              </select>
            </label>
            <label class="block text-xs font-bold text-[var(--muted)]">
              แนวกระดาษ A4
              <select id="print-member-page-size" class="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-normal text-[var(--ink)]">
                <option value="portrait" ${state.pageSize === 'portrait' ? 'selected' : ''}>แนวตั้ง (แนะนำ)</option>
                <option value="landscape" ${state.pageSize === 'landscape' ? 'selected' : ''}>แนวนอน</option>
              </select>
            </label>
          </div>
        </details>
      </section>

      <!-- ขั้นที่ 3 -->
      <section class="rounded-2xl border border-[var(--primary-soft-line)] bg-[var(--surface)] p-4 sm:p-5 space-y-3.5">
        <div class="flex items-center gap-2">
          <span class="w-6 h-6 rounded-full bg-[var(--primary)] text-white text-xs font-extrabold flex items-center justify-center flex-shrink-0">3</span>
          <h2 class="text-sm sm:text-base font-extrabold text-[var(--ink)]">ตรวจสอบและพิมพ์</h2>
        </div>

        <div class="rounded-xl bg-[var(--surface-2)] border border-[var(--line-soft)] p-3.5 space-y-2">
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div class="min-w-0">
              <p class="text-sm font-extrabold text-[var(--ink)]">${esc(previewTitle)}</p>
              <p class="text-xs text-[var(--muted)] mt-0.5">
                ${esc(activeTerm?.term_label || '')}
                ${state.gender ? ` · สภา${GENDER_TEXT[state.gender]}` : ' · ทั้งสภาชายและหญิง'}
                ${selectedPosName ? ` · ${esc(selectedPosName)}` : ''}
                ${state.room ? ` · ห้อง ${esc(state.room)}` : ''}
                · A4 ${state.pageSize === 'landscape' ? 'แนวนอน' : 'แนวตั้ง'}
              </p>
            </div>
            ${!isCandidates ? `
              <span class="rounded-full px-3 py-1 text-xs font-extrabold tabular-nums ${matchedMembers.length ? 'bg-[var(--ok-soft)] text-[var(--ok)] border border-[var(--ok-soft-line)]' : 'bg-[var(--gold-soft)] text-[var(--gold-ink)] border border-[var(--gold-soft-line)]'}">
                ${loadingTermMembers ? 'กำลังโหลด…' : `พบ ${matchedMembers.length} คน`}
              </span>` : ''}
          </div>
          ${!isCandidates && sampleNames.length ? `
            <div class="flex flex-wrap gap-1.5 pt-1">
              ${sampleNames.map(name => `<span class="rounded-full bg-[var(--surface)] border border-[var(--line)] px-2.5 py-0.5 text-[0.6875rem] text-[var(--ink-2)]">${esc(name)}</span>`).join('')}
              ${remainingCount > 0 ? `<span class="rounded-full bg-[var(--surface)] border border-[var(--line)] px-2.5 py-0.5 text-[0.6875rem] font-bold text-[var(--muted)]">และอีก ${remainingCount} คน</span>` : ''}
            </div>` : ''}
        </div>

        <div class="flex flex-col sm:flex-row gap-2.5">
          <button type="button" id="btn-print-quick" class="flex-1 min-h-12 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white px-5 py-3 text-sm font-extrabold transition disabled:opacity-50" ${!isCandidates && (loadingTermMembers || !matchedMembers.length) ? 'disabled' : ''}>
            พิมพ์ / บันทึกเป็น PDF ทันที
          </button>
          ${activeType.supportsAdvancedEditor ? `
            <button type="button" id="btn-print-advanced-editor" class="min-h-12 rounded-xl border border-[var(--primary-45)] bg-[var(--primary-soft)] text-[var(--primary)] px-4 py-3 text-xs sm:text-sm font-bold transition hover:opacity-90 disabled:opacity-50" ${loadingTermMembers || !matchedMembers.length ? 'disabled' : ''}>
              ปรับแต่งหัวกระดาษ/โลโก้เอง
            </button>` : ''}
        </div>
      </section>
    </div>`
}
