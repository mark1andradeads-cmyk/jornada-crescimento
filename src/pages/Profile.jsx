import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  User, Baby, Users, Bell, Moon, Crown, Info, LogOut, ChevronRight, Edit2
} from 'lucide-react'
import Avatar from '../components/ui/Avatar'
import Toggle from '../components/ui/Toggle'
import Chip from '../components/ui/Chip'
import Button from '../components/ui/Button'
import BottomSheet from '../components/ui/BottomSheet'
import { useBaby } from '../context/BabyContext'
import { useTheme } from '../context/ThemeContext'
import { humanizedAge } from '../utils/ageCalculator'

function Row({ Icon, label, right, onClick, danger, badge }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-5 py-4 text-left border-b border-[var(--divider)] last:border-0 transition-colors hover:bg-[var(--bg-elevated)]"
    >
      <Icon
        size={20}
        strokeWidth={1.5}
        color={danger ? 'var(--alert)' : 'var(--text-secondary)'}
      />
      <span
        className="flex-1 text-body"
        style={{ color: danger ? 'var(--alert)' : 'var(--text-primary)' }}
      >
        {label}
      </span>
      {badge && <Chip color="premium">{badge}</Chip>}
      {right || <ChevronRight size={16} strokeWidth={1.5} color="var(--text-tertiary)" />}
    </button>
  )
}

export default function Profile() {
  const navigate = useNavigate()
  const { activeBaby, resetAll } = useBaby()
  const { isDark, toggleTheme } = useTheme()
  const [resetSheet, setResetSheet] = useState(false)

  const handleReset = () => {
    resetAll()
    navigate('/onboarding/welcome', { replace: true })
  }

  return (
    <div className="min-h-[100dvh]" style={{ background: 'var(--bg-primary)' }}>
      {/* Header */}
      <div className="px-5 pt-14 pb-6 flex flex-col items-center text-center">
        <div className="relative mb-4">
          <Avatar name={activeBaby?.name} photo={activeBaby?.photo} size={96} />
          <button
            onClick={() => navigate('/profile/baby-edit')}
            aria-label="Editar perfil do bebê"
            className="absolute bottom-0 right-0 w-7 h-7 rounded-full flex items-center justify-center"
            style={{ background: 'var(--brand-secondary)' }}
          >
            <Edit2 size={12} color="white" strokeWidth={2} />
          </button>
        </div>
        <h1 className="text-heading">{activeBaby?.name || 'Bebê'}</h1>
        {activeBaby && <p className="text-caption">{humanizedAge(activeBaby.birthDate)}</p>}
      </div>

      {/* Menu */}
      <div className="rounded-card mx-5 overflow-hidden bg-[var(--bg-card)] shadow-soft mb-4">
        <Row Icon={User} label="Editar perfil do bebê" onClick={() => navigate('/profile/baby-edit')} />
        <Row Icon={Baby} label="Adicionar outro bebê" onClick={() => navigate('/onboarding/baby')} badge="Jornada+" />
        <Row Icon={Users} label="Convidar família" onClick={() => navigate('/premium')} badge="Jornada+" />
      </div>

      <div className="rounded-card mx-5 overflow-hidden bg-[var(--bg-card)] shadow-soft mb-4">
        <Row Icon={Bell} label="Notificações" onClick={() => {}} />
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--divider)]">
          <Moon size={20} strokeWidth={1.5} color="var(--text-secondary)" />
          <span className="flex-1 text-body">Modo escuro</span>
          <Toggle id="dark-mode" checked={isDark} onChange={toggleTheme} />
        </div>
        <Row Icon={Crown} label="Assinatura Jornada+" onClick={() => navigate('/premium')} />
      </div>

      <div className="rounded-card mx-5 overflow-hidden bg-[var(--bg-card)] shadow-soft mb-4">
        <Row Icon={Info} label="Sobre a Juliana" onClick={() => navigate('/about')} />
        <Row Icon={LogOut} label="Sair · Reiniciar dados" onClick={() => setResetSheet(true)} danger />
      </div>

      {/* Footer */}
      <div className="text-center px-5 py-6">
        <p className="text-micro" style={{ color: 'var(--text-tertiary)' }}>Conteúdo por Juliana Miziara</p>
        <p className="text-micro" style={{ color: 'var(--text-tertiary)' }}>Terapeuta Ocupacional · CBO</p>
      </div>

      <BottomSheet isOpen={resetSheet} onClose={() => setResetSheet(false)} title="Reiniciar dados?">
        <p className="text-body mb-5" style={{ color: 'var(--text-secondary)' }}>
          Todos os dados de {activeBaby?.name || 'seu bebê'} serão apagados permanentemente. Isso não pode ser desfeito.
        </p>
        <div className="flex flex-col gap-2">
          <Button fullWidth variant="danger" onClick={handleReset}>
            Sim, apagar tudo
          </Button>
          <Button fullWidth variant="ghost" onClick={() => setResetSheet(false)}>
            Cancelar
          </Button>
        </div>
      </BottomSheet>
    </div>
  )
}
