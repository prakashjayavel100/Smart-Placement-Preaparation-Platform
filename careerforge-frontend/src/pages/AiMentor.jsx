import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { aiMentorAPI } from '../services/api'
import toast from 'react-hot-toast'

const REQUEST_TYPES = [
  { type:'MOTIVATION',     icon:'💪', label:'Daily Motivation',  desc:'Get a motivational boost to start your day' },
  { type:'DAILY_PLAN',     icon:'📅', label:'Daily Study Plan',  desc:'Get a personalised 8-hour plan for today' },
  { type:'NEXT_TOPIC',     icon:'🎯', label:'Next Topic',        desc:'Find out what to study next based on your progress' },
  { type:'READINESS',      icon:'🚀', label:'Readiness Check',   desc:'Predict your placement readiness score' },
  { type:'WEAK_AREAS',     icon:'🔍', label:'Weak Area Analysis',desc:'Identify and fix your weak preparation areas' },
  { type:'ROADMAP',        icon:'🗺', label:'8-Week Roadmap',    desc:'Get a personalised placement prep roadmap' },
  { type:'CAREER_INSIGHTS',icon:'💡', label:'Career Insights',   desc:'Latest industry trends and company-specific tips' },
]

export default function AiMentor() {
  const { user } = useAuth()
  const [response, setResponse] = useState(null)
  const [loading,  setLoading]  = useState(false)
  const [active,   setActive]   = useState(null)

  const ask = async (type) => {
    setActive(type)
    setLoading(true)
    setResponse(null)
    try {
      const r = await aiMentorAPI.ask(user.id, type)
      setResponse(r.data.data)
    } catch (err) {
      toast.error(err.message || 'AI Mentor failed to respond')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fade-in" style={{ display:'flex', flexDirection:'column', gap:28 }}>
      <div className="page-header">
        <h1>🤖 AI Career Mentor</h1>
        <p>Your personalised AI-powered guide for placement success</p>
      </div>

      {/* Type selector */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(200px, 1fr))', gap:14 }}>
        {REQUEST_TYPES.map(({ type, icon, label, desc }) => (
          <button key={type} onClick={() => ask(type)} disabled={loading}
            style={{
              padding:'16px', borderRadius:14, textAlign:'left', cursor:'pointer', transition:'all 0.2s',
              background: active===type ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'var(--card-bg)',
              border: active===type ? '1.5px solid transparent' : '1.5px solid var(--border)',
              color: active===type ? '#fff' : 'var(--text-primary)',
              boxShadow: active===type ? 'var(--shadow-glow)' : 'var(--shadow-sm)',
              transform: active===type ? 'translateY(-2px)' : 'none',
              opacity: loading && active!==type ? 0.6 : 1,
            }}>
            <div style={{ fontSize:28, marginBottom:8 }}>{icon}</div>
            <div style={{ fontWeight:700, fontSize:14, marginBottom:4 }}>{label}</div>
            <div style={{ fontSize:12, opacity: active===type ? 0.85 : 0.65, lineHeight:1.4 }}>{desc}</div>
          </button>
        ))}
      </div>

      {/* Loading state */}
      {loading && (
        <div className="card" style={{ textAlign:'center', padding:'48px 24px' }}>
          <div style={{ width:56, height:56, border:'3px solid var(--primary)', borderTopColor:'transparent',
            borderRadius:'50%', animation:'spin 0.8s linear infinite', margin:'0 auto 16px' }} />
          <div style={{ fontSize:16, fontWeight:600, color:'var(--text-secondary)' }}>
            AI Mentor is thinking…
          </div>
          <div style={{ fontSize:13, color:'var(--text-muted)', marginTop:6 }}>
            Analysing your progress and crafting a personalised response
          </div>
        </div>
      )}

      {/* Response */}
      {!loading && response && (
        <div className="fade-in card" style={{ display:'flex', flexDirection:'column', gap:20 }}>
          {/* Header */}
          <div style={{ display:'flex', alignItems:'flex-start', gap:16 }}>
            <div style={{ width:48, height:48, borderRadius:12, background:'linear-gradient(135deg, var(--primary), var(--secondary))',
              display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, flexShrink:0 }}>
              🤖
            </div>
            <div>
              <div style={{ fontSize:18, fontWeight:800, color:'var(--text-primary)', marginBottom:4 }}>
                {response.headline}
              </div>
              <div style={{ fontSize:14, color:'var(--text-secondary)', lineHeight:1.7 }}>
                {response.message}
              </div>
            </div>
          </div>

          {/* Daily Plan */}
          {response.dailyPlan && response.dailyPlan.length > 0 && (
            <div>
              <div style={{ fontSize:14, fontWeight:700, marginBottom:12 }}>📅 Your Daily Schedule</div>
              <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                {response.dailyPlan.map((item, i) => (
                  <div key={i} style={{ display:'flex', gap:14, padding:'12px 14px',
                    background:'var(--bg-secondary)', borderRadius:10,
                    borderLeft:'3px solid var(--primary)' }}>
                    <span style={{ fontSize:12, fontWeight:700, color:'var(--primary)', minWidth:100, flexShrink:0 }}>
                      {item.key}
                    </span>
                    <span style={{ fontSize:13, color:'var(--text-secondary)' }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Suggestions */}
          {response.suggestions && response.suggestions.length > 0 && (
            <div>
              <div style={{ fontSize:14, fontWeight:700, marginBottom:12 }}>💡 Actionable Tips</div>
              <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                {response.suggestions.map((s, i) => (
                  <div key={i} style={{ display:'flex', gap:10, fontSize:13, color:'var(--text-secondary)',
                    padding:'10px 12px', background:'var(--bg-secondary)', borderRadius:8 }}>
                    <span style={{ color:'var(--success)', fontWeight:700, flexShrink:0 }}>→</span>
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Weak / Strong areas */}
          {(response.weakAreas?.length > 0 || response.strongAreas?.length > 0) && (
            <div className="grid-2">
              {response.weakAreas?.length > 0 && (
                <div>
                  <div style={{ fontSize:14, fontWeight:700, marginBottom:10, color:'var(--danger)' }}>⚠️ Weak Areas</div>
                  <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
                    {response.weakAreas.map(a => (
                      <span key={a} className="badge badge-danger">{a}</span>
                    ))}
                  </div>
                </div>
              )}
              {response.strongAreas?.length > 0 && (
                <div>
                  <div style={{ fontSize:14, fontWeight:700, marginBottom:10, color:'var(--success)' }}>✅ Strong Areas</div>
                  <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
                    {response.strongAreas.map(a => (
                      <span key={a} className="badge badge-success">{a}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Roadmap steps */}
          {response.roadmapSteps && response.roadmapSteps.length > 0 && (
            <div>
              <div style={{ fontSize:14, fontWeight:700, marginBottom:12 }}>🗺 Roadmap</div>
              <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                {response.roadmapSteps.map((step, i) => (
                  <div key={i} style={{ display:'flex', gap:14, padding:'12px 14px',
                    background:'var(--bg-secondary)', borderRadius:10 }}>
                    <div style={{ width:24, height:24, borderRadius:'50%',
                      background:'linear-gradient(135deg, var(--primary), var(--secondary))',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      color:'#fff', fontSize:11, fontWeight:700, flexShrink:0 }}>{i+1}</div>
                    <span style={{ fontSize:13, color:'var(--text-secondary)' }}>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Predicted score */}
          {response.predictedReadinessScore && (
            <div style={{ display:'flex', alignItems:'center', gap:16, padding:'16px',
              background:'linear-gradient(135deg, rgba(99,102,241,.1), rgba(139,92,246,.1))',
              borderRadius:12, border:'1px solid rgba(99,102,241,.2)' }}>
              <div style={{ fontSize:36, fontWeight:800, color:'var(--primary)' }}>
                {response.predictedReadinessScore}%
              </div>
              <div>
                <div style={{ fontWeight:700 }}>Projected Readiness Score</div>
                <div style={{ fontSize:13, color:'var(--text-muted)' }}>In 3 weeks at current pace</div>
              </div>
            </div>
          )}

          {/* Next topic */}
          {response.nextRecommendedTopic && (
            <div style={{ display:'flex', alignItems:'center', gap:12, padding:'14px 16px',
              background:'rgba(16,185,129,.08)', borderRadius:10, border:'1px solid rgba(16,185,129,.2)' }}>
              <span style={{ fontSize:24 }}>🎯</span>
              <div>
                <div style={{ fontWeight:700, color:'var(--success)' }}>Study Next:</div>
                <div style={{ fontSize:15, fontWeight:800 }}>{response.nextRecommendedTopic}</div>
              </div>
            </div>
          )}

          {/* Motivational quote */}
          {response.motivationalQuote && (
            <div style={{ padding:'16px 20px', borderRadius:12,
              background:'linear-gradient(135deg, rgba(99,102,241,.08), rgba(139,92,246,.08))',
              borderLeft:'4px solid var(--primary)', fontStyle:'italic',
              fontSize:14, color:'var(--text-secondary)' }}>
              "{response.motivationalQuote}"
            </div>
          )}

          {/* Ask again */}
          <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
            <button className="btn btn-primary btn-sm" onClick={() => ask(active)}>
              🔄 Refresh Response
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => { setResponse(null); setActive(null) }}>
              ← Back to Menu
            </button>
          </div>
        </div>
      )}

      {/* Welcome state */}
      {!loading && !response && (
        <div className="card" style={{ textAlign:'center', padding:'48px 24px' }}>
          <div style={{ fontSize:56, marginBottom:16 }}>🤖</div>
          <h3 style={{ fontSize:20, fontWeight:800, marginBottom:8 }}>Your AI Career Mentor</h3>
          <p style={{ fontSize:14, color:'var(--text-muted)', maxWidth:400, margin:'0 auto' }}>
            Select a card above to get personalised AI guidance for your placement preparation.
            All insights are tailored to your actual progress and topics.
          </p>
        </div>
      )}
    </div>
  )
}
