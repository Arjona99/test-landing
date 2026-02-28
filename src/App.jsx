import './App.css'

function App() {
  return (
    <div className="landing">
      <div className="content">
        <span className="logo-icon">🐂</span>

        <div className="badge">
          <span className="dot" />
          Deploy test — Netlify
        </div>

        <h1 className="title">
          Welcome to <span className="highlight">Bullground</span>
        </h1>

        <p className="subtitle">
          Your intelligent trading companion. Automated strategies,
          real-time insights, and portfolio management — all in one place.
        </p>

        <div className="cta-group">
          <button className="btn btn-primary">
            Get Started →
          </button>
          <button className="btn btn-secondary">
            Learn More
          </button>
        </div>

        <div className="stats">
          <div className="stat">
            <div className="stat-value">24/7</div>
            <div className="stat-label">Monitoring</div>
          </div>
          <div className="stat">
            <div className="stat-value">∞</div>
            <div className="stat-label">Strategies</div>
          </div>
          <div className="stat">
            <div className="stat-value">0ms</div>
            <div className="stat-label">Latency Goal</div>
          </div>
        </div>
      </div>

      <div className="footer">
        Bullground © 2026 — Deploy test successful ✓
      </div>
    </div>
  )
}

export default App
