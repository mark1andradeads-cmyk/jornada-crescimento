import { useRef, useState, useCallback } from 'react'

export function usePullToRefresh(onRefresh, threshold = 80) {
  const startY = useRef(0)
  const [pulling, setPulling] = useState(false)
  const [pullDistance, setPullDistance] = useState(0)

  const onTouchStart = useCallback((e) => {
    startY.current = e.touches[0].clientY
  }, [])

  const onTouchMove = useCallback((e) => {
    const el = e.currentTarget
    if (el.scrollTop > 0) return
    const dist = e.touches[0].clientY - startY.current
    if (dist > 0) {
      setPullDistance(Math.min(dist, threshold * 1.5))
      if (dist >= threshold) setPulling(true)
      else setPulling(false)
    }
  }, [threshold])

  const onTouchEnd = useCallback(() => {
    if (pulling) {
      onRefresh()
    }
    setPulling(false)
    setPullDistance(0)
  }, [pulling, onRefresh])

  return { pulling, pullDistance, onTouchStart, onTouchMove, onTouchEnd }
}
