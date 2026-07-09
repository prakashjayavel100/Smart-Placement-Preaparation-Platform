import React, { useEffect, useState, useMemo } from 'react'
import { useAuth } from '../context/AuthContext'
import { notesAPI } from '../services/api'
import Modal from '../components/Modal'
import { SkeletonBox } from '../components/LoadingSkeleton'
import { useDebounce } from '../hooks/useDebounce'
import toast from 'react-hot-toast'

const CATEGORIES = ['All', 'DSA', 'Java', 'Python', 'React', 'Spring Boot', 'SQL', 'HR', 'Interview', 'General']
const NOTE_COLORS = ['#6366f1','#10b981','#f59e0b','#ef4444','#8b5cf6','#06b6d4','#f97316','#ec4899']

const EMPTY_FORM = { title:'', content:'', category:'General', color:'#6366f1', tags:'', isPinned:false, isBookmarked:false }

export default function Notes() {
  const { user } = useAuth()
  const [notes,   setNotes]   = useState([])
  const [loading, setLoading] = useState(true)
  const [filter,  setFilter]  = useState('All')
  const [search,  setSearch]  = useState('')
  const [modal,   setModal]   = useState(false)
  const [editItem,setEditItem]= useState(null)
  const [form,    setForm]    = useState(EMPTY_FORM)
  const [saving,  setSaving]  = useState(false)
  const dSearch = useDebounce(search, 300)

  const load = () => {
    notesAPI.getAll(user.id)
      .then(r => setNotes(r.data.data || []))
      .catch(() => toast.error('Failed to load notes'))
      .finally(() => setLoading(false))
  }
  useEffect(() => { if (user?.id) load() }, [user?.id])

  const visible = useMemo(() => notes
    .filter(n => filter === 'All' || n.category === filter)
    .filter(n => !dSearch || n.title.toLowerCase().includes(dSearch.toLowerCase())
      || (n.content || '').toLowerCase().includes(dSearch.toLowerCase())),
    [notes, filter, dSearch])

  const openAdd  = () => { setEditItem(null); setForm(EMPTY_FORM); setModal(true) }
  const openEdit = (n) => {
    setEditItem(n)
    setForm({ title:n.title||'', content:n.content||'', category:n.category||'General',
      color:n.color||'#6366f1', tags:n.tags||'', isPinned:!!n.isPinned, isBookmarked:!!n.isBookmarked })
    setModal(true)
  }

  const save = async () => {
    if (!form.title.trim()) { toast.error('Title is required'); return }
    setSaving(true)
    try {
      if (editItem) {
        const r = await notesAPI.update(editItem.id, form)
        setNotes(prev => prev.map(n => n.id === editItem.id ? r.data.data : n))
        toast.success('Note updated')
      } else {
        const r = await notesAPI.create(user.id, form)
        setNotes(prev => [r.data.data, ...prev])
        toast.success('Note created!')
      }
      setModal(false)
    } catch (err) { toast.error(err.message) }
    finally { setSaving(false) }
  }

  const remove = async (id) => {
    if (!confirm('Delete this note?')) return
    try {
      await notesAPI.delete(id)
      setNotes(prev => prev.filter(n => n.id !== id))
      toast.success('Deleted')
    } catch { toast.error('Delete failed') }
  }

  const togglePin = async (n) => {
    try {
      const r = await notesAPI.togglePin(n.id)
      setNotes(prev => prev.map(x => x.id === n.id ? r.data.data : x))
    } catch { toast.error('Pin failed') }
  }

  if (loading) return (
    <div style={{ display:'flex', flexDirection:'column', gap:24 }}>
      <SkeletonBox h={36} w="30%" />
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:16 }}>
        {[...Array(6)].map((_,i)=><SkeletonBox key={i} h={160} radius={16}/>)}
      </div>
    </div>
  )

  return (
    <div className="fade-in" style={{ display:'flex', flexDirection:'column', gap:24 }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
        <div className="page-header" style={{ margin:0 }}>
          <h1>📝 Study Notes</h1>
          <p>Capture, organise, and revisit your learning notes</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ New Note</button>
      </div>

      {/* Controls */}
      <div style={{ display:'flex', gap:12, flexWrap:'wrap', alignItems:'center' }}>
        <input className="form-input" style={{ maxWidth:260 }} placeholder="🔍 Search notes…"
          value={search} onChange={e => setSearch(e.target.value)} />
        <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
          {CATEGORIES.map(c => (
            <button key={c} className={`btn btn-sm ${filter===c?'btn-primary':'btn-ghost'}`}
              onClick={() => setFilter(c)}>{c}</button>
          ))}
        </div>
        <span style={{ marginLeft:'auto', fontSize:13, color:'var(--text-muted)' }}>
          {visible.length} note{visible.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Notes grid */}
      {visible.length === 0
        ? <div className="empty-state card">
            <div className="empty-icon">📝</div>
            <h3>No notes found</h3>
            <p>Start capturing your learning insights.</p>
            <button className="btn btn-primary" onClick={openAdd}>+ New Note</button>
          </div>
        : <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:16 }}>
            {visible.map(n => (
              <div key={n.id} className="card" style={{
                borderLeft:`4px solid ${n.color||'var(--primary)'}`,
                position:'relative', padding:'18px 20px', display:'flex', flexDirection:'column', gap:10 }}>

                {/* Pinned badge */}
                {n.isPinned && (
                  <div style={{ position:'absolute', top:10, right:10, fontSize:16 }}>📌</div>
                )}

                {/* Header */}
                <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:8 }}>
                  <h3 style={{ fontSize:15, fontWeight:700, lineHeight:1.3, paddingRight:20 }}>{n.title}</h3>
                </div>

                {/* Category */}
                <span className="badge badge-primary" style={{ alignSelf:'flex-start', fontSize:11 }}>
                  {n.category}
                </span>

                {/* Content preview */}
                {n.content && (
                  <p style={{ fontSize:13, color:'var(--text-secondary)', lineHeight:1.6,
                    overflow:'hidden', display:'-webkit-box', WebkitLineClamp:4,
                    WebkitBoxOrient:'vertical' }}>
                    {n.content}
                  </p>
                )}

                {/* Tags */}
                {n.tags && (
                  <div style={{ display:'flex', flexWrap:'wrap', gap:4 }}>
                    {n.tags.split(',').map(t => t.trim()).filter(Boolean).map(tag => (
                      <span key={tag} className="chip">{tag}</span>
                    ))}
                  </div>
                )}

                {/* Footer */}
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
                  marginTop:'auto', paddingTop:8, borderTop:'1px solid var(--border-light)' }}>
                  <span style={{ fontSize:11, color:'var(--text-muted)' }}>
                    {n.updatedAt ? new Date(n.updatedAt).toLocaleDateString() : ''}
                  </span>
                  <div style={{ display:'flex', gap:6 }}>
                    <button className="btn btn-icon btn-ghost" title={n.isPinned?'Unpin':'Pin'}
                      onClick={() => togglePin(n)} style={{ fontSize:14 }}>
                      {n.isPinned ? '📌' : '📍'}
                    </button>
                    <button className="btn btn-icon btn-ghost" onClick={() => openEdit(n)} style={{ fontSize:14 }}>✏️</button>
                    <button className="btn btn-icon btn-ghost" onClick={() => remove(n.id)}
                      style={{ fontSize:14, color:'var(--danger)' }}>🗑</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
      }

      {/* Note Modal */}
      <Modal open={modal} onClose={() => setModal(false)}
        title={editItem ? 'Edit Note' : 'New Note'} maxWidth={560}>
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <div className="form-group">
            <label className="form-label">Title *</label>
            <input className="form-input" placeholder="Note title…" value={form.title}
              onChange={e => setForm(f=>({...f, title:e.target.value}))} />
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
              <label className="form-label">Colour</label>
              <div style={{ display:'flex', gap:6, marginTop:4, flexWrap:'wrap' }}>
                {NOTE_COLORS.map(c => (
                  <button key={c} onClick={() => setForm(f=>({...f, color:c}))}
                    style={{ width:24, height:24, borderRadius:'50%', background:c, border:'none',
                      outline: form.color===c ? '3px solid var(--text-primary)' : '2px solid transparent',
                      outlineOffset:2, cursor:'pointer' }} />
                ))}
              </div>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Content</label>
            <textarea className="form-input" rows={6} placeholder="Write your notes here…"
              value={form.content} onChange={e => setForm(f=>({...f, content:e.target.value}))}
              style={{ resize:'vertical' }} />
          </div>
          <div className="form-group">
            <label className="form-label">Tags (comma-separated)</label>
            <input className="form-input" placeholder="dp, arrays, important" value={form.tags}
              onChange={e => setForm(f=>({...f, tags:e.target.value}))} />
          </div>
          <div style={{ display:'flex', gap:16 }}>
            <label style={{ display:'flex', alignItems:'center', gap:8, fontSize:13, cursor:'pointer' }}>
              <input type="checkbox" checked={form.isPinned}
                onChange={e => setForm(f=>({...f, isPinned:e.target.checked}))} />
              📌 Pin this note
            </label>
            <label style={{ display:'flex', alignItems:'center', gap:8, fontSize:13, cursor:'pointer' }}>
              <input type="checkbox" checked={form.isBookmarked}
                onChange={e => setForm(f=>({...f, isBookmarked:e.target.checked}))} />
              🔖 Bookmark
            </label>
          </div>
          <div style={{ display:'flex', gap:10, justifyContent:'flex-end' }}>
            <button className="btn btn-ghost" onClick={() => setModal(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={save} disabled={saving}>
              {saving ? 'Saving…' : editItem ? 'Update' : 'Create Note'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
