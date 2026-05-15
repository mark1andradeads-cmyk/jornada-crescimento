import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { storage } from '../utils/storage'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => storage.get('theme') || 'light')
  const [autoTheme, setAutoTheme] = useState(() => storage.get('autoTheme') || false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    if (!autoTheme) return
    const check = () => {
      const hour = new Date().getHours()
      setTheme(hour >= 19 || hour < 7 ? 'dark' : 'light')
    }
    check()
    const interval = setInterval(check, 60000)
    return () => clearInterval(interval)
  }, [autoTheme])

  const toggleTheme = useCallback(() => {
    setTheme(prev => {
      const next = prev === 'light' ? 'dark' : 'light'
      storage.set('theme', next)
      return next
    })
  }, [])

  const toggleAutoTheme = useCallback((val) => {
    setAutoTheme(val)
    storage.set('autoTheme', val)
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, autoTheme, toggleAutoTheme, isDark: theme === 'dark' }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
  return ctx
}
