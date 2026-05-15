import tips from '../data/dailyTips.json'
import { getDayOfYear } from './ageCalculator'

function hashBabyId(id) {
  if (!id) return 0
  return String(id).split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
}

export function selectTip(phaseId, babyId) {
  const phaseTips = tips[phaseId]
  if (!phaseTips || phaseTips.length === 0) return null

  const day = getDayOfYear()
  const hash = hashBabyId(babyId)
  const idx = (day + hash) % phaseTips.length

  return phaseTips[idx]
}

export function selectRandomTip(phaseId) {
  const phaseTips = tips[phaseId]
  if (!phaseTips || phaseTips.length === 0) return null
  return phaseTips[Math.floor(Math.random() * phaseTips.length)]
}
