import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '../../components/ui/Button'
import { useBaby } from '../../context/BabyContext'
import { storage } from '../../utils/storage'
import { humanizedAge, phaseAndDaysText } from '../../utils/ageCalculator'
import { findPhaseByDays, phaseProgress } from '../../utils/phaseFinder'
import { diasDeVida } from '../../utils/ageCalculator'

export default function Ready() {
  const navigate = useNavigate()
  const { activeBaby } = useBaby()

  const days = activeBaby ? diasDeVida(activeBaby.birthDate) : 0
  const phase = activeBaby ? findPhaseByDays(days) : null

  const handleStart = () => {
    storage.set('onboardingComplete', true)
    navigate('/home', { replace: true })
  }

  return (
    <div
      className="min-h-[100dvh] flex flex-col items-center justify-center px-5 pb-10"
      style={{ background: 'var(--bg-primary)' }}
    >
      <motion.div
        className="flex flex-col items-center text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
          className="w-[160px] h-[160px] rounded-full flex items-center justify-center mb-8 shadow-elevated"
          style={{ background: 'linear-gradient(135deg, var(--brand-primary), var(--brand-secondary))' }}
        >
          <span className="font-display font-[500] text-white text-[42px]">
            {activeBaby?.name?.[0] || '?'}
          </span>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <h1 className="text-display-xl mb-3">{activeBaby?.name || 'Seu bebê'}</h1>
          {phase && (
            <p className="text-body" style={{ color: 'var(--text-secondary)' }}>
              {phaseAndDaysText(activeBaby?.birthDate, phase.name)}
            </p>
          )}
          <p className="text-body mt-4" style={{ color: 'var(--text-secondary)' }}>
            Sua jornada começa agora. Estamos juntas.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          className="mt-10 w-full max-w-sm"
        >
          <Button fullWidth onClick={handleStart} size="lg">
            Entrar
          </Button>
        </motion.div>
      </motion.div>
    </div>
  )
}
