import test from 'node:test'
import assert from 'node:assert/strict'
import {
  PRINT_DOC_TYPES,
  filterPrintableMembers,
  buildQuickPrintHtml,
  renderPrintCenterHub,
} from '../js/council-print-center.js'

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

const sampleMembers = [
  { id: 1, position_id: 10, status: 'active', position_role: 'head', appointment_method: 'direct', appointment_order_ref: '001/2569', students: { full_name: 'นายกอไก่ ใจดี', student_code: '69001', main_room: 'ม.5/1', gender: 'ชาย' }, council_positions: { id: 10, position_name: 'ฝ่ายกิจกรรม', gender: 'M', sort_order: 1 } },
  { id: 2, position_id: 11, status: 'active', position_role: 'member', appointment_method: 'interview', appointment_order_ref: '002/2569', students: { full_name: 'น.ส.ขอไข่ รักเรียน', student_code: '69002', main_room: 'ม.4/2', gender: 'หญิง' }, council_positions: { id: 11, position_name: 'ฝ่ายประชาสัมพันธ์', gender: 'W', sort_order: 2 } },
  { id: 3, position_id: 10, status: 'ended', position_role: 'member', appointment_method: 'direct', appointment_order_ref: '003/2569', students: { full_name: 'นายคอควาย เดิม', student_code: '68001', main_room: 'ม.6/1', gender: 'ชาย' }, council_positions: { id: 10, position_name: 'ฝ่ายกิจกรรม', gender: 'M', sort_order: 1 } },
]

test('filterPrintableMembers filters by gender, position, status, and room', () => {
  assert.equal(PRINT_DOC_TYPES.length, 4)
  assert.equal(filterPrintableMembers({ members: sampleMembers, status: 'active' }).length, 2)
  assert.deepEqual(filterPrintableMembers({ members: sampleMembers, gender: 'W', status: 'active' }).map(m => m.id), [2])
  assert.deepEqual(filterPrintableMembers({ members: sampleMembers, positionId: '10', status: '' }).map(m => m.id), [1, 3])
  assert.deepEqual(filterPrintableMembers({ members: sampleMembers, room: '5/1', status: 'active' }).map(m => m.id), [1])
})

test('buildQuickPrintHtml renders all 4 doc types and protects staff-only register columns', () => {
  const signin = buildQuickPrintHtml({ docType: 'signin', members: sampleMembers.slice(0, 2), term: { term_label: 'วาระ 2569' }, customTitle: 'ประชุมสภาครั้งที่ 5', esc })
  assert.match(signin, /ประชุมสภาครั้งที่ 5/)
  assert.match(signin, /ลงชื่อ \/ เวลา/)

  const checklist = buildQuickPrintHtml({ docType: 'checklist', members: sampleMembers.slice(0, 2), term: { term_label: 'วาระ 2569' }, esc })
  assert.match(checklist, /<th>มา<\/th><th>สาย<\/th><th>ขาด<\/th><th>ลา<\/th>/)
  assert.match(checklist, /☐/)

  const memberRegister = buildQuickPrintHtml({ docType: 'register', members: sampleMembers.slice(0, 2), term: { term_label: 'วาระ 2569' }, isStaff: false, esc })
  assert.doesNotMatch(memberRegister, /เลขคำสั่ง\/อ้างอิง/)
  assert.doesNotMatch(memberRegister, /001\/2569/)

  const staffRegister = buildQuickPrintHtml({ docType: 'register', members: sampleMembers.slice(0, 2), term: { term_label: 'วาระ 2569' }, isStaff: true, esc })
  assert.match(staffRegister, /เลขคำสั่ง\/อ้างอิง/)
  assert.match(staffRegister, /001\/2569/)

  const candidatesHtml = buildQuickPrintHtml({
    docType: 'candidates',
    candidates: [{ ballot_number: 1, students: { student_code: '69001', full_name: 'นายกอไก่', main_room: 'ม.5/1' }, status: 'published' }],
    term: { term_label: 'วาระ 2569' },
    gender: 'M',
    isStaff: false,
    esc,
  })
  assert.match(candidatesHtml, /หมายเลข/)
  assert.match(candidatesHtml, /นายกอไก่/)
  assert.doesNotMatch(candidatesHtml, /<th>สถานะ<\/th>/)
})

test('renderPrintCenterHub renders guided 3-step UI with live count and contextual editor button', () => {
  const signinHtml = renderPrintCenterHub({
    ctx: { isAdmin: false, isCouncilAdvisor: false, positions: [{ id: 10, position_name: 'ฝ่ายกิจกรรม', gender: 'M', is_active: true }] },
    terms: [{ id: 1, term_label: 'วาระ 2569', status: 'active' }],
    selectedTermId: 1,
    state: { docType: 'signin', termId: 1, gender: 'M', positionId: '', status: 'active', room: '', groupBy: 'none', fontSize: 14, pageSize: 'portrait', customTitle: '' },
    visibleMembers: sampleMembers,
    esc,
  })
  assert.match(signinHtml, /เลือกประเภทใบรายชื่อ/)
  assert.match(signinHtml, /เลือกกลุ่มรายชื่อที่ต้องการ/)
  assert.match(signinHtml, /ตรวจสอบและพิมพ์/)
  assert.match(signinHtml, /พบ 1 คน/)
  assert.match(signinHtml, /btn-print-advanced-editor/)

  const candHtml = renderPrintCenterHub({
    ctx: { isAdmin: false, isCouncilAdvisor: false, positions: [] },
    terms: [{ id: 1, term_label: 'วาระ 2569', status: 'active' }],
    selectedTermId: 1,
    state: { docType: 'candidates', termId: 1, gender: 'W', positionId: '', status: 'active', room: '', groupBy: 'none', fontSize: 14, pageSize: 'portrait', customTitle: '' },
    visibleMembers: sampleMembers,
    esc,
  })
  assert.doesNotMatch(candHtml, /btn-print-advanced-editor/)
  assert.match(candHtml, /สภาหญิง/)
})
