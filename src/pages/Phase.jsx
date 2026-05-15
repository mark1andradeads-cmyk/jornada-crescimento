import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock } from 'lucide-react'
import TopBar from '../components/ui/TopBar'
import Chip from '../components/ui/Chip'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import MilestoneItem from '../components/features/MilestoneItem'
import BottomSheet from '../components/ui/BottomSheet'
import { useBaby } from '../context/BabyContext'
import { storage } from '../utils/storage'
import phasesData from '../data/phases.json'
import milestonesData from '../data/milestones.json'
import activitiesData from '../data/activities.json'
import alertsData from '../data/alerts.json'
import audiosData from '../data/audios.json'
import { useAudio } from '../context/AudioContext'

const TABS = ['Resumo', 'Marcos', 'Atividades', 'Alertas', 'Áudio']
const catColors = { motor: 'motor', cognitive: 'cognitive', social: 'social', sensory: 'sensory', routine: 'routine' }
const catLabels = { motor: 'Motor', cognitive: 'Cognitivo', social: 'Social', sensory: 'Sensorial', routine: 'Rotina' }

function groupBy(arr, key) {
  return arr.reduce((acc, item) => {
    const k = item[key]
    if (!acc[k]) acc[k] = []
    acc[k].push(item)
    return acc
  }, {})
}

