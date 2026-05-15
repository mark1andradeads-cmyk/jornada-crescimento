import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ChevronDown } from 'lucide-react'
import Chip from '../components/ui/Chip'
import glossaryData from '../data/glossary.json'

function groupAlpha(terms) {
  return terms.reduce((acc, term) => {
    const letter = term.term[0].toUpperCase()
    if (!acc[letter]) acc[letter] = []
    acc[letter].push(term)
    return acc
  }, {})
}

export default function Glossary() {
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState(null)

  const filtered = query.length > 0
    ? glossaryData.filter(t =>
      t.term.toLowerCase().includes(query.toLowerCase()) ||
      t.definition.toLowerCase().includes(query.toLowerCase())
    )
    : glossaryData

  const grouped = groupAlpha(filtered)
  const letters = Object.keys(grouped).sort()

  return (
    <div className="min-h-[100dvh]" style={{ background: 'var(--bg-primary)' }}>
      {/* Sticky search */}
      <div
        className="sticky top-0 z-40 px-5 pt-14 pb-3"
        style={{ background: 'rgba(250,247,242,0.95)', backdropFilter: 'blur(16px)' }}
      >
        <h1 className="text-display-l mb-3">Glossário</h1>
        <div
          className="flex items-center gap-2 px-4 rounded-input h-12"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--divider)' }}
        >
          <Search size={18} strokeWidth={1.5} color="var(--text-tertiary)" />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Buscar termos..."
            aria-label="Buscar no glossário"
            className="flex-1 bg-transparent text-body text-[var(--text-primary)] outline-none"
          />
        </div>
      </div>

      <div className="px-5 pb-10">
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-body" style={{ color: 'var(--text-tertiary)' }}>
              Nenhum termo encontrado para "{query}".
            </p>
          </div>
        )}

        {letters.map(letter => (
          <div key={letter} className="mb-4">
            <p className="text-micro mb-2 px-1">{letter}</p>
            <div className="rounded-card overflow-hidden bg-[var(--bg-card)] shadow-soft">
              {grouped[letter].map((item, i) => (
                <div key={item.term} className={i > 0 ? 'border-t border-[var(--divider)]' : ''}>
                  <button
                    onClick={() => setExpanded(expanded === item.term ? null : item.term)}
                    aria-expanded={expanded === item.term}
                    className="w-full flex items-center gap-3 px-4 py-4 text-left"
                  >
                    <span className="flex-1 text-subheading text-[var(--text-primary)]">{item.term}</span>
                    <motion.span
                      animate={{ rotate: expanded === item.term ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown size={16} strokeWidth={1.5} color="var(--text-tertiary)" />
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {expanded === item.term && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4">
                          <p className="text-body mb-4" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                            {item.definition}
                          </p>
                          {item.relatedTerms?.length > 0 && (
                            <div>
                              <p className="text-micro mb-2">Termos relacionados</p>
                              <div className="flex flex-wrap gap-2">
                                {item.relatedTerms.map(t => (
                                  <Chip
                                    key={t}
                                    color="default"
                                    onClick={() => setExpanded(t)}
                                  >
                                    {t}
                                  </Chip>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
