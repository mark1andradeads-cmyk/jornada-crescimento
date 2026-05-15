import { motion } from 'framer-motion'

const variants = {
  primary: 'bg-[var(--brand-primary)] text-[var(--text-primary)] hover:brightness-95',
  secondary: 'border border-[var(--brand-primary)] border-[1.5px] bg-transparent text-[var(--text-primary)]',
  ghost: 'bg-transparent text-[var(--text-primary)] underline-offset-2 hover:underline',
  premium: 'bg-gradient-to-r from-[var(--brand-support)] to-[var(--premium)] text-[var(--text-primary)]',
  danger: 'bg-transparent text-[var(--alert)] border border-[var(--alert)]',
}

const sizes = {
  sm: 'h-10 px-5 text-[14px]',
  md: 'h-[52px] px-6 text-[15px]',
  lg: 'h-[60px] px-8 text-[16px]',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  onClick,
  type = 'button',
  className = '',
  'aria-label': ariaLabel,
}) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
      transition={{ duration: 0.15 }}
      aria-label={ariaLabel}
      aria-busy={loading}
      className={[
        'inline-flex items-center justify-center font-body font-[500] rounded-pill',
        'transition-all duration-150 select-none cursor-pointer',
        'focus-visible:outline-2 focus-visible:outline-[var(--brand-primary)] focus-visible:outline-offset-2',
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        fullWidth ? 'w-full' : '',
        disabled || loading ? 'opacity-40 cursor-not-allowed' : '',
        className,
      ].join(' ')}
    >
      {loading ? (
        <span className="w-5 h-5 rounded-full border-2 border-current border-t-transparent animate-spin" />
      ) : children}
    </motion.button>
  )
}
