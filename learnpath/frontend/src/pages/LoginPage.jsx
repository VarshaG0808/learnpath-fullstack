import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const result = await login(username, password)
    setLoading(false)

    if (result.success) {
      const dest = location.state?.from?.pathname || '/'
      navigate(dest, { replace: true })
    } else {
      setError(result.message)
    }
  }

  const handleQuickFill = async (u, p) => {
    setUsername(u)
    setPassword(p)
    setError('')
    setLoading(true)
    const result = await login(u, p)
    setLoading(false)
    if (result.success) {
      navigate('/')
    } else {
      setError(result.message)
    }
  }

  return (
    <div className="app-shell">
      <Navbar />

      <main className="section-container">
        <div className="auth-wrap">
          <span className="hero-tag" style={{ marginBottom: '0.5rem' }}>WELCOME BACK</span>
          <h1>Log in to LearnPath</h1>
          <p className="sub">Pick up your learning journey right where you left off.</p>

          {error && <div className="alert alert-error">{error}</div>}

          {/* QUICK DEMO BUTTONS */}
          <div style={{ background: '#f7f9fa', padding: '1rem', borderRadius: '8px', border: '1px solid var(--udemy-border)', marginBottom: '1.25rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--udemy-dark)', marginBottom: '0.5rem' }}>
              ⚡ 1-Click Demo Quick Logins:
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <button className="btn btn-outline btn-sm" type="button" onClick={() => handleQuickFill('student1', 'password123')}>
                🎓 Log in as Demo Student (student1)
              </button>
              <button className="btn btn-outline btn-sm" type="button" onClick={() => handleQuickFill('dr_angela', 'password123')}>
                👨‍🏫 Log in as Demo Instructor (Dr. Angela)
              </button>
              <button className="btn btn-outline btn-sm" type="button" onClick={() => handleQuickFill('admin', 'admin123')}>
                🛡️ Log in as Demo Admin (admin)
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>
            <button className="btn btn-primary btn-full" type="submit" disabled={loading}>
              {loading ? 'Logging in…' : 'Log in'}
            </button>
          </form>

          <p style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.9rem' }}>
            Don't have an account? <Link to="/register" style={{ color: 'var(--udemy-purple)', fontWeight: 700 }}>Sign up</Link>
          </p>
        </div>
      </main>
    </div>
  )
}
