import { useState } from 'react'
import { motion } from 'framer-motion'
import TopBar from '../components/ui/TopBar'
import Chip from '../components/ui/Chip'
import MilestoneItem from '../components/features/MilestoneItem'
import BottomSheet from '../components/ui/BottomSheet'
import Button from '../components/ui/Button'
import { CircularProgress } from '../components/ui/ProgressBar'
import { useBaby } from '../context/BabyContext'
import { diasDeVida, humanizedAge } from '../utils/ageCalculator'
import { findPhaseByDays } from '../utils/phaseFinder'
import milestonesData from '../data/milestones.json'

const categories = ['Todos', 'Motor', 'Cognitivo', 'Social', 'Sensorial', 'Rotina']
const catMap = { Motor: 'motor', Cognitivo: 'cognitive', Social: 'social', Sensorial: 'sensory', Rotina: 'routine' }
const catColor = { motor: 'motor', cognitive: 'cognitive', social: 'social', sensory: 'sensory', routine: 'routine' }

export default function Milestones() {
  const [activeFilter, setActiveFilter] = useState('Todos')
  const [photoSheet, setPhotoSheet] = useState(null)
  const [photoFile, setPhotoFile] = useState(null)
  const { activeBaby, milestones: completed, addMilestonePhoto } = useBaby()

  const days = activeBaby ? diasDeVida(activeBaby.birthDate) : 0
  const phase = activeBaby ? findPhaseByDays(days) : null

  const phaseMilestones = phase ? milestonesData.filter(m => m.phaseId === phase.id) : []
  const filteredMilestones = activeFilter === 'Todos'
    ? phaseMilestones
    : phaseMilestones.filter(m => m.category === catMap[activeFilter])

  const completedCount = phaseMilestones.filter(m => !!completed[m.id]).length
  const percent = phaseMilestones.length > 0 ? Math.round((completedCount / phaseMilestones.length) * 100) : 0

  const groupedByCategory = filteredMilestones.reduce((acc, m) => {
    const cat = m.category
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(m)
    return acc
  }, {})

  const catLabels = { motor: 'Motor', cognitive: 'Cognitivo', social: 'Social', sensory: 'Sensorial', routine: 'Rotina' }

  const handlePhotoAdd = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = (e) => {
      const file = e.target.files[0]
      if (!file) return
      const reader = new FileReader()
      reader.onload = (ev) => setPhotoFile(ev.target.result)
      reader.readAsDataURL(file)
    }
    input.click()
  }

  const handleSavePhoto = () => {
    if (photoSheet && photoFile) {
      addMilestonePhoto(photoSheet.id, photoFile)
    }
    setPhotoSheet(null)
    setPhotoFile(null)
  }

  return (
    <div className="min-h-[100dvh]" style={{ background: 'var(--bg-primary)' }}>
      <TopBar
        title={activeBaby?.name ? `Marcos de ${activeBaby.name}` : 'Marcos'}
      />

      <div className="px-5 pb-6">
        {/* Progress header */}
        {phase && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 mb-6 p-4 rounded-card"
            style={{ background: 'var(--bg-card)', boxShadow: 'var(--shadow-sm)' }}
          >
            <CircularProgress value={percent} size={72} strokeWidth={7} />
            <div>
              <p className="text-heading">{completedCount} de {phaseMilestones.length}</p>
              <p className="text-caption">marcos observados em {phase.name}</p>
              {activeBaby && <p className="text-caption">{humanizedAge(activeBaby.birthDate)}</p>}
            </div>
          </motion.div>
        )}

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-4 -mx-5 px-5" style={{ scrollbarWidth: 'none' }}>
          {categories.map(cat => (
            <Chip
              key={cat}
              active={activeFilter === cat}
              onClick={() => setActiveFilter(cat)}
              color={cat === 'Todos' ? undefined : catColor[catMap[cat]]}
            >
              {cat}
            </Chip>
          ))}
        </div>

        {/* Milestone list */}
        {filteredMilestones.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-body" style={{ color: 'var(--text-tertiary)' }}>
              Nenhum marco encontrado para este filtro.
            </p>
          </div>
        ) : (
          Object.entries(groupedByCategory).map(([cat, items]) => (
            <div key={cat} className="mb-6">
              {activeFilter === 'Todos' && (
                <Chip color={catColor[cat]} className="mb-3">{catLabels[cat]}</Chip>
              )}
              <div className="rounded-card overflow-hidden bg-[var(--bg-card)] shadow-soft">
                {items.map(m => (
                  <div key={m.id} className="px-4">
                    <MilestoneItem
                      milestone={m}
                      completed={!!completed[m.id]}
                      onPhotoRequest={setPhotoSheet}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Photo sheet */}
      <BottomSheet isOpen={!!photoSheet} onClose={() => { setPhotoSheet(null); setPhotoFile(null) }} title="Guardar este momento?">
        {photoSheet && (
          <div>
            <p className="text-body mb-4" style={{ color: 'var(--text-secondary)' }}>
              Quer adicionar uma foto para lembrar de quando {activeBaby?.name} atingiu este marco?
            </p>
            <p className="text-subheading mb-5">{photoSheet.text}</p>
            {photoFile && (
              <img src={photoFile} alt="" className="w-full h-40 object-cover rounded-card mb-4" />
            )}
            <div className="flex flex-col gap-2">
              <Button fullWidth onClick={handlePhotoAdd}>
                {photoFile ? 'Trocar foto' : 'Adicionar foto'}
              </Button>
              {photoFile && (
                <Button fullWidth variant="secondary" onClick={handleSavePhoto}>
                  Guardar este momento
                </Button>
              )}
              <Button fullWidth variant="ghost" onClick={() => { setPhotoSheet(null); setPhotoFile(null) }}>
                Agora não
              </Button>
            </div>
          </div>
        )}
      </BottomSheet>
    </div>
  )
}
