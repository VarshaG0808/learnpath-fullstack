import { useState, useEffect } from 'react'
import { studentApi } from '../api/resources'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'

export default function EnrollmentPage() {
  const [enrollments, setEnrollments] = useState([])
  const [activeEnrollment, setActiveEnrollment] = useState(null)
  const [lessons, setLessons] = useState([])
  const [activeLessonIndex, setActiveLessonIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    studentApi
      .myEnrollments()
      .then((res) => {
        setEnrollments(res.data)
        if (res.data.length > 0) {
          selectEnrollment(res.data[0])
        }
      })
      .catch((err) => setError(err.response?.data?.message || 'Failed to load enrollments.'))
      .finally(() => setLoading(false))
  }, [])

  const selectEnrollment = (enr) => {
    setActiveEnrollment(enr)
    setActiveLessonIndex(0)
    studentApi
      .lessonsForCourse(enr.courseId)
      .then((res) => setLessons(res.data))
      .catch(() => setLessons([]))
  }

  const markProgress = async (status) => {
    if (!activeEnrollment) return
    try {
      const res = await studentApi.updateProgress(activeEnrollment.id, status)
      setActiveEnrollment((prev) => ({ ...prev, status: res.data.status }))
      setEnrollments((prev) =>
        prev.map((item) => (item.id === activeEnrollment.id ? { ...item, status: res.data.status } : item))
      )
    } catch (err) {
      console.error(err)
    }
  }

  const currentLesson = lessons[activeLessonIndex]

  return (
    <div className="app-shell">
      <Navbar />

      <div style={{ backgroundColor: 'var(--udemy-dark)', color: 'white', padding: '1.5rem 2rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800 }}>My Learning Studio</h1>
            <p style={{ color: '#a1a5b0', fontSize: '0.9rem' }}>Access your enrolled courses, track progress, and complete lessons</p>
          </div>
          <Link to="/courses" className="btn btn-primary btn-sm">
            + Browse More Courses
          </Link>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <h3>Loading your learning studio...</h3>
        </div>
      ) : error ? (
        <div className="section-container">
          <div className="alert alert-error">{error}</div>
        </div>
      ) : enrollments.length === 0 ? (
        <div className="section-container" style={{ textAlign: 'center', padding: '4rem', background: 'white', borderRadius: '12px' }}>
          <h2>You haven't enrolled in any courses yet</h2>
          <p style={{ color: 'var(--udemy-muted)', margin: '0.75rem 0 1.5rem 0' }}>Explore our catalog of 220,000+ courses and start learning today!</p>
          <Link to="/" className="btn btn-primary">
            Explore Course Catalog
          </Link>
        </div>
      ) : (
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '1.5rem', width: '100%' }}>
          {/* ENROLLED COURSES TABS */}
          <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
            {enrollments.map((enr) => (
              <div
                key={enr.id}
                onClick={() => selectEnrollment(enr)}
                style={{
                  background: activeEnrollment?.id === enr.id ? 'var(--udemy-purple-light)' : 'white',
                  border: activeEnrollment?.id === enr.id ? '2px solid var(--udemy-purple)' : '1px solid var(--udemy-border)',
                  borderRadius: '8px',
                  padding: '1rem 1.25rem',
                  minWidth: '260px',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--udemy-dark)', marginBottom: '0.35rem' }}>
                  {enr.courseTitle}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--udemy-muted)' }}>
                  <span>Status: <strong style={{ color: enr.status === 'COMPLETED' ? '#198754' : 'var(--udemy-purple)' }}>{enr.status}</strong></span>
                </div>
              </div>
            ))}
          </div>

          {/* UDEMY COURSE PLAYER LAYOUT */}
          {activeEnrollment && (
            <div className="course-player-container" style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--udemy-border)' }}>
              {/* LEFT MAIN STAGE */}
              <div className="player-main">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--udemy-purple-light)', fontWeight: 700 }}>
                      LESSON {activeLessonIndex + 1} OF {lessons.length}
                    </span>
                    <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', color: 'white', marginTop: '0.2rem' }}>
                      {currentLesson ? currentLesson.title : 'Course Overview'}
                    </h2>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button
                      className="btn btn-outline btn-sm"
                      style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}
                      onClick={() => markProgress('IN_PROGRESS')}
                    >
                      In Progress
                    </button>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => markProgress('COMPLETED')}
                    >
                      ✓ Mark Completed
                    </button>
                  </div>
                </div>

                {/* VIDEO / CONTENT PLAYER DISPLAY */}
                <div
                  style={{
                    background: '#1c1d1f',
                    borderRadius: '8px',
                    padding: '2rem',
                    minHeight: '350px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  {currentLesson ? (
                    <div>
                      <div
                        style={{
                          background: 'rgba(164, 53, 240, 0.15)',
                          border: '1px solid var(--udemy-purple)',
                          padding: '0.75rem 1rem',
                          borderRadius: '6px',
                          color: 'var(--udemy-purple-light)',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          marginBottom: '1.5rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem'
                        }}
                      >
                        🎥 Interactive Video & Reading Module • {activeEnrollment.courseTitle}
                      </div>

                      <div style={{ fontSize: '1.05rem', lineHeight: 1.7, color: '#e0e0e0', whiteSpace: 'pre-line' }}>
                        {currentLesson.content}
                      </div>
                    </div>
                  ) : (
                    <div style={{ textAlign: 'center', margin: 'auto' }}>
                      <h3>No lesson selected</h3>
                    </div>
                  )}

                  {/* NAVIGATION CONTROL BAR */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                    <button
                      className="btn btn-outline btn-sm"
                      style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}
                      disabled={activeLessonIndex === 0}
                      onClick={() => setActiveLessonIndex((prev) => Math.max(0, prev - 1))}
                    >
                      ← Previous Lesson
                    </button>

                    <button
                      className="btn btn-primary btn-sm"
                      disabled={activeLessonIndex >= lessons.length - 1}
                      onClick={() => setActiveLessonIndex((prev) => Math.min(lessons.length - 1, prev + 1))}
                    >
                      Next Lesson →
                    </button>
                  </div>
                </div>
              </div>

              {/* RIGHT PLAYLIST SIDEBAR */}
              <div className="player-sidebar">
                <div className="playlist-header">
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', marginBottom: '0.25rem' }}>
                    Course Curriculum
                  </h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--udemy-muted)' }}>
                    {lessons.length} lessons • Progress: <strong>{activeEnrollment.status}</strong>
                  </div>
                </div>

                <div>
                  {lessons.map((les, idx) => (
                    <div
                      key={les.id}
                      className={`playlist-item ${activeLessonIndex === idx ? 'active' : ''}`}
                      onClick={() => setActiveLessonIndex(idx)}
                    >
                      <div style={{ fontWeight: 800, fontSize: '0.85rem', color: activeLessonIndex === idx ? 'var(--udemy-purple)' : 'var(--udemy-muted)' }}>
                        0{idx + 1}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--udemy-dark)' }}>
                          {les.title}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--udemy-muted)', marginTop: '0.15rem' }}>
                          Video • 12 mins
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
