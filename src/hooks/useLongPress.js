import { useCallback, useRef } from 'react'

export function useLongPress(callback, delay = 500) {
  const timerRef = useRef(null)
  const isLongPress = useRef(false)

  const start = useCallback((e) => {
    isLongPress.current = false
    timerRef.current = setTimeout(() => {
      isLongPress.current = true
      callback(e)
    }, delay)
  }, [callback, delay])

  const stop = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
  }, [])

  return {
    onMouseDown: start,
    onMouseUp: stop,
    onMouseLeave: stop,
    onTouchStart: start,
    onTouchEnd: stop,
  }
}
