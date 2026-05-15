import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { motion } from 'framer-motion'

export default function TopBar({ title, onBack, rightAction, transparent = false, leftContent }) {
  const navigate = useNavigate()
  const handleBack = onBack || (() => navigate(-1))

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="sticky top-0 z-40 h-[60px] flex items-center px-4 gap-3"
      style={{
        background: transparent ? 'transparent' : 'rgba(var(--bg-primary-rgb, 250,247,242), 0.92)',
        backdropFilter: transparent ? 'none' : 'blur(16px)',
        paddingTop: 'env(safe-area-inset-top, 0px)',
      }}
    >
      {leftContent || (
        <button
          onClick={handleBack}
          aria-label="Voltar"
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[var(--bg-elevated)] transition-colors"
        >
          <ArrowLeft size={20} color="var(--text-primary)" strokeWidth={1.5} />
        </button>
      )}

      {title && (
        <h1 className="flex-1 text-center text-subheading text-[var(--text-primary)] truncate">
          {title}
        </h1>
      )}

      <div className="w-10 flex justify-end">
        {rightAction || null}
      </div>
    </motion.header>
  )
}
