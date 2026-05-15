import { motion } from 'framer-motion'

export default function Toggle({ checked, onChange, label, id, disabled = false }) {
  return (
    <label
      htmlFor={id}
      className={`flex items-center gap-3 cursor-pointer ${disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
    >
      <div className="relative flex-shrink-0">
        <input
          id={id}
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={e => !disabled && onChange(e.target.checked)}
          aria-label={label}
        />
        <motion.div
          animate={{ backgroundColor: checked ? 'var(--success)' : 'var(--text-tertiary)' }}
          transition={{ duration: 0.2 }}
          className="w-12 h-7 rounded-pill relative"
        >
          <motion.div
            animate={{ x: checked ? 20 : 2 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="absolute top-1.5 w-4 h-4 bg-white rounded-full shadow-sm"
          />
        </motion.div>
      </div>
      {label && <span className="text-body text-[var(--text-primary)]">{label}</span>}
    </label>
  )
}
