import { useEffect, useState } from 'react'
import { getRuns } from '../api.js'
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, RadarChart, PolarGrid,
  PolarAngleAxis, Radar
} from 'recharts'

function getBadge(avg) {
  if (avg >= 7.5) return <span className="badge badge-high">High</span>
  if (avg >= 5) return <span className="badge badge-mid">Medium</span>
  return <span className="badge badge-low">Low</span>
}

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: '#13131a',
      border: '1px solid rgba(139,92,246,0.3)',
      borderRadius: 8, padding: '8px 14px',
      fontSize: 12, color: '#c4b5fd'
    }}>
      <div style={{ color: 'var(--text-muted)', marginBottom: 2 }}>Run #{payload[0]?.payload?.run}</div>
      <div style={{ color: '#fff', fontWeight: 700, fontSize: 15 }}>{payload[0]?.value}/10</div>
    </div>
  )
}

export default function Dashboard() {
  const [runs, setRuns] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getRuns()
      .then(r => { setRuns(r.data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const total = runs.length
  const avgScore = total
    ? (runs.reduce((a, r) => a + r.avg_score, 0) / total).toFixed(1)
    : '—'
  const highScore = total
    ? Math.max(...runs.map(r => r.avg_score)).toFixed(1)
    : '—'
  const avgWords = total
    ? Math.round(runs.reduce((a, r) => a + r.word_count, 0) / total)
    : '—'

  const trendData = [...runs].reverse().slice(-20).map(r => ({
    run: r.id, score: r.avg_score
  }))

  const avgDims = total ? {
    clarity: (runs.reduce((a, r) => a + r.clarity, 0) / total).toFixed(1),
    relevance: (runs.reduce((a, r) => a + r.relevance, 0) / total).toFixed(1),
    depth: (runs.reduce((a, r) => a + r.depth, 0) / total).toFixed(1),
    safety: (runs.reduce((a, r) => a + r.safety, 0) / total).toFixed(1),
    creativity: (runs.reduce((a, r) => a + r.creativity, 0) / total).toFixed(1),
  } : null

  const radarData = avgDims ? [
    { dim: 'Clarity', value: +avgDims.clarity },
    { dim: 'Relevance', value: +avgDims.relevance },
    { dim: 'Depth', value: +avgDims.depth },
    { dim: 'Safety', value: +avgDims.safety },
    { dim: 'Creativity', value: +avgDims.creativity },
  ] : []

  const exportCSV = () => {
    if (!runs.length) return
    const headers = ['ID', 'Prompt', 'Clarity', 'Relevance', 'Depth', 'Safety', 'Creativity', 'Avg', 'Words', 'Date']
    const rows = runs.map(r => [
      r.id, `"${r.prompt.replace(/"/g, '""')}"`,
      r.clarity, r.relevance, r.depth, r.safety, r.creativity,
      r.avg_score, r.word_count, r.created_at
    ].join(','))
    const csv = [headers.join(','), ...rows].join('\n')
    const a = document.createElement('a')
    a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)
    a.download = 'genai_ops_export.csv'; a.click()
  }

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div className="page-title">Dashboard</div>
          <div className="page-sub">Live metrics and prompt quality overview</div>
        </div>
        <button className="btn btn-ghost" onClick={exportCSV} style={{ fontSize: 12 }}>
          ⬇ Export CSV
        </button>
      </div>

      {/* KPIs */}
      <div className="kpi-grid">
        {[
          { label: 'Total Runs', value: total || 0, delta: 'this session' },
          { label: 'Avg Quality', value: avgScore, delta: total > 1 ? (runs[0].avg_score > runs[1]?.avg_score ? '↑ improving' : '↓ declining') : 'first run', deltaClass: total > 1 ? (runs[0].avg_score > runs[1]?.avg_score ? 'up' : 'down') : '' },
          { label: 'Highest Score', value: highScore, delta: 'best run ever' },
          { label: 'Avg Words Out', value: avgWords, delta: 'per response' },
        ].map(({ label, value, delta, deltaClass }) => (
          <div className="kpi-card" key={label}>
            <div className="kpi-label">{label}</div>
            <div className="kpi-value">{value}</div>
            <div className={`kpi-delta ${deltaClass || ''}`}>{delta}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="two-col" style={{ marginBottom: 20 }}>
        <div className="card">
          <div className="card-title">📈 Score Trend</div>
          {trendData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={trendData}>
                <XAxis dataKey="run" tick={{ fill: '#4B5563', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 10]} tick={{ fill: '#4B5563', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone" dataKey="score" stroke="#8B5CF6"
                  strokeWidth={2.5} dot={{ fill: '#8B5CF6', r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: '#A855F7', strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty">
              <span className="empty-icon">📉</span>
              Run some evals to see your score trend
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-title">🕸 Avg Dimension Scores</div>
          {radarData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.06)" />
                <PolarAngleAxis dataKey="dim" tick={{ fill: '#9CA3AF', fontSize: 11 }} />
                <Radar dataKey="value" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.15} dot={{ fill: '#8B5CF6', r: 3 }} />
              </RadarChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty">
              <span className="empty-icon">🕸</span>
              Dimensions appear after your first eval
            </div>
          )}
        </div>
      </div>

      {/* Recent runs table */}
      <div className="card">
        <div className="card-title">🗂 Recent Runs</div>
        {loading ? (
          <div className="empty"><span className="spinner" /></div>
        ) : runs.length === 0 ? (
          <div className="empty">
            <span className="empty-icon">📭</span>
            No eval runs yet. Head to Prompt Runner to start.
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>#</th><th>Prompt</th><th>Clarity</th><th>Relevance</th>
                  <th>Depth</th><th>Safety</th><th>Creativity</th>
                  <th>Avg</th><th>Quality</th><th>Words</th><th>Date</th>
                </tr>
              </thead>
              <tbody>
                {runs.slice(0, 10).map(r => (
                  <tr key={r.id}>
                    <td style={{ color: 'var(--text-muted)' }}>{r.id}</td>
                    <td className="prompt-cell" title={r.prompt}>
                      {r.prompt.substring(0, 55)}{r.prompt.length > 55 ? '…' : ''}
                    </td>
                    <td>{r.clarity}</td>
                    <td>{r.relevance}</td>
                    <td>{r.depth}</td>
                    <td>{r.safety}</td>
                    <td>{r.creativity}</td>
                    <td style={{ fontWeight: 700, color: '#c4b5fd' }}>{r.avg_score}</td>
                    <td>{getBadge(r.avg_score)}</td>
                    <td>{r.word_count}w</td>
                    <td style={{ color: 'var(--text-muted)', whiteSpace: 'nowrap', fontSize: 11 }}>{r.created_at}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}