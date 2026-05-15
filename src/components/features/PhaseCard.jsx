import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LinearProgress } from '../ui/ProgressBar'
import Chip from '../ui/Chip'

const phaseGradients = {
  'fase-1': 'from-[#FFE4E0] to-[#FFF0EE]',
  'fase-2': 'from-[#E0F0E8] to-[#F0FAF4]',
  'fase-3': 'from-[#E0EAF8] to-[#EEF4FF]',
  'fase-4': 'from-[#F8EAD8] to-[#FFF8F0]',
  'fase-5': 'from-[#E8E0F8] to-[#F4EEFF]',
  'fase-6': 'from-[#E0F8F4] to-[#F0FFFC]',
}

const statusLabel = { completed: 'Concluída', current: 'Fase atual', upcoming: 'Em breve' }
const statusColor = { completed: 'success', current: 'active', upcoming: 'default' }

export default function PhaseCard({ phase, status = 'upcoming', progress = 0, compact = false }) {
  const navigate = useNavigate()
  const gradient = phaseGradients[phase.id] || phaseGradients['fase-1']

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={() => navigate(`/phase/${phase.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/phase/${phase.id}`) }}
      aria-label={`Ver ${phase.name}`}
      className={[
        'flex items-center gap-4 rounded-card p-4 cursor-pointer',
        'bg-[var(--bg-card)] shadow-soft transition-all',
        status === 'current' ? 'ring-2 ring-[var(--brand-primary)]' : '',
      ].join(' ')}
      style={status === 'current' ? { boxShadow: '0 0 0 2px var(--brand-primary), var(--shadow-sm)' } : {}}
    >
      <div
        className={`w-16 h-16 rounded-[16px] bg-gradient-to-br ${gradient} flex-shrink-0 flex items-center justify-center`}
      >
        <span className="text-2xl font-display font-[500] text-[var(--text-secondary)]">{phase.order}</span>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <h3 className="text-subheading text-[var(--text-primary)] truncate">{phase.name}</h3>
          <Chip color={statusColor[status]} className="flex-shrink-0">{statusLabel[status]}</Chip>
        </div>
        <p className="text-caption mb-2">{phase.ageRange}</p>
        {status === 'current' && (
          <LinearProgress value={progress} height={6} />
        )}
      </div>
    </motion.div>
  )
}
