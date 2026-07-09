import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import './AuthPages.css'

const INITIAL = { name:'', college:'', department:'', email:'', password:'' }
const DEPTS   = ['Computer Science','Information Technology','Electronics','Mechanical','Civil','Electrical','Chemical','Biotechnology','Other']

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm]       = useState(INITIAL)
  const [errors, setErrors]   = useState({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim())     e.name       = 'Full name is required'
    if (!form.college.trim())  e.college    = 'College is required'
    if (!form.department)      e.department = 'Department is required'
    if (!form.email)           e.email      = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.password)        e.password   = 'Password is required'
    else if (form.password.length < 6) e.password = 'Minimum 6 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await register(form)
      toast.success('Account created! Welcome to CareerForge AI 🚀')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-hero">
        <div className="auth-hero-content">
          <div className="auth-logo">
            <div className="auth-logo-icon">CF</div>
            <span className="auth-logo-text">CareerForge AI</span>
          </div>
          <h1 className="auth-hero-title">Crack Your Dream Placement</h1>
          <p className="auth-hero-sub">
            Join thousands of students using AI-powered tools to land top tech placements.
          </p>
          <div className="auth-stats-row">
            {[['10K+','Students'],['95%','Placement Rate'],['500+','Companies'],['4.9★','Rating']].map(([v,l]) => (
              <div key={l} className="auth-stat"><div className="auth-stat-val">{v}</div><div className="auth-stat-lbl">{l}</div></div>
            ))}
          </div>
        </div>
      </div>

      <div className="auth-form-wrap">
        <div className="auth-form-box fade-in">
          <h2 className="auth-form-title">Create your account</h2>
          <p className="auth-form-sub">Free forever — no credit card needed</p>

          <form onSubmit={submit} noValidate style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input name="name" value={form.name} onChange={handle}
                className={`form-input ${errors.name ? 'input-error':''}`} placeholder="Arjun Sharma" />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="auth-row-2">
              <div className="form-group">
                <label className="form-label">College / University</label>
                <input name="college" value={form.college} onChange={handle}
                  className={`form-input ${errors.college ? 'input-error':''}`} placeholder="IIT Bombay" />
                {errors.college && <span className="form-error">{errors.college}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Department</label>
                <select name="department" value={form.department} onChange={handle}
                  className={`form-input ${errors.department ? 'input-error':''}`}>
                  <option value="">Select</option>
                  {DEPTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                {errors.department && <span className="form-error">{errors.department}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input name="email" type="email" value={form.email} onChange={handle}
                className={`form-input ${errors.email ? 'input-error':''}`} placeholder="you@college.edu" />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input name="password" type="password" value={form.password} onChange={handle}
                className={`form-input ${errors.password ? 'input-error':''}`} placeholder="Min 6 characters" />
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>

            <button type="submit" className="btn btn-primary btn-lg w-full" style={{ marginTop: 8 }} disabled={loading}>
              {loading ? '⏳ Creating account…' : '🚀 Get Started Free'}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
