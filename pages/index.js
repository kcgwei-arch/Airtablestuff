import { useState, useEffect, useCallback } from 'react'

// ── Constants ────────────────────────────────────────────────────────────────
const CAT_COLORS = {
  Camera:           { bg: '#dbeafe', text: '#1e40af' },
  Lens:             { bg: '#ede9fe', text: '#5b21b6' },
  Lights:           { bg: '#fef9c3', text: '#854d0e' },
  'Light Modifier': { bg: '#ffedd5', text: '#9a3412' },
  Tripods:          { bg: '#dcfce7', text: '#14532d' },
  Slider:           { bg: '#fce7f3', text: '#831843' },
  Mic:              { bg: '#e0f2fe', text: '#0c4a6e' },
  Flash:            { bg: '#fef3c7', text: '#78350f' },
  Gimbal:           { bg: '#f0fdf4', text: '#166534' },
}
const CAT_ICONS = {
  Camera: '📷', Lens: '🔭', Lights: '💡', 'Light Modifier': '🔆',
  Tripods: '🦯', Slider: '🎚️', Mic: '🎙️', Flash: '⚡', Gimbal: '🎥',
}

function f(rec, field) { return rec?.fields?.[field] }

function CatBadge({ cat, small }) {
  const c = CAT_COLORS[cat] || { bg: '#f3f4f6', text: '#374151' }
  return (
    <span style={{
      padding: small ? '2px 7px' : '3px 10px',
      borderRadius: 20, fontSize: small ? 10 : 11, fontWeight: 700,
      letterSpacing: '.06em', textTransform: 'uppercase',
      background: c.bg, color: c.text, whiteSpace: 'nowrap',
    }}>
      {CAT_ICONS[cat] || '📦'} {cat}
    </span>
  )
}

function ReadyBadge({ ready }) {
  return (
    <span style={{
      padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700,
      background: ready ? '#d1fae5' : '#fee2e2',
      color: ready ? '#065f46' : '#991b1b',
      whiteSpace: 'nowrap',
    }}>
      {ready ? '✓ Ready' : '✗ Not Ready'}
    </span>
  )
}

function Toast({ msg }) {
  if (!msg) return null
  return (
    <div style={{
      position: 'fixed', top: 18, right: 18, zIndex: 9999,
      background: '#0f172a', color: '#fff', padding: '11px 20px',
      borderRadius: 12, fontSize: 13, fontWeight: 600,
      boxShadow: '0 8px 30px rgba(0,0,0,.25)',
      animation: 'fadeUp .2s ease',
    }}>
      ✅ {msg}
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  )
}

