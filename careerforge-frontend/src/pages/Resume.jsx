import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { resumeAPI } from '../services/api'
import ProgressRing from '../components/ProgressRing'
import Modal from '../components/Modal'
import { SkeletonBox } from '../components/LoadingSkeleton'
import toast from 'react-hot-toast'

const CHECKLIST = [
  { key: 'hasContact',        label: 'Contact Information', points: 15, tip: 'Name, email, phone, LinkedIn, GitHub' },
  { key: 'hasEducation',      label: 'Education',           points: 15, tip: 'Degree, college, CGPA, year' },
  { key: 'hasSummary',        label: 'Professional Summary',points: 10, tip: '2-3 lines summarising your profile' },
  { key: 'hasSkills',         label: 'Technical Skills',    points: 15, tip: 'Languages, frameworks, tools' },
  { key: 'hasProjects',       label: 'Projects',            points: 20, tip: 'At least 2 projects with impact metrics' },
  { key: 'hasExperience',     label: 'Internship / Experience', points: 15, tip: 'Any internship or work experience' },
  { key: 'hasCertifications', label: 'Certifications',      points:  5, tip: 'Online courses, certifications' },
  { key: 'hasAchievements',   label: 'Achievements',        points:  5, tip: 'Awards, hackathons, ranks' },
]

const EMPTY_UPLOAD = { fileName: '', fileUrl: '', hasContact: false, hasEducation: false,
  hasSummary: false, hasSkills: false, hasProjects: false, hasExperience: false,
  hasCertifications: false, hasAchievements: false, feedback: '' }

