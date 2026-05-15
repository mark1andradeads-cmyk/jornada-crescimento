import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Share2, X } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'

function formatDate(ts) {
  if (!ts) return ''
  return new Date(ts).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

export default function AchievementCard({ achievement }) {
  const [modalOpen, setModalOpen] = useState(false)
  const canvasRef = useRef(null)

  const shareCanvas = () => {
    const canvas = document.createElement('canvas')
    canvas.width = 1080
    canvas.height = 1080
    const ctx = canvas.getContext('2d')

    ctx.fillStyle = '#E8C5C0'
    ctx.fillRect(0, 0, 1080, 1080)

    if (achievement.photo) {
      const img = new Image()
      img.onload = () => {
        ctx.drawImage(img, 0, 0, 1080, 1080)
        drawText()
      }
      img.src = achievement.photo
    } else {
      drawText()
    }

    function drawText() {
      const grad = ctx.createLinearGradient(0, 600, 0, 1080)
      grad.addColorStop(0, 'rgba(0,0,0,0)')
      grad.addColorStop(1, 'rgba(0,0,0,0.6)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, 1080, 1080)

      ctx.fillStyle = '#FFFFFF'
      ctx.font = '500 48px serif'
      ctx.fillText(achievement.milestoneText || 'Conquista', 60, 920)
      ctx.font = '400 32px sans-serif'
      ctx.fillStyle = 'rgba(255,255,255,0.75)'
      ctx.fillText(formatDate(achievement.completedAt), 60, 980)

      const link = document.createElement('a')
      link.download = 'conquista.png'
      link.href = canvas.toDataURL('image/png')
      link.click()
    }
  }

  return (
    <>
      <motion.div
        whileTap={{ scale: 0.97 }}
        onClick={() => setModalOpen(true)}
        role="button"
        tabIndex={0}
        aria-label={achievement.milestoneText}
        onKeyDown={(e) => { if (e.key === 'Enter') setModalOpen(true) }}
        className="aspect-square rounded-card overflow-hidden relative cursor-pointer"
        style={{
          background: achievement.photo ? 'none' : 'var(--bg-elevated)',
        }}
      >
        {achievement.photo && (
          <img
            src={achievement.photo}
            alt={achievement.milestoneText}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        )}
        <div
          className="absolute inset-0 flex flex-col justify-end p-3"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent 60%)' }}
        >
          <p className="text-caption text-white leading-tight line-clamp-2">
            {achievement.milestoneText}
          </p>
          <span className="text-micro mt-1" style={{ color: 'rgba(255,255,255,0.65)' }}>
            {formatDate(achievement.completedAt)}
          </span>
        </div>
      </motion.div>

      <AnimatePresence>
        {modalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-[110]"
              onClick={() => setModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-4 z-[111] flex flex-col rounded-card overflow-hidden"
              style={{ maxWidth: 440, margin: 'auto' }}
            >
              <div className="flex-1 relative">
                {achievement.photo ? (
                  <img src={achievement.photo} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-[var(--bg-elevated)] flex items-center justify-center">
                    <span className="text-display-l text-[var(--text-tertiary)]">✓</span>
                  </div>
                )}
              </div>
              <div className="bg-[var(--bg-card)] p-5">
                <p className="text-subheading">{achievement.milestoneText}</p>
                <p className="text-caption mt-1">{formatDate(achievement.completedAt)}</p>
                <button
                  onClick={shareCanvas}
                  className="mt-4 flex items-center gap-2 text-body text-[var(--brand-secondary)]"
                >
                  <Share2 size={16} strokeWidth={1.5} />
                  Compartilhar
                </button>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                aria-label="Fechar"
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-black/40"
              >
                <X size={16} color="white" />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
