import React, { useEffect } from 'react'

/**
 * Accessible modal – closes on Escape key or backdrop click
 */
export default function Modal({ open, onClose, title, children, maxWidth = 520 }) {
  useEffect(() => {
    if (!open) return
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-box"
        style={{ maxWidth }}
        onClick={e => e.stopPropagation()}
      >
        {title && (
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
            <h2 style={{ fontSize:18, fontWeight:800, color:'var(--text-primary)' }}>{title}</h2>
            <button
              onClick={onClose}
              style={{ background:'none', border:'none', fontSize:20, color:'var(--text-muted)',
                cursor:'pointer', lineHeight:1, padding:'2px 6px', borderRadius:6 }}
              aria-label="Close"
            >×</button>
          </div>
        )}
        {children}
      </div>
    </div>
  )
}
