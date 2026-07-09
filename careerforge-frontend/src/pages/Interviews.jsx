import React, { useEffect, useState, useMemo } from 'react'
import { useAuth } from '../context/AuthContext'
import { interviewsAPI } from '../services/api'
import Modal from '../components/Modal'
import { SkeletonBox } from '../components/LoadingSkeleton'
import toast from 'react-hot-toast'

const TYPES      = ['Technical', 'HR', 'Behavioral', 'Mock', 'System Design']
const STATUSES   = ['Scheduled', 'Completed', 'Cancelled']
const RESULTS    = ['Pending', 'Selected', 'Rejected', 'On Hold']
const PLATFORMS  = ['Zoom', 'Google Meet', 'Teams', 'In-person', 'Phone', 'Other']

const EMPTY_FORM = {
  companyName:'', interviewType:'Technical', interviewDate:'', interviewTime:'',
  durationMinutes:60, confidenceLevel:70, status:'Scheduled', result:'Pending',
  platform:'Zoom', notes:'', technicalQuestions:'', hrQuestions:'', behavioralQuestions:'',
  roundNumber:1, interviewerName:''
}

const statusColor  = s => s==='Completed'?'success':s==='Scheduled'?'info':s==='Cancelled'?'danger':'muted'
const resultColor  = r => r==='Selected'?'success':r==='Rejected'?'danger':r==='On Hold'?'warning':'muted'

