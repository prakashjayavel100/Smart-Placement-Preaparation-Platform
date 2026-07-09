import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Sidebar.css'

const NAV = [
  { to: '/dashboard',    icon: '⚡', label: 'Dashboard' },
  { to: '/tracker',      icon: '📚', label: 'Prep Tracker' },
  { to: '/analytics',    icon: '📊', label: 'Analytics' },
  { to: '/ai-mentor',    icon: '🤖', label: 'AI Mentor' },
  { to: '/resume',       icon: '📄', label: 'Resume' },
  { to: '/interviews',   icon: '🎤', label: 'Interviews' },
  { to: '/notes',        icon: '📝', label: 'Notes' },
  { to: '/achievements', icon: '🏆', label: 'Achievements' },
  { to: '/leaderboard',  icon: '🥇', label: 'Leaderboard' },
  { to: '/profile',      icon: '👤', label: 'Profile' },
]

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">CF</div>
        <div>
          <div className="sidebar-logo-title">CareerForge</div>
          <div className="sidebar-logo-sub">AI Platform</div>
        </div>
      </div>

      {/* User mini-card */}
      {user && (
        <div className="sidebar-user">
          <div className="sidebar-avatar">{user.name?.[0]?.toUpperCase() || 'U'}</div>
          <div className="sidebar-user-info">
            <div className="sidebar-user-name">{user.name}</div>
            <div className="sidebar-user-college">{user.college}</div>
          </div>
          <div className="sidebar-streak">🔥{user.dailyStreak || 0}</div>
        </div>
      )}

      {/* Nav Links */}
      <nav className="sidebar-nav" onClick={onClose}>
        {NAV.map(({ to, icon, label }) => (
          <NavLink key={to} to={to} className={({ isActive }) =>
            `sidebar-link ${isActive ? 'sidebar-link--active' : ''}`
          }>
            <span className="sidebar-link-icon">{icon}</span>
            <span className="sidebar-link-label">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="sidebar-bottom">
        <div className="sidebar-points">
          <span>⭐</span>
          <span>{(user?.totalPoints || 0).toLocaleString()} pts</span>
        </div>
        <button className="sidebar-logout" onClick={handleLogout}>
          <span>🚪</span> Logout
        </button>
      </div>
    </aside>
  )
}
