import React from 'react'

/**
 * SVG circular progress ring
 */
export default function ProgressRing({ percent = 0, size = 80, stroke = 7, color = '#6366f1', label }) {
  const r = (size - stroke) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (percent / 100) * circ

  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r}
          stroke="var(--bg-secondary)" strokeWidth={stroke} fill="none" />
        <circle cx={size/2} cy={size/2} r={r}
          stroke={color} strokeWidth={stroke} fill="none"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s cubic-bezier(.4,0,.2,1)' }} />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        textAlign: 'center',
      }}>
        <span style={{ fontSize: size > 70 ? 16 : 13, fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
          {percent}%
        </span>
        {label && <span style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>{label}</span>}
      </div>
    </div>
  )
}
