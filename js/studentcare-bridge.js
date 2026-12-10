// js/studentcare-bridge.js — โหลดผ่าน bookmarklet ตอนอยู่ในหน้าระบบดูแล (azizstan.net/StudentCareV4)
// อ่านตารางเช็คชื่อบนหน้าจอ (DOM) แล้วส่งเข้า external_attendance_staging ของ pp5-online
// ไม่ใช่ userscript/extension — โหลดผ่าน <script src> ธรรมดา รันครั้งเดียวตอนคลิก bookmark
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
      background: type === 'error' ? '#ef4444' : type === 'success' ? '#16a34a' : '#eb2599',
    })
    document.body.appendChild(div)
    setTimeout(() => div.remove(), 6000)
  }

  // ── หาห้องเรียนที่กำลังเปิดอยู่ (รองรับสามัญ ม.X/Y, ปวช.X/Y และศาสนา PR X/Y, อก.X/Y, อป.X/Y) ──
  function findMainRoom() {
    const selects = document.querySelectorAll('select')
    for (const sel of selects) {
      const opt = sel.options[sel.selectedIndex]
      const txt = (opt ? opt.textContent : '').trim()
      const match = txt.match(/(ม\.\s*\d+\/\d+|ปวช\.\s*\d+\/\d+|PR\s*\d+\/\d+|อก\.\s*\d+\/\d+|อป\.\s*\d+\/\d+)/i)
      // PP5 keys rooms by the full roster label (for example "ม.6/8 Amber").
      // Keep the suffix so staged rows match the room value selected in PP5.
      if (match) return txt.replace(/\s+/g, ' ').trim()
    }
    return ''
  }

  // ── หาวันที่บันทึกอยู่ (dd/mm/yyyy ค.ศ. ตามที่หน้าเว็บแสดง) → แปลงเป็น ISO ──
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

  // ── หาตารางรายชื่อนักเรียน ──
  function findStudentTable() {
    const tables = document.querySelectorAll('table')
    for (const t of tables) {
      const headText = (t.querySelector('thead') || t).textContent || ''
      if ((/รหัสนักเรียน/.test(headText) && /ชื่อ/.test(headText) && /สกุล/.test(headText)) ||
          (/รหัส/.test(headText) && /ชื่อ/.test(headText) && /นามสกุล/.test(headText)) ||
          (/นักเรียน/.test(headText) && /มา/.test(headText) && /สาย/.test(headText) && /ลา/.test(headText) && /ขาด/.test(headText))) return t
    }
    // หน้ารุ่นใหม่แสดงรหัสไว้ใต้ชื่อในคอลัมน์ "นักเรียน" แทนหัวคอลัมน์รหัส/ชื่อ/สกุลแยกกัน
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
    // Older table headers may omit a separate ID column; the composite student
    // cell still contains the numeric code beneath the name.
    for (const cell of cells) {
      const raw = cell.textContent || ''
      if (/[ก-๙]/.test(raw)) {
        const embeddedCode = codeFromMixedText(raw)
        if (embeddedCode) return embeddedCode
      }
    }
    return ''
  }

  function normalizeHeader(text) {
    return (text || '').replace(/\s+/g, '').replace(/[^฀-๿a-zA-Z0-9]/g, '')
  }

  function getHeaderIndexes(table) {
    const thead = table.querySelector('thead')
    if (!thead) return { idIndex: -1, nameIndex: -1 }
    const ths = thead.querySelectorAll('tr th')
    let idIndex = -1, nameIndex = -1
    ths.forEach((th, idx) => {
      const norm = normalizeHeader(th.textContent)
      if (norm.includes('รหัส')) idIndex = idx
      else if (idIndex < 0 && norm.includes('นักเรียน')) idIndex = idx
      if (norm.includes('ชื่อสกุล') || norm.includes('ชื่อนักเรียน')) nameIndex = idx
    })
    return { idIndex, nameIndex }
  }

  // มา→present, สาย→late, ลากิจ→excused, ลาป่วย→sick, ขาด→absent
  function mapTextToStatusKey(txt) {
    // Strip icons/checkmarks as the refreshed StudentCare buttons include them
    // in their textContent even though only the Thai label is visible.
    const compact = (txt || '').replace(/\s+/g, '').replace(/[^\u0E00-\u0E7F]/g, '')
    if (/^มา/.test(compact)) return 'present'
    if (/สาย/.test(compact)) return 'late'
    if (/^ลาป่วย/.test(compact)) return 'sick'
    if (/^ลากิจ/.test(compact)) return 'excused'
    if (/^ลา/.test(compact)) return 'excused'
    if (/ขาด/.test(compact)) return 'absent'
    return ''
  }

  function mapStatusControlText(txt) {
    const compact = (txt || '').replace(/\s+/g, '').replace(/[^\u0E00-\u0E7F]/g, '')
    if (compact === 'มา' || compact === 'มาเรียน') return 'present'
    if (compact === 'สาย') return 'late'
    if (compact === 'ลาป่วย') return 'sick'
    if (compact === 'ลากิจ') return 'excused'
    if (compact === 'ลา') return 'excused'
    if (compact === 'ขาด' || compact === 'ขาดเรียน') return 'absent'
    return ''
  }

  function isSelectedStatusControl(el) {
    if (el.matches('[aria-checked="true"], [aria-pressed="true"], [data-selected="true"], [data-state="checked"]')) return true
    const className = typeof el.className === 'string' ? el.className : ''
    if (/(^|[\s_-])(active|selected|checked|btn-success|btn-warning|btn-info|btn-danger)([\s_-]|$)/i.test(className)) return true
    if (/bg-(green|emerald|yellow|amber|blue|sky|red|rose|orange)-|bg-\[#/i.test(className)) return true

    // StudentCare's new buttons use filled status colors; older checks based on
    // Bootstrap class names do not recognize these selected buttons.
    try {
      const color = getComputedStyle(el).backgroundColor
      const match = color.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([\d.]+))?\)/i)
      if (!match || (match[4] !== undefined && Number(match[4]) < 0.15)) return false
      const rgb = match.slice(1, 4).map(Number)
      const max = Math.max(...rgb), min = Math.min(...rgb)
      const saturation = max === 0 ? 0 : (max - min) / max
      return saturation > 0.12 && max - min > 28
    } catch (_) {
      return false
    }
  }

  function detectStatusFromRow(tr) {
    let el = tr.querySelector('input[type="radio"]:checked, input[type="checkbox"]:checked')
    if (el) {
      let txt = ''
      if (el.id) {
        const lbl = tr.querySelector(`label[for="${el.id}"]`)
        if (lbl) txt = (lbl.textContent || '').trim()
      }
      if (!txt) { const wrapLbl = el.closest('label'); if (wrapLbl) txt = (wrapLbl.textContent || '').trim() }
      if (!txt) txt = (el.value || '').trim()
      const code = mapTextToStatusKey(txt)
      if (code) return code
    }
    // StudentCare's refreshed attendance grid renders some status controls as
    // clickable divs instead of buttons. Scan descendants by exact label so
    // nested icon/text wrappers are covered without interpreting the whole row.
    const candidates = tr.querySelectorAll('*')
    for (const c of candidates) {
      const code = mapStatusControlText(c.textContent || c.getAttribute('aria-label') || '')
      if (code && isSelectedStatusControl(c)) return code
    }
    return ''
  }

  function isStatusButtonsCell(raw) {
    const compact = raw.replace(/\s+/g, '')
    return /มา/.test(compact) && /สาย/.test(compact) && /ลา/.test(compact) && /ขาด/.test(compact)
  }

  function isVisibleElement(el) {
    if (!el || !el.getClientRects || !el.getClientRects().length) return false
    const style = getComputedStyle(el)
    return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity || 1) > 0
  }

  function collectAttendanceFromVisibleRows() {
    // Read rendered text nodes directly. StudentCare has changed the row markup
    // several times; the student code may be nested in a wrapper that is not a
    // leaf element, so filtering elements by child count can miss every row.
    const codeNodes = []
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const textNode = walker.currentNode
      const text = (textNode.nodeValue || '').trim()
      const parent = textNode.parentElement
      if (!parent || !isVisibleElement(parent)) continue
      const match = text.match(/(?:^|\D)(\d{4,})(?=\D|$)/)
      if (match) codeNodes.push({ node: parent, studentCode: match[1] })
    }
    const rows = []
    const seen = new Set()

    for (const { node: codeNode, studentCode } of codeNodes) {
      if (!studentCode || seen.has(studentCode)) continue

      let node = codeNode
      let depth = 0
      while (node && node !== document.body && depth++ < 12) {
        const rowText = (node.textContent || '').trim()
        if (rowText.length > 700) break
        const codesInAncestor = [...new Set(rowText.match(/\d{4,}/g) || [])]
        const controls = [node, ...node.querySelectorAll('*')].filter(isVisibleElement)
        const selected = controls.map(control => {
          const label = control.textContent || control.getAttribute('aria-label') || ''
          const status = mapStatusControlText(label)
          if (!status) return null
          // Some versions put the selected color on a wrapper around the label.
          let selectedControl = control
          for (let i = 0; i < 3 && selectedControl && !isSelectedStatusControl(selectedControl); i++) {
            const parent = selectedControl.parentElement
            if (!parent || mapStatusControlText(parent.textContent || '') !== status) break
            selectedControl = parent
          }
          return { status, selected: isSelectedStatusControl(selectedControl) }
        }).find(control => control && control.selected)
        if (selected && codesInAncestor.length === 1 && codesInAncestor[0] === studentCode) {
          const name = Array.from(node.querySelectorAll('span, small, strong, b, div, p'))
            .filter(el => isVisibleElement(el) && el.children.length <= 1)
            .map(el => (el.textContent || '').trim())
            .filter(text => text.length > 4 && /[ก-๙]/.test(text) && !/\d/.test(text) && !mapStatusControlText(text))
            .sort((a, b) => a.length - b.length)[0] || ''
          rows.push({ studentCode, status: selected.status, name })
          seen.add(studentCode)
          break
        }
        node = node.parentElement
      }
    }
    return rows
  }

  function collectAttendanceFromPage() {
    const table = findStudentTable()
    if (!table) return collectAttendanceFromVisibleRows()
    const { idIndex, nameIndex } = getHeaderIndexes(table)
    const rows = []
    table.querySelectorAll('tbody tr').forEach(tr => {
      const tds = tr.querySelectorAll('td')
      if (!tds.length) return
      let studentCode = '', name = ''
      if (idIndex >= 0 && idIndex < tds.length) {
        const raw = (tds[idIndex].textContent || '').replace(/\s+/g, '').trim()
        if (/^\d{4,}$/.test(raw)) studentCode = raw
      }
      if (nameIndex >= 0 && nameIndex < tds.length) name = (tds[nameIndex].textContent || '').trim()
      if (!studentCode) {
        studentCode = extractStudentCode(tr, idIndex)
      }
      if (!name) {
        for (const td of tds) {
          const raw = (td.textContent || '').trim()
          if (!raw || isStatusButtonsCell(raw)) continue
          if (/[ก-๙]/.test(raw) && !/\d/.test(raw)) { name = raw; break }
        }
      }
      if (!studentCode) return
      const status = detectStatusFromRow(tr)
      rows.push({ studentCode, status, name })
    })
    return rows.some(row => row.status) ? rows : collectAttendanceFromVisibleRows()
  }

  // ระบบดูแลบางรุ่นมีตัวเลือกเฉพาะห้องสามัญ แต่ข้อมูลนักเรียนใน PP5 มีห้องศาสนาอีกชื่อหนึ่ง
  // อ่านคู่ห้องจาก student_code โดยตรง แทนการเดาจาก prefix ของชื่อห้อง
  async function fetchStudentRooms(studentCodes) {
    const codes = [...new Set(studentCodes.filter(Boolean))]
    const byCode = new Map()
    for (let i = 0; i < codes.length; i += 100) {
      const chunk = codes.slice(i, i + 100)
      const query = new URLSearchParams({
        select: 'student_code,main_room,religion_room',
        student_code: `in.(${chunk.join(',')})`,
      })
      const res = await fetch(`${SUPABASE_URL}/rest/v1/students?${query}`, {
        headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
      })
      if (!res.ok) throw new Error(`อ่านคู่ห้องนักเรียนไม่สำเร็จ (${res.status})`)
      const rows = await res.json()
      rows.forEach(row => byCode.set(String(row.student_code), row))
    }
    return byCode
  }

  function roomAliasesForStudent(student, selectedRoom) {
    const aliases = []
    if (student && student.main_room === selectedRoom && student.religion_room) aliases.push(student.religion_room)
    if (student && student.religion_room === selectedRoom && student.main_room) aliases.push(student.main_room)
    return aliases
  }

  async function run() {
    const mainRoom = findMainRoom()
    const checkDate = findCheckDateISO()
    if (!mainRoom) { toast('หาห้องเรียนที่เลือกอยู่ไม่เจอ — ตรวจสอบว่าเลือกห้องเรียนไว้แล้ว', 'error'); return }
    if (!checkDate) { toast('หาวันที่บันทึกไม่เจอ — ตรวจสอบว่าเลือกวันที่ไว้แล้ว', 'error'); return }

    const rows = collectAttendanceFromPage()
    const withStatus = rows.filter(r => r.status)
    if (!withStatus.length) {
      toast(rows.length
        ? `พบรายชื่อ ${rows.length} คน แต่ยังอ่านปุ่มสถานะที่เลือกไม่ออก — ตรวจสอบปุ่ม มา/สาย/ลา/ขาด บนหน้า`
        : 'ไม่พบแถวรายชื่อนักเรียนในตารางเช็คชื่อหน้านี้', 'error')
      return
    }

    let studentRooms
    try {
      studentRooms = await fetchStudentRooms(withStatus.map(r => r.studentCode))
    } catch (err) {
      console.error('[pp5-studentcare-bridge] room lookup failed', err)
      toast('จับคู่ห้องสามัญ/ศาสนาไม่สำเร็จ — กรุณาลองใหม่อีกครั้ง', 'error')
      return
    }

    toast(`กำลังส่งข้อมูล ${withStatus.length} คน (ห้อง ${mainRoom} · ${checkDate}) เข้า pp5-online...`, 'info')

    const payload = withStatus.flatMap(r => {
      const student = studentRooms.get(String(r.studentCode))
      const roomKeys = [...new Set([mainRoom, ...roomAliasesForStudent(student, mainRoom)].filter(Boolean))]
      return roomKeys.map(room => ({
        main_room: room, check_date: checkDate, student_code: r.studentCode,
        status: r.status, raw_name: r.name, source: 'studentcare_v4',
      }))
    })

    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/external_attendance_staging?on_conflict=main_room,check_date,student_code`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          Prefer: 'resolution=merge-duplicates,return=minimal',
        },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const text = await res.text().catch(() => '')
        throw new Error(`${res.status} ${text}`.slice(0, 200))
      }
      const roomCount = new Set(payload.map(r => r.main_room)).size
      toast(`✅ ส่งสำเร็จ ${withStatus.length} คน ครอบคลุม ${roomCount} ชื่อห้อง — ไปเปิดหน้าเช็คชื่อวิชาใน pp5-online ได้เลย`, 'success')
    } catch (err) {
      console.error('[pp5-studentcare-bridge]', err)
      toast('ส่งข้อมูลไม่สำเร็จ: ' + (err && err.message || ''), 'error')
    }
  }

  run()
})()
