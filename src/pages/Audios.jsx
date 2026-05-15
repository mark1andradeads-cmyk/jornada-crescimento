import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Lock } from 'lucide-react'
import Card from '../components/ui/Card'
import { useAudio } from '../context/AudioContext'
import { storage } from '../utils/storage'
import audiosData from '../data/audios.json'
import phasesData from '../data/phases.json'

export default function Audios() {
  const navigate = useNavigate()
  const { play, currentAudio, isPlaying, pause } = useAudio()
  const isPremium = storage.get('isPremium') || false

  const grouped = phasesData.reduce((acc, phase) => {
    const phaseAudios = audiosData.filter(a => a.phaseId === phase.id)
    if (phaseAudios.length) acc[phase.id] = { phase, audios: phaseAudios }
    return acc
  }, {})

  const unphased = audiosData.filter(a => !a.phaseId)

  const handlePlay = (audio) => {
    if (audio.isPremium && !isPremium) { navigate('/premium'); return }
    if (currentAudio?.id === audio.id && isPlaying) { pause(); return }
    play(audio)
  }

  const AudioItem = ({ audio }) => {
    const isActive = currentAudio?.id === audio.id
    return (
      <Card variant="default" className="flex items-center gap-3">
        <div
          className="w-14 h-14 rounded-[14px] flex-shrink-0 flex items-center justify-center"
          style={{ background: isActive ? 'var(--brand-secondary)' : 'var(--brand-primary)', opacity: 0.7 }}
        />
        <div className="flex-1 min-w-0">
          <p className="text-body font-[500] truncate">{audio.title}</p>
          <p className="text-caption">{audio.category} · {audio.duration}</p>
        </div>
        <button
          onClick={() => handlePlay(audio)}
          aria-label={`${isActive && isPlaying ? 'Pausar' : 'Reproduzir'} ${audio.title}`}
          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: isActive ? 'var(--brand-secondary)' : 'var(--brand-primary)' }}
        >
          {audio.isPremium && !isPremium
            ? <Lock size={14} strokeWidth={1.5} color="white" />
            : <Play size={14} strokeWidth={1.5} color="white" fill={isActive && isPlaying ? 'white' : 'none'} />
          }
        </button>
      </Card>
    )
  }

  return (
    <div className="min-h-[100dvh] px-5 pt-14 pb-6" style={{ background: 'var(--bg-primary)' }}>
      <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-display-l mb-6">
        Áudios
      </motion.h1>

      {unphased.length > 0 && (
        <div className="mb-6">
          <p className="text-micro mb-3">Bem-estar materno</p>
          <div className="flex flex-col gap-3">
            {unphased.map(a => <AudioItem key={a.id} audio={a} />)}
          </div>
        </div>
      )}

      {Object.values(grouped).map(({ phase, audios }) => (
        <div key={phase.id} className="mb-6">
          <p className="text-micro mb-3">{phase.name} · {phase.ageRange}</p>
          <div className="flex flex-col gap-3">
            {audios.map(a => <AudioItem key={a.id} audio={a} />)}
          </div>
        </div>
      ))}
    </div>
  )
}
