import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, User, Users, Baby, Stethoscope } from 'lucide-react'
import Button from '../../components/ui/Button'
import { storage } from '../../utils/storage'

const roles = [
  { value: 'mae', label: 'Mãe', Icon: Heart },
  { value: 'pai', label: 'Pai', Icon: User },
  { value: 'avo', label: 'Avó · Avô', Icon: Users },
  { value: 'cuidador', label: 'Cuidador(a)', Icon: Baby },
  { value: 'profissional', label: 'Profissional da saúde', Icon: Stethoscope },
]

export default function Role() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState('')

  const handleContinue = () => {
    storage.set('role', selected)
    navigate('/onboarding/notifications')
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="min-h-[100dvh] flex flex-col px-5 pt-12 pb-10"
      style={{ background: 'var(--bg-primary)' }}
    >
      <h1 className="text-display-l mb-2">Como você se identifica?</h1>
      <p className="text-body mb-8" style={{ color: 'var(--text-secondary)' }}>
        Isso nos ajuda a personalizar como nos comunicamos com você.
      </p>

      <div className="flex flex-col gap-3">
        {roles.map(({ value, label, Icon }) => (
          <button
            key={value}
            onClick={() => setSelected(value)}
            aria-pressed={selected === value}
            className="flex items-center gap-4 p-4 rounded-card border-2 text-left transition-all bg-[var(--bg-card)]"
            style={{
              borderColor: selected === value ? 'var(--brand-secondary)' : 'var(--divider)',
              background: selected === value ? 'rgba(168,191,181,0.1)' : 'var(--bg-card)',
            }}
          >
            <Icon size={22} strokeWidth={1.5} color={selected === value ? 'var(--brand-secondary)' : 'var(--text-tertiary)'} />
            <span className="flex-1 text-subheading text-[var(--text-primary)]">{label}</span>
            <div
              className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
              style={{
                borderColor: selected === value ? 'var(--brand-secondary)' : 'var(--divider)',
                background: selected === value ? 'var(--brand-secondary)' : 'transparent',
              }}
            >
              {selected === value && <div className="w-2 h-2 rounded-full bg-white" />}
            </div>
          </button>
        ))}
      </div>

      <div className="flex-1" />
      <Button fullWidth onClick={handleContinue} disabled={!selected} className="mt-8">
        Continuar
      </Button>
    </motion.div>
  )
}
