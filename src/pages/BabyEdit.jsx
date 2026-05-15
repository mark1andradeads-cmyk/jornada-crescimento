import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'
import TopBar from '../components/ui/TopBar'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { useBaby } from '../context/BabyContext'
import { useToast } from '../components/ui/Toast'

const sexOptions = [
  { value: 'female', label: 'Menina' },
  { value: 'male', label: 'Menino' },
  { value: 'undisclosed', label: 'Prefiro não informar' },
]

function todayStr() { return new Date().toISOString().split('T')[0] }
function minDateStr() { const d = new Date(); d.setFullYear(d.getFullYear() - 3); return d.toISOString().split('T')[0] }

export default function BabyEdit() {
  const navigate = useNavigate()
  const { activeBaby, saveBaby } = useBaby()
  const { show } = useToast()
  const fileRef = useRef(null)

  const [name, setName] = useState(activeBaby?.name || '')
  const [birthDate, setBirthDate] = useState(activeBaby?.birthDate || '')
  const [sex, setSex] = useState(activeBaby?.sex || 'undisclosed')
  const [photo, setPhoto] = useState(activeBaby?.photo || null)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const errs = {}
    if (!name || name.trim().length < 2) errs.name = 'Nome deve ter ao menos 2 caracteres.'
    if (name.trim().length > 30) errs.name = 'Nome pode ter no máximo 30 caracteres.'
    if (!birthDate) errs.birthDate = 'Informe a data de nascimento.'
    if (birthDate > todayStr()) errs.birthDate = 'A data não pode ser no futuro.'
    if (birthDate < minDateStr()) errs.birthDate = 'Data muito distante no passado.'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handlePhoto = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) { show('A foto deve ter no máximo 2MB.', 'warning'); return }
    const reader = new FileReader()
    reader.onload = (ev) => setPhoto(ev.target.result)
    reader.readAsDataURL(file)
  }

  const handleSave = () => {
    if (!validate()) return
    saveBaby({ ...activeBaby, name: name.trim(), birthDate, sex, photo })
    show('Perfil atualizado.', 'success')
    navigate('/profile')
  }

  return (
    <div className="min-h-[100dvh]" style={{ background: 'var(--bg-primary)' }}>
      <TopBar title="Editar perfil" />

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="px-5 pb-10">
        <div className="flex flex-col items-center mb-8">
          <button onClick={() => fileRef.current?.click()} aria-label="Trocar foto">
            <div className="w-[120px] h-[120px] rounded-full border-2 border-dashed flex flex-col items-center justify-center overflow-hidden" style={{ borderColor: 'var(--divider)' }}>
              {photo
                ? <img src={photo} alt="Foto do bebê" className="w-full h-full object-cover" />
                : <>
                  <Camera size={28} strokeWidth={1.5} color="var(--text-tertiary)" />
                  <span className="text-micro mt-1" style={{ color: 'var(--text-tertiary)' }}>Trocar foto</span>
                </>
              }
            </div>
          </button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
        </div>

        <div className="flex flex-col gap-4">
          <Input id="name" label="Nome" value={name} onChange={e => setName(e.target.value)} error={errors.name} required />
          <Input id="birthDate" label="Data de nascimento" type="date" value={birthDate} onChange={e => setBirthDate(e.target.value)} error={errors.birthDate} required inputProps={{ max: todayStr(), min: minDateStr() }} />
          <div>
            <p className="text-caption mb-3" style={{ color: 'var(--text-secondary)' }}>Sexo</p>
            <div className="flex gap-2 flex-wrap">
              {sexOptions.map(opt => (
                <button key={opt.value} onClick={() => setSex(opt.value)} aria-pressed={sex === opt.value} className="flex-1 min-w-[100px] py-3 px-3 rounded-card text-body border-2 transition-all" style={{ borderColor: sex === opt.value ? 'var(--brand-secondary)' : 'var(--divider)', background: sex === opt.value ? 'rgba(168,191,181,0.15)' : 'var(--bg-card)', color: 'var(--text-primary)' }}>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 mt-8">
          <Button fullWidth onClick={handleSave}>Guardar alterações</Button>
          <Button fullWidth variant="ghost" onClick={() => navigate('/profile')}>Cancelar</Button>
        </div>
      </motion.div>
    </div>
  )
}
