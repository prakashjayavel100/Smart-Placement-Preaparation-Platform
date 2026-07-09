import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { analyticsAPI } from '../services/api'
import ProgressRing from '../components/ProgressRing'
import { SkeletonBox } from '../components/LoadingSkeleton'
import {
  AreaChart, Area, BarChart, Bar, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import toast from 'react-hot-toast'

export default function Analytics() {
  const { user } = useAuth()
  const [data, setData]     = useState(null)
  const [loading, setLoading] = useState(true)
  const [tab, setTab]       = useState('weekly')

  useEffect(() => {
    if (!user?.id) return
    analyticsAPI.get(user.id)
      .then(r => setData(r.data.data))
      .catch(() => toast.error('Failed to load analytics'))
      .finally(() => setLoading(false))
  }, [user?.id])

  if (loading) return (
    <div style={{ display:'flex', flexDirection:'column', gap:24 }}>
      <SkeletonBox h={36} w="40%" />
      <div className="grid-4">{[...Array(4)].map((_,i) => <SkeletonBox key={i} h={100} radius={16}/>)}</div>
      <div className="grid-2">{[...Array(2)].map((_,i) => <SkeletonBox key={i} h={280} radius={16}/>)}</div>
    </div>
  )

  const d = data || {}
  const radarData = Object.entries(d.skillsRadar || {}).map(([subject, A]) => ({ subject, A: Math.round(A) }))
  const categoryData = Object.entries(d.categoryCompletion || {}).map(([name, count]) => ({ name, count }))
  const chartData = tab === 'weekly' ? (d.weeklyProgress || []) : (d.monthlyProgress || [])

  return (
    <div className="fade-in" style={{ display:'flex', flexDirection:'column', gap:28 }}>
      <div className="page-header">
        <h1>📊 Analytics & Insights</h1>
        <p>Deep dive into your preparation progress, skills, and patterns</p>
      </div>

      {/* KPI Row */}
      <div className="grid-4">
        {[
          { icon:'📚', label:'Topics Completed', value:`${d.completedTopics||0}/${d.totalTopics||0}`, sub:`${d.completionRate||0}% done`, color:'#6366f1' },
          { icon:'🎤', label:'Interview Success', value:`${d.interviewSuccessRate||0}%`, sub:`${d.successfulInterviews||0} of ${d.totalInterviews||0}`, color:'#10b981' },
          { icon:'🔥', label:'Current Streak',   value:`${d.currentStreak||0} days`, sub:`Best: ${d.longestStreak||0}d`, color:'#f59e0b' },
          { icon:'🏆', label:'Achievements',     value:`${d.totalAchievements||0}`, sub:'Badges unlocked', color:'#8b5cf6' },
        ].map(({ icon, label, value, sub, color }) => (
          <div key={label} className="card" style={{ display:'flex', alignItems:'center', gap:16 }}>
            <div style={{ width:52, height:52, borderRadius:14, background:`${color}18`,
              display:'flex', alignItems:'center', justifyContent:'center', fontSize:24, flexShrink:0 }}>
              {icon}
            </div>
            <div>
              <div style={{ fontSize:13, color:'var(--text-muted)', fontWeight:600 }}>{label}</div>
              <div style={{ fontSize:22, fontWeight:800, color:'var(--text-primary)', lineHeight:1.2 }}>{value}</div>
              <div style={{ fontSize:12, color:'var(--text-muted)', marginTop:2 }}>{sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Chart */}
      <div className="card">
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
          <h3 style={{ fontSize:16, fontWeight:700 }}>📈 Progress Over Time</h3>
          <div style={{ display:'flex', gap:8 }}>
            {['weekly','monthly'].map(t => (
              <button key={t} onClick={() => setTab(t)}
                className={`btn btn-sm ${tab===t?'btn-primary':'btn-ghost'}`} style={{ textTransform:'capitalize' }}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey={tab==='weekly'?'day':'week'} tick={{ fontSize:12, fill:'var(--text-muted)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize:12, fill:'var(--text-muted)' }} axisLine={false} tickLine={false} domain={[0,100]} />
            <Tooltip contentStyle={{ background:'var(--card-bg)', border:'1px solid var(--border)', borderRadius:10, fontSize:13 }} />
            <Area type="monotone" dataKey={tab==='weekly'?'score':'avgScore'}
              stroke="#6366f1" strokeWidth={2.5} fill="url(#aGrad)"
              dot={{ fill:'#6366f1', r:4, strokeWidth:0 }} name="Score" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Skills Radar + Category Bar */}
      <div className="grid-2">
        <div className="card">
          <h3 style={{ fontSize:16, fontWeight:700, marginBottom:20 }}>🕸 Skills Radar</h3>
          {radarData.length === 0
            ? <div className="empty-state" style={{ padding:'40px 0' }}><p>Add topics to see skill radar</p></div>
            : <ResponsiveContainer width="100%" height={260}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="var(--border)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize:11, fill:'var(--text-muted)' }} />
                  <PolarRadiusAxis angle={30} domain={[0,100]} tick={{ fontSize:10 }} />
                  <Radar name="Progress" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} strokeWidth={2} />
                  <Tooltip contentStyle={{ background:'var(--card-bg)', border:'1px solid var(--border)', borderRadius:10, fontSize:13 }} />
                </RadarChart>
              </ResponsiveContainer>
          }
        </div>

        <div className="card">
          <h3 style={{ fontSize:16, fontWeight:700, marginBottom:20 }}>✅ Completions by Category</h3>
          {categoryData.length === 0
            ? <div className="empty-state" style={{ padding:'40px 0' }}><p>No completed topics yet</p></div>
            : <ResponsiveContainer width="100%" height={260}>
                <BarChart data={categoryData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize:12, fill:'var(--text-muted)' }} axisLine={false} tickLine={false} />
                  <YAxis dataKey="name" type="category" tick={{ fontSize:12, fill:'var(--text-muted)' }} axisLine={false} tickLine={false} width={90} />
                  <Tooltip contentStyle={{ background:'var(--card-bg)', border:'1px solid var(--border)', borderRadius:10, fontSize:13 }} />
                  <Bar dataKey="count" fill="#6366f1" radius={[0,6,6,0]} name="Completed" />
                </BarChart>
              </ResponsiveContainer>
          }
        </div>
      </div>

      {/* Readiness Score */}
      <div className="card" style={{ display:'flex', alignItems:'center', gap:32, flexWrap:'wrap' }}>
        <ProgressRing percent={d.placementReadinessScore||0} size={120} stroke={10} color="#6366f1" label="Readiness" />
        <div style={{ flex:1, minWidth:200 }}>
          <h3 style={{ fontSize:18, fontWeight:800, marginBottom:8 }}>Placement Readiness Score</h3>
          <p style={{ fontSize:14, color:'var(--text-secondary)', marginBottom:16 }}>
            {d.placementReadinessScore >= 80
              ? "You're in great shape! Focus on mock interviews and system design to reach 90+."
              : d.placementReadinessScore >= 60
              ? "Good progress! Complete your weak areas and boost your score above 80."
              : "Keep pushing! Consistent daily practice will rapidly improve your score."}
          </p>
          <div style={{ display:'flex', gap:24 }}>
            {[
              { label:'Study Hours', value:`${d.totalStudyHours||0}h` },
              { label:'Topics Done',  value:d.completedTopics||0 },
              { label:'Streak',       value:`${d.currentStreak||0}d` },
            ].map(({ label, value }) => (
              <div key={label} style={{ textAlign:'center' }}>
                <div style={{ fontSize:20, fontWeight:800, color:'var(--primary)' }}>{value}</div>
                <div style={{ fontSize:12, color:'var(--text-muted)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
