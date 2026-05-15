import { useState } from 'react'
import { motion } from 'framer-motion'
import { FlaskConical, BarChart2, Users, Headphones, Heart } from 'lucide-react'
import TopBar from '../components/ui/TopBar'
import Button from '../components/ui/Button'
import Chip from '../components/ui/Chip'
import BottomSheet from '../components/ui/BottomSheet'

const pillars = [
  { Icon: FlaskConical, title: 'Profundidade científica', desc: 'Artigos completos e áudios baseados em evidências revisados por Juliana.' },
  { Icon: BarChart2, title: 'Acompanhamento avançado', desc: 'Gráficos de evolução, alertas personalizados e relatórios mensais.' },
  { Icon: Users, title: 'Família ampliada', desc: 'Convide o co-cuidador e avós para acompanhar a jornada juntos.' },
  { Icon: Headphones, title: 'Suporte humano', desc: 'Acesso à comunidade e sessões de Q&A mensais com a Juliana.' },
  { Icon: Heart, title: 'Bem-estar materno', desc: 'Meditações guiadas, diário emocional e espaço de autocuidado.' },
]

const plans = [
  {
    id: 'monthly',
    name: 'Mensal',
    price: 'R$ 29,90',
    period: '/mês',
    badge: null,
    badgeColor: null,
  },
  {
    id: 'annual',
    name: 'Anual',
    price: 'R$ 197',
    period: '/ano',
    badge: 'Mais escolhido',
    badgeColor: 'secondary',
  },
  {
    id: 'lifetime',
    name: 'Vitalício',
    price: 'R$ 297',
    period: 'único',
    badge: 'Melhor oferta',
    badgeColor: 'premium',
  },
]

export default function Premium() {
  const [selectedPlan, setSelectedPlan] = useState('annual')
  const [confirmSheet, setConfirmSheet] = useState(false)

  return (
    <div className="min-h-[100dvh]" style={{ background: 'var(--bg-primary)' }}>
      <TopBar title="" />

      {/* Hero */}
      <div
        className="px-5 pt-6 pb-8 text-center"
        style={{ background: 'linear-gradient(180deg, var(--brand-support) 0%, var(--bg-primary) 100%)' }}
      >
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-display-xl mb-2">Jornada+</h1>
          <p className="text-body" style={{ color: 'var(--text-secondary)' }}>
            Tudo que sua jornada merece
          </p>
        </motion.div>
      </div>

      <div className="px-5 pb-10">
        {/* Pillars */}
        <div className="flex flex-col gap-4 mb-8">
          {pillars.map(({ Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-start gap-4"
            >
              <div
                className="w-10 h-10 rounded-[12px] flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(232,197,192,0.3)' }}
              >
                <Icon size={18} strokeWidth={1.5} color="var(--brand-primary)" />
              </div>
              <div>
                <p className="text-subheading mb-0.5">{title}</p>
                <p className="text-body" style={{ color: 'var(--text-secondary)' }}>{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Plans horizontal scroll */}
        <p className="text-micro mb-3">Escolha seu plano</p>
        <div className="flex gap-3 overflow-x-auto pb-3 -mx-5 px-5 mb-6" style={{ scrollbarWidth: 'none', scrollSnapType: 'x mandatory' }}>
          {plans.map(plan => (
            <button
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              aria-pressed={selectedPlan === plan.id}
              className="flex-shrink-0 rounded-card p-5 text-center border-2 transition-all"
              style={{
                width: 160,
                scrollSnapAlign: 'center',
                borderColor: selectedPlan === plan.id ? 'var(--brand-primary)' : 'var(--divider)',
                background: selectedPlan === plan.id ? 'rgba(232,197,192,0.1)' : 'var(--bg-card)',
              }}
            >
              {plan.badge && (
                <div className="mb-2">
                  <Chip color={plan.badgeColor}>{plan.badge}</Chip>
                </div>
              )}
              <p className="text-subheading mb-0.5">{plan.name}</p>
              <p className="text-display-l">{plan.price}</p>
              <p className="text-caption">{plan.period}</p>
            </button>
          ))}
        </div>

        <Button fullWidth size="lg" variant="premium" onClick={() => setConfirmSheet(true)}>
          Assinar {plans.find(p => p.id === selectedPlan)?.name}
        </Button>

        {/* Trust seals */}
        <div className="flex gap-3 justify-center mt-6">
          <div className="text-center">
            <p className="text-micro" style={{ color: 'var(--text-tertiary)' }}>✓ Conteúdo revisado por TO</p>
          </div>
          <div className="text-center">
            <p className="text-micro" style={{ color: 'var(--text-tertiary)' }}>✓ Baseado em evidências</p>
          </div>
        </div>
      </div>

      <BottomSheet isOpen={confirmSheet} onClose={() => setConfirmSheet(false)} title="Em breve disponível">
        <p className="text-body mb-5" style={{ color: 'var(--text-secondary)' }}>
          O Jornada+ está chegando! Vamos te avisar assim que estiver disponível para assinatura.
        </p>
        <Button fullWidth onClick={() => setConfirmSheet(false)}>Entendido</Button>
      </BottomSheet>
    </div>
  )
}
