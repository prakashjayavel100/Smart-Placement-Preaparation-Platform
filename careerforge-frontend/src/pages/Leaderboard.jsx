import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { usersAPI } from '../services/api'
import { SkeletonBox } from '../components/LoadingSkeleton'
import toast from 'react-hot-toast'

const MEDALS = ['🥇','🥈','🥉']
const rankColor = (r) => r===1?'#f59e0b':r===2?'#94a3b8':r===3?'#cd7f32':'var(--text-muted)'

export default function Leaderboard() {
  const { user } = useAuth()
  const [leaders, setLeaders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    usersAPI.leaderboard()
      .then(r => setLeaders(r.data.data || []))
      .catch(() => toast.error('Failed to load leaderboard'))
      .finally(() => setLoading(false))
  }, [])

  const myRank = leaders.findIndex(l => l.id === user?.id) + 1

  if (loading) return (
    <div style={{ display:'flex', flexDirection:'column', gap:24 }}>
      <SkeletonBox h={36} w="35%" />
      <SkeletonBox h={400} radius={16} />
    </div>
  )

  return (
    <div className="fade-in" style={{ display:'flex', flexDirection:'column', gap:28 }}>
      <div className="page-header">
        <h1>🥇 Leaderboard</h1>
        <p>See how you rank against other students on the platform</p>
      </div>

      {/* Top 3 podium */}
      {leaders.length >= 3 && (
        <div className="card" style={{ padding:'32px 24px' }}>
          <h3 style={{ fontSize:16, fontWeight:700, marginBottom:24, textAlign:'center' }}>🏆 Top Performers</h3>
          <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'center', gap:16, flexWrap:'wrap' }}>
            {[1, 0, 2].map((idx) => {
              const p = leaders[idx]
              const rank = idx + 1
              const heights = { 0: 120, 1: 150, 2: 100 }
              const podiumH = heights[idx]
              return (
                <div key={p.id} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:8 }}>
                  <div style={{ fontSize:32 }}>{MEDALS[idx]}</div>
                  <div style={{ width:52, height:52, borderRadius:'50%',
                    background:`linear-gradient(135deg, var(--primary), var(--secondary))`,
                    display:'flex', alignItems:'center', justifyContent:'center',
                    fontSize:20, fontWeight:800, color:'#fff',
                    border: p.id===user?.id ? '3px solid var(--warning)' : 'none' }}>
                    {p.name?.[0]?.toUpperCase()||'U'}
                  </div>
                  <div style={{ fontWeight:700, fontSize:14, textAlign:'center', maxWidth:100 }}>{p.name}</div>
                  <div style={{ fontSize:12, color:'var(--text-muted)', textAlign:'center' }}>{p.college}</div>
                  <div style={{ fontSize:14, fontWeight:800, color:'var(--primary)' }}>
                    {(p.totalPoints||0).toLocaleString()} pts
                  </div>
                  <div style={{ width:80, height:podiumH, borderRadius:'8px 8px 0 0',
                    background:`linear-gradient(180deg, ${idx===1?'#f59e0b':idx===0?'#94a3b8':'#cd7f32'}, ${idx===1?'#d97706':idx===0?'#64748b':'#a07040'})`,
                    display:'flex', alignItems:'center', justifyContent:'center',
                    color:'#fff', fontWeight:800, fontSize:18 }}>
                    #{rank}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Your rank card */}
      {myRank > 0 && (
        <div className="card" style={{ background:'linear-gradient(135deg, rgba(99,102,241,.1), rgba(139,92,246,.1))',
          border:'2px solid rgba(99,102,241,.3)', padding:'16px 20px',
          display:'flex', alignItems:'center', gap:16, flexWrap:'wrap' }}>
          <div style={{ fontSize:32 }}>👤</div>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:800, fontSize:15 }}>Your Position: #{myRank}</div>
            <div style={{ fontSize:13, color:'var(--text-muted)' }}>
              {myRank <= 3 ? "You're in the top 3! Amazing!" :
               myRank <= 10 ? 'Top 10 — Keep pushing to reach the podium!' :
               'Stay consistent to climb the leaderboard!'}
            </div>
          </div>
          <div style={{ fontSize:20, fontWeight:800, color:'var(--primary)' }}>
            {(user?.totalPoints||0).toLocaleString()} pts
          </div>
        </div>
      )}

      {/* Full table */}
      <div className="card" style={{ padding:0, overflow:'hidden' }}>
        <div style={{ padding:'16px 20px', borderBottom:'1px solid var(--border)' }}>
          <h3 style={{ fontSize:16, fontWeight:700 }}>All Rankings</h3>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th style={{ width:60 }}>Rank</th>
                <th>Student</th>
                <th>College</th>
                <th>Points</th>
                <th>Streak</th>
                <th>Readiness</th>
              </tr>
            </thead>
            <tbody>
              {leaders.map((l, i) => {
                const rank = i + 1
                const isMe = l.id === user?.id
                return (
                  <tr key={l.id} style={{ background: isMe ? 'rgba(99,102,241,.06)' : 'transparent' }}>
                    <td>
                      <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                        {rank <= 3
                          ? <span style={{ fontSize:18 }}>{MEDALS[rank-1]}</span>
                          : <span style={{ fontWeight:700, color: rankColor(rank), fontSize:14 }}>#{rank}</span>}
                      </div>
                    </td>
                    <td>
                      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                        <div style={{ width:36, height:36, borderRadius:'50%',
                          background:`linear-gradient(135deg, var(--primary), var(--secondary))`,
                          display:'flex', alignItems:'center', justifyContent:'center',
                          color:'#fff', fontWeight:800, fontSize:14, flexShrink:0 }}>
                          {l.name?.[0]?.toUpperCase()||'U'}
                        </div>
                        <div>
                          <div style={{ fontWeight:600, fontSize:14 }}>
                            {l.name} {isMe && <span style={{ fontSize:11, color:'var(--primary)' }}>(You)</span>}
                          </div>
                          <div style={{ fontSize:11, color:'var(--text-muted)' }}>{l.department}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontSize:13, color:'var(--text-muted)' }}>{l.college}</td>
                    <td>
                      <span style={{ fontWeight:700, color:'var(--primary)' }}>
                        {(l.totalPoints||0).toLocaleString()}
                      </span>
                    </td>
                    <td>
                      <span style={{ color:'var(--warning)', fontWeight:600 }}>
                        🔥 {l.dailyStreak||0}d
                      </span>
                    </td>
                    <td>
                      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                        <div className="progress-bar-wrap" style={{ width:60, height:6 }}>
                          <div className="progress-bar" style={{ width:`${l.placementReadinessScore||0}%` }} />
                        </div>
                        <span style={{ fontSize:12, fontWeight:600 }}>{l.placementReadinessScore||0}%</span>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {leaders.length === 0 && (
          <div className="empty-state" style={{ padding:'40px 20px' }}>
            <p>No users on the leaderboard yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}