// ── Detail Modal ─────────────────────────────────────────────────────────────
function DetailModal({ item, onClose, onAssign, assignedTo }) {
  if (!item) return null
  const name     = f(item, 'Item Name') || 'Unnamed'
  const cat      = f(item, 'Category') || ''
  const ready    = !!f(item, 'Ready for Use')
  const serial   = f(item, 'Serial Number') || '—'
  const location = f(item, 'Location') || '—'
  const notes    = f(item, 'Notes') || '—'
  const value    = f(item, 'Value') != null ? `$${Number(f(item, 'Value')).toLocaleString()}` : '—'
  const purchased = f(item, 'Purchase Date') || '—'
  const photos   = f(item, 'Photo') || []

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,.6)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 2000, padding: 24,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: '#fff', borderRadius: 20, maxWidth: 640, width: '100%',
        maxHeight: '90vh', overflowY: 'auto',
        boxShadow: '0 30px 80px rgba(0,0,0,.3)',
      }}>
        {/* Photo strip */}
        {photos.length > 0 && (
          <div style={{
            height: 220, background: '#0f172a', borderRadius: '20px 20px 0 0',
            overflow: 'hidden', position: 'relative',
          }}>
            <img
              src={photos[0].url}
              alt={name}
              style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 16 }}
            />
            {photos.length > 1 && (
              <div style={{
                position: 'absolute', bottom: 12, right: 12, display: 'flex', gap: 6,
              }}>
                {photos.slice(1).map((p, i) => (
                  <img key={i} src={p.thumbnails?.small?.url || p.url} alt=""
                    style={{ width: 44, height: 44, borderRadius: 8, objectFit: 'cover', border: '2px solid rgba(255,255,255,.3)' }}
                  />
                ))}
              </div>
            )}
          </div>
        )}
        {photos.length === 0 && (
          <div style={{
            height: 120, background: '#0f172a', borderRadius: '20px 20px 0 0',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48,
          }}>
            {CAT_ICONS[cat] || '📦'}
          </div>
        )}

        <div style={{ padding: '24px 28px 28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
            <div>
              <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, marginBottom: 8 }}>{name}</h2>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <CatBadge cat={cat} />
                <ReadyBadge ready={ready} />
                {assignedTo && (
                  <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700, background: '#e0f2fe', color: '#0c4a6e' }}>
                    📋 {assignedTo}
                  </span>
                )}
              </div>
            </div>
            <button onClick={onClose} style={{
              background: '#f1f5f9', border: 'none', borderRadius: 8,
              width: 32, height: 32, cursor: 'pointer', fontSize: 18, color: '#64748b',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>×</button>
          </div>

          {/* Info grid */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 20,
            background: '#f8fafc', borderRadius: 12, padding: 16,
          }}>
            {[
              { label: 'Value', value: value },
              { label: 'Purchase Date', value: purchased },
              { label: 'Serial Number', value: serial },
              { label: 'Location', value: location },
            ].map(row => (
              <div key={row.label}>
                <div style={{ fontSize: 10, fontWeight: 700, color: '#94a3b8', letterSpacing: '.07em', textTransform: 'uppercase', marginBottom: 3 }}>
                  {row.label}
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#0f172a' }}>{row.value}</div>
              </div>
            ))}
          </div>

          {notes !== '—' && (
            <div style={{ marginTop: 14, padding: 14, background: '#f8fafc', borderRadius: 10 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#94a3b8', letterSpacing: '.07em', textTransform: 'uppercase', marginBottom: 6 }}>Notes</div>
              <div style={{ fontSize: 13, color: '#475569', lineHeight: 1.6 }}>{notes}</div>
            </div>
          )}

          <button
            onClick={() => { onClose(); onAssign(item) }}
            style={{
              marginTop: 20, width: '100%', padding: '12px', borderRadius: 10,
              background: '#0f172a', color: '#fff', border: 'none',
              fontWeight: 700, fontSize: 14, cursor: 'pointer',
            }}
          >
            Assign to Job →
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Assign Modal ─────────────────────────────────────────────────────────────
function AssignModal({ item, projects, onClose, onAssignExisting, onCreateAndAssign }) {
  const [jobName, setJobName] = useState('')
  if (!item) return null
  const name = f(item, 'Item Name') || 'Item'
  const cat  = f(item, 'Category') || ''

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,.6)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: 24,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: '#fff', borderRadius: 20, padding: '30px 28px',
        maxWidth: 460, width: '100%', boxShadow: '0 30px 70px rgba(0,0,0,.3)',
      }}>
        <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, marginBottom: 4 }}>Assign to Job</div>
        <div style={{ fontSize: 13, color: '#64748b', marginBottom: 22, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <strong style={{ color: '#0f172a' }}>{name}</strong>
          <CatBadge cat={cat} small />
        </div>

        {projects.length > 0 && (
          <>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', letterSpacing: '.07em', marginBottom: 8 }}>EXISTING JOBS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 20, maxHeight: 200, overflowY: 'auto' }}>
              {projects.map(proj => {
                const pname = f(proj, 'Project Name') || 'Untitled'
                const linked = f(proj, 'Assigned Equipment') || []
                const already = linked.some(l => (l.id || l) === item.id)
                return (
                  <button key={proj.id} disabled={already} onClick={() => onAssignExisting(proj.id)} style={{
                    padding: '11px 16px', borderRadius: 10, border: '1.5px solid #e5e7eb',
                    background: '#fff', textAlign: 'left', cursor: already ? 'default' : 'pointer',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    opacity: already ? .5 : 1,
                  }}>
                    <span style={{ fontWeight: 600, fontSize: 13 }}>{pname}</span>
                    <span style={{ fontSize: 11, color: '#94a3b8' }}>
                      {already ? 'Already assigned' : `${linked.length} items`}
                    </span>
                  </button>
                )
              })}
            </div>
          </>
        )}

        <div style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', letterSpacing: '.07em', marginBottom: 8 }}>
          {projects.length > 0 ? 'OR CREATE NEW JOB' : 'CREATE A JOB'}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            autoFocus
            placeholder="Job name…"
            value={jobName}
            onChange={e => setJobName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && jobName.trim() && onCreateAndAssign(jobName.trim())}
            style={{
              flex: 1, padding: '10px 13px', borderRadius: 9,
              border: '1.5px solid #e5e7eb', fontSize: 13, outline: 'none',
            }}
          />
          <button
            disabled={!jobName.trim()}
            onClick={() => jobName.trim() && onCreateAndAssign(jobName.trim())}
            style={{
              padding: '10px 16px', borderRadius: 9, border: 'none',
              background: jobName.trim() ? '#0f172a' : '#e5e7eb',
              color: jobName.trim() ? '#fff' : '#9ca3af',
              fontWeight: 700, fontSize: 13, cursor: jobName.trim() ? 'pointer' : 'default',
            }}
          >Assign</button>
        </div>
        <button onClick={onClose} style={{
          marginTop: 14, width: '100%', padding: '10px', borderRadius: 9,
          border: '1px solid #e5e7eb', background: '#f8fafc',
          color: '#64748b', cursor: 'pointer', fontWeight: 500, fontSize: 13,
        }}>Cancel</button>
      </div>
    </div>
  )
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function Home() {
  const [equipment, setEquipment] = useState([])
  const [projects, setProjects]   = useState([])
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState('')
  const [toast, setToast]         = useState('')

  const [activeTab, setActiveTab]   = useState('database') // database | cards | jobs
  const [viewMode, setViewMode]     = useState('database')
  const [filterCat, setFilterCat]   = useState('All')
  const [searchQ, setSearchQ]       = useState('')
  const [sortField, setSortField]   = useState('Item Name')
  const [sortDir, setSortDir]       = useState('asc')

  const [detailItem, setDetailItem]   = useState(null)
  const [assignTarget, setAssignTarget] = useState(null)

  // Load data
  const loadData = useCallback(async () => {
    setLoading(true)
    try {
      const r = await fetch('/api/airtable')
      const d = await r.json()
      if (!r.ok) throw new Error(d.error)
      setEquipment(d.equipment)
      setProjects(d.projects)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadData() }, [loadData])

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  // Assignment map: itemId → project name
  const assignmentMap = {}
  projects.forEach(p => {
    const linked = f(p, 'Assigned Equipment') || []
    linked.forEach(l => { assignmentMap[l.id || l] = f(p, 'Project Name') })
  })

  // Patch project
  async function patchProject(projectId, linkedItems) {
    await fetch('/api/airtable', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId, linkedItems }),
    })
    await loadData()
  }

  async function handleAssignExisting(projId) {
    const proj = projects.find(p => p.id === projId)
    const existing = (f(proj, 'Assigned Equipment') || []).map(l => ({ id: l.id || l }))
    if (existing.find(l => l.id === assignTarget.id)) return
    await patchProject(projId, [...existing, { id: assignTarget.id }])
    setAssignTarget(null)
    showToast(`Assigned to ${f(proj, 'Project Name')}`)
  }

  async function handleCreateAndAssign(jobName) {
    const existing = projects.find(p => f(p, 'Project Name') === jobName)
    if (existing) {
      await handleAssignExisting(existing.id)
    } else {
      const r = await fetch('/api/airtable', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: jobName }),
      })
      const newProj = await r.json()
      await patchProject(newProj.id, [{ id: assignTarget.id }])
      showToast(`Created "${jobName}" and assigned gear`)
    }
    setAssignTarget(null)
  }

  async function removeFromJob(projId, itemId) {
    const proj = projects.find(p => p.id === projId)
    const updated = (f(proj, 'Assigned Equipment') || [])
      .map(l => ({ id: l.id || l }))
      .filter(l => l.id !== itemId)
    await patchProject(projId, updated)
    showToast('Removed from job')
  }

  // Filtering + sorting
  const categories = ['All', ...new Set(equipment.map(e => f(e, 'Category')).filter(Boolean))]
  const filtered = equipment
    .filter(item => {
      const name = (f(item, 'Item Name') || '').toLowerCase()
      const cat  = f(item, 'Category') || ''
      const q = searchQ.toLowerCase()
      return (filterCat === 'All' || cat === filterCat) && (!q || name.includes(q) || cat.toLowerCase().includes(q))
    })
    .sort((a, b) => {
      let av = f(a, sortField), bv = f(b, sortField)
      if (av == null) av = ''; if (bv == null) bv = ''
      if (typeof av === 'boolean') return sortDir === 'asc' ? (av===bv?0:av?-1:1) : (av===bv?0:av?1:-1)
      if (typeof av === 'number') return sortDir === 'asc' ? av - bv : bv - av
      return sortDir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av))
    })

  const totalValue = equipment.reduce((s, e) => s + (f(e, 'Value') || 0), 0)
  const readyCount = equipment.filter(e => f(e, 'Ready for Use')).length

  function toggleSort(field) {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
  }
  function SortArrow({ field }) {
    if (sortField !== field) return <span style={{ opacity: .3, marginLeft: 4 }}>↕</span>
    return <span style={{ marginLeft: 4 }}>{sortDir === 'asc' ? '↑' : '↓'}</span>
  }

  if (loading) return (
    <div style={{
      minHeight: '100vh', background: 'linear-gradient(135deg,#0f172a 0%,#1e1b4b 60%,#0f172a 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20,
    }}>
      <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 28, color: '#e0e7ff' }}>Gear Hub</div>
      <div style={{ display: 'flex', gap: 8 }}>
        {[0,1,2].map(i => (
          <div key={i} style={{
            width: 10, height: 10, borderRadius: '50%', background: '#6366f1',
            animation: `bob 1.1s ${i*.18}s ease-in-out infinite`,
          }} />
        ))}
      </div>
      <div style={{ color: '#64748b', fontSize: 13 }}>Loading your equipment…</div>
      <style>{`@keyframes bob{0%,100%{transform:translateY(0);opacity:.4}50%{transform:translateY(-12px);opacity:1}}`}</style>
    </div>
  )

  if (error) return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: 16,
      background: 'linear-gradient(135deg,#0f172a,#1e1b4b)',
    }}>
      <div style={{ fontSize: 28, color: '#fca5a5', fontFamily: "'DM Serif Display',serif" }}>Connection Error</div>
      <div style={{ color: '#94a3b8', maxWidth: 360, textAlign: 'center', fontSize: 14 }}>{error}</div>
      <button onClick={loadData} style={{
        padding: '10px 24px', borderRadius: 10, background: '#6366f1',
        color: '#fff', border: 'none', fontWeight: 700, cursor: 'pointer',
      }}>Retry</button>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh' }}>
      <Toast msg={toast} />

      {/* ── Header ── */}
      <div style={{ background: '#0f172a', padding: '0 24px', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 62 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 9,
              background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17,
            }}>🎥</div>
            <div>
              <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 18, color: '#fff', lineHeight: 1 }}>Gear Hub</div>
              <div style={{ fontSize: 10, color: '#475569', letterSpacing: '.05em' }}>
                {equipment.length} items · ${totalValue.toLocaleString()} fleet value
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 2 }}>
            {[
              { id: 'database', label: '⊞ Database' },
              { id: 'cards',    label: '▦ Cards' },
              { id: 'jobs',     label: `🎬 Jobs (${projects.length})` },
            ].map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
                padding: '7px 16px', borderRadius: 7, border: 'none', cursor: 'pointer',
                background: activeTab === tab.id ? 'rgba(99,102,241,.22)' : 'transparent',
                color: activeTab === tab.id ? '#a5b4fc' : '#64748b',
                fontWeight: 600, fontSize: 12,
              }}>{tab.label}</button>
            ))}
          </div>

          <button onClick={loadData} style={{
            padding: '6px 14px', borderRadius: 7,
            background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.1)',
            color: '#94a3b8', fontSize: 11, cursor: 'pointer', fontWeight: 600,
          }}>↻ Refresh</button>
        </div>
      </div>

      {/* ── Stat bar ── */}
      {activeTab !== 'jobs' && (
        <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '12px 24px', display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            {[
              { label: 'Total Items', value: equipment.length, color: '#6366f1' },
              { label: 'Ready to Use', value: readyCount, color: '#10b981' },
              { label: 'Not Ready', value: equipment.length - readyCount, color: '#ef4444' },
              { label: 'Fleet Value', value: `$${totalValue.toLocaleString()}`, color: '#f59e0b' },
              { label: 'Active Jobs', value: projects.length, color: '#8b5cf6' },
            ].map(s => (
              <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: s.color, fontFamily: "'DM Serif Display',serif" }}>{s.value}</div>
                <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '24px' }}>

        {/* ── Filters (Equipment tabs) ── */}
        {activeTab !== 'jobs' && (
          <div style={{ marginBottom: 18 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
              {categories.map(cat => {
                const count = cat === 'All' ? equipment.length : equipment.filter(e => f(e,'Category')===cat).length
                const c = CAT_COLORS[cat] || { bg: '#f3f4f6', text: '#374151' }
                const active = filterCat === cat
                return (
                  <button key={cat} onClick={() => setFilterCat(active ? 'All' : cat)} style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    padding: '6px 12px', borderRadius: 24, cursor: 'pointer',
                    background: active ? '#0f172a' : c.bg,
                    color: active ? '#fff' : c.text,
                    fontWeight: 600, fontSize: 12, border: `2px solid ${active ? '#6366f1' : 'transparent'}`,
                    transition: 'all .13s',
                  }}>
                    {cat !== 'All' && (CAT_ICONS[cat] || '📦')} {cat}
                    <span style={{
                      background: active ? 'rgba(255,255,255,.2)' : 'rgba(0,0,0,.1)',
                      borderRadius: 20, padding: '1px 6px', fontSize: 10,
                    }}>{count}</span>
                  </button>
                )
              })}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                placeholder="Search equipment…"
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                style={{
                  flex: 1, padding: '8px 13px', borderRadius: 8,
                  border: '1.5px solid #e5e7eb', fontSize: 13, outline: 'none', background: '#fff',
                }}
              />
              {(searchQ || filterCat !== 'All') && (
                <button onClick={() => { setSearchQ(''); setFilterCat('All') }} style={{
                  padding: '8px 13px', borderRadius: 8, border: '1.5px solid #e5e7eb',
                  background: '#fff', color: '#64748b', cursor: 'pointer', fontSize: 12, fontWeight: 600,
                }}>Clear</button>
              )}
              <div style={{ fontSize: 12, color: '#94a3b8', display: 'flex', alignItems: 'center' }}>
                {filtered.length} of {equipment.length} items
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════
            DATABASE TAB
        ══════════════════════════════════════════════════════════ */}
        {activeTab === 'database' && (
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e5e7eb', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,.05)' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e5e7eb' }}>
                    {[
                      { label: 'Photo',        field: null },
                      { label: 'Item Name',    field: 'Item Name' },
                      { label: 'Category',     field: 'Category' },
                      { label: 'Ready',        field: 'Ready for Use' },
                      { label: 'Value',        field: 'Value' },
                      { label: 'Serial No.',   field: 'Serial Number' },
                      { label: 'Location',     field: 'Location' },
                      { label: 'Purchased',    field: 'Purchase Date' },
                      { label: 'Assigned To',  field: null },
                      { label: '',             field: null },
                    ].map((col, i) => (
                      <th key={i} onClick={() => col.field && toggleSort(col.field)} style={{
                        padding: '11px 14px', textAlign: 'left', fontWeight: 700,
                        fontSize: 11, color: '#64748b', letterSpacing: '.06em',
                        textTransform: 'uppercase', whiteSpace: 'nowrap',
                        cursor: col.field ? 'pointer' : 'default',
                        userSelect: 'none',
                      }}>
                        {col.label}{col.field && <SortArrow field={col.field} />}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item, idx) => {
                    const name      = f(item, 'Item Name') || 'Unnamed'
                    const cat       = f(item, 'Category') || ''
                    const ready     = !!f(item, 'Ready for Use')
                    const value     = f(item, 'Value') != null ? `$${Number(f(item,'Value')).toLocaleString()}` : '—'
                    const serial    = f(item, 'Serial Number') || '—'
                    const location  = f(item, 'Location') || '—'
                    const purchased = f(item, 'Purchase Date') || '—'
                    const photos    = f(item, 'Photo') || []
                    const thumb     = photos[0]?.thumbnails?.small?.url || photos[0]?.url
                    const assigned  = assignmentMap[item.id]

                    return (
                      <tr key={item.id} style={{
                        borderBottom: '1px solid #f1f5f9',
                        background: idx % 2 === 0 ? '#fff' : '#fafafa',
                        transition: 'background .1s',
                      }}
                        onMouseEnter={e => e.currentTarget.style.background = '#f0f9ff'}
                        onMouseLeave={e => e.currentTarget.style.background = idx % 2 === 0 ? '#fff' : '#fafafa'}
                      >
                        {/* Photo */}
                        <td style={{ padding: '8px 14px' }}>
                          <div
                            onClick={() => setDetailItem(item)}
                            style={{
                              width: 48, height: 48, borderRadius: 8, overflow: 'hidden',
                              background: '#f1f5f9', cursor: 'pointer', flexShrink: 0,
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}
                          >
                            {thumb
                              ? <img src={thumb} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                              : <span style={{ fontSize: 20 }}>{CAT_ICONS[cat] || '📦'}</span>
                            }
                          </div>
                        </td>
                        {/* Name */}
                        <td style={{ padding: '8px 14px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                          <span
                            onClick={() => setDetailItem(item)}
                            style={{ cursor: 'pointer', color: '#0f172a' }}
                            onMouseEnter={e => e.target.style.color='#6366f1'}
                            onMouseLeave={e => e.target.style.color='#0f172a'}
                          >{name}</span>
                        </td>
                        {/* Category */}
                        <td style={{ padding: '8px 14px' }}><CatBadge cat={cat} small /></td>
                        {/* Ready */}
                        <td style={{ padding: '8px 14px' }}><ReadyBadge ready={ready} /></td>
                        {/* Value */}
                        <td style={{ padding: '8px 14px', fontWeight: 600, color: value !== '—' ? '#0f172a' : '#94a3b8' }}>{value}</td>
                        {/* Serial */}
                        <td style={{ padding: '8px 14px', fontFamily: 'monospace', fontSize: 12, color: serial !== '—' ? '#475569' : '#94a3b8' }}>{serial}</td>
                        {/* Location */}
                        <td style={{ padding: '8px 14px', color: location !== '—' ? '#475569' : '#94a3b8' }}>{location}</td>
                        {/* Purchased */}
                        <td style={{ padding: '8px 14px', color: purchased !== '—' ? '#475569' : '#94a3b8', whiteSpace: 'nowrap' }}>{purchased}</td>
                        {/* Assigned */}
                        <td style={{ padding: '8px 14px' }}>
                          {assigned
                            ? <span style={{ fontSize: 11, fontWeight: 700, color: '#0c4a6e', background: '#e0f2fe', padding: '3px 9px', borderRadius: 20 }}>📋 {assigned}</span>
                            : <span style={{ color: '#cbd5e1', fontSize: 12 }}>—</span>
                          }
                        </td>
                        {/* Action */}
                        <td style={{ padding: '8px 14px' }}>
                          <button
                            onClick={() => setAssignTarget(item)}
                            style={{
                              padding: '5px 11px', borderRadius: 7, border: 'none',
                              background: '#0f172a', color: '#fff', fontSize: 11,
                              fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap',
                            }}
                          >Assign →</button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div style={{ textAlign: 'center', padding: '60px 0', color: '#94a3b8' }}>
                  <div style={{ fontSize: 36, marginBottom: 10 }}>📦</div>
                  <div>No items match your filters</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════
            CARDS TAB
        ══════════════════════════════════════════════════════════ */}
        {activeTab === 'cards' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 14 }}>
            {filtered.map(item => {
              const name    = f(item, 'Item Name') || 'Unnamed'
              const cat     = f(item, 'Category') || ''
              const ready   = !!f(item, 'Ready for Use')
              const value   = f(item, 'Value') != null ? `$${Number(f(item,'Value')).toLocaleString()}` : null
              const photos  = f(item, 'Photo') || []
              const thumb   = photos[0]?.thumbnails?.large?.url || photos[0]?.url
              const assigned = assignmentMap[item.id]
              return (
                <div key={item.id} style={{
                  background: '#fff', border: `2px solid ${assigned ? '#d1fae5' : '#e5e7eb'}`,
                  borderRadius: 16, overflow: 'hidden', cursor: 'pointer',
                  boxShadow: '0 1px 4px rgba(0,0,0,.06)', transition: 'all .15s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor='#c7d2fe'; e.currentTarget.style.boxShadow='0 6px 20px rgba(99,102,241,.12)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor=assigned?'#d1fae5':'#e5e7eb'; e.currentTarget.style.boxShadow='0 1px 4px rgba(0,0,0,.06)' }}
                >
                  {/* Photo */}
                  <div
                    onClick={() => setDetailItem(item)}
                    style={{
                      height: 160, background: '#f8fafc', overflow: 'hidden',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    {thumb
                      ? <img src={thumb} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      : <span style={{ fontSize: 52 }}>{CAT_ICONS[cat] || '📦'}</span>
                    }
                  </div>
                  <div style={{ padding: '14px 16px' }}>
                    <div onClick={() => setDetailItem(item)} style={{ fontFamily: "'DM Serif Display',serif", fontSize: 14, lineHeight: 1.35, marginBottom: 8 }}>
                      {name}
                    </div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
                      <CatBadge cat={cat} small />
                      <ReadyBadge ready={ready} />
                    </div>
                    {(value || assigned) && (
                      <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
                        {value && <span style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>{value}</span>}
                        {assigned && <span style={{ fontSize: 11, fontWeight: 700, color: '#059669', background: '#d1fae5', padding: '2px 8px', borderRadius: 20 }}>📋 {assigned}</span>}
                      </div>
                    )}
                    <button
                      onClick={() => setAssignTarget(item)}
                      style={{
                        width: '100%', padding: '7px', borderRadius: 8, border: 'none',
                        background: '#0f172a', color: '#fff', fontSize: 12,
                        fontWeight: 700, cursor: 'pointer',
                      }}
                    >Assign to Job →</button>
                  </div>
                </div>
              )
            })}
            {filtered.length === 0 && (
              <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px 0', color: '#94a3b8' }}>
                <div style={{ fontSize: 40, marginBottom: 10 }}>📦</div>
                <div>No equipment matches your filters</div>
              </div>
            )}
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════
            JOBS TAB
        ══════════════════════════════════════════════════════════ */}
        {activeTab === 'jobs' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 26 }}>Job Assignments</div>
              <button onClick={() => setActiveTab('database')} style={{
                padding: '8px 16px', borderRadius: 8, background: '#0f172a', color: '#fff',
                border: 'none', fontWeight: 600, fontSize: 12, cursor: 'pointer',
              }}>+ Assign Equipment</button>
            </div>
            {projects.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 0', color: '#94a3b8' }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🎬</div>
                <div style={{ fontSize: 15, marginBottom: 6 }}>No jobs yet</div>
                <div style={{ fontSize: 13 }}>Go to Database or Cards and assign equipment to a job</div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {projects.map(proj => {
                  const pname  = f(proj, 'Project Name') || 'Untitled'
                  const status = f(proj, 'Project Status') || 'Active'
                  const start  = f(proj, 'Start Date') || ''
                  const end    = f(proj, 'End Date') || ''
                  const desc   = f(proj, 'Project Description') || ''
                  const linked = f(proj, 'Assigned Equipment') || []
                  const linkedItems = equipment.filter(e => linked.some(l => (l.id||l) === e.id))
                  const statusC = status === 'Active' ? '#10b981' : status === 'Completed' ? '#6366f1' : '#f59e0b'

                  return (
                    <div key={proj.id} style={{
                      background: '#fff', borderRadius: 16, border: '1px solid #e5e7eb',
                      overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,.05)',
                    }}>
                      <div style={{ background: '#0f172a', padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 18, color: '#fff' }}>{pname}</div>
                          {desc && <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{desc}</div>}
                          {(start || end) && (
                            <div style={{ fontSize: 11, color: '#475569', marginTop: 4 }}>
                              {start && `📅 ${start}`}{start && end && ' → '}{end && `🏁 ${end}`}
                            </div>
                          )}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                          <span style={{ fontSize: 12, fontWeight: 700, color: statusC, background: `${statusC}22`, padding: '4px 12px', borderRadius: 20 }}>{status}</span>
                          <span style={{ fontSize: 11, color: '#475569' }}>{linkedItems.length} item{linkedItems.length!==1?'s':''}</span>
                        </div>
                      </div>
                      <div style={{ padding: '14px 16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 10 }}>
                        {linkedItems.length === 0
                          ? <div style={{ fontSize: 12, color: '#94a3b8', fontStyle: 'italic' }}>No equipment assigned</div>
                          : linkedItems.map(item => {
                            const iname  = f(item, 'Item Name') || 'Item'
                            const icat   = f(item, 'Category') || ''
                            const ivalue = f(item, 'Value') != null ? `$${Number(f(item,'Value')).toLocaleString()}` : null
                            const photos = f(item, 'Photo') || []
                            const thumb  = photos[0]?.thumbnails?.small?.url
                            return (
                              <div key={item.id} style={{
                                display: 'flex', gap: 10, alignItems: 'center',
                                background: '#f8fafc', borderRadius: 10, padding: '10px 12px',
                                border: '1px solid #e5e7eb',
                              }}>
                                <div style={{ width: 36, height: 36, borderRadius: 7, overflow: 'hidden', background: '#e2e8f0', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                  {thumb
                                    ? <img src={thumb} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    : <span style={{ fontSize: 16 }}>{CAT_ICONS[icat]||'📦'}</span>
                                  }
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                  <div style={{ fontWeight: 600, fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{iname}</div>
                                  <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginTop: 3 }}>
                                    <CatBadge cat={icat} small />
                                    {ivalue && <span style={{ fontSize: 11, fontWeight: 600, color: '#64748b' }}>{ivalue}</span>}
                                  </div>
                                </div>
                                <button onClick={() => removeFromJob(proj.id, item.id)} style={{
                                  background: 'none', border: 'none', color: '#94a3b8',
                                  cursor: 'pointer', fontSize: 18, flexShrink: 0, borderRadius: 6, padding: '2px 4px',
                                }} title="Remove">×</button>
                              </div>
                            )
                          })
                        }
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modals */}
      <DetailModal
        item={detailItem}
        onClose={() => setDetailItem(null)}
        onAssign={item => { setDetailItem(null); setAssignTarget(item) }}
        assignedTo={detailItem && assignmentMap[detailItem.id]}
      />
      <AssignModal
        item={assignTarget}
        projects={projects}
        onClose={() => setAssignTarget(null)}
        onAssignExisting={handleAssignExisting}
        onCreateAndAssign={handleCreateAndAssign}
      />
    </div>
  )
}