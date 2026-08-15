import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { instructorApi } from '../api/resources'
import { extractErrorMessage } from '../api/client'
import Navbar from '../components/Navbar'

export default function CreateCoursePage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'Web Development',
    level: 'All Levels',
    price: 19.99,
    originalPrice: 89.99,
    durationHours: 12.5,
    thumbnailUrl: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await instructorApi.createCourse(form)
      navigate(`/instructor/courses`, { replace: true })
    } catch (err) {
      setError(extractErrorMessage(err, 'Could not create the course'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-shell">
      <Navbar />

      <main className="section-container" style={{ maxWidth: 800 }}>
        <div style={{ marginBottom: '2rem' }}>
          <span className="hero-tag">INSTRUCTOR STUDIO</span>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', marginTop: '0.4rem' }}>Create a New Udemy-Style Course</h1>
          <p style={{ color: 'var(--udemy-muted)' }}>
            Fill in details about your course. Once created, submit it for Admin approval before students can enroll.
          </p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="card" style={{ background: 'white', padding: '2rem', borderRadius: '12px', border: '1px solid var(--udemy-border)' }}>
          <div className="field">
            <label htmlFor="title">Course Title</label>
            <input
              id="title"
              placeholder="e.g. The Ultimate React & TypeScript Bootcamp 2026"
              value={form.title}
              onChange={update('title')}
              required
              maxLength={150}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="field">
              <label htmlFor="category">Category</label>
              <select id="category" value={form.category} onChange={update('category')} required>
                <option value="Web Development">Web Development</option>
                <option value="Data Science">Data Science</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Design">Design</option>
                <option value="Cloud & IT">Cloud & IT</option>
                <option value="Business">Business</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="level">Skill Level</label>
              <select id="level" value={form.level} onChange={update('level')}>
                <option value="All Levels">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
            <div className="field">
              <label htmlFor="price">Price ($)</label>
              <input id="price" type="number" step="0.01" value={form.price} onChange={update('price')} required />
            </div>

            <div className="field">
              <label htmlFor="originalPrice">Original Price ($)</label>
              <input id="originalPrice" type="number" step="0.01" value={form.originalPrice} onChange={update('originalPrice')} />
            </div>

            <div className="field">
              <label htmlFor="durationHours">Estimated Duration (Hours)</label>
              <input id="durationHours" type="number" step="0.5" value={form.durationHours} onChange={update('durationHours')} />
            </div>
          </div>

          <div className="field">
            <label htmlFor="thumbnailUrl">Thumbnail Image URL</label>
            <input
              id="thumbnailUrl"
              placeholder="https://images.unsplash.com/photo-..."
              value={form.thumbnailUrl}
              onChange={update('thumbnailUrl')}
            />
          </div>

          <div className="field">
            <label htmlFor="description">Course Overview & Description</label>
            <textarea
              id="description"
              rows={5}
              placeholder="Describe what students will learn in your course..."
              value={form.description}
              onChange={update('description')}
              maxLength={2000}
            />
          </div>

          <button className="btn btn-primary btn-full" type="submit" disabled={loading}>
            {loading ? 'Publishing Course…' : 'Publish Course to Marketplace'}
          </button>
        </form>
      </main>
    </div>
  )
}
