import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { dashboardAPI } from '../services/api'
import StatCard from '../components/StatCard'
import ProgressRing from '../components/ProgressRing'
import { SkeletonDashboard } from '../components/LoadingSkeleton'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'
import toast from 'react-hot-toast'
import './Dashboard.css'

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [data, setData]     = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user?.id) return
    dashboardAPI.get(user.id)
      .then(r => setData(r.data.data))
      .catch(() => toast.error('Failed to load dashboard'))
      .finally(() => setLoading(false))
  }, [user?.id])

  if (loading) return <SkeletonDashboard />

  const d = data || {}
  const categoryEntries = Object.entries(d.categoryProgress || {})

  return (
    <div className="dashboard fade-in">
      {/* Welcome banner */}
      <div className="dashboard-welcome">
        <div>
          <h1 className="dashboard-welcome-title">
            Good {getGreeting()}, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="dashboard-welcome-sub">
            {d.dailyStreak > 0
              ? `You're on a 🔥 ${d.dailyStreak}-day streak. Keep the momentum going!`
              : 'Start your study session today and build your streak!'}
          </p>
        </div>
        <div className="dashboard-welcome-score">
          <ProgressRing percent={d.placementReadinessScore || 0} size={90} stroke={8}
            color="#6366f1" label="Readiness" />
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid-4">
        <StatCard icon="📚" title="Topics Completed" color="primary"
          value={`${d.completedTopics || 0}/${d.totalTopics || 0}`}
          subtitle={`${d.overallProgress || 0}% overall`} />
        <StatCard icon="🔥" title="Daily Streak" color="warning"
          value={d.dailyStreak || 0} subtitle="Days in a row" />
        <StatCard icon="🎤" title="Upcoming Interviews" color="success"
          value={d.upcomingInterviews || 0} subtitle="Scheduled" />
        <StatCard icon="⭐" title="Total Points" color="info"
          value={(d.totalPoints || 0).toLocaleString()} subtitle="Keep earning!" />
      </div>

      {/* Main grid */}
      <div className="dashboard-grid">
        {/* Weekly progress chart */}
        <div className="card dashboard-chart-card">
          <h3 className="card-section-title">📈 Weekly Progress</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={d.weeklyProgress || []}>
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="day" tick={{ fontSize:12, fill:'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:12, fill:'var(--text-muted)' }} axisLine={false} tickLine={false} domain={[0,100]} />
              <Tooltip contentStyle={{ background:'var(--card-bg)', border:'1px solid var(--border)', borderRadius:10, fontSize:13 }} />
              <Area type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2.5}
                fill="url(#scoreGrad)" dot={{ fill:'#6366f1', strokeWidth:0, r:4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Resume status */}
        <div className="card">
          <h3 className="card-section-title">📄 Resume Status</h3>
          <div className="resume-status-row">
            <ProgressRing percent={d.resumeScore || 0} size={80} stroke={7}
              color={d.resumeScore >= 70 ? '#10b981' : d.resumeScore >= 50 ? '#f59e0b' : '#ef4444'} />
            <div>
              <div className="resume-status-label" style={{
                color: d.resumeScore >= 70 ? 'var(--success)' : d.resumeScore >= 50 ? 'var(--warning)' : 'var(--danger)'
              }}>{d.resumeStatus || 'Not Uploaded'}</div>
              <p style={{ fontSize:13, color:'var(--text-muted)', marginTop:4 }}>
                {d.resumeScore >= 70 ? 'Great resume! Keep polishing.' :
                 d.resumeScore >= 50 ? 'Needs a few improvements.' : 'Upload your resume to get started.'}
              </p>
              <button className="btn btn-sm btn-primary" style={{ marginTop:12 }}
                onClick={() => navigate('/resume')}>View Resume</button>
            </div>
          </div>
        </div>

        {/* Category progress */}
        <div className="card dashboard-categories">
          <h3 className="card-section-title">🎯 Skill Breakdown</h3>
          <div className="categories-list">
            {categoryEntries.length === 0
              ? <p className="text-muted text-sm">No topics added yet.</p>
              : categoryEntries.map(([cat, pct]) => (
                <div key={cat} className="category-row">
                  <span className="category-name">{cat}</span>
                  <div className="progress-bar-wrap" style={{ flex:1 }}>
                    <div className="progress-bar" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="category-pct">{Math.round(pct)}%</span>
                </div>
              ))}
          </div>
        </div>

        {/* Upcoming interviews */}
        <div className="card">
          <h3 className="card-section-title">🗓 Upcoming Interviews</h3>
          {(d.nextInterviews || []).length === 0
            ? <div className="empty-state" style={{ padding:'24px 0' }}>
                <div className="empty-icon">🎤</div>
                <p>No upcoming interviews scheduled.</p>
                <button className="btn btn-sm btn-primary" onClick={() => navigate('/interviews')}>Schedule One</button>
              </div>
            : (d.nextInterviews || []).map(iv => (
                <div key={iv.id} className="interview-mini-card">
                  <div className="interview-mini-company">{iv.companyName}</div>
                  <div className="interview-mini-meta">
                    <span className="badge badge-info">{iv.interviewType}</span>
                    <span style={{ fontSize:12, color:'var(--text-muted)' }}>{iv.interviewDate}</span>
                  </div>
                </div>
              ))}
        </div>

        {/* Today's goals */}
        <div className="card">
          <h3 className="card-section-title">✅ Today's Goals</h3>
          <ul className="goals-list">
            {(d.todayGoals || []).map((g, i) => (
              <li key={i} className="goal-item">
                <span className="goal-check">○</span>
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Recent activity */}
        <div className="card">
          <h3 className="card-section-title">⚡ Recent Activity</h3>
          <ul className="activity-list">
            {(d.recentActivities || []).map((a, i) => (
              <li key={i} className="activity-item">
                <div className="activity-dot" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="card-section-title">⚡ Quick Actions</h3>
        <div className="quick-actions">
          {[
            { label:'Add Topic',         icon:'📚', to:'/tracker' },
            { label:'Schedule Interview',icon:'🎤', to:'/interviews' },
            { label:'Update Resume',     icon:'📄', to:'/resume' },
            { label:'AI Mentor',         icon:'🤖', to:'/ai-mentor' },
            { label:'View Analytics',    icon:'📊', to:'/analytics' },
            { label:'Take Notes',        icon:'📝', to:'/notes' },
          ].map(({ label, icon, to }) => (
            <button key={label} className="quick-action-btn" onClick={() => navigate(to)}>
              <span className="quick-action-icon">{icon}</span>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Achievements */}
      {(d.recentAchievements || []).length > 0 && (
        <div className="card">
          <h3 className="card-section-title">🏆 Recent Achievements</h3>
          <div className="achievements-row">
            {d.recentAchievements.map(a => (
              <div key={a.id} className="achievement-mini">
                <div className="achievement-mini-icon">{a.icon}</div>
                <div className="achievement-mini-title">{a.title}</div>
                <div className="achievement-mini-pts">+{a.pointsAwarded} pts</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Morning'
  if (h < 17) return 'Afternoon'
  return 'Evening'
}
