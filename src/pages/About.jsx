import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import TopBar from '../components/ui/TopBar'

const credentials = [
  'Terapeuta Ocupacional com especialização em Desenvolvimento Infantil',
  'Mais de 10 anos de experiência clínica com bebês e crianças pequenas',
  'Formação em Integração Sensorial pelo CLASI',
  'Especialista em desenvolvimento típico e atípico (0 a 7 anos)',
  'Criadora do programa Jornada do Crescimento',
]

export default function About() {
  return (
    <div className="min-h-[100dvh]" style={{ background: 'var(--bg-primary)' }}>
      <TopBar title="Sobre a Juliana" />

      <div className="pb-10">
        {/* Photo */}
        <div className="flex justify-center px-5 py-6">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-[200px] h-[200px] rounded-full overflow-hidden flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, var(--brand-primary), var(--brand-secondary))' }}
          >
            <span className="font-display font-[500] text-[64px] text-white">JM</span>
          </motion.div>
        </div>

        <div className="px-5">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h1 className="text-display-l mb-1">Juliana Miziara</h1>
            <p className="text-caption mb-6" style={{ color: 'var(--text-secondary)' }}>
              Terapeuta Ocupacional · Especialista em Desenvolvimento Infantil
            </p>

            <p className="text-body mb-4" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              Ao longo da minha trajetória clínica, percebi que pais e cuidadores chegam às consultas cheios de dúvidas que poderiam ter sido respondidas antes — e que a falta de informação de qualidade gera ansiedade desnecessária.
            </p>

            <p className="text-body mb-6" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              O Jornada do Crescimento nasceu da vontade de levar informação baseada em evidências para todas as famílias, de forma acolhedora e sem julgamento. Porque saber mais é sentir menos medo.
            </p>

            {/* Mission blockquote */}
            <blockquote
              className="my-6 pl-4 py-4 rounded-r-card"
              style={{
                borderLeft: '3px solid var(--brand-secondary)',
                background: 'rgba(168,191,181,0.12)',
              }}
            >
              <p className="text-display-l" style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontSize: '22px', lineHeight: 1.4, color: 'var(--text-primary)' }}>
                "Cada família merece informação de qualidade. Cada bebê merece cuidadores seguros."
              </p>
            </blockquote>

            {/* Credentials */}
            <h2 className="text-subheading mb-4">Formação e credenciais</h2>
            <div className="flex flex-col gap-3 mb-8">
              {credentials.map((cred, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: 'var(--success)' }}
                  >
                    <Check size={11} color="white" strokeWidth={3} />
                  </div>
                  <p className="text-body" style={{ color: 'var(--text-secondary)' }}>{cred}</p>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="text-center pt-4 border-t border-[var(--divider)]">
              <p className="text-micro" style={{ color: 'var(--text-tertiary)' }}>Jornada do Crescimento · Ohana</p>
              <p className="text-micro mt-1" style={{ color: 'var(--text-tertiary)' }}>Conteúdo baseado em evidências científicas</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
