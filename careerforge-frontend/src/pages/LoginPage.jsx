import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import './AuthPages.css'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/dashboard'

  const [form, setForm]       = useState({ email: '', password: '' })
  const [errors, setErrors]   = useState({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.email)    e.email    = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.password) e.password = 'Password is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await login(form.email, form.password)
      toast.success('Welcome back! 🎉')
      navigate(from, { replace: true })
    } catch (err) {
      toast.error(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const fillDemo = () => setForm({ email: 'arjun@demo.com', password: 'password123' })

  return (
    <div className="auth-wrap">
      {/* Left panel */}
      <div className="auth-hero">
        <div className="auth-hero-content">
          <div className="auth-logo">
            <div className="auth-logo-icon">CF</div>
            <span className="auth-logo-text">CareerForge AI</span>
          </div>
          <h1 className="auth-hero-title">Your Placement Journey Starts Here</h1>
          <p className="auth-hero-sub">
            Track DSA, aptitude, interviews, and get AI-powered insights — all in one platform.
          </p>
          <div className="auth-features">
            {['🎯 Personalised Roadmap', '🤖 AI Career Mentor', '📊 Progress Analytics',
              '🏆 Gamified Learning', '📄 Resume Builder', '🎤 Mock Interviews'].map(f => (
              <div key={f} className="auth-feature-chip">{f}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="auth-form-wrap">
        <div className="auth-form-box fade-in">
          <h2 className="auth-form-title">Welcome back</h2>
          <p className="auth-form-sub">Log in to continue your preparation journey</p>

          <button className="auth-demo-btn" type="button" onClick={fillDemo}>
            ⚡ Use Demo Account
          </button>

          <form onSubmit={submit} noValidate>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input name="email" type="email" value={form.email} onChange={handle}
                className={`form-input ${errors.email ? 'input-error' : ''}`}
                placeholder="you@college.edu" autoComplete="email" />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group" style={{ marginTop: 16 }}>
              <label className="form-label">Password</label>
              <input name="password" type="password" value={form.password} onChange={handle}
                className={`form-input ${errors.password ? 'input-error' : ''}`}
                placeholder="••••••••" autoComplete="current-password" />
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>

            <button type="submit" className="btn btn-primary w-full btn-lg" style={{ marginTop: 24 }} disabled={loading}>
              {loading ? '⏳ Logging in…' : 'Log In'}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account? <Link to="/register">Create one free</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
