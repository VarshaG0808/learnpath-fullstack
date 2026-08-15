import { useState, useEffect } from 'react'
import { publicApi, studentApi } from '../api/resources'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function CourseModal({ course, onClose }) {
  const { user, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [lessons, setLessons] = useState([])
  const [loading, setLoading] = useState(true)
  const [enrolling, setEnrolling] = useState(false)
  const [enrollMsg, setEnrollMsg] = useState('')

  useEffect(() => {
    if (course) {
      publicApi
        .getLessonsPreview(course.id)
        .then((res) => setLessons(res.data))
        .catch(() => setLessons([]))
        .finally(() => setLoading(false))
    }
  }, [course])

  if (!course) return null

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    if (user.role !== 'STUDENT') {
      setEnrollMsg('Please log in as a Student to enroll in courses.')
      return
    }

    setEnrolling(true)
    setEnrollMsg('')
    try {
      await studentApi.enroll(course.id)
      setEnrollMsg('Successfully enrolled! Redirecting to My Learning...')
      setTimeout(() => {
        onClose()
        navigate('/my-learning')
      }, 1200)
    } catch (err) {
      setEnrollMsg(err.response?.data?.message || 'Already enrolled or error occurred.')
    } finally {
      setEnrolling(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>✕</button>

        <div className="modal-header-hero">
          <span className="hero-tag">{course.category || 'General'}</span>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.5rem' }}>{course.title}</h2>
          <p style={{ color: '#c0c4cc', fontSize: '0.95rem', marginBottom: '1rem' }}>{course.description}</p>

          <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.85rem', color: '#e59819' }}>
            <span>★ {course.rating || 4.8} ({course.ratingCount || 1250} ratings)</span>
            <span style={{ color: 'white' }}>👨‍🏫 Created by <strong>{course.instructorUsername}</strong></span>
            <span style={{ color: 'white' }}>⏱️ {course.durationHours || 12.5} total hours • {course.level || 'All Levels'}</span>
          </div>
        </div>

        <div className="modal-body">
          {enrollMsg && (
            <div className={`alert ${enrollMsg.includes('Success') ? 'alert-success' : 'alert-error'}`}>
              {enrollMsg}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2rem' }}>
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', marginBottom: '1rem' }}>
                Course Content ({lessons.length} lessons)
              </h3>

              {loading ? (
                <p>Loading course syllabus...</p>
              ) : lessons.length === 0 ? (
                <p style={{ color: 'var(--udemy-muted)' }}>No lessons added yet for this course.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {lessons.map((item, idx) => (
                    <div
                      key={item.id}
                      style={{
                        padding: '0.75rem 1rem',
                        border: '1px solid var(--udemy-border)',
                        borderRadius: '6px',
                        background: '#f7f9fa'
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                        Lesson {idx + 1}: {item.title}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--udemy-muted)', marginTop: '0.25rem' }}>
                        {item.content.substring(0, 100)}...
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div
              style={{
                background: 'white',
                border: '1px solid var(--udemy-border)',
                borderRadius: '8px',
                padding: '1.5rem',
                boxShadow: 'var(--udemy-shadow-sm)',
                height: 'fit-content'
              }}
            >
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--udemy-dark)', marginBottom: '0.25rem' }}>
                ${course.price || 19.99}
                <span style={{ fontSize: '1rem', textDecoration: 'line-through', color: 'var(--udemy-muted)', marginLeft: '0.5rem' }}>
                  ${course.originalPrice || 89.99}
                </span>
              </div>
              <div style={{ fontSize: '0.8rem', color: '#198754', fontWeight: 700, marginBottom: '1.25rem' }}>
                82% OFF • 2 days left at this price!
              </div>

              <button className="btn btn-primary btn-full" onClick={handleEnroll} disabled={enrolling}>
                {enrolling ? 'Enrolling...' : 'Enroll Now'}
              </button>

              <ul style={{ listStyle: 'none', marginTop: '1.25rem', fontSize: '0.8rem', color: 'var(--udemy-muted)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li>✔ Full lifetime access</li>
                <li>✔ Access on mobile & desktop</li>
                <li>✔ Certificate of completion</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
