import { useEffect, useState } from 'react'
import { adminApi } from '../api/resources'
import { extractErrorMessage } from '../api/client'
import StatusStamp from '../components/StatusStamp'
import Navbar from '../components/Navbar'

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actingId, setActingId] = useState(null)

  const load = async () => {
    setLoading(true)
    try {
      const { data } = await adminApi.allCourses()
      setCourses(data)
    } catch (err) {
      setError(extractErrorMessage(err, 'Could not load courses'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const setStatus = async (courseId, status) => {
    setActingId(courseId)
    setError('')
    try {
      const { data } = await adminApi.setCourseStatus(courseId, status)
      setCourses((prev) => prev.map((c) => (c.id === data.id ? data : c)))
    } catch (err) {
      setError(extractErrorMessage(err, 'Could not update course status'))
    } finally {
      setActingId(null)
    }
  }

  const pendingCount = courses.filter((c) => c.status === 'PENDING').length
  const approvedCount = courses.filter((c) => c.status === 'APPROVED').length
  const rejectedCount = courses.filter((c) => c.status === 'REJECTED').length

  return (
    <div className="app-shell">
      <Navbar />

      <div style={{ backgroundColor: 'var(--udemy-dark)', color: 'white', padding: '2rem 1.5rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <span className="hero-tag">ADMINISTRATION CONSOLE</span>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', marginTop: '0.4rem' }}>
            Course Approval & Moderation
          </h1>
          <p style={{ color: '#a1a5b0', fontSize: '0.9rem' }}>
            Review courses submitted by instructors before publishing them live to the Udemy marketplace.
          </p>
        </div>
      </div>

      <main className="section-container">
        {/* ADMIN KPI METRICS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
          <div style={{ background: 'white', border: '1px solid var(--udemy-border)', borderRadius: '10px', padding: '1.25rem' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--udemy-muted)', fontWeight: 600 }}>TOTAL SYSTEM COURSES</div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--udemy-dark)', marginTop: '0.25rem' }}>{courses.length}</div>
          </div>
          <div style={{ background: 'white', border: '1px solid var(--udemy-border)', borderRadius: '10px', padding: '1.25rem' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--udemy-muted)', fontWeight: 600 }}>PENDING REVIEW</div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#e59819', marginTop: '0.25rem' }}>{pendingCount}</div>
          </div>
          <div style={{ background: 'white', border: '1px solid var(--udemy-border)', borderRadius: '10px', padding: '1.25rem' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--udemy-muted)', fontWeight: 600 }}>APPROVED LIVE</div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#198754', marginTop: '0.25rem' }}>{approvedCount}</div>
          </div>
          <div style={{ background: 'white', border: '1px solid var(--udemy-border)', borderRadius: '10px', padding: '1.25rem' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--udemy-muted)', fontWeight: 600 }}>REJECTED</div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#d90429', marginTop: '0.25rem' }}>{rejectedCount}</div>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {loading && <p>Loading courses for moderation…</p>}

        {!loading && courses.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', background: 'white', borderRadius: '12px', border: '1px solid var(--udemy-border)' }}>
            <h3>No courses submitted yet.</h3>
          </div>
        )}

        {courses.length > 0 && (
          <div style={{ background: 'white', borderRadius: '12px', border: '1px solid var(--udemy-border)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead style={{ background: '#f7f9fa', borderBottom: '1px solid var(--udemy-border)', fontWeight: 700 }}>
                <tr>
                  <th style={{ padding: '1rem' }}>Course Title</th>
                  <th style={{ padding: '1rem' }}>Instructor</th>
                  <th style={{ padding: '1rem' }}>Category</th>
                  <th style={{ padding: '1rem' }}>Lessons</th>
                  <th style={{ padding: '1rem' }}>Status</th>
                  <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.id} style={{ borderBottom: '1px solid #f0f2f5' }}>
                    <td style={{ padding: '1rem', fontWeight: 700, color: 'var(--udemy-dark)' }}>{c.title}</td>
                    <td style={{ padding: '1rem', color: 'var(--udemy-muted)' }}>{c.instructorUsername}</td>
                    <td style={{ padding: '1rem' }}>
                      <span className="meta-pill">{c.category}</span>
                    </td>
                    <td style={{ padding: '1rem' }}>{c.lessonCount} lessons</td>
                    <td style={{ padding: '1rem' }}><StatusStamp status={c.status} /></td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                        {c.status !== 'APPROVED' && (
                          <button
                            className="btn btn-primary btn-sm"
                            disabled={actingId === c.id}
                            onClick={() => setStatus(c.id, 'APPROVED')}
                          >
                            Approve
                          </button>
                        )}
                        {c.status !== 'REJECTED' && (
                          <button
                            className="btn btn-outline btn-sm"
                            style={{ color: '#d90429', borderColor: '#d90429' }}
                            disabled={actingId === c.id}
                            onClick={() => setStatus(c.id, 'REJECTED')}
                          >
                            Reject
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  )
}
