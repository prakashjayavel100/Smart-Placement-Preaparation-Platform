import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { useNotifications } from '../context/NotificationContext'
import './Navbar.css'

export default function Navbar({ onMenuClick }) {
  const { user } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const { notifications, markRead, markAllRead, unreadCount } = useNotifications()
  const navigate = useNavigate()
  const [notifOpen, setNotifOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="navbar-menu-btn" onClick={onMenuClick} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
        <div className="navbar-search">
          <span className="navbar-search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search topics, interviews…"
            className="navbar-search-input"
            onKeyDown={e => e.key === 'Enter' && navigate('/tracker')}
          />
        </div>
      </div>

      <div className="navbar-right">
        {/* Readiness Badge */}
        {user && (
          <div className="navbar-score">
            <span className="navbar-score-label">Readiness</span>
            <span className="navbar-score-value">{user.placementReadinessScore || 0}%</span>
          </div>
        )}

        {/* Theme Toggle */}
        <button className="navbar-icon-btn" onClick={toggleTheme} title={isDark ? 'Light mode' : 'Dark mode'}>
          {isDark ? '☀️' : '🌙'}
        </button>

        {/* Notifications */}
        <div className="navbar-notif-wrap">
          <button className="navbar-icon-btn" onClick={() => setNotifOpen(o => !o)} aria-label="Notifications">
            🔔
            {unreadCount > 0 && <span className="navbar-badge">{unreadCount}</span>}
          </button>
          {notifOpen && (
            <div className="notif-dropdown">
              <div className="notif-header">
                <span>Notifications</span>
                <button onClick={markAllRead} className="notif-clear">Mark all read</button>
              </div>
              {notifications.map(n => (
                <div key={n.id} className={`notif-item ${!n.read ? 'notif-item--unread' : ''}`}
                  onClick={() => { markRead(n.id); setNotifOpen(false) }}>
                  <div className={`notif-dot notif-dot--${n.type}`} />
                  <div>
                    <div className="notif-title">{n.title}</div>
                    <div className="notif-time">{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Avatar */}
        <button className="navbar-avatar" onClick={() => navigate('/profile')}>
          {user?.name?.[0]?.toUpperCase() || 'U'}
        </button>
      </div>
    </header>
  )
}
