import { motion, AnimatePresence } from 'framer-motion'
import { useState, useCallback } from 'react'

const COLORS = ['var(--brand-primary)', 'var(--brand-secondary)', 'var(--brand-tertiary)', 'var(--success)', 'var(--brand-support)']

function Particle({ x, y, color, size }) {
  const angle = Math.random() * 360
  const distance = 60 + Math.random() * 80
  const tx = Math.cos((angle * Math.PI) / 180) * distance
  const ty = -Math.abs(Math.sin((angle * Math.PI) / 180) * distance) - 20
  const rotation = 180 + Math.random() * 180

  return (
    <motion.div
      initial={{ x, y, opacity: 1, scale: 1, rotate: 0 }}
      animate={{
        x: x + tx,
        y: y + ty + 80,
        opacity: 0,
        scale: 0,
        rotate: rotation,
      }}
      transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed pointer-events-none z-[300]"
      style={{
        width: size,
        height: size,
        borderRadius: Math.random() > 0.5 ? '50%' : '30%',
        backgroundColor: color,
      }}
    />
  )
}

export function useConfetti() {
  const [particles, setParticles] = useState([])

  const fire = useCallback((x, y) => {
    const newParticles = Array.from({ length: 6 }, (_, i) => ({
      id: Date.now() + i,
      x: x - 8,
      y: y - 8,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: 8 + Math.random() * 8,
    }))
    setParticles(newParticles)
    setTimeout(() => setParticles([]), 1400)
  }, [])

  const ConfettiLayer = () => (
    <AnimatePresence>
      {particles.map(p => (
        <Particle key={p.id} {...p} />
      ))}
    </AnimatePresence>
  )

  return { fire, ConfettiLayer }
}
