import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { instructorApi } from '../api/resources'
import { extractErrorMessage } from '../api/client'
import StatusStamp from '../components/StatusStamp'
import Navbar from '../components/Navbar'

export default function AddLessonForm() {
  const { courseId } = useParams()

  const [course, setCourse] = useState(null)
  const [lessons, setLessons] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [form, setForm] = useState({ title: '', content: '', orderNumber: 1 })
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const [coursesRes, lessonsRes] = await Promise.all([
        instructorApi.myCourses(),
        instructorApi.lessonsForCourse(courseId)
      ])
      const found = coursesRes.data.find((c) => String(c.id) === String(courseId))
      setCourse(found || null)
      setLessons(lessonsRes.data)
      setForm((f) => ({ ...f, orderNumber: lessonsRes.data.length + 1 }))
    } catch (err) {
      setError(extractErrorMessage(err, 'Could not load this course'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId])

  const update = (field) => (e) =>
    setForm({ ...form, [field]: field === 'orderNumber' ? Number(e.target.value) : e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    setSubmitting(true)
    try {
      const { data } = await instructorApi.addLesson(courseId, form)
      setLessons((prev) => [...prev, data].sort((a, b) => a.orderNumber - b.orderNumber))
      setForm({ title: '', content: '', orderNumber: lessons.length + 2 })
    } catch (err) {
      setFormError(extractErrorMessage(err, 'Could not add this lesson'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="app-shell">
      <Navbar />

      <div style={{ backgroundColor: 'var(--udemy-dark)', color: 'white', padding: '2rem 1.5rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <Link to="/instructor/courses" style={{ color: 'var(--udemy-purple-light)', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 600 }}>
              ← Back to My Instructor Courses
            </Link>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', marginTop: '0.5rem' }}>
              {course ? course.title : 'Course Manager'}
            </h1>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '0.5rem' }}>
              <span className="hero-tag" style={{ margin: 0 }}>{course?.category}</span>
              {course && <StatusStamp status={course.status} />}
            </div>
          </div>
        </div>
      </div>

      <main className="section-container" style={{ maxWidth: 1000 }}>
        {error && <div className="alert alert-error">{error}</div>}
        {loading && <p>Loading course details…</p>}

        {!loading && course && (
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2rem' }}>
            {/* LESSONS LIST */}
            <div>
              <div style={{ background: 'white', border: '1px solid var(--udemy-border)', borderRadius: '12px', padding: '1.5rem', marginBottom: '1.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', marginBottom: '1rem' }}>
                  Course Syllabus ({lessons.length} Lessons)
                </h3>

                {lessons.length === 0 ? (
                  <p style={{ color: 'var(--udemy-muted)' }}>No lessons added yet — create your first lesson using the form on the right.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {lessons.map((lesson) => (
                      <div
                        key={lesson.id}
                        style={{
                          padding: '1rem',
                          border: '1px solid var(--udemy-border)',
                          borderRadius: '8px',
                          background: '#f7f9fa',
                          display: 'flex',
                          gap: '1rem'
                        }}
                      >
                        <div
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            background: 'var(--udemy-purple)',
                            color: 'white',
                            fontWeight: 800,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.85rem'
                          }}
                        >
                          {lesson.orderNumber}
                        </div>
                        <div style={{ flex: 1 }}>
                          <strong style={{ fontSize: '0.95rem', color: 'var(--udemy-dark)' }}>{lesson.title}</strong>
                          <p style={{ margin: '0.35rem 0 0', color: 'var(--udemy-muted)', fontSize: '0.85rem' }}>
                            {lesson.content}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* ADD LESSON FORM */}
            <div>
              <div style={{ background: 'white', border: '1px solid var(--udemy-border)', borderRadius: '12px', padding: '1.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', marginBottom: '1rem' }}>
                  + Add New Lesson
                </h3>

                {formError && <div className="alert alert-error">{formError}</div>}

                <form onSubmit={handleSubmit}>
                  <div className="field">
                    <label htmlFor="lesson-title">Lesson Title</label>
                    <input
                      id="lesson-title"
                      placeholder="e.g. 01. Setting up your React dev environment"
                      value={form.title}
                      onChange={update('title')}
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="lesson-order">Order Number</label>
                    <input
                      id="lesson-order"
                      type="number"
                      min={1}
                      value={form.orderNumber}
                      onChange={update('orderNumber')}
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="lesson-content">Lesson Text Content / Transcript</label>
                    <textarea
                      id="lesson-content"
                      rows={5}
                      placeholder="Enter full lesson guide, instructions, code snippets, or video description..."
                      value={form.content}
                      onChange={update('content')}
                      required
                    />
                  </div>

                  <button className="btn btn-primary btn-full" type="submit" disabled={submitting}>
                    {submitting ? 'Saving Lesson…' : 'Add Lesson to Course'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
