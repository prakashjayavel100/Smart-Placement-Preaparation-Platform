import { useState, useEffect, useRef, useCallback } from 'react'

/**
 * useTimer – countdown/countup timer hook used by PomodoroTimer.
 *
 * @param {number}  initialSeconds  Starting value in seconds
 * @param {boolean} countDown       true = countdown, false = countup
 * @param {Function} onComplete     Called when a countdown reaches 0
 */
export function useTimer(initialSeconds = 0, countDown = true, onComplete = null) {
  const [seconds, setSeconds]   = useState(initialSeconds)
  const [running, setRunning]   = useState(false)
  const intervalRef             = useRef(null)

  // Start counting
  const start = useCallback(() => setRunning(true), [])

  // Pause
  const pause = useCallback(() => setRunning(false), [])

  // Reset to initial value and stop
  const reset = useCallback(() => {
    setRunning(false)
    setSeconds(initialSeconds)
  }, [initialSeconds])

  // Reset to a new value without stopping
  const setTime = useCallback((secs) => {
    setSeconds(secs)
  }, [])

  useEffect(() => {
    if (!running) {
      clearInterval(intervalRef.current)
      return
    }

    intervalRef.current = setInterval(() => {
      setSeconds(prev => {
        if (countDown) {
          if (prev <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            if (onComplete) onComplete()
            return 0
          }
          return prev - 1
        } else {
          return prev + 1
        }
      })
    }, 1000)

    return () => clearInterval(intervalRef.current)
  }, [running, countDown, onComplete])

  // Format as MM:SS
  const formatted = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`

  return { seconds, formatted, running, start, pause, reset, setTime }
}
