function parseScore(value) {
  if (value === null) return null
  if ((typeof value !== 'number' && typeof value !== 'string') || !/^\d+(?:\.\d{1,2})?$/.test(String(value))) {
    throw new Error('พบคะแนน ZeroWaste ที่ไม่ใช่ตัวเลขในรูปแบบที่รองรับ')
  }
  return Number(value)
}

export function extractZeroWasteScores(data, source, scoreSet, term) {
  if (data.academicYear !== Number(term.year) || data.termNo !== Number(term.semester) || !Array.isArray(data[source])) {
    throw new Error('ข้อมูลจาก ZeroWaste ไม่ตรงภาคเรียนหรือไม่มีรายการคะแนนของแหล่งที่เลือก')
  }
  const finalized = data.roundsFinalized
  if (!Array.isArray(finalized) || finalized.some(number => !Number.isInteger(number) || number < 1)) {
    throw new Error('ZeroWaste ไม่ได้ระบุรอบที่ยืนยันแล้วในรูปแบบที่รองรับ')
  }
  const rounds = [...new Set(finalized)].sort((a, b) => a - b)
  const termComplete = data.termComplete === true
  const sourceMax = parseScore(data.finalMax)
  const round = scoreSet === 'latest' ? rounds.at(-1) : scoreSet === 'term' ? null : Number(scoreSet.slice(6))
  if (scoreSet !== 'term' && scoreSet !== 'latest' && !rounds.includes(round)) {
    throw new Error('รอบที่เลือกยังไม่ได้รับการยืนยันใน ZeroWaste')
  }
  const period = scoreSet === 'term' ? 'term' : round ? `round:${round}` : null
  const available = scoreSet === 'term' ? termComplete : Boolean(round)
  const scores = []
  let noScore = 0
  for (const record of data[source]) {
    if (!available) { noScore++; continue }
    if (!record || typeof record !== 'object' || Array.isArray(record)) throw new Error('พบรายการ ZeroWaste ที่ไม่ถูกต้อง')
    const rawIdentifier = source === 'classes' ? record.display : record.studentCode
    const identifier = typeof rawIdentifier === 'string' ? rawIdentifier.trim() : ''
    let score
    if (scoreSet === 'term') {
      score = parseScore(record.termScore)
    } else {
      if (!Array.isArray(record.rounds)) throw new Error('ZeroWaste ไม่ได้ส่งรายละเอียดคะแนนรายรอบ')
      const records = record.rounds.filter(item => item?.roundNo === round && item.status === 'finalized')
      if (records.length > 1) throw new Error('ZeroWaste ส่งผลคะแนนรอบเดียวกันซ้ำในรายการเดียว')
      score = records.length === 1 ? parseScore(records[0].total) : null
    }
    if (score === null) noScore++
    else scores.push({ identifier, score })
  }
  return { scores, sourceMax, period, rounds, termComplete, noScore, total: data[source].length }
}
