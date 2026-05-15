import { motion } from 'framer-motion'

const colorMap = {
  default: 'bg-[var(--bg-elevated)] text-[var(--text-secondary)]',
  active: 'bg-[var(--brand-primary)] text-[var(--text-primary)]',
  secondary: 'bg-[var(--brand-secondary)] text-white',
  support: 'bg-[var(--brand-support)] text-[var(--text-primary)]',
  success: 'bg-[var(--success)] text-white',
  alert: 'bg-[var(--alert)] bg-opacity-15 text-[var(--alert)]',
  premium: 'bg-[var(--premium)] text-white',
  motor: 'bg-[#D4B5D0] text-[#5E3A5C]',
  cognitive: 'bg-[var(--brand-tertiary)] text-[#2C4A60]',
  social: 'bg-[var(--brand-primary)] text-[#5E2C28]',
  sensory: 'bg-[var(--brand-support)] text-[#5E4820]',
  routine: 'bg-[var(--brand-secondary)] text-[#1E3C30]',
}

export default function Chip({ children, color = 'default', active, onClick, className = '' }) {
  const resolvedColor = active ? 'active' : color
  return (
    <motion.span
      whileTap={onClick ? { scale: 0.95 } : {}}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter') onClick(e) } : undefined}
      className={[
        'inline-flex items-center px-3.5 py-2 rounded-pill text-micro font-body font-[500]',
        'select-none transition-colors duration-150',
        colorMap[resolvedColor] || colorMap.default,
        onClick ? 'cursor-pointer' : '',
        className,
      ].join(' ')}
    >
      {children}
    </motion.span>
  )
}
