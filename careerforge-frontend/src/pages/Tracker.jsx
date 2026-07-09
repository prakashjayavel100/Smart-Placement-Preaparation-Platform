import React, { useEffect, useState, useMemo } from 'react'
import { useAuth } from '../context/AuthContext'
import { topicsAPI } from '../services/api'
import Modal from '../components/Modal'
import { SkeletonCard } from '../components/LoadingSkeleton'
import toast from 'react-hot-toast'
import './Tracker.css'

const CATEGORIES  = ['All','DSA','Java','Python','React','Spring Boot','SQL','Aptitude','Reasoning','Communication','HR','Projects']
const DIFFICULTIES = ['Beginner','Intermediate','Advanced']
const PRIORITIES   = ['High','Medium','Low']
const COLORS       = { DSA:'#6366f1', Java:'#f59e0b', Python:'#10b981', React:'#06b6d4',
  'Spring Boot':'#8b5cf6', SQL:'#3b82f6', Aptitude:'#ef4444', Reasoning:'#ec4899',
  Communication:'#14b8a6', HR:'#f97316', Projects:'#84cc16' }

const EMPTY_FORM = { name:'', category:'DSA', difficulty:'Intermediate', priority:'High',
  progressPercent:0, totalSubtopics:0, studyHours:0, notes:'', resourceUrl:'' }

