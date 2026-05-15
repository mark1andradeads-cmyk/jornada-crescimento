import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'
import TopBar from '../components/ui/TopBar'
import AchievementCard from '../components/features/AchievementCard'
import Button from '../components/ui/Button'
import { useBaby } from '../context/BabyContext'

export default function Achievements() {
  const navigate = useNavigate()
  const { activeBaby, achievements } = useBaby()
  const fileRef = useRef(null)

  const name = activeBaby?.name || 'seu bebê'

  if (!achievements.length) {
    return (
      <div className="min-h-[100dvh]" style={{ background: 'var(--bg-primary)' }}>
        <TopBar title={`Conquistas de ${name}`} />
        <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
          <div
            className="w-20 h-20 rounded-full mb-6 flex items-center justify-center"
            style={{ background: 'var(--brand-primary)', opacity: 0.4 }}
          >
            <Camera size={32} strokeWidth={1} color="var(--text-primary)" />
          </div>
          <h2 className="text-heading mb-3">As conquistas de {name} vão aparecer aqui</h2>
          <p className="text-body mb-8" style={{ color: 'var(--text-secondary)', maxWidth: 280 }}>
            Comece marcando os marcos que você já observou.
          </p>
          <Button onClick={() => navigate('/milestones')}>Ir para marcos</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[100dvh]" style={{ background: 'var(--bg-primary)' }}>
      <TopBar title={`Conquistas de ${name}`} />
      <div className="px-5 pb-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-2 gap-3"
        >
          {achievements.map((a, i) => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
            >
              <AchievementCard achievement={a} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
