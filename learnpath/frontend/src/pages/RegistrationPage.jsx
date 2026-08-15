import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'

export default function RegistrationPage() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({ username: '', email: '', password: '', role: 'STUDENT' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const result = await register(form.username, form.email, form.password, form.role)
    setLoading(false)

    if (result.success) {
      navigate('/', { replace: true })
    } else {
      setError(result.message)
    }
  }

  return (
    <div className="app-shell">
      <Navbar />

      <main className="section-container">
        <div className="auth-wrap">
          <span className="hero-tag" style={{ marginBottom: '0.5rem' }}>JOIN LEARNPATH</span>
          <h1>Create your account</h1>
          <p className="sub">Start learning something new or teach millions of students worldwide.</p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="username">Username</label>
              <input id="username" value={form.username} onChange={update('username')} required minLength={3} />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" value={form.email} onChange={update('email')} required />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={form.password}
                onChange={update('password')}
                required
                minLength={6}
              />
            </div>
            <div className="field">
              <label htmlFor="role">I am joining as a…</label>
              <select id="role" value={form.role} onChange={update('role')}>
                <option value="STUDENT">Student (Learn courses & skills)</option>
                <option value="INSTRUCTOR">Instructor (Publish & teach courses)</option>
                <option value="ADMIN">Admin (Platform moderation)</option>
              </select>
            </div>
            <button className="btn btn-primary btn-full" type="submit" disabled={loading}>
              {loading ? 'Creating account…' : 'Sign Up'}
            </button>
          </form>

          <p style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.9rem' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--udemy-purple)', fontWeight: 700 }}>Log in</Link>
          </p>
        </div>
      </main>
    </div>
  )
}
