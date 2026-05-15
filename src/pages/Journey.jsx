import { motion } from 'framer-motion'
import PhaseCard from '../components/features/PhaseCard'
import { useBaby } from '../context/BabyContext'
import { diasDeVida } from '../utils/ageCalculator'
import { findPhaseByDays, phaseProgress, getAllPhases } from '../utils/phaseFinder'

export default function Journey() {
  const { activeBaby } = useBaby()
  const phases = getAllPhases()
  const days = activeBaby ? diasDeVida(activeBaby.birthDate) : 0
  const currentPhase = activeBaby ? findPhaseByDays(days) : null

  const getStatus = (phase) => {
    if (!currentPhase) return 'upcoming'
    if (phase.order < currentPhase.order) return 'completed'
    if (phase.id === currentPhase.id) return 'current'
    return 'upcoming'
  }

  return (
    <div className="min-h-[100dvh] px-5 pt-16 pb-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-display-l mb-2">Sua jornada</h1>
        <p className="text-body mb-8" style={{ color: 'var(--text-secondary)' }}>
          Cada fase tem seu tempo — e você está no lugar certo.
        </p>
      </motion.div>

      <div className="relative">
        {/* Vertical line */}
        <div
          className="absolute left-5 top-6 bottom-6 w-px"
          style={{ background: 'var(--divider)', zIndex: 0 }}
        />

        <div className="flex flex-col gap-4 relative z-10">
          {phases.map((phase, i) => {
            const status = getStatus(phase)
            const progress = status === 'current' ? phaseProgress(days, phase) : status === 'completed' ? 100 : 0

            return (
              <motion.div
                key={phase.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4"
              >
                {/* Status dot */}
                <div className="flex-shrink-0 flex items-center justify-center" style={{ marginTop: 20 }}>
                  <motion.div
                    animate={status === 'current' ? {
                      scale: [1, 1.3, 1],
                      opacity: [1, 0.7, 1],
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{
                      background: status === 'completed'
                        ? 'var(--success)'
                        : status === 'current'
                        ? 'var(--brand-primary)'
                        : 'var(--divider)',
                      zIndex: 1,
                    }}
                  >
                    {status === 'completed' && (
                      <span className="text-white text-xs">✓</span>
                    )}
                    {status === 'current' && (
                      <span className="text-[var(--text-primary)] font-display font-[500] text-sm">{phase.order}</span>
                    )}
                    {status === 'upcoming' && (
                      <span className="text-[var(--text-tertiary)] text-xs">{phase.order}</span>
                    )}
                  </motion.div>
                </div>

                <div className="flex-1">
                  <PhaseCard phase={phase} status={status} progress={progress} />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
