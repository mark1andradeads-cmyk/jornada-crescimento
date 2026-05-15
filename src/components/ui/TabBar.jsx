import { NavLink, useLocation } from 'react-router-dom'
import { Home, Map, Activity, BookOpen, User } from 'lucide-react'
import { useAudio } from '../../context/AudioContext'

const tabs = [
  { to: '/home', label: 'Hoje', Icon: Home },
  { to: '/journey', label: 'Jornada', Icon: Map },
  { to: '/tummy-time', label: 'Estímulo', Icon: Activity },
  { to: '/library', label: 'Saber', Icon: BookOpen },
  { to: '/profile', label: 'Perfil', Icon: User },
]

export default function TabBar() {
  const location = useLocation()
  const { currentAudio } = useAudio()

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full z-50"
      style={{
        maxWidth: 480,
        height: currentAudio ? 128 : 80,
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--divider)',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
    >
      <div className="flex items-center justify-around h-20 px-2">
        {tabs.map(({ to, label, Icon }) => {
          const active = location.pathname === to || location.pathname.startsWith(to + '/')
          return (
            <NavLink
              key={to}
              to={to}
              aria-current={active ? 'page' : undefined}
              className="flex flex-col items-center gap-0.5 min-w-[44px] min-h-[44px] justify-center relative"
            >
              {active && (
                <span
                  className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-6 h-[3px] rounded-full"
                  style={{ background: 'var(--brand-primary)' }}
                />
              )}
              <Icon
                size={22}
                strokeWidth={active ? 2 : 1.5}
                color={active ? 'var(--brand-primary)' : 'var(--text-tertiary)'}
                fill={active ? 'var(--brand-primary)' : 'none'}
              />
              <span
                className="text-micro"
                style={{ color: active ? 'var(--brand-primary)' : 'var(--text-tertiary)' }}
              >
                {label}
              </span>
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
