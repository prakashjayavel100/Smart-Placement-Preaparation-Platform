import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { usersAPI } from '../services/api'
import ProgressRing from '../components/ProgressRing'
import toast from 'react-hot-toast'

const DEPTS = ['Computer Science','Information Technology','Electronics','Mechanical','Civil','Electrical','Chemical','Biotechnology','Other']
const YEARS = [2024,2025,2026,2027,2028]

export default function Profile() {
  const { user, updateUser } = useAuth()
  const [editing, setEditing] = useState(false)
  const [saving,  setSaving]  = useState(false)
  const [form,    setForm]    = useState({
    name:             user?.name||'',
    college:          user?.college||'',
    department:       user?.department||'',
    graduationYear:   user?.graduationYear||'',
    targetCompanies:  user?.targetCompanies||'',
    linkedinUrl:      user?.linkedinUrl||'',
    githubUrl:        user?.githubUrl||'',
    profilePicture:   user?.profilePicture||'',
  })

  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }))

  const save = async () => {
    if (!form.name.trim()) { toast.error('Name is required'); return }
    setSaving(true)
    try {
      const r = await usersAPI.update(user.id, form)
      updateUser(r.data.data)
      toast.success('Profile updated!')
      setEditing(false)
    } catch (err) { toast.error(err.message || 'Update failed') }
    finally { setSaving(false) }
  }

  const cancel = () => {
    setForm({
      name: user?.name||'', college: user?.college||'', department: user?.department||'',
      graduationYear: user?.graduationYear||'', targetCompanies: user?.targetCompanies||'',
      linkedinUrl: user?.linkedinUrl||'', githubUrl: user?.githubUrl||'',
      profilePicture: user?.profilePicture||'',
    })
    setEditing(false)
  }

  return (
    <div className="fade-in" style={{ display:'flex', flexDirection:'column', gap:28, maxWidth:900, margin:'0 auto' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
        <div className="page-header" style={{ margin:0 }}>
          <h1>👤 My Profile</h1>
          <p>Manage your personal information and career goals</p>
        </div>
        {!editing
          ? <button className="btn btn-primary" onClick={() => setEditing(true)}>✏️ Edit Profile</button>
          : <div style={{ display:'flex', gap:10 }}>
              <button className="btn btn-ghost" onClick={cancel}>Cancel</button>
              <button className="btn btn-primary" onClick={save} disabled={saving}>
                {saving ? 'Saving…' : '💾 Save Changes'}
              </button>
            </div>
        }
      </div>

      {/* Hero card */}
      <div className="card" style={{ display:'flex', alignItems:'center', gap:24, flexWrap:'wrap',
        background:'linear-gradient(135deg, rgba(99,102,241,.08), rgba(139,92,246,.06))',
        border:'1px solid rgba(99,102,241,.2)' }}>
        <div style={{ width:80, height:80, borderRadius:'50%',
          background:'linear-gradient(135deg, var(--primary), var(--secondary))',
          display:'flex', alignItems:'center', justifyContent:'center',
          fontSize:32, color:'#fff', fontWeight:800, flexShrink:0 }}>
          {user?.name?.[0]?.toUpperCase()||'U'}
        </div>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:22, fontWeight:800 }}>{user?.name}</div>
          <div style={{ fontSize:14, color:'var(--text-muted)', marginTop:4 }}>
            {user?.department} • {user?.college}
          </div>
          <div style={{ fontSize:13, color:'var(--text-muted)', marginTop:2 }}>
            {user?.email} {user?.graduationYear && `• Class of ${user.graduationYear}`}
          </div>
        </div>
        <div style={{ display:'flex', gap:24, flexWrap:'wrap' }}>
          <div style={{ textAlign:'center' }}>
            <ProgressRing percent={user?.profileCompletion||0} size={72} stroke={7} color="#6366f1" label="Profile" />
          </div>
          <div style={{ textAlign:'center' }}>
            <ProgressRing percent={user?.placementReadinessScore||0} size={72} stroke={7} color="#10b981" label="Readiness" />
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid-4">
        {[
          { icon:'🔥', label:'Day Streak',  value:`${user?.dailyStreak||0}d` },
          { icon:'⭐', label:'Total Points', value:(user?.totalPoints||0).toLocaleString() },
          { icon:'📚', label:'Profile',      value:`${user?.profileCompletion||0}%` },
          { icon:'🚀', label:'Readiness',    value:`${user?.placementReadinessScore||0}%` },
        ].map(({ icon, label, value }) => (
          <div key={label} className="card" style={{ padding:'16px', textAlign:'center' }}>
            <div style={{ fontSize:28, marginBottom:4 }}>{icon}</div>
            <div style={{ fontSize:20, fontWeight:800 }}>{value}</div>
            <div style={{ fontSize:12, color:'var(--text-muted)' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Form */}
      <div className="card">
        <h3 style={{ fontSize:16, fontWeight:700, marginBottom:20 }}>Personal Information</h3>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            {editing
              ? <input className="form-input" value={form.name} onChange={f('name')} />
              : <div style={{ fontSize:14, padding:'10px 0', color:'var(--text-primary)' }}>{user?.name||'—'}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div style={{ fontSize:14, padding:'10px 0', color:'var(--text-muted)' }}>{user?.email} (read-only)</div>
          </div>
          <div className="form-group">
            <label className="form-label">College / University</label>
            {editing
              ? <input className="form-input" value={form.college} onChange={f('college')} />
              : <div style={{ fontSize:14, padding:'10px 0' }}>{user?.college||'—'}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Department</label>
            {editing
              ? <select className="form-input" value={form.department} onChange={f('department')}>
                  <option value="">Select…</option>
                  {DEPTS.map(d=><option key={d}>{d}</option>)}
                </select>
              : <div style={{ fontSize:14, padding:'10px 0' }}>{user?.department||'—'}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Graduation Year</label>
            {editing
              ? <select className="form-input" value={form.graduationYear} onChange={f('graduationYear')}>
                  <option value="">Select…</option>
                  {YEARS.map(y=><option key={y}>{y}</option>)}
                </select>
              : <div style={{ fontSize:14, padding:'10px 0' }}>{user?.graduationYear||'—'}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Target Companies</label>
            {editing
              ? <input className="form-input" value={form.targetCompanies} onChange={f('targetCompanies')}
                  placeholder="Google, Microsoft, Amazon" />
              : <div style={{ fontSize:14, padding:'10px 0' }}>{user?.targetCompanies||'—'}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">LinkedIn URL</label>
            {editing
              ? <input className="form-input" value={form.linkedinUrl} onChange={f('linkedinUrl')}
                  placeholder="https://linkedin.com/in/…" />
              : <div style={{ fontSize:14, padding:'10px 0' }}>
                  {user?.linkedinUrl
                    ? <a href={user.linkedinUrl} target="_blank" rel="noreferrer" style={{ color:'var(--primary)' }}>{user.linkedinUrl}</a>
                    : '—'}
                </div>}
          </div>
          <div className="form-group">
            <label className="form-label">GitHub URL</label>
            {editing
              ? <input className="form-input" value={form.githubUrl} onChange={f('githubUrl')}
                  placeholder="https://github.com/…" />
              : <div style={{ fontSize:14, padding:'10px 0' }}>
                  {user?.githubUrl
                    ? <a href={user.githubUrl} target="_blank" rel="noreferrer" style={{ color:'var(--primary)' }}>{user.githubUrl}</a>
                    : '—'}
                </div>}
          </div>
        </div>
      </div>

      {/* Profile completion guide */}
      <div className="card">
        <h3 style={{ fontSize:16, fontWeight:700, marginBottom:16 }}>📋 Profile Completion Guide</h3>
        <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
          {[
            { label:'Full Name',        done: !!user?.name,             pts:15 },
            { label:'Email',            done: !!user?.email,            pts:15 },
            { label:'College',          done: !!user?.college,          pts:10 },
            { label:'Department',       done: !!user?.department,       pts:10 },
            { label:'Graduation Year',  done: !!user?.graduationYear,   pts:10 },
            { label:'Target Companies', done: !!user?.targetCompanies,  pts:10 },
            { label:'LinkedIn URL',     done: !!user?.linkedinUrl,      pts:10 },
            { label:'GitHub URL',       done: !!user?.githubUrl,        pts:10 },
            { label:'Profile Picture',  done: !!user?.profilePicture,   pts:10 },
          ].map(({ label, done, pts }) => (
            <div key={label} style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
              padding:'8px 0', borderBottom:'1px solid var(--border-light)' }}>
              <div style={{ display:'flex', alignItems:'center', gap:10, fontSize:13 }}>
                <span style={{ fontSize:16 }}>{done ? '✅' : '⬜'}</span>
                <span style={{ color: done ? 'var(--text-primary)' : 'var(--text-muted)' }}>{label}</span>
              </div>
              <span style={{ fontSize:12, fontWeight:700, color: done ? 'var(--success)' : 'var(--text-muted)' }}>
                {done ? `+${pts}%` : `0/${pts}%`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
