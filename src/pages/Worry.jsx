import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import TopBar from '../components/ui/TopBar'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import BottomSheet from '../components/ui/BottomSheet'
import worryData from '../data/worrySigns.json'

export default function Worry() {
  const navigate = useNavigate()
  const [expandedRange, setExpandedRange] = useState(null)
  const [expandedSign, setExpandedSign] = useState(null)
  const [professionalSheet, setProfessionalSheet] = useState(false)

  return (
    <div className="min-h-[100dvh]" style={{ background: 'var(--bg-primary)' }}>
      <TopBar title="" />

      <div className="px-5 pb-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
            style={{ background: 'rgba(201,123,99,0.12)' }}
          >
            <span className="text-2xl">◎</span>
          </div>
          <h1 className="text-display-l mb-3">Suas dúvidas merecem atenção</h1>
          <p className="text-body" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            Esta seção não tem o objetivo de preocupar — mas de orientar. Saber o que observar te dá segurança para agir com calma quando necessário.
          </p>
        </motion.div>

        {/* Signs by age range */}
        {worryData.map((range, ri) => (
          <motion.div
            key={range.ageRange}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: ri * 0.06 }}
            className="mb-3"
          >
            <button
              onClick={() => setExpandedRange(expandedRange === range.ageRange ? null : range.ageRange)}
              aria-expanded={expandedRange === range.ageRange}
              className="w-full flex items-center justify-between p-4 rounded-card bg-[var(--bg-card)] shadow-soft text-left"
            >
              <div>
                <p className="text-subheading">{range.ageRange}</p>
                <p className="text-caption">{range.signs.length} sinais para observar</p>
              </div>
              <motion.span animate={{ rotate: expandedRange === range.ageRange ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown size={18} strokeWidth={1.5} color="var(--text-tertiary)" />
              </motion.span>
            </button>

            <AnimatePresence>
              {expandedRange === range.ageRange && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-2 flex flex-col gap-2 pl-2">
                    {range.signs.map(sign => (
                      <div key={sign.id}>
                        <button
                          onClick={() => setExpandedSign(expandedSign === sign.id ? null : sign.id)}
                          className="w-full text-left p-4 rounded-card flex items-start gap-3"
                          style={{ background: 'rgba(201,123,99,0.05)', border: '1px solid rgba(201,123,99,0.1)' }}
                        >
                          <div
                            className="w-2 h-2 rounded-full flex-shrink-0 mt-2"
                            style={{ background: 'var(--alert)', opacity: 0.6 }}
                          />
                          <div className="flex-1">
                            <p className="text-body font-[500] text-[var(--text-primary)]">{sign.title}</p>
                            <AnimatePresence>
                              {expandedSign === sign.id && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden"
                                >
                                  <p className="text-body mt-2 mb-3" style={{ color: 'var(--text-secondary)' }}>
                                    {sign.text}
                                  </p>
                                  <span
                                    className="inline-flex items-center px-3 py-1.5 rounded-pill text-micro"
                                    style={{ background: 'rgba(201,123,99,0.12)', color: 'var(--alert)' }}
                                  >
                                    {sign.action}
                                  </span>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                          <ChevronDown
                            size={14}
                            strokeWidth={1.5}
                            color="var(--text-tertiary)"
                            style={{ transform: expandedSign === sign.id ? 'rotate(180deg)' : 'none', flexShrink: 0, marginTop: 4 }}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}

        {/* CTA */}
        <Card
          variant="tinted"
          className="mt-6 text-center"
          style={{ background: 'rgba(232,213,183,0.3)' }}
        >
          <p className="text-subheading mb-2">Quer conversar com um profissional?</p>
          <p className="text-body mb-4" style={{ color: 'var(--text-secondary)' }}>
            Buscar apoio especializado é sempre um passo de cuidado, não de alarme.
          </p>
          <Button variant="premium" onClick={() => setProfessionalSheet(true)}>
            Buscar profissional
          </Button>
        </Card>
      </div>

      <BottomSheet isOpen={professionalSheet} onClose={() => setProfessionalSheet(false)} title="Em breve">
        <p className="text-body mb-4" style={{ color: 'var(--text-secondary)' }}>
          Em breve você vai poder encontrar profissionais de desenvolvimento infantil diretamente pelo app.
        </p>
        <Button fullWidth onClick={() => setProfessionalSheet(false)}>Entendido</Button>
      </BottomSheet>
    </div>
  )
}
