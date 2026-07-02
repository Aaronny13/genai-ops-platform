import aaron from '../assets/arrrrrron.png'

export default function About() {
  return (
    <div>
      <div className="page-header">
        <div className="page-title">About the Author</div>
        <div className="page-sub">The human behind the platform</div>
      </div>

      <div className="two-col" style={{ alignItems: 'start' }}>

        <div className="card" style={{ textAlign: 'center', padding: '40px 24px' }}>
          <div style={{ width: 140, height: 140, borderRadius: '50%', overflow: 'hidden', margin: '0 auto 20px', border: '3px solid var(--border-strong)', boxShadow: '0 0 40px var(--purple-glow)' }}>
            <img src={aaron} alt="Aaron Sackitey Teye" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, marginBottom: 6, background: 'linear-gradient(135deg, #fff, #c4b5fd)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Aaron Sackitey Teye
          </div>
          <div style={{ fontSize: 13, color: 'var(--purple)', marginBottom: 8, fontWeight: 500 }}>Founder, Nexaflow Digital</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 24 }}>Accra, Ghana</div>
          <a href="https://github.com/Aaronny13" target="_blank" rel="noreferrer" className="btn btn-ghost" style={{ justifyContent: 'center', fontSize: 13, marginBottom: 8, display: 'flex' }}>GitHub</a>
          <a href="mailto:aaron@nexaflowdigital.com" className="btn btn-ghost" style={{ justifyContent: 'center', fontSize: 13, display: 'flex' }}>Email</a>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div className="card-title">About Me</div>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              I am Aaron Sackitey Teye, founder of Nexaflow Digital, an AI automation and web design agency based in Accra, Ghana. I build tools that make AI systems more measurable, more reliable, and easier to operate.
            </p>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, marginTop: 12 }}>
              This platform, GenAI Ops, is a fullstack AI evaluation tool I built to demonstrate my expertise in prompt engineering, AI evaluation, and product operations.
            </p>
          </div>

          <div className="card">
            <div className="card-title">Tech Stack</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div style={{ padding: '12px 14px', background: 'var(--purple-dim)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#c4b5fd' }}>FastAPI</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Backend API server</div>
              </div>
              <div style={{ padding: '12px 14px', background: 'var(--purple-dim)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#c4b5fd' }}>Python</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Backend logic</div>
              </div>
              <div style={{ padding: '12px 14px', background: 'var(--purple-dim)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#c4b5fd' }}>React + Vite</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Frontend UI</div>
              </div>
              <div style={{ padding: '12px 14px', background: 'var(--purple-dim)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#c4b5fd' }}>NVIDIA LLaMA 3.1</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>AI model</div>
              </div>
              <div style={{ padding: '12px 14px', background: 'var(--purple-dim)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#c4b5fd' }}>SQLite</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Local database</div>
              </div>
              <div style={{ padding: '12px 14px', background: 'var(--purple-dim)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#c4b5fd' }}>Recharts</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Data visualization</div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-title">Expertise</div>
            <div className="score-row">
              <span className="score-label" style={{ width: 220 }}>AI Prompt Engineering</span>
              <div className="score-bar-bg"><div className="score-bar-fill" style={{ width: '90%', background: 'var(--purple)' }} /></div>
              <span className="score-num" style={{ color: 'var(--purple)' }}>90%</span>
            </div>
            <div className="score-row">
              <span className="score-label" style={{ width: 220 }}>AI Evaluation</span>
              <div className="score-bar-bg"><div className="score-bar-fill" style={{ width: '85%', background: 'var(--purple)' }} /></div>
              <span className="score-num" style={{ color: 'var(--purple)' }}>85%</span>
            </div>
            <div className="score-row">
              <span className="score-label" style={{ width: 220 }}>Full Stack Development</span>
              <div className="score-bar-bg"><div className="score-bar-fill" style={{ width: '80%', background: 'var(--purple)' }} /></div>
              <span className="score-num" style={{ color: 'var(--purple)' }}>80%</span>
            </div>
            <div className="score-row">
              <span className="score-label" style={{ width: 220 }}>AI Automation</span>
              <div className="score-bar-bg"><div className="score-bar-fill" style={{ width: '88%', background: 'var(--purple)' }} /></div>
              <span className="score-num" style={{ color: 'var(--purple)' }}>88%</span>
            </div>
            <div className="score-row">
              <span className="score-label" style={{ width: 220 }}>Data Analytics</span>
              <div className="score-bar-bg"><div className="score-bar-fill" style={{ width: '75%', background: 'var(--purple)' }} /></div>
              <span className="score-num" style={{ color: 'var(--purple)' }}>75%</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}