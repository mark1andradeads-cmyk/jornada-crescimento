import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { storage } from '../utils/storage'

function LeafIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M6 22C6 22 8 12 18 8C18 8 22 6 24 4C24 4 24 10 20 16C16 22 8 22 6 22Z"
        stroke="var(--text-primary)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M6 22L14 14" stroke="var(--text-primary)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export default function Splash() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => {
      const done = storage.get('onboardingComplete')
      navigate(done ? '/home' : '/onboarding/welcome', { replace: true })
    }, 2200)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center"
      style={{
        background: 'linear-gradient(180deg, var(--brand-primary) 0%, var(--bg-primary) 100%)',
        maxWidth: 480,
        left: '50%',
        transform: 'translateX(-50%)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
        className="flex flex-col items-center gap-4"
      >
        <div className="flex items-center gap-3">
          <LeafIcon />
          <h1 className="text-display-xl" style={{ fontStyle: 'normal' }}>
            Jornada do Crescimento
          </h1>
        </div>
        <p className="text-caption text-center" style={{ color: 'var(--text-secondary)' }}>
          Desenvolvimento infantil com ciência
        </p>
      </motion.div>
    </div>
  )
}
