import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, SkipBack, SkipForward, X, Maximize2 } from 'lucide-react'
import { useState } from 'react'
import { useAudio } from '../../context/AudioContext'

const speedOptions = [0.75, 1, 1.25, 1.5]

export function FullPlayer({ onClose }) {
  const { currentAudio, isPlaying, progress, duration, progressPercent, speed, handsFreeMode, play, pause, seek, changeSpeed, toggleHandsFree, formatTime } = useAudio()

  if (!currentAudio) return null

  const colors = ['#E8C5C0', '#A8BFB5', '#C9D5E0', '#E8D5B7']
  const bgColor = colors[parseInt(currentAudio.id.replace(/\D/g, '')) % colors.length] || colors[0]

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className="fixed inset-0 z-[150] flex flex-col"
      style={{
        background: 'var(--bg-primary)',
        filter: handsFreeMode ? 'brightness(0.3)' : 'none',
        maxWidth: 480,
        left: '50%',
        transform: 'translateX(-50%)',
      }}
    >
      <div className="flex justify-between items-center px-5 pt-safe pt-12">
        <button onClick={onClose} aria-label="Fechar player">
          <X size={20} color="var(--text-secondary)" strokeWidth={1.5} />
        </button>
        <span className="text-micro">Áudio</span>
        <button onClick={toggleHandsFree} aria-label="Modo mãos-livres">
          <Maximize2 size={20} color="var(--text-secondary)" strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex flex-col items-center flex-1 justify-center px-8">
        <div
          className="w-[280px] h-[280px] rounded-card mb-8 shadow-elevated"
          style={{ background: `linear-gradient(135deg, ${bgColor}, ${bgColor}99)` }}
        />
        <h2
          className={`text-center mb-1 ${handsFreeMode ? 'text-display-l' : 'text-display-l'}`}
          style={{ fontSize: handsFreeMode ? '33px' : '26px' }}
        >
          {currentAudio.title}
        </h2>
        <p className="text-caption text-center">Juliana Miziara · {currentAudio.duration}</p>

        <div className="w-full mt-8 mb-6">
          <div className="w-full h-1 bg-[var(--divider)] rounded-full relative">
            <div
              className="h-1 rounded-full bg-[var(--brand-primary)] transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-micro">{formatTime(progress)}</span>
            <span className="text-micro">{currentAudio.duration}</span>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <button
            onClick={() => seek(-15)}
            aria-label="Voltar 15 segundos"
            className="w-12 h-12 flex items-center justify-center"
          >
            <SkipBack size={handsFreeMode ? 36 : 28} strokeWidth={1.5} color="var(--text-primary)" />
          </button>
          <button
            onClick={() => isPlaying ? pause() : play(currentAudio)}
            aria-label={isPlaying ? 'Pausar' : 'Reproduzir'}
            className="w-16 h-16 rounded-full flex items-center justify-center shadow-elevated"
            style={{ background: 'var(--brand-primary)' }}
          >
            {isPlaying
              ? <Pause size={handsFreeMode ? 40 : 28} strokeWidth={1.5} />
              : <Play size={handsFreeMode ? 40 : 28} strokeWidth={1.5} fill="currentColor" />
            }
          </button>
          <button
            onClick={() => seek(15)}
            aria-label="Avançar 15 segundos"
            className="w-12 h-12 flex items-center justify-center"
          >
            <SkipForward size={handsFreeMode ? 36 : 28} strokeWidth={1.5} color="var(--text-primary)" />
          </button>
        </div>

        <div className="flex gap-2 mt-6">
          {speedOptions.map(s => (
            <button
              key={s}
              onClick={() => changeSpeed(s)}
              aria-label={`Velocidade ${s}x`}
              aria-pressed={speed === s}
              className="px-3 py-1.5 rounded-chip text-micro border transition-colors"
              style={{
                borderColor: speed === s ? 'var(--brand-primary)' : 'var(--divider)',
                background: speed === s ? 'var(--brand-primary)' : 'transparent',
                color: 'var(--text-primary)',
              }}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 pb-8 text-center">
        <button onClick={toggleHandsFree} className="text-caption text-[var(--text-tertiary)]">
          {handsFreeMode ? 'Sair do modo mãos-livres' : 'Modo mãos-livres'}
        </button>
      </div>
    </motion.div>
  )
}

export default function MiniPlayer() {
  const { currentAudio, isPlaying, play, pause } = useAudio()
  const [fullOpen, setFullOpen] = useState(false)

  if (!currentAudio) return null

  return (
    <>
      <AnimatePresence>
        {fullOpen && <FullPlayer onClose={() => setFullOpen(false)} />}
      </AnimatePresence>

      <motion.div
        initial={{ y: 80 }}
        animate={{ y: 0 }}
        exit={{ y: 80 }}
        className="fixed left-1/2 -translate-x-1/2 z-[49] flex items-center gap-3 px-4"
        style={{
          bottom: 80,
          maxWidth: 480,
          width: '100%',
          height: 60,
          background: 'rgba(255,255,255,0.97)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid var(--divider)',
        }}
      >
        <button
          onClick={() => setFullOpen(true)}
          className="flex-1 flex items-center gap-3 min-w-0"
          aria-label="Abrir player completo"
        >
          <div className="w-10 h-10 rounded-[10px] flex-shrink-0 bg-[var(--brand-primary)]" />
          <p className="text-caption text-[var(--text-primary)] truncate">{currentAudio.title}</p>
        </button>
        <button
          onClick={() => isPlaying ? pause() : play(currentAudio)}
          aria-label={isPlaying ? 'Pausar' : 'Reproduzir'}
          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: 'var(--brand-primary)' }}
        >
          {isPlaying
            ? <Pause size={16} strokeWidth={1.5} />
            : <Play size={16} strokeWidth={1.5} fill="currentColor" />
          }
        </button>
      </motion.div>
    </>
  )
}
