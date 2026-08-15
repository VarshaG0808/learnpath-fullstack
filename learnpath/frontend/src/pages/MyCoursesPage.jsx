import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { instructorApi } from '../api/resources'
import { extractErrorMessage } from '../api/client'
import StatusStamp from '../components/StatusStamp'
import Navbar from '../components/Navbar'

export default function MyCoursesPage() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    instructorApi
      .myCourses()
      .then(({ data }) => setCourses(data))
      .catch((err) => setError(extractErrorMessage(err, 'Could not load your courses')))
      .finally(() => setLoading(false))
  }, [])

  const totalLessons = courses.reduce((acc, c) => acc + (c.lessonCount || 0), 0)
  const approvedCount = courses.filter((c) => c.status === 'APPROVED').length

  return (
    <div className="app-shell">
      <Navbar />

      <div style={{ backgroundColor: 'var(--udemy-dark)', color: 'white', padding: '2rem 1.5rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span className="hero-tag">INSTRUCTOR DASHBOARD</span>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', marginTop: '0.4rem' }}>My Instructor Studio</h1>
            <p style={{ color: '#a1a5b0', fontSize: '0.9rem' }}>Manage your curriculum, check course review status, and build new courses.</p>
          </div>
          <Link to="/instructor/new-course" className="btn btn-primary">
            + Create New Course
          </Link>
        </div>
      </div>

      <main className="section-container">
        {/* KPI STAT CARDS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
          <div style={{ background: 'white', border: '1px solid var(--udemy-border)', borderRadius: '10px', padding: '1.25rem' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--udemy-muted)', fontWeight: 600 }}>TOTAL CREATED COURSES</div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--udemy-dark)', marginTop: '0.25rem' }}>{courses.length}</div>
          </div>
          <div style={{ background: 'white', border: '1px solid var(--udemy-border)', borderRadius: '10px', padding: '1.25rem' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--udemy-muted)', fontWeight: 600 }}>PUBLISHED / APPROVED</div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#198754', marginTop: '0.25rem' }}>{approvedCount}</div>
          </div>
          <div style={{ background: 'white', border: '1px solid var(--udemy-border)', borderRadius: '10px', padding: '1.25rem' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--udemy-muted)', fontWeight: 600 }}>TOTAL CURRICULUM LESSONS</div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--udemy-purple)', marginTop: '0.25rem' }}>{totalLessons}</div>
          </div>
        </div>

        <div className="section-header">
          <h2>Your Courses List</h2>
          <p>Click on any course to manage its lessons and view student feedback.</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {loading && <p>Loading your courses…</p>}

        {!loading && courses.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', background: 'white', borderRadius: '12px', border: '1px solid var(--udemy-border)' }}>
            <h3>You haven't created a course yet.</h3>
            <p style={{ color: 'var(--udemy-muted)', margin: '0.75rem 0 1.5rem 0' }}>Share your expertise with millions of students around the world!</p>
            <Link className="btn btn-primary" to="/instructor/new-course">
              + Create Your First Course
            </Link>
          </div>
        )}

        <div className="course-grid">
          {courses.map((course) => (
            <Link
              to={`/instructor/courses/${course.id}`}
              key={course.id}
              className="course-card"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="course-thumb-wrap">
                <img
                  src={course.thumbnailUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80'}
                  alt={course.title}
                />
                <span className="thumb-category-badge">{course.category}</span>
              </div>

              <div className="course-card-body">
                <h3 className="course-title">{course.title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--udemy-muted)', margin: '0.5rem 0' }}>{course.description}</p>

                <div className="course-price-row">
                  <StatusStamp status={course.status} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--udemy-muted)', marginLeft: 'auto' }}>
                    📖 {course.lessonCount} lesson{course.lessonCount === 1 ? '' : 's'}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}
