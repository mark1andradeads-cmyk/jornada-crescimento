import phases from '../data/phases.json'

export function findPhaseByDays(days) {
  if (days === null || days === undefined) return null
  return phases.find(p => days >= p.ageDaysMin && days <= p.ageDaysMax) || null
}

export function phaseProgress(days, phase) {
  if (!phase) return 0
  const range = phase.ageDaysMax - phase.ageDaysMin
  if (range <= 0) return 100
  const elapsed = days - phase.ageDaysMin
  return Math.min(100, Math.max(0, Math.round((elapsed / range) * 100)))
}

export function getNextPhase(currentPhaseId) {
  const idx = phases.findIndex(p => p.id === currentPhaseId)
  if (idx === -1 || idx >= phases.length - 1) return null
  return phases[idx + 1]
}

export function getPhaseDaysStart(birthDate, phase) {
  if (!birthDate || !phase) return null
  const birth = new Date(birthDate)
  const phaseStart = new Date(birth.getTime() + phase.ageDaysMin * 86400000)
  return phaseStart
}

export function getAllPhases() {
  return phases
}
