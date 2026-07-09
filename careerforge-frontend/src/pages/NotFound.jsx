import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center',
      justifyContent:'center', gap:20, padding:24, textAlign:'center',
      background:'var(--bg-primary)', color:'var(--text-primary)' }}>
      <div style={{ fontSize:96 }}>🔍</div>
      <h1 style={{ fontSize:48, fontWeight:900, background:'linear-gradient(135deg,var(--primary),var(--secondary))',
        WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>404</h1>
      <h2 style={{ fontSize:24, fontWeight:700 }}>Page Not Found</h2>
      <p style={{ fontSize:15, color:'var(--text-muted)', maxWidth:380, lineHeight:1.6 }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div style={{ display:'flex', gap:12, flexWrap:'wrap', justifyContent:'center' }}>
        <button className="btn btn-primary btn-lg" onClick={() => navigate('/dashboard')}>
          ⚡ Go to Dashboard
        </button>
        <button className="btn btn-ghost btn-lg" onClick={() => navigate(-1)}>
          ← Go Back
        </button>
      </div>
    </div>
  )
}
