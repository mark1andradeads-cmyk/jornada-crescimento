import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import TummyTimer from '../components/features/TummyTimer'
import BottomSheet from '../components/ui/BottomSheet'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import { useBaby } from '../context/BabyContext'
import { diasDeVida } from '../utils/ageCalculator'

function getLastSevenDays() {
  const days = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    days.push(d.toISOString().split('T')[0])
  }
  return days
}

function goalText(days) {
  if (days < 30) return '2-3 minutos por sessão, 2-3 vezes ao dia'
  if (days < 90) return '5-10 minutos por sessão, 3-4 vezes ao dia'
  if (days < 180) return '20-30 minutos distribuídos no dia'
  return 'Tempo livre supervisionado de barriga'
}

function goalSeconds(days) {
  if (days < 30) return 180
  if (days < 90) return 600
  if (days < 180) return 1200
  return 1800
}

export default function TummyTime() {
  const { activeBaby, tummyTime } = useBaby()
  const [tutorialOpen, setTutorialOpen] = useState(false)

  const days = activeBaby ? diasDeVida(activeBaby.birthDate) : 0
  const sevenDays = getLastSevenDays()

  const chartData = sevenDays.map(date => {
    const sessions = (Array.isArray(tummyTime) ? tummyTime : []).filter(s => s.date === date)
    const total = sessions.reduce((sum, s) => sum + (s.durationSeconds || 0), 0)
    return {
      date: date.slice(8),
      minutos: Math.round(total / 60),
    }
  })

  return (
    <div className="min-h-[100dvh] px-5 pt-14 pb-6" style={{ background: 'var(--bg-primary)' }}>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-display-l mb-2">Tempo de barriguinha</h1>
        <p className="text-body mb-8" style={{ color: 'var(--text-secondary)' }}>
          Cada segundo conta para o desenvolvimento motor.
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-8">
        <TummyTimer goalSeconds={goalSeconds(days)} />
      </motion.div>

      <Card variant="default" className="mb-4">
        <p className="text-micro mb-1">Meta de hoje</p>
        <p className="text-body">{goalText(days)}</p>
      </Card>

      <Card variant="default" className="mb-4">
        <p className="text-subheading mb-4">Esta semana</p>
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={chartData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--divider)', borderRadius: 12 }}
              formatter={(v) => [`${v} min`, 'Tummy Time']}
            />
            <Bar dataKey="minutos" fill="var(--brand-secondary)" radius={[6, 6, 0, 0]} maxBarSize={32} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Button variant="ghost" onClick={() => setTutorialOpen(true)} className="w-full">
        Como fazer tummy time?
      </Button>

      <BottomSheet isOpen={tutorialOpen} onClose={() => setTutorialOpen(false)} title="Como fazer tummy time">
        <div className="flex flex-col gap-4 text-body" style={{ color: 'var(--text-secondary)' }}>
          <p><strong>1.</strong> Escolha um momento que o bebê esteja acordado, alerta e bem alimentado — pelo menos 30 minutos após a mamada.</p>
          <p><strong>2.</strong> Use uma superfície firme: tapete no chão ou sua barriga.</p>
          <p><strong>3.</strong> Deite o bebê de bruços e fique no nível dele. Coloque um espelho ou brinquedo colorido na frente.</p>
          <p><strong>4.</strong> Converse, cante, faça caretas. Sua voz é o melhor estímulo.</p>
          <p><strong>5.</strong> Comece com 1-2 minutos. Aumente gradualmente conforme o bebê ganha força.</p>
          <p><strong>Importante:</strong> sempre supervisione. Nunca deixe o bebê dormindo de bruços.</p>
        </div>
      </BottomSheet>
    </div>
  )
}
