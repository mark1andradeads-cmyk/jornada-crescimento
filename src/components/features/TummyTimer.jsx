import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Button from '../ui/Button'
import { useBaby } from '../../context/BabyContext'
import { useToast } from '../ui/Toast'

const SIZE = 220
const STROKE = 12
const R = (SIZE - STROKE * 2) / 2
const CIRC = 2 * Math.PI * R
const MAX_SECONDS = 3600

function fmt(s) {
  const m = Math.floor(s / 60).toString().padStart(2, '0')
  const sec = (s % 60).toString().padStart(2, '0')
  return `${m}:${sec}`
}

export default function TummyTimer({ goalSeconds = 900 }) {
  const [running, setRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const intervalRef = useRef(null)
  const { saveTummySession } = useBaby()
  const { show } = useToast()

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setElapsed(prev => {
          if (prev >= MAX_SECONDS) {
            clearInterval(intervalRef.current)
            setRunning(false)
            return prev
          }
          return prev + 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  const handleSave = () => {
    if (elapsed < 5) { show('Sessão muito curta para guardar.', 'warning'); return }
    saveTummySession({ date: new Date().toISOString().split('T')[0], durationSeconds: elapsed })
    setElapsed(0)
    setRunning(false)
    show('Sessão guardada. Cada segundo conta!', 'success')
  }

  const progress = Math.min(elapsed / goalSeconds, 1)
  const offset = CIRC - progress * CIRC

  return (
    <div className="flex flex-col items-center gap-6">
      <motion.div
        animate={running ? { scale: [1, 1.03, 1] } : { scale: 1 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
        aria-live="polite"
        aria-label={`Cronômetro: ${fmt(elapsed)}`}
      >
        <svg width={SIZE} height={SIZE} style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={R}
            fill="none" stroke="var(--divider)" strokeWidth={STROKE}
          />
          <motion.circle
            cx={SIZE / 2} cy={SIZE / 2} r={R}
            fill="none"
            stroke="var(--brand-secondary)"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRC}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display font-[500]" style={{ fontSize: 48, color: 'var(--text-primary)' }}>
            {fmt(elapsed)}
          </span>
          <span className="text-caption">tempo de hoje</span>
        </div>
      </motion.div>

      <div className="flex gap-3">
        {!running ? (
          <Button onClick={() => setRunning(true)} variant="primary" size="md">Iniciar</Button>
        ) : (
          <Button onClick={() => setRunning(false)} variant="secondary" size="md">Pausar</Button>
        )}
        <Button
          onClick={handleSave}
          variant="ghost"
          size="md"
          disabled={elapsed < 5}
        >
          Guardar sessão
        </Button>
      </div>
    </div>
  )
}
