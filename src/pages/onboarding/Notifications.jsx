import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '../../components/ui/Button'
import Toggle from '../../components/ui/Toggle'
import { storage } from '../../utils/storage'

const slots = [
  { id: 'morning', label: 'Manhã', time: '8h', description: 'Boa hora para registrar a noite' },
  { id: 'afternoon', label: 'Tarde', time: '14h', description: 'Como está o dia?' },
  { id: 'evening', label: 'Noite', time: '20h', description: 'Revisão do dia e dica de amanhã' },
  { id: 'silent', label: 'Silencioso', time: '—', description: 'Sem lembretes automáticos' },
]

export default function Notifications() {
  const navigate = useNavigate()
  const [enabled, setEnabled] = useState(true)
  const [selected, setSelected] = useState(['evening'])

  const toggle = (id) => {
    if (id === 'silent') { setSelected(['silent']); return }
    setSelected(prev =>
      prev.includes(id)
        ? prev.filter(s => s !== id && s !== 'silent')
        : [...prev.filter(s => s !== 'silent'), id]
    )
  }

  const handleContinue = async () => {
    storage.set('notifications', { enabled, slots: selected })
    if (enabled && 'Notification' in window) {
      try { await Notification.requestPermission() } catch {}
    }
    navigate('/onboarding/ready')
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="min-h-[100dvh] flex flex-col px-5 pt-12 pb-10"
      style={{ background: 'var(--bg-primary)' }}
    >
      <h1 className="text-display-l mb-2">Quando posso te lembrar?</h1>
      <p className="text-body mb-6" style={{ color: 'var(--text-secondary)' }}>
        Lembretes gentis para acompanhar a jornada sem pressão.
      </p>

      <div className="mb-6 p-4 rounded-card bg-[var(--bg-card)] shadow-soft">
        <Toggle
          id="notif-enabled"
          checked={enabled}
          onChange={setEnabled}
          label="Permitir lembretes"
        />
      </div>

      <div className="flex flex-col gap-3">
        {slots.map(slot => (
          <button
            key={slot.id}
            onClick={() => enabled && toggle(slot.id)}
            disabled={!enabled}
            aria-pressed={selected.includes(slot.id)}
            className="flex items-center gap-4 p-4 rounded-card bg-[var(--bg-card)] shadow-soft border-2 text-left transition-all disabled:opacity-40"
            style={{
              borderColor: selected.includes(slot.id) ? 'var(--brand-secondary)' : 'transparent',
            }}
          >
            <div className="flex flex-col flex-1">
              <span className="text-subheading text-[var(--text-primary)]">{slot.label} · {slot.time}</span>
              <span className="text-caption">{slot.description}</span>
            </div>
            <div
              className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
              style={{
                borderColor: selected.includes(slot.id) ? 'var(--brand-secondary)' : 'var(--divider)',
                background: selected.includes(slot.id) ? 'var(--brand-secondary)' : 'transparent',
              }}
            >
              {selected.includes(slot.id) && <div className="w-2 h-2 rounded-full bg-white" />}
            </div>
          </button>
        ))}
      </div>

      <div className="flex-1" />
      <Button fullWidth onClick={handleContinue} className="mt-8">
        Continuar
      </Button>
    </motion.div>
  )
}