export default function Interviews() {
  const { user } = useAuth()
  const [interviews, setInterviews] = useState([])
  const [loading,    setLoading]    = useState(true)
  const [filter,     setFilter]     = useState('All')
  const [modal,      setModal]      = useState(false)
  const [detailModal,setDetailModal]= useState(false)
  const [selected,   setSelected]   = useState(null)
  const [editItem,   setEditItem]   = useState(null)
  const [form,       setForm]       = useState(EMPTY_FORM)
  const [saving,     setSaving]     = useState(false)

  const load = () => {
    interviewsAPI.getAll(user.id)
      .then(r => setInterviews(r.data.data || []))
      .catch(() => toast.error('Failed to load interviews'))
      .finally(() => setLoading(false))
  }
  useEffect(() => { if (user?.id) load() }, [user?.id])

  const visible = useMemo(() =>
    filter === 'All' ? interviews : interviews.filter(i => i.status === filter), [interviews, filter])

  const stats = useMemo(() => ({
    total:     interviews.length,
    scheduled: interviews.filter(i => i.status === 'Scheduled').length,
    completed: interviews.filter(i => i.status === 'Completed').length,
    selected:  interviews.filter(i => i.result === 'Selected').length,
  }), [interviews])

  const openAdd = () => { setEditItem(null); setForm(EMPTY_FORM); setModal(true) }
  const openEdit = (iv) => {
    setEditItem(iv)
    setForm({
      companyName: iv.companyName||'', interviewType: iv.interviewType||'Technical',
      interviewDate: iv.interviewDate||'', interviewTime: iv.interviewTime||'',
      durationMinutes: iv.durationMinutes||60, confidenceLevel: iv.confidenceLevel||70,
      status: iv.status||'Scheduled', result: iv.result||'Pending',
      platform: iv.platform||'Zoom', notes: iv.notes||'',
      technicalQuestions: iv.technicalQuestions||'', hrQuestions: iv.hrQuestions||'',
      behavioralQuestions: iv.behavioralQuestions||'',
      roundNumber: iv.roundNumber||1, interviewerName: iv.interviewerName||''
    })
    setModal(true)
  }
  const openDetail = (iv) => { setSelected(iv); setDetailModal(true) }

  const f = (k) => e => setForm(p => ({ ...p, [k]: e.target.value }))
  const fn = (k) => e => setForm(p => ({ ...p, [k]: +e.target.value }))

  const save = async () => {
    if (!form.companyName.trim()) { toast.error('Company name is required'); return }
    if (!form.interviewDate)      { toast.error('Interview date is required'); return }
    setSaving(true)
    try {
      if (editItem) {
        const r = await interviewsAPI.update(editItem.id, form)
        setInterviews(prev => prev.map(i => i.id === editItem.id ? r.data.data : i))
        toast.success('Interview updated')
      } else {
        const r = await interviewsAPI.schedule(user.id, form)
        setInterviews(prev => [...prev, r.data.data])
        toast.success('Interview scheduled!')
      }
      setModal(false)
    } catch (err) { toast.error(err.message) }
    finally { setSaving(false) }
  }

  const remove = async (id) => {
    if (!confirm('Delete this interview?')) return
    try {
      await interviewsAPI.delete(id)
      setInterviews(prev => prev.filter(i => i.id !== id))
      toast.success('Deleted')
    } catch { toast.error('Delete failed') }
  }

  if (loading) return (
    <div style={{ display:'flex', flexDirection:'column', gap:24 }}>
      <SkeletonBox h={36} w="40%" />
      <div className="grid-4">{[...Array(4)].map((_,i)=><SkeletonBox key={i} h={90} radius={16}/>)}</div>
      <SkeletonBox h={320} radius={16} />
    </div>
  )

  return (
    <div className="fade-in" style={{ display:'flex', flexDirection:'column', gap:28 }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
        <div className="page-header" style={{ margin:0 }}>
          <h1>🎤 Interview Tracker</h1>
          <p>Schedule, manage, and review all your interviews in one place</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ Schedule Interview</button>
      </div>

      {/* Stats */}
      <div className="grid-4">
        {[
          { icon:'🎤', label:'Total',     value:stats.total,     color:'#6366f1' },
          { icon:'📅', label:'Scheduled', value:stats.scheduled, color:'#3b82f6' },
          { icon:'✅', label:'Completed', value:stats.completed, color:'#10b981' },
          { icon:'🏆', label:'Selected',  value:stats.selected,  color:'#f59e0b' },
        ].map(({ icon, label, value, color }) => (
          <div key={label} className="card" style={{ display:'flex', alignItems:'center', gap:14 }}>
            <div style={{ width:48, height:48, borderRadius:12, background:`${color}18`,
              display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, flexShrink:0 }}>{icon}</div>
            <div>
              <div style={{ fontSize:11, color:'var(--text-muted)', fontWeight:600, textTransform:'uppercase', letterSpacing:.5 }}>{label}</div>
              <div style={{ fontSize:24, fontWeight:800, color:'var(--text-primary)' }}>{value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
        {['All', ...STATUSES].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`btn btn-sm ${filter===s?'btn-primary':'btn-ghost'}`}>{s}</button>
        ))}
      </div>

      {/* Interview cards */}
      {visible.length === 0
        ? <div className="empty-state card">
            <div className="empty-icon">🎤</div>
            <h3>No interviews {filter !== 'All' ? `with status "${filter}"` : 'yet'}</h3>
            <p>Schedule your first mock or company interview to start tracking.</p>
            <button className="btn btn-primary" onClick={openAdd}>Schedule Now</button>
          </div>
        : <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            {visible.map(iv => (
              <div key={iv.id} className="card" style={{ padding:'18px 20px',
                borderLeft:`4px solid ${iv.status==='Completed'?'var(--success)':iv.status==='Scheduled'?'var(--info)':'var(--text-muted)'}` }}>
                <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:12, flexWrap:'wrap' }}>
                  <div style={{ flex:1 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:10, flexWrap:'wrap', marginBottom:6 }}>
                      <span style={{ fontSize:17, fontWeight:800 }}>{iv.companyName}</span>
                      <span className={`badge badge-${statusColor(iv.status)}`}>{iv.status}</span>
                      <span className="badge badge-primary">{iv.interviewType}</span>
                      <span className="badge badge-muted">Round {iv.roundNumber}</span>
                      {iv.result && iv.result !== 'Pending' &&
                        <span className={`badge badge-${resultColor(iv.result)}`}>{iv.result}</span>}
                    </div>
                    <div style={{ display:'flex', gap:16, fontSize:13, color:'var(--text-muted)', flexWrap:'wrap' }}>
                      {iv.interviewDate && <span>📅 {iv.interviewDate}</span>}
                      {iv.interviewTime && <span>🕐 {iv.interviewTime}</span>}
                      {iv.platform      && <span>💻 {iv.platform}</span>}
                      {iv.durationMinutes && <span>⏱ {iv.durationMinutes} min</span>}
                    </div>
                    {iv.confidenceLevel !== undefined && (
                      <div style={{ marginTop:10 }}>
                        <div style={{ display:'flex', justifyContent:'space-between', fontSize:12,
                          color:'var(--text-muted)', marginBottom:4 }}>
                          <span>Confidence</span><span>{iv.confidenceLevel}%</span>
                        </div>
                        <div className="progress-bar-wrap" style={{ height:6 }}>
                          <div className={`progress-bar ${iv.confidenceLevel>=70?'success':iv.confidenceLevel>=40?'':'danger'}`}
                            style={{ width:`${iv.confidenceLevel}%` }} />
                        </div>
                      </div>
                    )}
                  </div>
                  <div style={{ display:'flex', gap:8, flexShrink:0 }}>
                    <button className="btn btn-sm btn-ghost" onClick={() => openDetail(iv)}>👁 View</button>
                    <button className="btn btn-sm btn-ghost" onClick={() => openEdit(iv)}>✏️ Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => remove(iv.id)}>🗑</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
      }

      {/* Schedule / Edit Modal */}
      <Modal open={modal} onClose={() => setModal(false)}
        title={editItem ? 'Edit Interview' : 'Schedule Interview'} maxWidth={620}>
        <div style={{ display:'flex', flexDirection:'column', gap:14, maxHeight:'70vh', overflowY:'auto', paddingRight:4 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            <div className="form-group" style={{ gridColumn:'1/-1' }}>
              <label className="form-label">Company Name *</label>
              <input className="form-input" placeholder="Google" value={form.companyName} onChange={f('companyName')} />
            </div>
            <div className="form-group">
              <label className="form-label">Type</label>
              <select className="form-input" value={form.interviewType} onChange={f('interviewType')}>
                {TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Round</label>
              <input type="number" min={1} className="form-input" value={form.roundNumber} onChange={fn('roundNumber')} />
            </div>
            <div className="form-group">
              <label className="form-label">Date *</label>
              <input type="date" className="form-input" value={form.interviewDate} onChange={f('interviewDate')} />
            </div>
            <div className="form-group">
              <label className="form-label">Time</label>
              <input type="time" className="form-input" value={form.interviewTime} onChange={f('interviewTime')} />
            </div>
            <div className="form-group">
              <label className="form-label">Duration (min)</label>
              <input type="number" min={15} className="form-input" value={form.durationMinutes} onChange={fn('durationMinutes')} />
            </div>
            <div className="form-group">
              <label className="form-label">Platform</label>
              <select className="form-input" value={form.platform} onChange={f('platform')}>
                {PLATFORMS.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-input" value={form.status} onChange={f('status')}>
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Result</label>
              <select className="form-input" value={form.result} onChange={f('result')}>
                {RESULTS.map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Confidence Level: {form.confidenceLevel}%</label>
              <input type="range" min={0} max={100} value={form.confidenceLevel}
                onChange={fn('confidenceLevel')} style={{ width:'100%' }} />
            </div>
            <div className="form-group">
              <label className="form-label">Interviewer Name</label>
              <input className="form-input" placeholder="Optional" value={form.interviewerName} onChange={f('interviewerName')} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Technical Questions</label>
            <textarea className="form-input" rows={2} value={form.technicalQuestions} onChange={f('technicalQuestions')}
              placeholder="e.g. Arrays, Trees, System Design…" style={{ resize:'vertical' }} />
          </div>
          <div className="form-group">
            <label className="form-label">HR Questions</label>
            <textarea className="form-input" rows={2} value={form.hrQuestions} onChange={f('hrQuestions')}
              placeholder="e.g. Tell me about yourself…" style={{ resize:'vertical' }} />
          </div>
          <div className="form-group">
            <label className="form-label">Notes / Feedback</label>
            <textarea className="form-input" rows={2} value={form.notes} onChange={f('notes')}
              placeholder="Post-interview reflections…" style={{ resize:'vertical' }} />
          </div>
          <div style={{ display:'flex', gap:10, justifyContent:'flex-end', paddingTop:4 }}>
            <button className="btn btn-ghost" onClick={() => setModal(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={save} disabled={saving}>
              {saving ? 'Saving…' : editItem ? 'Update' : 'Schedule'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Detail Modal */}
      {selected && (
        <Modal open={detailModal} onClose={() => setDetailModal(false)}
          title={`${selected.companyName} — ${selected.interviewType}`} maxWidth={580}>
          <div style={{ display:'flex', flexDirection:'column', gap:14, fontSize:14 }}>
            {[
              ['Date', selected.interviewDate], ['Time', selected.interviewTime],
              ['Platform', selected.platform], ['Duration', `${selected.durationMinutes} min`],
              ['Round', selected.roundNumber], ['Status', selected.status], ['Result', selected.result],
              ['Interviewer', selected.interviewerName],
            ].filter(([,v]) => v).map(([label, value]) => (
              <div key={label} style={{ display:'flex', gap:12, borderBottom:'1px solid var(--border-light)', paddingBottom:10 }}>
                <span style={{ fontWeight:600, minWidth:110, color:'var(--text-muted)', fontSize:13 }}>{label}</span>
                <span>{value}</span>
              </div>
            ))}
            {selected.technicalQuestions && (
              <div>
                <div style={{ fontWeight:700, marginBottom:6, color:'var(--text-secondary)' }}>💻 Technical Questions</div>
                <div style={{ fontSize:13, color:'var(--text-secondary)', background:'var(--bg-secondary)',
                  padding:'10px 12px', borderRadius:8 }}>{selected.technicalQuestions}</div>
              </div>
            )}
            {selected.hrQuestions && (
              <div>
                <div style={{ fontWeight:700, marginBottom:6, color:'var(--text-secondary)' }}>🤝 HR Questions</div>
                <div style={{ fontSize:13, color:'var(--text-secondary)', background:'var(--bg-secondary)',
                  padding:'10px 12px', borderRadius:8 }}>{selected.hrQuestions}</div>
              </div>
            )}
            {selected.notes && (
              <div>
                <div style={{ fontWeight:700, marginBottom:6, color:'var(--text-secondary)' }}>📝 Notes</div>
                <div style={{ fontSize:13, color:'var(--text-secondary)', background:'var(--bg-secondary)',
                  padding:'10px 12px', borderRadius:8 }}>{selected.notes}</div>
              </div>
            )}
            {selected.feedback && (
              <div>
                <div style={{ fontWeight:700, marginBottom:6, color:'var(--text-secondary)' }}>💡 Feedback</div>
                <div style={{ fontSize:13, color:'var(--text-secondary)', background:'var(--bg-secondary)',
                  padding:'10px 12px', borderRadius:8, borderLeft:'3px solid var(--primary)' }}>{selected.feedback}</div>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  )
}
