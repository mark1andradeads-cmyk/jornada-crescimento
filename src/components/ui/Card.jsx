const variants = {
  default: 'bg-[var(--bg-card)] shadow-soft',
  elevated: 'bg-[var(--bg-card)] shadow-elevated',
  tinted: 'bg-[var(--bg-elevated)]',
  dashed: 'bg-transparent border border-dashed border-[var(--divider)]',
  primary: 'bg-[var(--brand-primary)] bg-opacity-20',
}

export default function Card({
  children,
  variant = 'default',
  padding = 'p-5',
  className = '',
  onClick,
  role,
  tabIndex,
  'aria-label': ariaLabel,
}) {
  const interactive = !!onClick
  return (
    <div
      onClick={onClick}
      role={role || (interactive ? 'button' : undefined)}
      tabIndex={tabIndex !== undefined ? tabIndex : interactive ? 0 : undefined}
      aria-label={ariaLabel}
      onKeyDown={interactive ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick(e) } : undefined}
      className={[
        'rounded-card',
        padding,
        variants[variant] || variants.default,
        interactive ? 'cursor-pointer active:brightness-95 transition-all' : '',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  )
}
