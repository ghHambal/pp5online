// js/studentcare-bridge-push.js — โหลดผ่าน bookmarklet ตอนอยู่ในหน้าระบบดูแล (azizstan.net/StudentCareV4)
// ทิศทางย้อนกลับของ studentcare-bridge.js: ดึงเช็คชื่อที่ครูส่งออกจาก pp5-online มาแล้ว มาติ๊กปุ่ม
// มา/สาย/ลา/ขาด ในหน้าระบบดูแลให้อัตโนมัติ — ปุ่ม "บันทึกข้อมูล" ให้ครูกดยืนยันเองเสมอ ไม่ auto-submit
// (ไฟล์นี้เป็น classic script ไม่ใช่ ES module ห้ามใช้ import/export)
;(function () {
  'use strict'

  const SUPABASE_URL = 'https://isupghduywzqbmnjgtip.supabase.co'
  const SUPABASE_ANON_KEY = 'sb_publishable_LZEC92mMf_usMKRR9_eSeA_OQCK1dv0'

  function toast(msg, type) {
    const existing = document.getElementById('pp5stc-toast')
    if (existing) existing.remove()
    const div = document.createElement('div')
    div.id = 'pp5stc-toast'
    div.textContent = msg
    Object.assign(div.style, {
      position: 'fixed', right: '16px', bottom: '16px', zIndex: 2147483647,
      padding: '12px 16px', borderRadius: '10px', fontFamily: 'system-ui,sans-serif',
      fontSize: '13px', color: '#fff', maxWidth: '360px', lineHeight: '1.5',
      boxShadow: '0 8px 20px rgba(0,0,0,.25)',
      background: type === 'error' ? '#ef4444' : type === 'success' ? '#16a34a' : '#7c3aed',
    })
    document.body.appendChild(div)
    setTimeout(() => div.remove(), 6000)
  }

  // รองรับสามัญ ม.X/Y, ปวช.X/Y และศาสนา PR X/Y, อก.X/Y, อป.X/Y
  function findMainRoom() {
    const selects = document.querySelectorAll('select')
    for (const sel of selects) {
      const opt = sel.options[sel.selectedIndex]
      const txt = (opt ? opt.textContent : '').trim()
      const match = txt.match(/(ม\.\s*\d+\/\d+|ปวช\.\s*\d+\/\d+|PR\s*\d+\/\d+|อก\.\s*\d+\/\d+|อป\.\s*\d+\/\d+)/i)
      // The export table uses the full room label, including its color/name suffix.
      if (match) return txt.replace(/\s+/g, ' ').trim()
    }
    return ''
  }

  function findCheckDateISO() {
    const inputs = document.querySelectorAll('input[type="text"], input[type="date"]')
    for (const inp of inputs) {
      const v = (inp.value || '').trim()
      const iso = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)
      if (iso) {
        const year = Number(iso[1]) > 2400 ? Number(iso[1]) - 543 : Number(iso[1])
        return `${year}-${String(iso[2]).padStart(2, '0')}-${String(iso[3]).padStart(2, '0')}`
      }
      const m = v.match(/^(\d{1,2})[/\-](\d{1,2})[/\-](\d{4})$/)
      if (m) {
        const [, d, mo, y] = m
        const year = Number(y) > 2400 ? Number(y) - 543 : Number(y)
        return `${year}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`
      }
    }
    const queryDate = new URLSearchParams(location.search).get('ScheduleDate') || ''
    const queryMatch = queryDate.match(/^(\d{1,2})[/\-](\d{1,2})[/\-](\d{4})$/)
    if (queryMatch) {
      const [, d, mo, rawYear] = queryMatch
      const year = Number(rawYear) > 2400 ? Number(rawYear) - 543 : Number(rawYear)
      return `${year}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    }
    return ''
  }

  function findStudentTable() {
    const tables = document.querySelectorAll('table')
    for (const t of tables) {
      const headText = (t.querySelector('thead') || t).textContent || ''
      if ((/รหัสนักเรียน/.test(headText) && /ชื่อ/.test(headText) && /สกุล/.test(headText)) ||
          (/รหัส/.test(headText) && /ชื่อ/.test(headText) && /นามสกุล/.test(headText)) ||
          (/นักเรียน/.test(headText) && /มา/.test(headText) && /สาย/.test(headText) && /ลา/.test(headText) && /ขาด/.test(headText))) return t
    }
    for (const t of tables) {
      const rows = Array.from(t.querySelectorAll('tbody tr'))
      if (rows.some(tr => extractStudentCode(tr, -1) && /มา/.test(tr.textContent) && /สาย/.test(tr.textContent) && /ลา/.test(tr.textContent) && /ขาด/.test(tr.textContent))) return t
    }
    return null
  }

  function extractStudentCode(tr, preferredIndex) {
    const isCode = value => /^\d{4,}$/.test(String(value || '').replace(/\s+/g, '').trim())
    const codeFromMixedText = value => String(value || '').match(/(?:^|\D)(\d{4,})(?=\D|$)/)?.[1] || ''
    const attrNodes = tr.querySelectorAll('[data-student-code], [data-student-id], [data-id], [title], [aria-label]')
    for (const el of attrNodes) {
      for (const key of ['studentCode', 'studentId', 'id']) {
        if (isCode(el.dataset?.[key])) return String(el.dataset[key]).trim()
      }
      if (isCode(el.getAttribute('data-student-code'))) return el.getAttribute('data-student-code').trim()
      if (isCode(el.getAttribute('data-student-id'))) return el.getAttribute('data-student-id').trim()
      if (isCode(el.textContent)) return el.textContent.replace(/\s+/g, '').trim()
    }
    const cells = Array.from(tr.querySelectorAll('td'))
    const preferred = preferredIndex >= 0 ? cells[preferredIndex] : null
    const searchRoots = [preferred, ...cells].filter(Boolean)
    for (const root of searchRoots) {
      if (isCode(root.textContent)) return root.textContent.replace(/\s+/g, '').trim()
      if (root === preferred) {
        const embeddedCode = codeFromMixedText(root.textContent)
        if (embeddedCode) return embeddedCode
      }
      for (const el of root.querySelectorAll('span, small, strong, b, div, p')) {
        if (isCode(el.textContent)) return el.textContent.replace(/\s+/g, '').trim()
      }
    }
    for (const cell of cells) {
      const raw = cell.textContent || ''
      if (/[ก-๙]/.test(raw)) {
        const embeddedCode = codeFromMixedText(raw)
        if (embeddedCode) return embeddedCode
      }
    }
    return ''
  }

  function findMatchingStudentCode(tr, validCodes, preferredIndex) {
    const codes = [...validCodes].sort((a, b) => b.length - a.length)
    const codeInText = value => {
      const text = String(value || '').replace(/\s+/g, '')
      for (const code of codes) {
        let start = text.indexOf(code)
        while (start >= 0) {
          const before = text[start - 1] || ''
          const after = text[start + code.length] || ''
          if (!/\d/.test(before) && !/\d/.test(after)) return code
          start = text.indexOf(code, start + 1)
        }
      }
      return ''
    }

    const nodes = [tr, ...tr.querySelectorAll('[data-student-code], [data-student-id], [data-id], [title], [aria-label]')]
    for (const el of nodes) {
      for (const value of [el.dataset?.studentCode, el.dataset?.studentId, el.dataset?.id,
        el.getAttribute('data-student-code'), el.getAttribute('data-student-id'),
        el.getAttribute('data-id'), el.getAttribute('title'), el.getAttribute('aria-label')]) {
        const code = codeInText(value)
        if (code) return code
      }
    }

    const cells = Array.from(tr.querySelectorAll('td'))
    const orderedCells = preferredIndex >= 0 && cells[preferredIndex]
      ? [cells[preferredIndex], ...cells.filter((_, index) => index !== preferredIndex)]
      : cells
    for (const cell of orderedCells) {
      const code = codeInText(cell.textContent)
      if (code) return code
    }
    return ''
  }

  function normalizeHeader(text) {
    return (text || '').replace(/\s+/g, '').replace(/[^฀-๿a-zA-Z0-9]/g, '')
  }

  function getHeaderIndexes(table) {
    const thead = table.querySelector('thead')
    if (!thead) return { idIndex: -1 }
    const ths = thead.querySelectorAll('tr th')
    let idIndex = -1
    ths.forEach((th, idx) => {
      const norm = normalizeHeader(th.textContent)
      if (norm.includes('รหัส')) idIndex = idx
      else if (idIndex < 0 && norm.includes('นักเรียน')) idIndex = idx
    })
    return { idIndex }
  }

  // pp5-online เก็บสถานะเป็นคีย์อังกฤษ (present/absent/late/excused/sick) — แปลงเป็นข้อความปุ่มของระบบดูแล
  // ระบบดูแลรุ่นใหม่แยก "ลากิจ" กับ "ลาป่วย"; รองรับ "ลา" แบบเดิมเป็น excused ต่อไป
  function statusKeyToLabel(status) {
    switch (status) {
      case 'present': return 'มา'
      case 'late': return 'สาย'
      case 'excused': return 'ลากิจ'
      case 'sick': return 'ลาป่วย'
      case 'absent': return 'ขาด'
      default: return ''
    }
  }

  // ติ๊กปุ่มสถานะในแถว tr ให้ตรงกับ label ที่ต้องการ — หา label/button ที่ข้อความตรงกันแล้วคลิก
  // (วิธีนี้ผ่านการใช้งานจริงมาแล้วจากสคริปต์เดิมที่เชื่อม ระบบดูแล ↔ ปพ.5 ผ่าน Google ชีท)
  function applyStatusToRow(tr, label) {
    if (!label) return false
    const candidates = tr.querySelectorAll('label, button, [role="button"], a, [onclick]')
    for (const el of candidates) {
      const txt = (el.textContent || '').replace(/\s+/g, '').replace(/[^\u0E00-\u0E7F]/g, '')
      const wanted = label.replace(/\s+/g, '').replace(/[^\u0E00-\u0E7F]/g, '')
      if (txt === wanted) { el.click(); return true }
    }
    return false
  }

  function findStudentControlRowByCode(studentCode) {
    const containsCode = value => {
      const text = String(value || '').replace(/\s+/g, '')
      let start = text.indexOf(studentCode)
      while (start >= 0) {
        const before = text[start - 1] || ''
        const after = text[start + studentCode.length] || ''
        if (!/\d/.test(before) && !/\d/.test(after)) return true
        start = text.indexOf(studentCode, start + 1)
      }
      return false
    }
    const codeNodes = Array.from(document.querySelectorAll('body *'))
      .filter(el => !el.closest('#pp5stc-toast') && el.children.length <= 2 && containsCode(el.textContent))
      .sort((a, b) => (a.textContent || '').length - (b.textContent || '').length)

    for (const el of codeNodes) {
      let node = el
      while (node && node !== document.body) {
        const labels = new Set()
        node.querySelectorAll('label, button, [role="button"], a, [onclick]').forEach(control => {
          const text = (control.textContent || '').replace(/\s+/g, '').replace(/[^\u0E00-\u0E7F]/g, '')
          for (const status of ['มา', 'ขาด', 'สาย', 'ลากิจ', 'ลาป่วย', 'ลา']) {
            if (text === status) labels.add(status)
          }
        })
        if (labels.size >= 3) return node
        node = node.parentElement
      }
    }
    return null
  }

  function normalizeStudentName(value) {
    return String(value || '')
      .replace(/\d+/g, '')
      .replace(/[^\u0E00-\u0E7Fa-zA-Z]/g, '')
      .replace(/^(?:นส|นาย|นางสาว|นาง|เด็กหญิง|เด็กชาย|ดญ|ดช)/, '')
  }

  // หน้ารุ่นใหม่แยกรายชื่อนักเรียนกับปุ่มสถานะออกจากตารางรหัสด้านหลัง
  // จับคู่ชื่อจากข้อมูลส่งออก แล้วหากล่องแถวที่มีปุ่มสถานะครบในหน้าต่างเช็คชื่อ
  function findStudentControlRow(studentName) {
    const wanted = normalizeStudentName(studentName)
    if (!wanted) return null
    const nameNodes = Array.from(document.querySelectorAll('body *'))
      .filter(el => !el.closest('#pp5stc-toast') && el.children.length <= 2)
      .map(el => ({ el, text: normalizeStudentName(el.textContent) }))
      .filter(item => item.text === wanted)
      .sort((a, b) => (a.el.textContent || '').length - (b.el.textContent || '').length)

    for (const { el } of nameNodes) {
      let node = el
      while (node && node !== document.body) {
        const labels = new Set()
        node.querySelectorAll('label, button, [role="button"]').forEach(control => {
          const text = (control.textContent || '').replace(/\s+/g, '').replace(/[^\u0E00-\u0E7F]/g, '')
          for (const status of ['มา', 'ขาด', 'สาย', 'ลากิจ', 'ลาป่วย', 'ลา']) {
            if (text === status) labels.add(status)
          }
        })
        if (labels.size >= 3) return node
        node = node.parentElement
      }
    }
    return null
  }

  async function run() {
    const mainRoom = findMainRoom()
    const checkDate = findCheckDateISO()
    if (!mainRoom) { toast('หาห้องเรียนที่เลือกอยู่ไม่เจอ — ตรวจสอบว่าเลือกห้องเรียนไว้แล้ว', 'error'); return }
    if (!checkDate) { toast('หาวันที่บันทึกไม่เจอ — ตรวจสอบว่าเลือกวันที่ไว้แล้ว', 'error'); return }

    toast(`กำลังดึงเช็คชื่อจาก pp5-online (ห้อง ${mainRoom} · ${checkDate})...`, 'info')

    let rows
    try {
      const url = `${SUPABASE_URL}/rest/v1/pp5_attendance_export?main_room=eq.${encodeURIComponent(mainRoom)}&check_date=eq.${checkDate}&select=student_code,student_name,status`
      const res = await fetch(url, {
        headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
      })
      if (!res.ok) throw new Error(`${res.status}`)
      rows = await res.json()
    } catch (err) {
      console.error('[pp5-studentcare-bridge-push]', err)
      toast('ดึงข้อมูลจาก pp5-online ไม่สำเร็จ: ' + (err && err.message || ''), 'error')
      return
    }

    if (!rows.length) {
      toast(`ยังไม่มีเช็คชื่อที่ส่งมาจาก pp5-online สำหรับห้อง ${mainRoom} วันที่ ${checkDate} — ไปกดปุ่ม "ส่งไประบบดูแล" ในหน้าเช็คชื่อ pp5-online ก่อน`, 'error')
      return
    }

    const table = findStudentTable()
    const { idIndex } = table ? getHeaderIndexes(table) : { idIndex: -1 }
    const byCode = Object.fromEntries(rows.map(r => [r.student_code, r.status]))
    const validCodes = Object.keys(byCode)

    let affected = 0
    const matchedCodes = new Set()
    const appliedCodes = new Set()
    table?.querySelectorAll('tbody tr').forEach(tr => {
      const tds = tr.querySelectorAll('td')
      if (!tds.length) return
      const studentCode = findMatchingStudentCode(tr, validCodes, idIndex)
      if (!studentCode || !byCode[studentCode]) return
      matchedCodes.add(studentCode)
      const label = statusKeyToLabel(byCode[studentCode])
      if (applyStatusToRow(tr, label)) {
        affected++
        appliedCodes.add(studentCode)
      }
    })

    rows.forEach(row => {
      const code = String(row.student_code || '')
      if (!code || appliedCodes.has(code)) return
      const controlRow = findStudentControlRowByCode(code) || findStudentControlRow(row.student_name)
      if (!controlRow) return
      matchedCodes.add(code)
      if (applyStatusToRow(controlRow, statusKeyToLabel(row.status))) {
        affected++
        appliedCodes.add(code)
      }
    })

    if (!affected) {
      toast(`ดึงข้อมูลมาได้ ${rows.length} คน แต่ไม่พบแถวปุ่มเช็คชื่อที่จับคู่ได้ (พบรหัสตรง ${matchedCodes.size} คน)`, 'error')
      return
    }
    toast(`✅ ติ๊กสถานะให้แล้ว ${affected}/${rows.length} คน — ตรวจสอบให้ดีแล้วกดปุ่ม "บันทึกข้อมูล" ของระบบดูแลเองนะครับ (สคริปต์นี้ไม่กดบันทึกให้อัตโนมัติ)`, 'success')
  }

  run()
})()
