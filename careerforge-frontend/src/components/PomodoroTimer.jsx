import React, { useCallback } from 'react'
import { useTimer } from '../hooks/useTimer'
import './PomodoroTimer.css'

const MODES = [
  { label: 'Focus',       minutes: 25, key: 'focus' },
  { label: 'Short Break', minutes:  5, key: 'short' },
  { label: 'Long Break',  minutes: 15, key: 'long'  },
]

/**
 * PomodoroTimer – self-contained Pomodoro widget.
 * Used inside the Tracker page sidebar or any card.
 */
export default function PomodoroTimer() {
  const [activeMode, setActiveMode] = React.useState('focus')

  const onComplete = useCallback(() => {
    // Play a gentle notification if the browser supports it
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('CareerForge', { body: 'Session complete! Take a break.' })
    }
    // Simple audio beep via Web Audio API
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.value = 520
      gain.gain.setValueAtTime(0.3, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8)
      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + 0.8)
    } catch { /* ignore if AudioContext not available */ }
  }, [])

  const currentMode = MODES.find(m => m.key === activeMode)
  const initialSecs = currentMode.minutes * 60

  const { formatted, running, start, pause, reset, setTime } = useTimer(
    initialSecs, true, onComplete
  )

  const switchMode = (key) => {
    setActiveMode(key)
    const secs = MODES.find(m => m.key === key).minutes * 60
    setTime(secs)   // update remaining without resetting run state ambiguously
    // Always stop when switching modes
    pause()
  }

  return (
    <div className="pomodoro">
      {/* Mode selector */}
      <div className="pomodoro-modes">
        {MODES.map(m => (
          <button
            key={m.key}
            className={`pomodoro-mode-btn ${activeMode === m.key ? 'active' : ''}`}
            onClick={() => switchMode(m.key)}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Timer display */}
      <div className="pomodoro-display">{formatted}</div>

      {/* Actions */}
      <div className="pomodoro-actions">
        {running
          ? <button className="btn btn-sm btn-secondary" onClick={pause}>⏸ Pause</button>
          : <button className="btn btn-sm btn-primary"   onClick={start}>▶ Start</button>
        }
        <button className="btn btn-sm btn-ghost" onClick={reset}>↺ Reset</button>
      </div>

      <p className="pomodoro-hint">
        {activeMode === 'focus'
          ? '🎯 Stay focused — no distractions!'
          : activeMode === 'short'
          ? '☕ Quick break — stretch a bit.'
          : '🌿 Long break — recharge fully.'}
      </p>
    </div>
  )
}
