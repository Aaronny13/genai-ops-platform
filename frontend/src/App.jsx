import genaiLogo from './assets/gen pic .png'
import { Routes, Route, NavLink } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Runner from './pages/Runner.jsx'
import Compare from './pages/Compare.jsx'
import History from './pages/History.jsx'
import About from './pages/About.jsx'

const NAV = [
  { to: '/', label: 'Dashboard', icon: '📊' },
  { to: '/runner', label: 'Prompt Runner', icon: '⚡' },
  { to: '/compare', label: 'A/B Compare', icon: '⚖️' },
  { to: '/history', label: 'Eval History', icon: '🗂️' },
  { to: '/about', label: 'About', icon: '👤' },
]

export default function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon" style={{ background: 'none', boxShadow: 'none', padding: 0 }}>
            <img src={genaiLogo} alt="GenAI Ops Logo" style={{ width: 100, height: 100, borderRadius: 20, objectFit: 'cover' }} />
          </div>
          <div>
            <div className="logo-sub">by Aaron Sackitey Teye</div>
          </div>
        </div> {/* Added missing closing tag for .logo */}

        <div className="nav-section">
          <div className="nav-label">Platform</div>
          <nav className="nav">
            {NAV.map(({ to, label, icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                <span className="nav-icon">{icon}</span>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div style={{ marginTop: 'auto', padding: '16px 10px' }}>
          <div style={{
            padding: '14px',
            background: 'var(--purple-dim)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
          }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#c4b5fd', marginBottom: 4 }}>
              GenAI Ops Platform
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Powered by NVIDIA LLaMA 3.1<br />
              Built with FastAPI + React
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/runner" element={<Runner />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/history" element={<History />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  )
}