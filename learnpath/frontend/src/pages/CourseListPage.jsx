import { useEffect, useState } from 'react'
import { studentApi } from '../api/resources'
import { extractErrorMessage } from '../api/client'
import Navbar from '../components/Navbar'
import CourseModal from '../components/CourseModal'

export default function CourseListPage() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedCourse, setSelectedCourse] = useState(null)

  const loadCourses = async () => {
    setLoading(true)
    try {
      const { data } = await studentApi.browseCourses()
      setCourses(data)
    } catch (err) {
      setError(extractErrorMessage(err, 'Could not load courses'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadCourses()
  }, [])

  return (
    <div className="app-shell">
      <Navbar />

      <div style={{ backgroundColor: 'var(--udemy-dark)', color: 'white', padding: '2rem 1.5rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <span className="hero-tag">STUDENT CATALOG</span>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', marginTop: '0.4rem' }}>
            All Approved Courses
          </h1>
          <p style={{ color: '#a1a5b0', fontSize: '0.9rem' }}>
            Browse through top-rated courses across Web Dev, Data Science, AI, Design, and Cloud Engineering.
          </p>
        </div>
      </div>

      <main className="section-container">
        {error && <div className="alert alert-error">{error}</div>}
        {loading && <p>Loading course catalog…</p>}

        {!loading && courses.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', background: 'white', borderRadius: '12px', border: '1px solid var(--udemy-border)' }}>
            <h3>No approved courses available right now.</h3>
          </div>
        )}

        <div className="course-grid">
          {courses.map((c) => (
            <div key={c.id} className="course-card" onClick={() => setSelectedCourse(c)}>
              <div className="course-thumb-wrap">
                <img
                  src={c.thumbnailUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80'}
                  alt={c.title}
                />
                <span className="thumb-category-badge">{c.category || 'General'}</span>
              </div>

              <div className="course-card-body">
                <h3 className="course-title">{c.title}</h3>
                <div className="course-instructor">Taught by {c.instructorUsername}</div>

                <div className="rating-row">
                  <span className="rating-num">{c.rating || 4.8}</span>
                  <span className="stars">★★★★★</span>
                  <span className="rating-count">({c.ratingCount || 1250})</span>
                </div>

                <div className="course-meta-pills">
                  <span className="meta-pill">{c.durationHours || 12.5} hrs</span>
                  <span className="meta-pill">{c.lessonCount} lessons</span>
                  <span className="meta-pill">{c.level || 'All Levels'}</span>
                </div>

                <div className="course-price-row">
                  <span className="current-price">${c.price || 19.99}</span>
                  <span className="original-price">${c.originalPrice || 89.99}</span>
                  <span className="discount-badge">82% OFF</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedCourse && (
          <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
        )}
      </main>
    </div>
  )
}
