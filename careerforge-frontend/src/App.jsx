import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { NotificationProvider } from './context/NotificationContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'

// Pages
import LoginPage    from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import Dashboard    from './pages/Dashboard'
import Tracker      from './pages/Tracker'
import Analytics    from './pages/Analytics'
import Resume       from './pages/Resume'
import Interviews   from './pages/Interviews'
import AiMentor     from './pages/AiMentor'
import Notes        from './pages/Notes'
import Achievements from './pages/Achievements'
import Leaderboard  from './pages/Leaderboard'
import Profile      from './pages/Profile'
import NotFound     from './pages/NotFound'

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <Routes>
            {/* Public routes */}
            <Route path="/login"    element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected routes wrapped in sidebar Layout */}
            <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route path="/"             element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard"    element={<Dashboard />} />
              <Route path="/tracker"      element={<Tracker />} />
              <Route path="/analytics"    element={<Analytics />} />
              <Route path="/resume"       element={<Resume />} />
              <Route path="/interviews"   element={<Interviews />} />
              <Route path="/ai-mentor"    element={<AiMentor />} />
              <Route path="/notes"        element={<Notes />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/leaderboard"  element={<Leaderboard />} />
              <Route path="/profile"      element={<Profile />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}
