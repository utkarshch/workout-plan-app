import { PHASES } from '../data/phases'

export function parseDate(dateStr) {
  return new Date(dateStr + 'T00:00:00')
}

export function getActivePhaseId(today = new Date()) {
  const todayMs = today.getTime()
  for (const phase of PHASES) {
    const start = parseDate(phase.startDate).getTime()
    const end = parseDate(phase.endDate).getTime()
    if (todayMs >= start && todayMs <= end) {
      return phase.id
    }
  }
  // Before program start
  if (todayMs < parseDate(PHASES[0].startDate).getTime()) return 1
  // After program end
  return PHASES[PHASES.length - 1].id
}

export function getPhaseProgress(phase, today = new Date()) {
  const start = parseDate(phase.startDate).getTime()
  const end = parseDate(phase.endDate).getTime()
  const now = today.getTime()

  if (now < start) return 0
  if (now > end) return 100
  return Math.round(((now - start) / (end - start)) * 100)
}

export function formatDateRange(startDate, endDate) {
  const start = parseDate(startDate)
  const end = parseDate(endDate)
  const opts = { month: 'short', day: 'numeric' }
  return `${start.toLocaleDateString('en-US', opts)} – ${end.toLocaleDateString('en-US', { ...opts, year: 'numeric' })}`
}

export function getDurationWeeks(startDate, endDate) {
  const start = parseDate(startDate)
  const end = parseDate(endDate)
  const diffMs = end.getTime() - start.getTime()
  return Math.ceil(diffMs / (7 * 24 * 60 * 60 * 1000))
}

export function getPhaseTimelineWidth(phase) {
  return getDurationWeeks(phase.startDate, phase.endDate)
}

export function getTotalProgramWeeks() {
  return getDurationWeeks(PHASES[0].startDate, PHASES[PHASES.length - 1].endDate)
}

export function getTodayProgressInTimeline(today = new Date()) {
  const start = parseDate(PHASES[0].startDate).getTime()
  const end = parseDate(PHASES[PHASES.length - 1].endDate).getTime()
  const now = today.getTime()
  if (now < start) return 0
  if (now > end) return 100
  return ((now - start) / (end - start)) * 100
}
