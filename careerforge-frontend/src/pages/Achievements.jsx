import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { achievementsAPI } from '../services/api'
import { SkeletonBox } from '../components/LoadingSkeleton'
import toast from 'react-hot-toast'

const categoryColor = {
  Streak:    '#f59e0b',
  Progress:  '#6366f1',
  Interview: '#10b981',
  Resume:    '#3b82f6',
  Milestone: '#8b5cf6',
}

export default function Achievements() {
  const { user } = useAuth()
  const [achievements, setAchievements] = useState([])
  const [loading,      setLoading]      = useState(true)
  const [filter,       setFilter]       = useState('All')

  useEffect(() => {
    if (!user?.id) return
    achievementsAPI.getAll(user.id)
      .then(r => setAchievements(r.data.data || []))
      .catch(() => toast.error('Failed to load achievements'))
      .finally(() => setLoading(false))
  }, [user?.id])

  const categories  = ['All', ...new Set(achievements.map(a => a.category).filter(Boolean))]
  const visible     = filter === 'All' ? achievements : achievements.filter(a => a.category === filter)
  const unlocked    = achievements.filter(a => a.isUnlocked)
  const totalPoints = unlocked.reduce((s, a) => s + (a.pointsAwarded || 0), 0)

  if (loading) return (
    <div style={{ display:'flex', flexDirection:'column', gap:24 }}>
      <SkeletonBox h={36} w="35%" />
      <div className="grid-3">{[...Array(6)].map((_,i)=><SkeletonBox key={i} h={140} radius={16}/>)}</div>
    </div>
  )

  return (
    <div className="fade-in" style={{ display:'flex', flexDirection:'column', gap:28 }}>
      <div className="page-header">
        <h1>🏆 Achievements</h1>
        <p>Earn badges and points as you progress through your placement preparation</p>
      </div>

      {/* Summary */}
      <div className="grid-3">
        {[
          { icon:'🏆', label:'Badges Earned', value:`${unlocked.length}/${achievements.length}`, color:'#f59e0b' },
          { icon:'⭐', label:'Points Earned',  value:totalPoints.toLocaleString(), color:'#6366f1' },
          { icon:'🔒', label:'Still Locked',   value:achievements.length - unlocked.length, color:'#94a3b8' },
        ].map(({ icon, label, value, color }) => (
          <div key={label} className="card" style={{ display:'flex', alignItems:'center', gap:16 }}>
            <div style={{ width:52, height:52, borderRadius:14, background:`${color}18`,
              display:'flex', alignItems:'center', justifyContent:'center', fontSize:26, flexShrink:0 }}>{icon}</div>
            <div>
              <div style={{ fontSize:12, color:'var(--text-muted)', fontWeight:600, textTransform:'uppercase', letterSpacing:.5 }}>{label}</div>
              <div style={{ fontSize:24, fontWeight:800, color:'var(--text-primary)' }}>{value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="card" style={{ padding:'16px 20px' }}>
        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8, fontSize:13 }}>
          <span style={{ fontWeight:600 }}>Overall Achievement Progress</span>
          <span style={{ color:'var(--text-muted)' }}>
            {achievements.length > 0 ? Math.round(unlocked.length / achievements.length * 100) : 0}%
          </span>
        </div>
        <div className="progress-bar-wrap" style={{ height:10 }}>
          <div className="progress-bar success"
            style={{ width: achievements.length > 0 ? `${unlocked.length/achievements.length*100}%` : '0%' }} />
        </div>
      </div>

      {/* Filters */}
      <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
        {categories.map(c => (
          <button key={c} className={`btn btn-sm ${filter===c?'btn-primary':'btn-ghost'}`}
            onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>

      {/* Achievement grid */}
      <div className="grid-3">
        {visible.map(a => (
          <div key={a.id} className="card" style={{
            opacity: a.isUnlocked ? 1 : 0.55,
            border: a.isUnlocked ? `2px solid ${categoryColor[a.category]||'var(--primary)'}30` : '1px solid var(--border)',
            background: a.isUnlocked
              ? `linear-gradient(135deg, ${categoryColor[a.category]||'#6366f1'}08, ${categoryColor[a.category]||'#6366f1'}04)`
              : 'var(--card-bg)',
            display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center',
            gap:10, padding:'24px 20px' }}>

            <div style={{ fontSize:40, filter: a.isUnlocked ? 'none' : 'grayscale(1)' }}>
              {a.isUnlocked ? a.icon : '🔒'}
            </div>

            <div>
              <div style={{ fontSize:15, fontWeight:700 }}>{a.title}</div>
              <div style={{ fontSize:12, color:'var(--text-muted)', marginTop:4 }}>{a.description}</div>
            </div>

            <div style={{ display:'flex', gap:8, alignItems:'center', flexWrap:'wrap', justifyContent:'center' }}>
              <span className={`badge ${a.isUnlocked ? 'badge-success' : 'badge-muted'}`}>
                {a.isUnlocked ? '✅ Unlocked' : '🔒 Locked'}
              </span>
              <span className="badge badge-warning">+{a.pointsAwarded} pts</span>
            </div>

            {a.category && (
              <span style={{ fontSize:11, color: categoryColor[a.category]||'var(--primary)',
                fontWeight:600, textTransform:'uppercase', letterSpacing:.5 }}>{a.category}</span>
            )}

            {a.isUnlocked && a.unlockedAt && (
              <div style={{ fontSize:11, color:'var(--text-muted)' }}>
                Unlocked {new Date(a.unlockedAt).toLocaleDateString()}
              </div>
            )}
          </div>
        ))}
      </div>

      {visible.length === 0 && (
        <div className="empty-state card">
          <div className="empty-icon">🏆</div>
          <h3>No achievements in this category</h3>
          <p>Keep studying and completing topics to earn badges!</p>
        </div>
      )}
    </div>
  )
}
