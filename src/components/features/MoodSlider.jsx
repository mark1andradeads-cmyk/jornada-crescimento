import { motion } from 'framer-motion'
import { useBaby } from '../../context/BabyContext'
import { useToast } from '../ui/Toast'
import { useState } from 'react'

const moods = [
  { value: 1, label: 'Exausta', color: '#C9D5E0', emoji: '◯' },
  { value: 2, label: 'Cansada', color: '#E8C5C0', emoji: '◔' },
  { value: 3, label: 'Ok', color: '#E8D5B7', emoji: '◑' },
  { value: 4, label: 'Bem', color: '#A8BFB5', emoji: '◕' },
  { value: 5, label: 'Ótima', color: '#8FA67E', emoji: '●' },
]

export default function MoodSlider() {
  const { saveMood, moodHistory } = useBaby()
  const { show } = useToast()
  const [selected, setSelected] = useState(() => moodHistory[0]?.mood || null)

  const handle = (mood) => {
    setSelected(mood.value)
    saveMood(mood.value)
    show('Como você está foi registrado. Obrigada por compartilhar.', 'info')
  }

  return (
    <div>
      <p className="text-caption mb-3 text-center">Como você está hoje?</p>
      <div className="flex items-center justify-around gap-2">
        {moods.map((mood) => {
          const active = selected === mood.value
          return (
            <motion.button
              key={mood.value}
              onClick={() => handle(mood)}
              whileTap={{ scale: 0.9 }}
              animate={{ scale: active ? 1.3 : 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              aria-label={mood.label}
              aria-pressed={active}
              className="flex flex-col items-center gap-1 min-w-[44px] min-h-[44px] justify-center"
            >
              <span
                className="text-2xl"
                style={{ color: active ? mood.color : 'var(--text-tertiary)', filter: active ? 'saturate(1.5)' : 'saturate(0.5)' }}
              >
                {mood.emoji}
              </span>
              {active && (
                <motion.span
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-micro text-[var(--text-tertiary)]"
                >
                  {mood.label}
                </motion.span>
              )}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
