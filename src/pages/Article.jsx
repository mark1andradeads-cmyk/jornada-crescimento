import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Share2 } from 'lucide-react'
import TopBar from '../components/ui/TopBar'
import articlesData from '../data/articles.json'

const heroColors = {
  'brand-primary': 'var(--brand-primary)',
  'brand-secondary': 'var(--brand-secondary)',
  'brand-tertiary': 'var(--brand-tertiary)',
  'brand-support': 'var(--brand-support)',
}

function renderMarkdown(content) {
  if (!content) return []
  const lines = content.split('\n')
  const elements = []
  let key = 0

  for (const line of lines) {
    if (!line.trim()) { elements.push(<div key={key++} className="h-4" />); continue }
    if (line.startsWith('## ')) {
      elements.push(<h2 key={key++} className="text-heading mt-4 mb-2">{line.slice(3)}</h2>)
    } else if (line.startsWith('> ')) {
      elements.push(
        <blockquote
          key={key++}
          className="my-4 pl-4 py-3 rounded-r-card"
          style={{
            borderLeft: '3px solid var(--brand-secondary)',
            background: 'rgba(168,191,181,0.15)',
            fontFamily: 'Fraunces, serif',
            fontStyle: 'italic',
          }}
        >
          {line.slice(2)}
        </blockquote>
      )
    } else if (line.startsWith('**')) {
      // Bold pattern within paragraph
      const parts = line.split(/(\*\*.*?\*\*)/)
      elements.push(
        <p key={key++} className="text-body mb-0" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          {parts.map((p, i) => p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : p)}
        </p>
      )
    } else {
      elements.push(
        <p key={key++} className="text-body" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          {line}
        </p>
      )
    }
  }
  return elements
}

export default function Article() {
  const { id } = useParams()
  const navigate = useNavigate()
  const article = articlesData.find(a => a.id === id)

  if (!article) return <div className="p-5 text-body">Artigo não encontrado.</div>

  const heroColor = heroColors[article.heroColor] || 'var(--bg-elevated)'
  const related = articlesData.filter(a => a.id !== id && a.category === article.category).slice(0, 2)

  return (
    <div className="min-h-[100dvh]" style={{ background: 'var(--bg-primary)' }}>
      <TopBar
        title=""
        rightAction={
          <button
            aria-label="Compartilhar artigo"
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: article.title, text: article.title })
              }
            }}
            className="w-10 h-10 flex items-center justify-center"
          >
            <Share2 size={18} strokeWidth={1.5} color="var(--text-secondary)" />
          </button>
        }
      />

      {/* Hero */}
      <div
        className="h-[200px] relative flex items-end"
        style={{ background: `linear-gradient(180deg, ${heroColor} 0%, ${heroColor}AA 100%)` }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.2), transparent)' }} />
      </div>

      <div className="px-5 pb-10">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h1 className="text-display-l mt-5 mb-2">{article.title}</h1>
          <p className="text-caption mb-6">Por Juliana Miziara · {article.readTime} min de leitura</p>

          <div className="flex flex-col gap-1">
            {renderMarkdown(article.content)}
          </div>

          {related.length > 0 && (
            <div className="mt-10">
              <h3 className="text-subheading mb-4">Saiba mais</h3>
              <div className="flex flex-col gap-3">
                {related.map(rel => (
                  <button
                    key={rel.id}
                    onClick={() => navigate(`/article/${rel.id}`)}
                    className="text-left p-4 rounded-card bg-[var(--bg-card)] shadow-soft"
                  >
                    <p className="text-body font-[500]">{rel.title}</p>
                    <p className="text-caption">{rel.readTime} min de leitura</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
