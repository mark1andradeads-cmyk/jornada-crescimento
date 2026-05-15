import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Input({
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder = ' ',
  min,
  max,
  required,
  id,
  className = '',
  inputProps = {},
}) {
  const [focused, setFocused] = useState(false)
  const hasValue = value !== '' && value !== null && value !== undefined
  const labelUp = focused || hasValue

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          required={required}
          min={min}
          max={max}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={[
            'w-full h-14 rounded-input bg-[var(--bg-card)] border transition-all duration-200',
            'pt-5 pb-1 px-4 text-body text-[var(--text-primary)]',
            'focus:outline-none',
            focused
              ? 'border-[var(--brand-primary)]'
              : 'border-[var(--divider)]',
            error ? 'border-[var(--alert)]' : '',
          ].join(' ')}
          {...inputProps}
        />
        <motion.label
          htmlFor={id}
          animate={labelUp ? { y: -8, scale: 0.8 } : { y: 0, scale: 1 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          style={{ originX: 0 }}
          className="absolute left-4 top-4 text-[var(--text-secondary)] text-body pointer-events-none"
        >
          {label}
        </motion.label>
      </div>
      {error && (
        <p id={`${id}-error`} className="text-caption text-[var(--alert)] mt-1 ml-1">
          {error}
        </p>
      )}
    </div>
  )
}