export default function Resume() {
  const { user } = useAuth()
  const [resumes,  setResumes]  = useState([])
  const [active,   setActive]   = useState(null)
  const [loading,  setLoading]  = useState(true)
  const [modal,    setModal]    = useState(false)
  const [form,     setForm]     = useState(EMPTY_UPLOAD)
  const [saving,   setSaving]   = useState(false)

  const load = () => {
    Promise.all([
      resumeAPI.getHistory(user.id),
      resumeAPI.getActive(user.id).catch(() => ({ data: { data: null } })),
    ]).then(([histRes, activeRes]) => {
      setResumes(histRes.data.data || [])
      setActive(activeRes.data.data)
    }).catch(() => toast.error('Failed to load resume data'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { if (user?.id) load() }, [user?.id])

  const openUpload = () => { setForm(EMPTY_UPLOAD); setModal(true) }

  const handleUpload = async () => {
    if (!form.fileName.trim()) { toast.error('Please enter a file name'); return }
    setSaving(true)
    try {
      const r = await resumeAPI.upload(user.id, form)
      toast.success('Resume uploaded & scored!')
      setModal(false)
      setActive(r.data.data)
      load()
    } catch (err) { toast.error(err.message) }
    finally { setSaving(false) }
  }

  const handleChecklistToggle = async (key) => {
    if (!active) return
    const updated = { ...active, [key]: !active[key] }
    try {
      const r = await resumeAPI.updateChecklist(active.id, { [key]: !active[key] })
      setActive(r.data.data)
      toast.success('Checklist updated')
    } catch { toast.error('Update failed') }
  }

  const scoreColor = (s) => s >= 70 ? 'var(--success)' : s >= 50 ? 'var(--warning)' : 'var(--danger)'
  const scoreLabel = (s) => s >= 70 ? '✅ Strong' : s >= 50 ? '⚠️ Needs Work' : '❌ Weak'

  if (loading) return (
    <div style={{ display:'flex', flexDirection:'column', gap:24 }}>
      <SkeletonBox h={36} w="35%" />
      <div className="grid-2"><SkeletonBox h={320} radius={16} /><SkeletonBox h={320} radius={16} /></div>
    </div>
  )

  return (
    <div className="fade-in" style={{ display:'flex', flexDirection:'column', gap:28 }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
        <div className="page-header" style={{ margin:0 }}>
          <h1>📄 Resume Builder</h1>
          <p>Track, score, and improve your resume with AI-powered feedback</p>
        </div>
        <button className="btn btn-primary" onClick={openUpload}>+ Upload New Version</button>
      </div>

      {!active ? (
        <div className="empty-state card">
          <div className="empty-icon">📄</div>
          <h3>No Resume Uploaded Yet</h3>
          <p>Upload your resume and get an instant AI-powered score with improvement tips.</p>
          <button className="btn btn-primary" onClick={openUpload}>Upload Resume</button>
        </div>
      ) : (
        <div className="grid-2">
          {/* Score card */}
          <div className="card" style={{ display:'flex', flexDirection:'column', gap:20 }}>
            <h3 style={{ fontSize:16, fontWeight:700 }}>Resume Score</h3>
            <div style={{ display:'flex', alignItems:'center', gap:24 }}>
              <ProgressRing percent={active.resumeScore || 0} size={110} stroke={10}
                color={scoreColor(active.resumeScore || 0)} />
              <div>
                <div style={{ fontSize:20, fontWeight:800, color: scoreColor(active.resumeScore || 0) }}>
                  {scoreLabel(active.resumeScore || 0)}
                </div>
                <div style={{ fontSize:13, color:'var(--text-muted)', marginTop:6 }}>
                  v{active.versionNumber} — {active.fileName}
                </div>
                {active.missingSections && (
                  <div style={{ fontSize:12, color:'var(--danger)', marginTop:8 }}>
                    Missing: {active.missingSections}
                  </div>
                )}
              </div>
            </div>

            {active.feedback && (
              <div style={{ background:'var(--bg-secondary)', borderRadius:10, padding:'12px 14px',
                fontSize:13, color:'var(--text-secondary)', borderLeft:'3px solid var(--primary)' }}>
                💡 {active.feedback}
              </div>
            )}

            {/* Score breakdown */}
            <div>
              <div style={{ fontSize:13, fontWeight:700, marginBottom:10 }}>Score Breakdown</div>
              {CHECKLIST.map(({ key, label, points }) => (
                <div key={key} style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
                  padding:'6px 0', borderBottom:'1px solid var(--border-light)' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8, fontSize:13 }}>
                    <span>{active[key] ? '✅' : '⬜'}</span>
                    <span style={{ color: active[key] ? 'var(--text-primary)' : 'var(--text-muted)' }}>{label}</span>
                  </div>
                  <span style={{ fontSize:12, fontWeight:700, color: active[key] ? 'var(--success)' : 'var(--text-muted)' }}>
                    {active[key] ? `+${points}` : `0/${points}`}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Checklist editor */}
          <div className="card">
            <h3 style={{ fontSize:16, fontWeight:700, marginBottom:4 }}>Interactive Checklist</h3>
            <p style={{ fontSize:13, color:'var(--text-muted)', marginBottom:20 }}>
              Toggle sections present in your resume to update your score
            </p>
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {CHECKLIST.map(({ key, label, points, tip }) => (
                <div key={key}
                  onClick={() => handleChecklistToggle(key)}
                  style={{ display:'flex', alignItems:'flex-start', gap:12, padding:'12px 14px',
                    borderRadius:10, border:`1.5px solid ${active[key] ? 'var(--success)' : 'var(--border)'}`,
                    background: active[key] ? 'rgba(16,185,129,.06)' : 'var(--bg-secondary)',
                    cursor:'pointer', transition:'all 0.2s' }}>
                  <div style={{ width:22, height:22, borderRadius:6, border:`2px solid ${active[key]?'var(--success)':'var(--border)'}`,
                    background: active[key] ? 'var(--success)' : 'transparent',
                    display:'flex', alignItems:'center', justifyContent:'center',
                    flexShrink:0, color:'#fff', fontSize:13 }}>
                    {active[key] ? '✓' : ''}
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ display:'flex', justifyContent:'space-between' }}>
                      <span style={{ fontSize:14, fontWeight:600 }}>{label}</span>
                      <span className={`badge ${active[key]?'badge-success':'badge-muted'}`}>+{points} pts</span>
                    </div>
                    <div style={{ fontSize:12, color:'var(--text-muted)', marginTop:3 }}>{tip}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Version history */}
      {resumes.length > 1 && (
        <div className="card">
          <h3 style={{ fontSize:16, fontWeight:700, marginBottom:16 }}>📁 Version History</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Version</th><th>File Name</th><th>Score</th><th>Status</th><th>Uploaded</th>
                </tr>
              </thead>
              <tbody>
                {resumes.map(r => (
                  <tr key={r.id}>
                    <td><span className="badge badge-primary">v{r.versionNumber}</span></td>
                    <td style={{ fontSize:13 }}>{r.fileName}</td>
                    <td>
                      <span style={{ fontWeight:700, color: scoreColor(r.resumeScore||0) }}>
                        {r.resumeScore}%
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${r.isActive ? 'badge-success' : 'badge-muted'}`}>
                        {r.isActive ? 'Active' : 'Archived'}
                      </span>
                    </td>
                    <td style={{ fontSize:12, color:'var(--text-muted)' }}>
                      {r.uploadedAt ? new Date(r.uploadedAt).toLocaleDateString() : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tips card */}
      <div className="card" style={{ background:'linear-gradient(135deg, rgba(99,102,241,.08), rgba(139,92,246,.08))',
        border:'1px solid rgba(99,102,241,.2)' }}>
        <h3 style={{ fontSize:16, fontWeight:700, marginBottom:12 }}>💡 Resume Tips to Score 90+</h3>
        <div className="grid-2" style={{ gap:12 }}>
          {[
            '✅ Use action verbs: Built, Designed, Reduced, Improved',
            '✅ Quantify achievements: "Improved API speed by 40%"',
            '✅ Keep it to 1 page for freshers',
            '✅ Include GitHub links with active repos',
            '✅ Tailor skills section to each company',
            '✅ Use consistent formatting throughout',
          ].map(tip => (
            <div key={tip} style={{ fontSize:13, color:'var(--text-secondary)', padding:'8px 0',
              borderBottom:'1px solid var(--border-light)' }}>{tip}</div>
          ))}
        </div>
      </div>

      {/* Upload Modal */}
      <Modal open={modal} onClose={() => setModal(false)} title="Upload New Resume Version" maxWidth={560}>
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <div className="form-group">
            <label className="form-label">File Name *</label>
            <input className="form-input" placeholder="MyResume_v3.pdf"
              value={form.fileName} onChange={e => setForm(f => ({ ...f, fileName: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">File URL (optional)</label>
            <input className="form-input" placeholder="https://drive.google.com/…"
              value={form.fileUrl} onChange={e => setForm(f => ({ ...f, fileUrl: e.target.value }))} />
          </div>
          <div>
            <div style={{ fontSize:13, fontWeight:700, marginBottom:10 }}>
              Check all sections present in your resume:
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
              {CHECKLIST.map(({ key, label }) => (
                <label key={key} style={{ display:'flex', alignItems:'center', gap:8, fontSize:13,
                  cursor:'pointer', padding:'8px 10px', borderRadius:8,
                  background: form[key] ? 'rgba(99,102,241,.08)' : 'var(--bg-secondary)',
                  border:`1px solid ${form[key]?'var(--primary)':'var(--border)'}` }}>
                  <input type="checkbox" checked={!!form[key]}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.checked }))} />
                  {label}
                </label>
              ))}
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Feedback / Notes</label>
            <textarea className="form-input" rows={2} placeholder="Any personal notes…"
              value={form.feedback} onChange={e => setForm(f => ({ ...f, feedback: e.target.value }))}
              style={{ resize:'vertical' }} />
          </div>
          <div style={{ display:'flex', gap:10, justifyContent:'flex-end' }}>
            <button className="btn btn-ghost" onClick={() => setModal(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleUpload} disabled={saving}>
              {saving ? 'Uploading…' : '📤 Upload & Score'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
