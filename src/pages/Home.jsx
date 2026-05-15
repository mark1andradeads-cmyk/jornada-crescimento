import { useState, useCallback, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, HelpCircle, Timer, Trophy, BookOpen, ChevronRight } from 'lucide-react'
import Card from '../components/ui/Card'
import Avatar from '../components/ui/Avatar'
import Button from '../components/ui/Button'
import Chip from '../components/ui/Chip'
import { LinearProgress } from '../components/ui/ProgressBar'
import BottomSheet from '../components/ui/BottomSheet'
import { useToast } from '../components/ui/Toast'
import { useConfetti } from '../components/ui/Confetti'
import MoodSlider from '../components/features/MoodSlider'
import { useBaby } from '../context/BabyContext'
import { usePullToRefresh } from '../hooks/usePullToRefresh'
import { useLongPress } from '../hooks/useLongPress'
import { diasDeVida, humanizedAge, getGreeting } from '../utils/ageCalculator'
import { findPhaseByDays, phaseProgress } from '../utils/phaseFinder'
import { selectTip, selectRandomTip } from '../utils/dailyTipSelector'
import { storage } from '../utils/storage'
import milestones from '../data/milestones.json'

function AlertBanner({ phase }) {
  const navigate = useNavigate()
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-card p-4 mb-4"
      style={{ background: 'rgba(201,123,99,0.08)', border: '1px solid rgba(201,123,99,0.2)' }}
    >
      <p className="text-body text-[var(--text-primary)] mb-2">
        Vamos conversar com um profissional? Ele pode te trazer ainda mais segurança.
      </p>
      <Button size="sm" variant="secondary" onClick={() => navigate('/worry')}>
        Saber mais
      </Button>
    </motion.div>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const { show } = useToast()
  const { fire, ConfettiLayer } = useConfetti()
  const { activeBaby, babies, switchBaby, milestones: completedMilestones, toggleMilestone, getActivePhase } = useBaby()
  const [tip, setTip] = useState(null)
  const [babySwitcherOpen, setBabySwitcherOpen] = useState(false)
  const [showAlert, setShowAlert] = useState(false)

  const role = storage.get('role') || 'mae'
  const pronoun = role === 'pai' ? 'pai' : role === 'avo' ? 'cuidador' : 'você'

  const days = activeBaby ? diasDeVida(activeBaby.birthDate) : 0
  const phase = activeBaby ? findPhaseByDays(days) : null
  const progress = phase ? phaseProgress(days, phase) : 0

  useEffect(() => {
    if (activeBaby && phase) {
      const t = selectTip(phase.id, activeBaby.id)
      setTip(t)
    }
  }, [activeBaby?.id, phase?.id])

  // Smart alert check
  useEffect(() => {
    if (!phase || !activeBaby) return
    const keyMilestones = milestones.filter(m => m.phaseId === phase.id && m.isKey)
    const unmarked = keyMilestones.filter(m => !completedMilestones[m.id])
    const phaseStartMs = new Date(activeBaby.birthDate).getTime() + phase.ageDaysMin * 86400000
    const daysInPhase = (Date.now() - phaseStartMs) / 86400000
    if (unmarked.length >= 3 && daysInPhase > 30) setShowAlert(true)
  }, [phase, activeBaby, completedMilestones])

  const refreshTip = useCallback(() => {
    if (phase) {
      const t = selectRandomTip(phase.id)
      setTip(t)
      show('Uma nova dica para hoje.', 'info')
    }
  }, [phase, show])

  const { pulling, pullDistance, onTouchStart, onTouchMove, onTouchEnd } = usePullToRefresh(refreshTip)

  const longPressHandlers = useLongPress(() => setBabySwitcherOpen(true))

  // Next expected milestone
  const phaseMilestones = phase ? milestones.filter(m => m.phaseId === phase.id) : []
  const nextMilestone = phaseMilestones.find(m => !completedMilestones[m.id])

  const handleQuickMark = (e) => {
    if (!nextMilestone) return
    const rect = e.currentTarget.getBoundingClientRect()
    fire(rect.left + rect.width / 2, rect.top + rect.height / 2)
    toggleMilestone(nextMilestone.id)
    show('Mais uma conquista. Você anotou bem.', 'success')
  }

  const shortcuts = [
    { label: 'Tummy Time', Icon: Timer, path: '/tummy-time', color: 'var(--brand-secondary)' },
    { label: 'Marcos', Icon: ChevronRight, path: '/milestones', color: 'var(--brand-primary)' },
    { label: 'Conquistas', Icon: Trophy, path: '/achievements', color: 'var(--brand-support)' },
    { label: 'Biblioteca', Icon: BookOpen, path: '/library', color: 'var(--brand-tertiary)' },
  ]

  if (!activeBaby) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[100dvh] px-5 text-center">
        <p className="text-heading mb-4">Nenhum bebê cadastrado</p>
        <Button onClick={() => navigate('/onboarding/baby')}>Cadastrar bebê</Button>
      </div>
    )
  }

  return (
    <>
      <ConfettiLayer />
      <div
        className="min-h-[100dvh]"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {pulling && (
          <motion.div
            animate={{ y: pullDistance * 0.3 }}
            className="flex justify-center py-3"
          >
            <div className="w-6 h-6 text-[var(--text-tertiary)]">↓</div>
          </motion.div>
        )}

        {/* Top Bar */}
        <div
          className="sticky top-0 z-40 flex items-center gap-3 px-5 py-3"
          style={{
            background: 'rgba(250,247,242,0.92)',
            backdropFilter: 'blur(16px)',
            paddingTop: 'calc(env(safe-area-inset-top, 0px) + 12px)',
          }}
        >
          <div {...longPressHandlers}>
            <Avatar
              name={activeBaby.name}
              photo={activeBaby.photo}
              size={48}
              aria-label="Trocar bebê (pressione e segure)"
            />
          </div>
          <div className="flex-1">
            <p className="text-subheading text-[var(--text-primary)]">{activeBaby.name}</p>
            <p className="text-caption">{humanizedAge(activeBaby.birthDate)}</p>
          </div>
          <button
            aria-label="Notificações"
            className="w-10 h-10 flex items-center justify-center rounded-full"
            style={{ background: 'var(--bg-elevated)' }}
          >
            <Bell size={18} strokeWidth={1.5} color="var(--text-secondary)" />
          </button>
        </div>

        <div className="px-5 pb-4">
          {/* Greeting */}
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h1 className="text-display-l mt-4 mb-6">
              {getGreeting()},{' '}
              <span style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                {pronoun === 'você' ? 'você está' : pronoun + ' está'} indo bem.
              </span>
            </h1>
          </motion.div>

          {/* Alert */}
          {showAlert && phase && <AlertBanner phase={phase} />}

          {/* Phase card */}
          {phase && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card
                variant="tinted"
                className="mb-4 cursor-pointer"
                onClick={() => navigate(`/phase/${phase.id}`)}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-16 h-16 rounded-[16px] flex-shrink-0 flex items-center justify-center"
                    style={{ background: 'var(--brand-primary)', opacity: 0.6 }}
                  >
                    <span className="font-display font-[500] text-2xl text-white">{phase.order}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-micro mb-0.5">Fase atual</p>
                    <h2 className="text-heading">{phase.name}</h2>
                    <p className="text-caption mb-2">{phase.ageRange}</p>
                    <LinearProgress value={progress} height={6} />
                    <p className="text-micro mt-1">{progress}% da fase</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Daily tip */}
          {tip && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card variant="default" className="mb-4">
                <div className="flex items-start gap-3">
                  <div>
                    <Chip color="secondary" className="mb-2">Dica de hoje</Chip>
                    <p className="text-body text-[var(--text-primary)] line-clamp-2">{tip}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Next milestone */}
          {nextMilestone && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              <Card variant="default" className="mb-4">
                <p className="text-micro mb-2">Próximo marco esperado</p>
                <p className="text-body mb-4">{nextMilestone.text}</p>
                <div className="flex gap-2">
                  <Button size="sm" variant="secondary" onClick={handleQuickMark}>
                    Já observei!
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => navigate('/milestones')}>
                    Ver todos
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Shortcuts grid */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 gap-3 mb-4"
          >
            {shortcuts.map(({ label, Icon, path, color }) => (
              <Card
                key={path}
                variant="default"
                onClick={() => navigate(path)}
                className="flex flex-col items-center gap-2 py-5"
                aria-label={label}
              >
                <div
                  className="w-12 h-12 rounded-[14px] flex items-center justify-center"
                  style={{ background: color + '33' }}
                >
                  <Icon size={22} strokeWidth={1.5} color={color} />
                </div>
                <span className="text-caption text-center">{label}</span>
              </Card>
            ))}
          </motion.div>

          {/* Mood slider */}
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
            <Card variant="default" className="mb-4">
              <MoodSlider />
            </Card>
          </motion.div>
        </div>

        {/* Floating worry button */}
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: 'spring', stiffness: 200 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate('/worry')}
          aria-label="Quando se preocupar?"
          className="fixed right-5 flex items-center gap-2 rounded-pill px-4 shadow-floating"
          style={{
            bottom: 96,
            background: 'var(--brand-support)',
            height: 44,
            zIndex: 45,
          }}
        >
          <HelpCircle size={16} strokeWidth={1.5} color="var(--text-primary)" />
          <span className="text-micro">Quando se preocupar?</span>
        </motion.button>
      </div>

      {/* Baby switcher */}
      <BottomSheet isOpen={babySwitcherOpen} onClose={() => setBabySwitcherOpen(false)} title="Seus bebês">
        <div className="flex flex-col gap-3">
          {babies.map(b => (
            <button
              key={b.id}
              onClick={() => { switchBaby(b.id); setBabySwitcherOpen(false) }}
              className="flex items-center gap-3 p-3 rounded-card text-left"
              style={{ background: 'var(--bg-elevated)' }}
            >
              <Avatar name={b.name} photo={b.photo} size={48} />
              <div>
                <p className="text-subheading">{b.name}</p>
                <p className="text-caption">{humanizedAge(b.birthDate)}</p>
              </div>
            </button>
          ))}
          <Button variant="secondary" fullWidth onClick={() => { setBabySwitcherOpen(false); navigate('/profile') }}>
            Gerenciar bebês
          </Button>
        </div>
      </BottomSheet>
    </>
  )
}
