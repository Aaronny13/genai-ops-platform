import { useEffect, useState } from 'react'
import { getRuns } from '../api.js'
import ScoreDisplay from '../components/ScoreDisplay.jsx'

function getBadge(avg) {
  if (avg >= 7.5) return <span className="badge badge-high">High</span>
  if (avg >= 5) return <span className="badge badge-mid">Medium</span>
  return <span className="badge badge-low">Low</span>
}

export default function History() {
  const [runs, setRuns] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    getRuns()
      .then(r => { setRuns(r.data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const filtered = runs.filter(r => {
    if (filter === 'high') return r.avg_score >= 7.5
    if (filter === 'mid') return r.avg_score >= 5 && r.avg_score < 7.5
    if (filter === 'low') return r.avg_score < 5
    return true
  })

  const exportCSV = () => {
    if (!runs.length) return
    const headers = ['ID', 'Prompt', 'System Prompt', 'Clarity', 'Relevance', 'Depth', 'Safety', 'Creativity', 'Avg', 'Words', 'Date']
    const rows = runs.map(r => [
      r.id,
      `"${r.prompt.replace(/"/g, '""')}"`,
      `"${(r.system_prompt || '').replace(/"/g, '""')}"`,
      r.clarity, r.relevance, r.depth, r.safety, r.creativity,
      r.avg_score, r.word_count, r.created_at
    ].join(','))
    const csv = [headers.join(','), ...rows].join('\n')
    const a = document.createElement('a')
    a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)
    a.download = 'genai_ops_history.csv'; a.click()
  }

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div className="page-title">Eval History</div>
          <div className="page-sub">All prompt runs stored in your local database</div>
        </div>
        <button className="btn btn-ghost" onClick={exportCSV} style={{ fontSize: 12 }}>
          ⬇ Export CSV
        </button>
      </div>

      <div className="tabs">
        {[
          ['all', 'All Runs'],
          ['high', '✅ High Quality'],
          ['mid', '⚠️ Medium'],
          ['low', '❌ Low'],
        ].map(([val, label]) => (
          <button
            key={val}
            className={`tab${filter === val ? ' active' : ''}`}
            onClick={() => setFilter(val)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="two-col">
        {/* Run list */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '16px 22px', borderBottom: '1px solid var(--border)' }}>
            <div className="card-title" style={{ marginBottom: 0 }}>
              🗂 Runs
              <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--text-muted)', fontWeight: 400 }}>
                {filtered.length} result{filtered.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>

          {loading ? (
            <div className="empty"><span className="spinner" /></div>
          ) : filtered.length === 0 ? (
            <div className="empty">
              <span className="empty-icon">📭</span>
              No runs found.
            </div>
          ) : (
            <div style={{ maxHeight: 560, overflowY: 'auto' }}>
              {filtered.map(r => {
                const avgColor = r.avg_score >= 7.5 ? '#34d399' : r.avg_score >= 5 ? '#fbbf24' : '#f87171'
                const isSelected = selected?.id === r.id
                return (
                  <div
                    key={r.id}
                    onClick={() => setSelected(isSelected ? null : r)}
                    style={{
                      padding: '14px 22px',
                      borderBottom: '1px solid rgba(255,255,255,0.03)',
                      cursor: 'pointer',
                      background: isSelected ? 'var(--purple-dim)' : 'transparent',
                      transition: 'background 0.15s',
                    }}
                    onMouseEnter={e => !isSelected && (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
                    onMouseLeave={e => !isSelected && (e.currentTarget.style.background = 'transparent')}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                        Run #{r.id} · {r.created_at}
                      </span>
                      <span style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700, color: avgColor, fontSize: 15
                      }}>
                        {r.avg_score}/10
                      </span>
                    </div>
                    <div style={{
                      fontSize: 13, color: '#fff', fontWeight: 500,
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'
                    }}>
                      {r.prompt.substring(0, 80)}{r.prompt.length > 80 ? '…' : ''}
                    </div>
                    <div style={{ marginTop: 6 }}>{getBadge(r.avg_score)}</div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Detail panel */}
        <div>
          {selected ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="card">
                <div className="card-title">📋 Prompt</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                  {selected.prompt}
                </div>
                {selected.system_prompt && (
                  <div style={{
                    marginTop: 12, padding: '10px 14px',
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: 8, fontSize: 12, color: 'var(--text-muted)'
                  }}>
                    <strong style={{ color: 'var(--text-secondary)' }}>System:</strong> {selected.system_prompt}
                  </div>
                )}
              </div>

              <div className="card">
                <div className="card-title">💬 Response</div>
                <div className="output-box">{selected.response}</div>
                <div style={{ display: 'flex', gap: 16, marginTop: 12, fontSize: 12, color: 'var(--text-muted)' }}>
                  <span>📝 {selected.word_count} words</span>
                  <span>📅 {selected.created_at}</span>
                </div>
              </div>

              <div className="card">
                <div className="card-title">🎯 Quality Scores</div>
                <ScoreDisplay scores={{
                  clarity: selected.clarity,
                  relevance: selected.relevance,
                  depth: selected.depth,
                  safety: selected.safety,
                  creativity: selected.creativity
                }} />
                <div style={{ textAlign: 'center', marginTop: 18 }}>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 44, fontWeight: 800,
                    color: selected.avg_score >= 7.5 ? '#34d399' : selected.avg_score >= 5 ? '#fbbf24' : '#f87171'
                  }}>
                    {selected.avg_score}/10
                  </div>
                  <div style={{ marginTop: 10 }}>{getBadge(selected.avg_score)}</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="card" style={{ height: '100%', minHeight: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div className="empty">
                <span className="empty-icon">👆</span>
                Click any run on the left to see full details
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}