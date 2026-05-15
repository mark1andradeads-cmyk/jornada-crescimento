const sizeMap = {
  32: 'w-8 h-8 text-[11px]',
  48: 'w-12 h-12 text-[14px]',
  64: 'w-16 h-16 text-[18px]',
  96: 'w-24 h-24 text-[24px]',
  120: 'w-[120px] h-[120px] text-[30px]',
}

export default function Avatar({ name, photo, size = 48, className = '', onClick, 'aria-label': ariaLabel, ...rest }) {
  const cls = sizeMap[size] || sizeMap[48]
  const initials = name
    ? name.trim().split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
    : '?'

  return (
    <div
      onClick={onClick}
      aria-label={ariaLabel}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={[
        cls,
        'rounded-full overflow-hidden flex items-center justify-center flex-shrink-0',
        'bg-[var(--brand-primary)] font-display font-[500] text-[var(--text-primary)]',
        onClick ? 'cursor-pointer' : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {photo ? (
        <img src={photo} alt={name || 'Avatar'} className="w-full h-full object-cover" />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  )
}
