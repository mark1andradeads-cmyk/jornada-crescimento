export function diasDeVida(birthDate) {
  if (!birthDate) return 0
  const birth = new Date(birthDate)
  const now = Date.now()
  return Math.max(0, Math.floor((now - birth.getTime()) / 86400000))
}

export function humanizedAge(birthDate) {
  const days = diasDeVida(birthDate)

  if (days < 30) {
    return days === 1 ? '1 dia' : `${days} dias`
  }

  if (days < 90) {
    const months = Math.floor(days / 30)
    const remDays = days % 30
    const mStr = months === 1 ? '1 mês' : `${months} meses`
    if (remDays === 0) return mStr
    const dStr = remDays === 1 ? '1 dia' : `${remDays} dias`
    return `${mStr} e ${dStr}`
  }

  if (days < 365) {
    const months = Math.floor(days / 30)
    return `${months} meses`
  }

  const years = Math.floor(days / 365)
  const remMonths = Math.floor((days % 365) / 30)
  const yStr = years === 1 ? '1 ano' : `${years} anos`
  if (remMonths === 0) return yStr
  const mStr = remMonths === 1 ? '1 mês' : `${remMonths} meses`
  return `${yStr} e ${mStr}`
}

export function phaseAndDaysText(birthDate, phaseName) {
  const days = diasDeVida(birthDate)
  const years = Math.floor(days / 365)
  const remDays = days % 365
  const months = Math.floor(remDays / 30)
  const remD = remDays % 30

  let ageParts = []
  if (years > 0) ageParts.push(`${years} ${years === 1 ? 'ano' : 'anos'}`)
  if (months > 0) ageParts.push(`${months} ${months === 1 ? 'mês' : 'meses'}`)
  if (remD > 0 || ageParts.length === 0) ageParts.push(`${remD} ${remD === 1 ? 'dia' : 'dias'}`)

  return `${phaseName} — ${ageParts.join(', ')}`
}

export function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Bom dia'
  if (hour < 18) return 'Boa tarde'
  return 'Boa noite'
}

export function getDayOfYear() {
  const now = new Date()
  const start = new Date(now.getFullYear(), 0, 0)
  const diff = now - start
  return Math.floor(diff / 86400000)
}
