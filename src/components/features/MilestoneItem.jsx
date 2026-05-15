import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, HelpCircle } from 'lucide-react'
import { useConfetti } from '../ui/Confetti'
import BottomSheet from '../ui/BottomSheet'
import Button from '../ui/Button'
import { useBaby } from '../../context/BabyContext'
import { useToast } from '../ui/Toast'

export default function MilestoneItem({ milestone, completed, onPhotoRequest }) {
  const { toggleMilestone } = useBaby()
  const { show } = useToast()
  const { fire, ConfettiLayer } = useConfetti()
  const [infoOpen, setInfoOpen] = useState(false)
  const [lastTap, setLastTap] = useState(0)

  const handleToggle = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2

    if (!completed) {
      fire(x, y)
      show('Mais uma conquista. Você anotou bem.', 'success')
      toggleMilestone(milestone.id)
      if (onPhotoRequest) {
        setTimeout(() => onPhotoRequest(milestone), 800)
      }
    } else {
      toggleMilestone(milestone.id)
    }
  }, [completed, fire, show, toggleMilestone, milestone, onPhotoRequest])

  const handleDoubleTap = useCallback((e) => {
    const now = Date.now()
    if (now - lastTap < 300) {
      handleToggle(e)
    }
    setLastTap(now)
  }, [lastTap, handleToggle])

  return (
    <>
      <ConfettiLayer />
      <div
        className="flex items-center gap-3 py-3 border-b border-[var(--divider)] last:border-0"
        onDoubleClick={handleDoubleTap}
        onClick={handleDoubleTap}
      >
        <button
          onClick={(e) => { e.stopPropagation(); handleToggle(e) }}
          aria-label={completed ? 'Desmarcar marco' : 'Marcar marco como atingido'}
          className="flex-shrink-0 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-200"
          style={{
            borderColor: completed ? 'var(--success)' : 'var(--brand-primary)',
            background: completed ? 'var(--success)' : 'transparent',
          }}
        >
          <AnimatePresence>
            {completed && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 20 }}
              >
                <Check size={14} color="white" strokeWidth={3} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <p
          className={`flex-1 text-body ${completed ? 'opacity-50 line-through' : ''}`}
          style={{ color: 'var(--text-primary)' }}
        >
          {milestone.text}
        </p>

        <button
          onClick={(e) => { e.stopPropagation(); setInfoOpen(true) }}
          aria-label="Saiba mais sobre este marco"
          className="w-7 h-7 flex items-center justify-center flex-shrink-0"
        >
          <HelpCircle size={16} strokeWidth={1.5} color="var(--text-tertiary)" />
        </button>
      </div>

      <BottomSheet isOpen={infoOpen} onClose={() => setInfoOpen(false)} title={milestone.text}>
        <p className="text-body text-[var(--text-secondary)] leading-relaxed">{milestone.explanation}</p>
        <div className="mt-5">
          <Button
            fullWidth
            variant={completed ? 'secondary' : 'primary'}
            onClick={() => { setInfoOpen(false); handleToggle({ currentTarget: { getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0 }) } }) }}
          >
            {completed ? 'Desmarcar este marco' : 'Marcar como observado'}
          </Button>
        </div>
      </BottomSheet>
    </>
  )
}