export default function Tracker() {
  const { user } = useAuth()
  const [topics,  setTopics]  = useState([])
  const [loading, setLoading] = useState(true)
  const [filter,  setFilter]  = useState('All')
  const [search,  setSearch]  = useState('')
  const [modal,   setModal]   = useState(false)
  const [editItem,setEditItem]= useState(null)
  const [form,    setForm]    = useState(EMPTY_FORM)
  const [saving,  setSaving]  = useState(false)
  const [errors,  setErrors]  = useState({})

  const load = () => {
    topicsAPI.getAll(user.id)
      .then(r => setTopics(r.data.data || []))
      .catch(() => toast.error('Failed to load topics'))
      .finally(() => setLoading(false))
  }
  useEffect(() => { if (user?.id) load() }, [user?.id])

  const visible = useMemo(() => topics
    .filter(t => filter === 'All' || t.category === filter)
    .filter(t => t.name.toLowerCase().includes(search.toLowerCase())), [topics, filter, search])

  const openAdd  = () => { setEditItem(null); setForm(EMPTY_FORM); setErrors({}); setModal(true) }
  const openEdit = (t) => {
    setEditItem(t)
    setForm({ name: t.name, category: t.category || 'DSA', difficulty: t.difficulty || 'Intermediate',
      priority: t.priority || 'High', progressPercent: t.progressPercent || 0,
      totalSubtopics: t.totalSubtopics || 0, studyHours: t.studyHours || 0,
      notes: t.notes || '', resourceUrl: t.resourceUrl || '' })
    setErrors({})
    setModal(true)
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Topic name is required'
    setErrors(e)
    return !e.name
  }

  const save = async () => {
    if (!validate()) return
    setSaving(true)
    try {
      if (editItem) {
        const r = await topicsAPI.update(editItem.id, form)
        setTopics(prev => prev.map(t => t.id === editItem.id ? r.data.data : t))
        toast.success('Topic updated')
      } else {
        const r = await topicsAPI.create(user.id, form)
        setTopics(prev => [...prev, r.data.data])
        toast.success('Topic added!')
      }
      setModal(false)
    } catch (err) { toast.error(err.message) }
    finally { setSaving(false) }
  }

  const remove = async (id) => {
    if (!confirm('Delete this topic?')) return
    try {
      await topicsAPI.delete(id)
      setTopics(prev => prev.filter(t => t.id !== id))
      toast.success('Deleted')
    } catch { toast.error('Delete failed') }
  }

  const toggleComplete = async (t) => {
    try {
      const r = await topicsAPI.update(t.id, {
        isCompleted: !t.isCompleted,
        progressPercent: !t.isCompleted ? 100 : t.progressPercent
      })
      setTopics(prev => prev.map(x => x.id === t.id ? r.data.data : x))
    } catch { toast.error('Update failed') }
  }

  const toggleBookmark = async (t) => {
    try {
      const r = await topicsAPI.toggleBookmark(t.id)
      setTopics(prev => prev.map(x => x.id === t.id ? r.data.data : x))
    } catch { toast.error('Bookmark failed') }
  }

  const stats = useMemo(() => ({
    total:     topics.length,
    completed: topics.filter(t => t.isCompleted).length,
    hours:     topics.reduce((s,t) => s + (t.studyHours||0), 0).toFixed(1),
  }), [topics])

  if (loading) return (
    <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
      <div className="grid-4">{[...Array(4)].map((_,i) => <SkeletonCard key={i} />)}</div>
    </div>
  )

  return (
    <div className="tracker fade-in">
      <div className="page-header">
        <h1>📚 Preparation Tracker</h1>
        <p>Manage and track every topic in your placement prep journey</p>
      </div>

      {/* Summary */}
      <div className="tracker-summary">
        {[['📚','Total Topics', stats.total, 'primary'],
          ['✅','Completed',   stats.completed, 'success'],
          ['⏳','Hours Studied', stats.hours + 'h', 'info'],
          ['📊','Progress', topics.length ? Math.round(stats.completed/stats.total*100) + '%' : '0%', 'warning']
        ].map(([icon, label, val, color]) => (
          <div key={label} className={`tracker-stat tracker-stat--${color}`}>
            <span className="tracker-stat-icon">{icon}</span>
            <div><div className="tracker-stat-val">{val}</div><div className="tracker-stat-lbl">{label}</div></div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="tracker-controls">
        <input className="form-input" style={{ maxWidth:260 }} placeholder="🔍 Search topics…"
          value={search} onChange={e => setSearch(e.target.value)} />
        <div className="tracker-filters">
          {CATEGORIES.map(c => (
            <button key={c} className={`filter-chip ${filter===c ? 'active':''}`}
              onClick={() => setFilter(c)}>{c}</button>
          ))}
        </div>
        <button className="btn btn-primary btn-sm" style={{ marginLeft:'auto', flexShrink:0 }} onClick={openAdd}>
          + Add Topic
        </button>
      </div>

      {/* Topic grid */}
      {visible.length === 0
        ? <div className="empty-state"><div className="empty-icon">📚</div><h3>No topics found</h3>
            <p>Add your first topic to start tracking.</p>
            <button className="btn btn-primary" onClick={openAdd}>+ Add Topic</button></div>
        : <div className="topics-grid">
            {visible.map(t => (
              <div key={t.id} className={`topic-card ${t.isCompleted ? 'topic-card--done' : ''}`}>
                <div className="topic-card-header">
                  <div className="topic-cat-dot" style={{ background: COLORS[t.category] || 'var(--primary)' }} />
                  <span className="topic-cat-label">{t.category}</span>
                  <div className="topic-card-actions">
                    <button title="Bookmark" onClick={() => toggleBookmark(t)}
                      className={`icon-btn ${t.isBookmarked ? 'bookmarked' : ''}`}>
                      {t.isBookmarked ? '🔖' : '📌'}
                    </button>
                    <button title="Edit"   onClick={() => openEdit(t)} className="icon-btn">✏️</button>
                    <button title="Delete" onClick={() => remove(t.id)} className="icon-btn danger">🗑</button>
                  </div>
                </div>

                <h3 className="topic-name">{t.name}</h3>

                <div className="topic-badges">
                  <span className={`badge badge-${t.difficulty==='Advanced'?'danger':t.difficulty==='Intermediate'?'warning':'success'}`}>
                    {t.difficulty}
                  </span>
                  <span className={`badge badge-${t.priority==='High'?'danger':t.priority==='Medium'?'warning':'muted'}`}>
                    {t.priority}
                  </span>
                </div>

                <div style={{ margin:'12px 0 6px', display:'flex', justifyContent:'space-between' }}>
                  <span style={{ fontSize:12, color:'var(--text-muted)' }}>Progress</span>
                  <span style={{ fontSize:12, fontWeight:700, color:'var(--text-primary)' }}>
                    {t.progressPercent}%
                  </span>
                </div>
                <div className="progress-bar-wrap">
                  <div className={`progress-bar ${t.progressPercent>=80?'success':t.progressPercent>=40?'':''}`}
                    style={{ width: `${t.progressPercent}%` }} />
                </div>

                {t.studyHours > 0 && (
                  <p style={{ fontSize:12, color:'var(--text-muted)', marginTop:8 }}>⏱ {t.studyHours}h studied</p>
                )}

                <button
                  className={`btn btn-sm w-full ${t.isCompleted ? 'btn-secondary' : 'btn-primary'}`}
                  style={{ marginTop:14 }}
                  onClick={() => toggleComplete(t)}
                >
                  {t.isCompleted ? '↩ Mark Incomplete' : '✅ Mark Complete'}
                </button>
              </div>
            ))}
          </div>
      }

      {/* Add / Edit Modal */}
      <Modal open={modal} onClose={() => setModal(false)} title={editItem ? 'Edit Topic' : 'Add New Topic'}>
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <div className="form-group">
            <label className="form-label">Topic Name *</label>
            <input className={`form-input ${errors.name?'input-error':''}`}
              value={form.name} onChange={e => setForm(f=>({...f, name:e.target.value}))}
              placeholder="e.g. Binary Trees" />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-input" value={form.category}
                onChange={e => setForm(f=>({...f, category:e.target.value}))}>
                {CATEGORIES.filter(c=>c!=='All').map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Difficulty</label>
              <select className="form-input" value={form.difficulty}
                onChange={e => setForm(f=>({...f, difficulty:e.target.value}))}>
                {DIFFICULTIES.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select className="form-input" value={form.priority}
                onChange={e => setForm(f=>({...f, priority:e.target.value}))}>
                {PRIORITIES.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Progress %</label>
              <input type="number" min={0} max={100} className="form-input"
                value={form.progressPercent}
                onChange={e => setForm(f=>({...f, progressPercent:+e.target.value}))} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Study Hours</label>
            <input type="number" min={0} step={0.5} className="form-input"
              value={form.studyHours}
              onChange={e => setForm(f=>({...f, studyHours:+e.target.value}))} />
          </div>
          <div className="form-group">
            <label className="form-label">Resource URL (optional)</label>
            <input className="form-input" value={form.resourceUrl} placeholder="https://…"
              onChange={e => setForm(f=>({...f, resourceUrl:e.target.value}))} />
          </div>
          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea className="form-input" rows={3} value={form.notes}
              onChange={e => setForm(f=>({...f, notes:e.target.value}))}
              placeholder="Key points, resources…" style={{ resize:'vertical' }} />
          </div>
          <div style={{ display:'flex', gap:10, justifyContent:'flex-end' }}>
            <button className="btn btn-ghost" onClick={() => setModal(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={save} disabled={saving}>
              {saving ? 'Saving…' : editItem ? 'Update' : 'Add Topic'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
