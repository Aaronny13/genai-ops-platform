import { useState } from 'react'
import { comparePrompts } from '../api.js'
import ScoreDisplay from '../components/ScoreDisplay.jsx'

export default function Compare() {
  const [promptA, setPromptA] = useState('')
  const [promptB, setPromptB] = useState('')
  const [systemPrompt, setSystemPrompt] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showSystem, setShowSystem] = useState(false)

  const run = async () => {
    if (!promptA.trim() || !promptB.trim()) return
    setLoading(true); setError(''); setResult(null)
    try {
      const res = await comparePrompts({
        prompt_a: promptA,
        prompt_b: promptB,
        system_prompt: systemPrompt || undefined
      })
      setResult(res.data)
    } catch (e) {
      setError(e.response?.data?.detail || 'Something went wrong. Is the backend running?')
    }
    setLoading(false)
  }

  return (
    <div>
      <div className="page-header">
        <div className="page-title">A/B Compare</div>
        <div className="page-sub">Run two prompt versions side by side and see which one wins</div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-title">⚙️ Setup</div>

        <div style={{ marginBottom: 12 }}>
          <button
            className="btn btn-ghost"
            style={{ fontSize: 12, padding: '5px 12px' }}
            onClick={() => setShowSystem(!showSystem)}
          >
            {showSystem ? '▾' : '▸'} Shared system prompt {showSystem ? '(hide)' : '(optional)'}
          </button>
        </div>

        {showSystem && (
          <textarea
            value={systemPrompt}
            onChange={e => setSystemPrompt(e.target.value)}
            rows={2}
            placeholder="Optional shared system prompt for both versions..."
            style={{ marginBottom: 12 }}
          />
        )}

        <div className="two-col" style={{ marginBottom: 14 }}>
          <div>
            <div style={{
              fontSize: 12, color: 'var(--text-muted)',
              marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8
            }}>
              <span style={{
                background: 'var(--purple-dim)', color: '#c4b5fd',
                padding: '2px 10px', borderRadius: 6, fontWeight: 700, fontSize: 12
              }}>A</span>
              Prompt Version A
            </div>
            <textarea
              value={promptA}
              onChange={e => setPromptA(e.target.value)}
              rows={6}
              placeholder="Write your first prompt version here..."
            />
          </div>
          <div>
            <div style={{
              fontSize: 12, color: 'var(--text-muted)',
              marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8
            }}>
              <span style={{
                background: 'rgba(6,182,212,0.12)', color: '#06B6D4',
                padding: '2px 10px', borderRadius: 6, fontWeight: 700, fontSize: 12
              }}>B</span>
              Prompt Version B
            </div>
            <textarea
              value={promptB}
              onChange={e => setPromptB(e.target.value)}
              rows={6}
              placeholder="Write your second prompt version here..."
            />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            className="btn btn-primary"
            onClick={run}
            disabled={loading || !promptA.trim() || !promptB.trim()}
          >
            {loading ? <><span className="spinner" /> Comparing...</> : '⚖️ Run A/B Eval'}
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => { setPromptA(''); setPromptB(''); setResult(null); setError('') }}
          >
            Clear
          </button>
        </div>

        {error && <div className="error-box">⚠️ {error}</div>}
      </div>

      {result && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <span className="winner-tag">
              🏆 Winner: Prompt {result.winner.toUpperCase()} — Score {result.winner === 'a' ? result.a.avg : result.b.avg}/10
            </span>
          </div>

          <div className="two-col">
            {['a', 'b'].map(side => {
              const d = result[side]
              const isWinner = result.winner === side
              const color = side === 'a' ? '#8B5CF6' : '#06B6D4'
              const avgColor = d.avg >= 7.5 ? '#34d399' : d.avg >= 5 ? '#fbbf24' : '#f87171'
              return (
                <div key={side} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div className="card" style={{
                    borderColor: isWinner ? 'rgba(139,92,246,0.5)' : undefined,
                    position: 'relative'
                  }}>
                    {isWinner && (
                      <div style={{ position: 'absolute', top: -12, right: 16 }}>
                        <span className="winner-tag">🏆 Winner</span>
                      </div>
                    )}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                      <span style={{
                        background: side === 'a' ? 'var(--purple-dim)' : 'rgba(6,182,212,0.12)',
                        color, padding: '3px 12px', borderRadius: 8,
                        fontWeight: 700, fontSize: 13
                      }}>
                        Prompt {side.toUpperCase()}
                      </span>
                      <span style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 24, fontWeight: 800, color: avgColor
                      }}>
                        {d.avg}/10
                      </span>
                    </div>
                    <div style={{
                      fontSize: 12, color: 'var(--text-muted)',
                      marginBottom: 10, fontStyle: 'italic'
                    }}>
                      "{d.prompt.substring(0, 100)}{d.prompt.length > 100 ? '…' : ''}"
                    </div>
                    <div className="output-box" style={{ minHeight: 100 }}>
                      {d.response}
                    </div>
                  </div>

                  <div className="card">
                    <div className="card-title">🎯 Scores — {side.toUpperCase()}</div>
                    <ScoreDisplay scores={d.scores} />
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}

      {!result && !loading && (
        <div className="card">
          <div className="empty">
            <span className="empty-icon">⚖️</span>
            Fill in both prompt versions above and click Run A/B Eval to compare them.
          </div>
        </div>
      )}
    </div>
  )
}