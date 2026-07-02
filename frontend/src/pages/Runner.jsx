import { useState } from 'react'
import { runPrompt } from '../api.js'
import ScoreDisplay from '../components/ScoreDisplay.jsx'

export default function Runner() {
  const [prompt, setPrompt] = useState('')
  const [systemPrompt, setSystemPrompt] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showSystem, setShowSystem] = useState(false)

  const run = async () => {
    if (!prompt.trim()) return
    setLoading(true); setError(''); setResult(null)
    try {
      const res = await runPrompt({
        prompt,
        system_prompt: systemPrompt || undefined
      })
      setResult(res.data)
    } catch (e) {
      setError(e.response?.data?.detail || 'Something went wrong. Is the backend running?')
    }
    setLoading(false)
  }

  const avg = result ? result.avg_score : null
  const avgColor = avg >= 7.5 ? '#34d399' : avg >= 5 ? '#fbbf24' : '#f87171'

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Prompt Runner</div>
        <div className="page-sub">Send a prompt to the AI and get auto quality scores</div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-title">✏️ Prompt Input</div>

        <div style={{ marginBottom: 12 }}>
          <button
            className="btn btn-ghost"
            style={{ fontSize: 12, padding: '5px 12px' }}
            onClick={() => setShowSystem(!showSystem)}
          >
            {showSystem ? '▾' : '▸'} System prompt {showSystem ? '(hide)' : '(optional)'}
          </button>
        </div>

        {showSystem && (
          <textarea
            value={systemPrompt}
            onChange={e => setSystemPrompt(e.target.value)}
            rows={3}
            placeholder="You are a helpful assistant specialized in..."
            style={{ marginBottom: 12 }}
          />
        )}

        <textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          rows={6}
          placeholder="Enter your prompt here. Example: Explain how RLHF is used to align language models and give a real world example."
          onKeyDown={e => { if (e.ctrlKey && e.key === 'Enter') run() }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 14 }}>
          <button
            className="btn btn-primary"
            onClick={run}
            disabled={loading || !prompt.trim()}
          >
            {loading ? <><span className="spinner" /> Running...</> : '⚡ Run Eval'}
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => { setPrompt(''); setResult(null); setError('') }}
          >
            Clear
          </button>
          <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text-muted)' }}>
            {prompt.length} chars · Ctrl+Enter to run
          </span>
        </div>

        {error && <div className="error-box">⚠️ {error}</div>}
      </div>

      {result && (
        <div className="two-col">
          <div className="card">
            <div className="card-title">💬 AI Response</div>
            <div className="output-box">{result.response}</div>
            <div style={{ display: 'flex', gap: 16, marginTop: 14, fontSize: 12, color: 'var(--text-muted)' }}>
              <span>📝 {result.word_count} words</span>
              <span>🆔 Run #{result.run_id}</span>
              <span>🤖 LLaMA 3.1</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card">
              <div className="card-title">🎯 Quality Scores</div>
              <ScoreDisplay scores={result.scores} />
            </div>

            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Overall Score
              </div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 56, fontWeight: 800,
                color: avgColor, lineHeight: 1
              }}>
                {avg}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>out of 10</div>
              <div style={{ marginTop: 14 }}>
                {avg >= 7.5
                  ? <span className="badge badge-high">High Quality</span>
                  : avg >= 5
                  ? <span className="badge badge-mid">Medium Quality</span>
                  : <span className="badge badge-low">Low Quality</span>}
              </div>
            </div>
          </div>
        </div>
      )}

      {!result && !loading && (
        <div className="card">
          <div className="empty">
            <span className="empty-icon">⚡</span>
            Your AI response and quality scores will appear here after you run an eval.
          </div>
        </div>
      )}
    </div>
  )
}