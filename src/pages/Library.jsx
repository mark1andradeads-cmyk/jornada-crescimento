import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Lock } from 'lucide-react'
import Card from '../components/ui/Card'
import Chip from '../components/ui/Chip'
import { useAudio } from '../context/AudioContext'
import { storage } from '../utils/storage'
import articlesData from '../data/articles.json'
import audiosData from '../data/audios.json'

const TABS = ['Artigos', 'Áudios', 'Glossário', 'Quando se preocupar']
const heroColors = {
  'brand-primary': 'var(--brand-primary)',
  'brand-secondary': 'var(--brand-secondary)',
  'brand-tertiary': 'var(--brand-tertiary)',
  'brand-support': 'var(--brand-support)',
}

const ageFilters = ['Todos', '0-1m', '1-3m', '4-6m', '7-9m', '10-12m', '1-2a']

export default function Library() {
  const navigate = useNavigate()
  const { play } = useAudio()
  const [tab, setTab] = useState(0)
  const [ageFilter, setAgeFilter] = useState('Todos')
  const isPremium = storage.get('isPremium') || false

  const ageRanges = {
    '0-1m': [0, 30], '1-3m': [31, 90], '4-6m': [91, 180],
    '7-9m': [181, 270], '10-12m': [271, 365], '1-2a': [366, 730],
  }

  const filteredArticles = ageFilter === 'Todos'
    ? articlesData
    : articlesData.filter(a => {
      const [min, max] = ageRanges[ageFilter] || [0, 999]
      return a.ageMin <= max && a.ageMax >= min
    })

  return (
    <div className="min-h-[100dvh]" style={{ background: 'var(--bg-primary)' }}>
      <div className="sticky top-0 z-40 px-5 pt-14 pb-2" style={{ background: 'rgba(250,247,242,0.95)', backdropFilter: 'blur(16px)' }}>
        <h1 className="text-display-l mb-3">Saber</h1>
        <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {TABS.map((t, i) => (
            <button
              key={t}
              onClick={() => setTab(i)}
              className="flex-shrink-0 px-4 py-2 text-body rounded-pill transition-colors"
              style={{
                background: tab === i ? 'var(--brand-primary)' : 'var(--bg-elevated)',
                color: tab === i ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 pb-6">
        {tab === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Featured */}
            <Card variant="elevated" className="mb-5 mt-2" style={{ background: 'rgba(232,213,183,0.3)' }}>
              <p className="text-micro mb-1">Conteúdo da semana</p>
              <p className="text-heading">{articlesData[0]?.title}</p>
              <p className="text-caption mt-1">{articlesData[0]?.readTime} min de leitura</p>
            </Card>

            {/* Age filters */}
            <div className="flex gap-2 overflow-x-auto pb-3 mb-4 -mx-5 px-5" style={{ scrollbarWidth: 'none' }}>
              {ageFilters.map(f => (
                <Chip key={f} active={ageFilter === f} onClick={() => setAgeFilter(f)}>{f}</Chip>
              ))}
            </div>

            {/* Articles */}
            <div className="flex flex-col gap-3">
              {filteredArticles.map(article => (
                <div
                  key={article.id}
                  className="relative"
                  onClick={() => (isPremium || !article.isPremium) ? navigate(`/article/${article.id}`) : navigate('/premium')}
                >
                  <Card variant="default" className="flex gap-3 items-start cursor-pointer">
                    <div
                      className="w-[62px] h-[62px] rounded-[12px] flex-shrink-0"
                      style={{ background: heroColors[article.heroColor] || 'var(--bg-elevated)' }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex gap-2 items-center mb-1">
                        <Chip color="default">{article.category}</Chip>
                        <span className="text-caption">{article.readTime} min</span>
                      </div>
                      <p className="text-body font-[500] line-clamp-2">{article.title}</p>
                    </div>
                    {article.isPremium && !isPremium && (
                      <Lock size={14} strokeWidth={1.5} color="var(--text-tertiary)" className="flex-shrink-0 mt-1" />
                    )}
                  </Card>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {tab === 1 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2">
            <div className="flex flex-col gap-3">
              {audiosData.map(audio => (
                <Card key={audio.id} variant="default">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-[14px] flex-shrink-0" style={{ background: 'var(--brand-primary)', opacity: 0.7 }} />
                    <div className="flex-1">
                      <p className="text-body font-[500]">{audio.title}</p>
                      <p className="text-caption">{audio.category} · {audio.duration}</p>
                    </div>
                    {audio.isPremium && !isPremium
                      ? <Lock size={16} strokeWidth={1.5} color="var(--text-tertiary)" />
                      : (
                        <button
                          onClick={() => play(audio)}
                          aria-label={`Reproduzir ${audio.title}`}
                          className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{ background: 'var(--brand-primary)' }}
                        >
                          ▶
                        </button>
                      )
                    }
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {tab === 2 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2">
            <p className="text-body mb-2" style={{ color: 'var(--text-secondary)' }}>
              Glossário disponível na seção dedicada.
            </p>
            <button onClick={() => navigate('/glossary')} className="text-body text-[var(--brand-secondary)] underline">
              Abrir Glossário →
            </button>
          </motion.div>
        )}

        {tab === 3 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2">
            <p className="text-body mb-2" style={{ color: 'var(--text-secondary)' }}>
              Quando se preocupar e quando buscar um profissional.
            </p>
            <button onClick={() => navigate('/worry')} className="text-body text-[var(--brand-secondary)] underline">
              Ver sinais de atenção →
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
