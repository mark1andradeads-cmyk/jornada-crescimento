import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { storage } from '../utils/storage'
import { diasDeVida } from '../utils/ageCalculator'
import { findPhaseByDays } from '../utils/phaseFinder'

const BabyContext = createContext(null)

export function BabyProvider({ children }) {
  const [babies, setBabies] = useState(() => storage.get('babies') || [])
  const [activeBabyId, setActiveBabyId] = useState(() => storage.get('activeBabyId') || null)
  const [milestones, setMilestones] = useState({})
  const [tummyTime, setTummyTime] = useState([])
  const [achievements, setAchievements] = useState([])
  const [moodHistory, setMoodHistory] = useState([])

  const activeBaby = babies.find(b => b.id === activeBabyId) || babies[0] || null

  useEffect(() => {
    if (activeBaby) {
      setMilestones(storage.get(`milestones:${activeBaby.id}`) || {})
      setTummyTime(storage.get(`tummyTime:${activeBaby.id}`) || [])
      setAchievements(storage.get(`achievements:${activeBaby.id}`) || [])
      setMoodHistory(storage.get(`moodHistory:${activeBaby.id}`) || [])
    }
  }, [activeBabyId])

  const saveBaby = useCallback((babyData) => {
    const isNew = !babyData.id
    const baby = isNew
      ? { ...babyData, id: Date.now().toString() }
      : babyData

    setBabies(prev => {
      const updated = isNew
        ? [...prev, baby]
        : prev.map(b => b.id === baby.id ? baby : b)
      storage.set('babies', updated)
      return updated
    })

    if (isNew) {
      setActiveBabyId(baby.id)
      storage.set('activeBabyId', baby.id)
    }

    return baby
  }, [])

  const switchBaby = useCallback((id) => {
    setActiveBabyId(id)
    storage.set('activeBabyId', id)
    setMilestones(storage.get(`milestones:${id}`) || {})
    setTummyTime(storage.get(`tummyTime:${id}`) || [])
    setAchievements(storage.get(`achievements:${id}`) || [])
    setMoodHistory(storage.get(`moodHistory:${id}`) || [])
  }, [])

  const toggleMilestone = useCallback((milestoneId, photo = null) => {
    if (!activeBaby) return
    setMilestones(prev => {
      const current = prev[milestoneId]
      const updated = {
        ...prev,
        [milestoneId]: current
          ? null
          : { completedAt: Date.now(), photo }
      }
      // Remove null entries
      Object.keys(updated).forEach(k => updated[k] === null && delete updated[k])
      storage.set(`milestones:${activeBaby.id}`, updated)
      return updated
    })
  }, [activeBaby])

  const addMilestonePhoto = useCallback((milestoneId, photo) => {
    if (!activeBaby) return
    setMilestones(prev => {
      if (!prev[milestoneId]) return prev
      const updated = { ...prev, [milestoneId]: { ...prev[milestoneId], photo } }
      storage.set(`milestones:${activeBaby.id}`, updated)
      return updated
    })
  }, [activeBaby])

  const saveTummySession = useCallback((session) => {
    if (!activeBaby) return
    setTummyTime(prev => {
      const arr = Array.isArray(prev) ? prev : []
      const updated = [...arr, { id: Date.now().toString(), ...session }]
      storage.set(`tummyTime:${activeBaby.id}`, updated)
      return updated
    })
  }, [activeBaby])

  const addAchievement = useCallback((achievement) => {
    if (!activeBaby) return
    setAchievements(prev => {
      const arr = Array.isArray(prev) ? prev : []
      const updated = [...arr, { id: Date.now().toString(), ...achievement }]
      storage.set(`achievements:${activeBaby.id}`, updated)
      return updated
    })
  }, [activeBaby])

  const saveMood = useCallback((mood) => {
    if (!activeBaby) return
    setMoodHistory(prev => {
      const arr = Array.isArray(prev) ? prev : []
      const entry = { mood, date: Date.now() }
      const updated = [entry, ...arr].slice(0, 90)
      storage.set(`moodHistory:${activeBaby.id}`, updated)
      return updated
    })
  }, [activeBaby])

  const getActivePhase = useCallback(() => {
    if (!activeBaby) return null
    const days = diasDeVida(activeBaby.birthDate)
    return findPhaseByDays(days)
  }, [activeBaby])

  const resetAll = useCallback(() => {
    storage.clear()
    setBabies([])
    setActiveBabyId(null)
    setMilestones({})
    setTummyTime([])
    setAchievements([])
    setMoodHistory([])
  }, [])

  const value = {
    babies,
    activeBaby,
    activeBabyId,
    milestones,
    tummyTime: Array.isArray(tummyTime) ? tummyTime : [],
    achievements: Array.isArray(achievements) ? achievements : [],
    moodHistory: Array.isArray(moodHistory) ? moodHistory : [],
    saveBaby,
    switchBaby,
    toggleMilestone,
    addMilestonePhoto,
    saveTummySession,
    addAchievement,
    saveMood,
    getActivePhase,
    resetAll,
  }

  return <BabyContext.Provider value={value}>{children}</BabyContext.Provider>
}

export function useBaby() {
  const ctx = useContext(BabyContext)
  if (!ctx) throw new Error('useBaby must be used inside BabyProvider')
  return ctx
}
