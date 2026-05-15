import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '../../components/ui/Button'

export default function Welcome() {
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-[100dvh] flex flex-col px-5 pt-16 pb-10"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="flex flex-col items-center flex-1">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="w-[120px] h-[120px] rounded-full flex items-center justify-center mb-6"
          style={{ background: 'var(--brand-primary)' }}
        >
          <span className="font-display font-[500] text-[32px] text-[var(--text-primary)]">JM</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-center"
        >
          <h1 className="text-display-l mb-2">Olá, eu sou Juliana</h1>
          <p className="text-caption text-center" style={{ color: 'var(--text-secondary)' }}>
            Terapeuta Ocupacional especialista em desenvolvimento infantil
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-body text-center leading-relaxed"
          style={{ color: 'var(--text-secondary)', maxWidth: 320 }}
        >
          Aqui você vai encontrar um guia baseado em ciência para acompanhar o desenvolvimento do seu bebê — fase a fase, marco a marco, com informação de qualidade e acolhimento em cada passo.
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="mt-10 w-full max-w-sm flex flex-col gap-3"
        >
          <Button fullWidth onClick={() => navigate('/onboarding/baby')}>
            Começar jornada
          </Button>
          <Button
            fullWidth
            variant="ghost"
            onClick={() => navigate('/onboarding/baby')}
          >
            Pular apresentação
          </Button>
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="text-center text-caption mt-8"
        style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', color: 'var(--text-tertiary)' }}
      >
        "Cada fase tem seu tempo. E você não precisa atravessá-la sozinha."
      </motion.p>
    </motion.div>
  )
}
