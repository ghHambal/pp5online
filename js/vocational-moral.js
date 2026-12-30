export const VOCATIONAL_MORAL_GROUPS = {
  ACDMVOC: { label: 'สามัญ ปวช.', key: 'vocationalMoralGeneralVisible', visibleByDefault: true },
  AGMVOC: { label: 'ศาสนา ปวช.', key: 'vocationalMoralReligionVisible', visibleByDefault: false },
}

export const VOCATIONAL_MORAL_COLUMNS = [
  { key: 'cleanliness', label: 'ความสะอาด', max: 15 },
  { key: 'prayer', label: 'ละหมาด', max: 5 },
]
export const VOCATIONAL_MORAL_MAX = VOCATIONAL_MORAL_COLUMNS.reduce((total, column) => total + column.max, 0)
export const VOCATIONAL_COURSE_MAX = 100 - VOCATIONAL_MORAL_MAX

export function vocationalMoralVisible(config, subjectGroup) {
  const group = VOCATIONAL_MORAL_GROUPS[subjectGroup]
  if (!group) return false
  const value = config[group.key]
  return value == null ? group.visibleByDefault : String(value) === 'true'
}

export function vocationalMoralApplies(config, year, semester) {
  // Keep existing terms on their original grading rules.
  const [startYear, startSemester] = String(config.vocationalMoralStartTerm ?? '').split('-').map(Number)
  return startYear > 0 && startSemester > 0
    && (year > startYear || (year === startYear && semester >= startSemester))
}

export function vocationalMoralTotal(scores) {
  if (scores?.cleanliness == null || scores?.prayer == null) return null
  return Number(scores.cleanliness) + Number(scores.prayer)
}

export function vocationalCoursePoints(raw, max) {
  return max > 0 ? Math.min(1, Math.max(0, raw / max)) * VOCATIONAL_COURSE_MAX : 0
}

export function formatMoralPoints(value) {
  return value == null ? '—' : String(Number(Number(value).toFixed(2)))
}
