import { useState, useEffect } from 'react'
import { publicApi } from '../api/resources'
import Navbar from '../components/Navbar'
import CourseModal from '../components/CourseModal'
import { useSearchParams } from 'react-router-dom'

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialSearch = searchParams.get('search') || ''

  const [courses, setCourses] = useState([])
  const [categories, setCategories] = useState([])
  const [instructors, setInstructors] = useState([])
  const [selectedCat, setSelectedCat] = useState('All')
  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [loading, setLoading] = useState(true)
  const [selectedCourse, setSelectedCourse] = useState(null)

  useEffect(() => {
    fetchData()
  }, [selectedCat, searchQuery])

  useEffect(() => {
    publicApi.getCategories().then((res) => setCategories(res.data)).catch(() => {})
    publicApi.getInstructors().then((res) => setInstructors(res.data)).catch(() => {})
  }, [])

  const fetchData = () => {
    setLoading(true)
    publicApi
      .getCourses(searchQuery, selectedCat === 'All' ? '' : selectedCat)
      .then((res) => setCourses(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
  }

  const handleHeroSearch = (query) => {
    setSearchQuery(query)
    setSearchParams(query ? { search: query } : {})
  }

  return (
    <div className="app-shell">
      <Navbar onSearch={handleHeroSearch} />

      {/* HERO BILLBOARD */}
      <section className="udemy-hero">
        <div className="udemy-hero-inner">
          <div>
            <span className="hero-tag">🚀 LEADING ONLINE LEARNING MARKETPLACE</span>
            <h1 className="hero-title">
              Learning that gets you. <span>Skills for your future.</span>
            </h1>
            <p className="hero-subtitle">
              Explore thousands of real-world video courses taught by industry elite instructors in Web Dev, Data Science, AI, Design, and Cloud.
            </p>

            <form
              className="hero-search-box"
              onSubmit={(e) => {
                e.preventDefault()
                handleHeroSearch(searchQuery)
              }}
            >
              <input
                type="text"
                placeholder="What do you want to learn today?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit">Explore</button>
            </form>

            <div className="hero-stats">
              <div className="hero-stat-item">
                <h3>220,000+</h3>
                <p>Online Courses</p>
              </div>
              <div className="hero-stat-item">
                <h3>75,000+</h3>
                <p>Expert Tutors</p>
              </div>
              <div className="hero-stat-item">
                <h3>4.8 ★</h3>
                <p>Average Rating</p>
              </div>
            </div>
          </div>

          <div className="hero-graphic-card">
            <div className="graphic-featured-badge">🔥 TOP FEATURED COURSE</div>
            <div className="graphic-featured-title">
              The Complete 2026 Web Development Bootcamp
            </div>
            <div className="graphic-author">by Dr. Angela Yu • 65.5 Total Hours</div>

            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <span className="graphic-pill">★ 4.9 Rating</span>
              <span className="graphic-pill">12,450 Enrolled</span>
            </div>

            <button
              className="btn btn-primary btn-full"
              onClick={() => {
                if (courses.length > 0) setSelectedCourse(courses[0])
              }}
            >
              Preview Course & Syllabus
            </button>
          </div>
        </div>
      </section>

      {/* MAIN CATALOG SECTION */}
      <section className="section-container">
        <div className="section-header">
          <h2>A broad selection of courses</h2>
          <p>Choose from over 200,000 online video courses with new additions published every month</p>
        </div>

        {/* CATEGORY FILTER PILLS */}
        <div className="category-pills">
          <button
            className={`cat-pill ${selectedCat === 'All' ? 'active' : ''}`}
            onClick={() => setSelectedCat('All')}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              className={`cat-pill ${selectedCat === cat.name ? 'active' : ''}`}
              onClick={() => setSelectedCat(cat.name)}
            >
              {cat.name} ({cat.courseCount})
            </button>
          ))}
        </div>

        {/* COURSE CARDS GRID */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <h3>Loading Udemy Course Marketplace...</h3>
          </div>
        ) : courses.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', background: 'white', borderRadius: '12px' }}>
            <h3>No courses found for "{searchQuery}"</h3>
            <p style={{ color: 'var(--udemy-muted)' }}>Try resetting search filters or selecting another category.</p>
            <button
              className="btn btn-outline"
              style={{ marginTop: '1rem' }}
              onClick={() => {
                setSelectedCat('All')
                setSearchQuery('')
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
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
        )}
      </section>

      {/* FEATURED INSTRUCTORS SECTION */}
      <section className="section-container" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <h2>Learn from industry experts</h2>
          <p>World-class instructors who bring real-world experience to your learning journey</p>
        </div>

        <div className="instructors-grid">
          {instructors.map((inst) => (
            <div key={inst.id} className="instructor-card">
              <div className="instructor-avatar-lg">
                {inst.username.charAt(0).toUpperCase()}
              </div>
              <div className="instructor-name">{inst.username}</div>
              <div className="instructor-role">Lead Instructor • {inst.courseCount} Courses</div>
              <span className="graphic-pill" style={{ background: '#f7f9fa', color: 'var(--udemy-dark)' }}>
                ⭐ 4.9 Top Rated
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* COURSE PREVIEW MODAL */}
      {selectedCourse && (
        <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
      )}

      {/* FOOTER */}
      <footer className="udemy-footer">
        <div className="footer-container">
          <div className="footer-col">
            <h4>LearnPath Business</h4>
            <ul>
              <li><a href="#">Teach on LearnPath</a></li>
              <li><a href="#">Get the app</a></li>
              <li><a href="#">About us</a></li>
              <li><a href="#">Contact us</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Careers & Support</h4>
            <ul>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Help and Support</a></li>
              <li><a href="#">Affiliate</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Terms & Privacy</h4>
            <ul>
              <li><a href="#">Terms</a></li>
              <li><a href="#">Privacy policy</a></li>
              <li><a href="#">Cookie settings</a></li>
              <li><a href="#">Sitemap</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="udemy-logo" style={{ color: 'white' }}>
            <span>Learn</span><span className="brand-udemy">Path</span>
          </div>
          <div>© 2026 LearnPath, Inc. All rights reserved.</div>
        </div>
      </footer>
    </div>
  )
}