export default function Phase() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [tab, setTab] = useState(0)
  const [photoSheet, setPhotoSheet] = useState(null)
  const { milestones: completed, addMilestonePhoto } = useBaby()
  const { play } = useAudio()
  const isPremium = storage.get('isPremium') || false

  const phase = phasesData.find(p => p.id === id)
  if (!phase) return <div className="p-5 text-body">Fase não encontrada.</div>

  const phaseMilestones = milestonesData.filter(m => m.phaseId === id)
  const groupedMilestones = groupBy(phaseMilestones, 'category')
  const phaseActivities = activitiesData.filter(a => a.phaseId === id)
  const phaseAlerts = alertsData.filter(a => a.phaseId === id)
  const phaseAudios = audiosData.filter(a => a.phaseId === id)

  const bgColors = {
    'fase-1': '#FFE4E0', 'fase-2': '#E0F0E8', 'fase-3': '#E0EAF8',
    'fase-4': '#F8EAD8', 'fase-5': '#E8E0F8', 'fase-6': '#E0F8F4',
  }

  return (
    <div className="min-h-[100dvh]" style={{ background: 'var(--bg-primary)' }}>
      <TopBar title={phase.name} />

      {/* Hero */}
      <div
        className="mx-5 rounded-card mb-5 flex items-center justify-center"
        style={{ height: 120, background: bgColors[phase.id] || '#F5F0E8' }}
      >
        <span className="text-5xl font-display font-[500] text-[var(--text-primary)]">
          {phase.order}
        </span>
      </div>

      <div className="px-5 mb-4">
        <h1 className="text-display-l mb-1">{phase.name}</h1>
        <p className="text-caption">{phase.ageRange}</p>
      </div>

      {/* Tabs */}
      <div className="relative px-5 mb-4 overflow-x-auto">
        <div className="flex gap-1">
          {TABS.map((t, i) => (
            <button
              key={t}
              onClick={() => setTab(i)}
              aria-selected={tab === i}
              role="tab"
              className="flex-shrink-0 px-4 py-2.5 text-body transition-colors relative rounded-pill"
              style={{ color: tab === i ? 'var(--text-primary)' : 'var(--text-tertiary)' }}
            >
              {t}
              {tab === i && (
                <motion.span
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                  style={{ background: 'var(--brand-primary)' }}
                />
              )}
            </button>
          ))}
        </div>
        <div className="h-px w-full mt-1" style={{ background: 'var(--divider)' }} />
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.2 }}
          className="px-5 pb-6"
        >
          {tab === 0 && (
            <div>
              <p className="text-body mb-6" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{phase.summary}</p>
              <h3 className="text-subheading mb-3">Para os pais e cuidadores</h3>
              <ul className="flex flex-col gap-3">
                {phase.parentInfo.map((info, i) => (
                  <li key={i} className="flex gap-3 text-body" style={{ color: 'var(--text-secondary)' }}>
                    <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5" style={{ background: 'var(--brand-primary)' }}>
                      <span className="text-[10px] font-[500]">{i + 1}</span>
                    </span>
                    {info}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === 1 && (
            <div>
              {Object.entries(groupedMilestones).map(([cat, items]) => (
                <div key={cat} className="mb-4">
                  <div className="mb-2">
                    <Chip color={catColors[cat]}>{catLabels[cat]}</Chip>
                  </div>
                  {items.map(m => (
                    <MilestoneItem
                      key={m.id}
                      milestone={m}
                      completed={!!completed[m.id]}
                      onPhotoRequest={setPhotoSheet}
                    />
                  ))}
                </div>
              ))}
            </div>
          )}

          {tab === 2 && (
            <div className="flex flex-col gap-3">
              {phaseActivities.map(act => (
                <Card key={act.id} variant="default">
                  <h3 className="text-subheading mb-1">{act.title}</h3>
                  <p className="text-body" style={{ color: 'var(--text-secondary)' }}>{act.description}</p>
                </Card>
              ))}
            </div>
          )}

          {tab === 3 && (
            <div className="flex flex-col gap-3">
              {phaseAlerts.map(alert => (
                <div
                  key={alert.id}
                  className="rounded-card p-4"
                  style={{
                    background: alert.type === 'avoid' ? 'rgba(201,123,99,0.08)' : 'rgba(232,213,183,0.3)',
                  }}
                >
                  <h3 className="text-subheading mb-2">{alert.title}</h3>
                  <p className="text-body" style={{ color: 'var(--text-secondary)' }}>{alert.text}</p>
                </div>
              ))}
            </div>
          )}

          {tab === 4 && (
            <div>
              {!isPremium && (
                <div
                  className="rounded-card p-6 flex flex-col items-center text-center mb-4"
                  style={{ background: 'var(--bg-elevated)', border: '1px solid var(--divider)' }}
                >
                  <Lock size={28} strokeWidth={1.5} color="var(--text-tertiary)" className="mb-3" />
                  <p className="text-subheading mb-2">Áudios exclusivos</p>
                  <p className="text-body mb-4" style={{ color: 'var(--text-secondary)' }}>
                    Assine o Jornada+ para acessar os áudios guiados da Juliana.
                  </p>
                  <Button size="sm" variant="premium" onClick={() => navigate('/premium')}>
                    Liberar com Jornada+
                  </Button>
                </div>
              )}
              <div className="flex flex-col gap-3">
                {phaseAudios.map(audio => (
                  <Card key={audio.id} variant="default">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-14 h-14 rounded-[14px] flex-shrink-0 flex items-center justify-center"
                        style={{ background: 'var(--brand-primary)', opacity: 0.7 }}
                      >
                        <span className="text-xl">🎧</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-body font-[500]">{audio.title}</p>
                        <p className="text-caption">{audio.duration}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => isPremium || !audio.isPremium ? play(audio) : navigate('/premium')}
                        aria-label={`Reproduzir ${audio.title}`}
                      >
                        ▶
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Photo BottomSheet */}
      <BottomSheet isOpen={!!photoSheet} onClose={() => setPhotoSheet(null)} title="Guardar esse momento?">
        {photoSheet && (
          <div>
            <p className="text-body mb-4" style={{ color: 'var(--text-secondary)' }}>
              Quer adicionar uma foto de quando você observou este marco?
            </p>
            <p className="text-subheading mb-4">{photoSheet.text}</p>
            <div className="flex gap-3">
              <Button variant="secondary" fullWidth onClick={() => setPhotoSheet(null)}>Agora não</Button>
              <Button
                fullWidth
                onClick={() => { navigate('/achievements'); setPhotoSheet(null) }}
              >
                Adicionar foto
              </Button>
            </div>
          </div>
        )}
      </BottomSheet>
    </div>
  )
}
