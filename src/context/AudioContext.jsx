import { createContext, useContext, useState, useCallback, useRef } from 'react'

const AudioContext = createContext(null)

export function AudioProvider({ children }) {
  const [currentAudio, setCurrentAudio] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [speed, setSpeed] = useState(1)
  const [handsFreMode, setHandsFreeMode] = useState(false)
  const intervalRef = useRef(null)

  const parseDuration = (str) => {
    if (!str) return 0
    const parts = str.split(':').map(Number)
    return parts[0] * 60 + (parts[1] || 0)
  }

  const play = useCallback((audio) => {
    if (currentAudio?.id === audio.id) {
      setIsPlaying(true)
    } else {
      setCurrentAudio(audio)
      setProgress(0)
      setIsPlaying(true)
    }

    clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      setProgress(prev => {
        const duration = parseDuration(audio.duration)
        if (prev >= duration) {
          clearInterval(intervalRef.current)
          setIsPlaying(false)
          return 0
        }
        return prev + 1
      })
    }, 1000 / speed)
  }, [currentAudio, speed])

  const pause = useCallback(() => {
    setIsPlaying(false)
    clearInterval(intervalRef.current)
  }, [])

  const stop = useCallback(() => {
    setIsPlaying(false)
    setCurrentAudio(null)
    setProgress(0)
    clearInterval(intervalRef.current)
  }, [])

  const seek = useCallback((seconds) => {
    setProgress(prev => {
      const duration = currentAudio ? parseDuration(currentAudio.duration) : 0
      return Math.max(0, Math.min(duration, prev + seconds))
    })
  }, [currentAudio])

  const changeSpeed = useCallback((newSpeed) => {
    setSpeed(newSpeed)
  }, [])

  const toggleHandsFree = useCallback(() => {
    setHandsFreeMode(prev => !prev)
  }, [])

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0')
    const s = Math.floor(secs % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }

  const duration = currentAudio ? parseDuration(currentAudio.duration) : 0
  const progressPercent = duration > 0 ? (progress / duration) * 100 : 0

  return (
    <AudioContext.Provider value={{
      currentAudio,
      isPlaying,
      progress,
      duration,
      progressPercent,
      speed,
      handsFreeMode: handsFreMode,
      play,
      pause,
      stop,
      seek,
      changeSpeed,
      toggleHandsFree,
      formatTime,
    }}>
      {children}
    </AudioContext.Provider>
  )
}

export function useAudio() {
  const ctx = useContext(AudioContext)
  if (!ctx) throw new Error('useAudio must be used inside AudioProvider')
  return ctx
}
