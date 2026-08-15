import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar({ onSearch }) {
  const { user, logout, login } = useAuth()
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (onSearch) {
      onSearch(searchTerm)
    } else {
      navigate(`/?search=${encodeURIComponent(searchTerm)}`)
    }
  }

  const quickDemoLogin = async (username, password) => {
    const res = await login(username, password)
    if (res.success) {
      navigate('/')
    }
  }

  return (
    <>
      {/* QUICK DEMO LOGIN STRIP */}
      <div className="demo-bar">
        <span>⚡ Quick 1-Click Demo Login:</span>
        <button className="demo-btn" onClick={() => quickDemoLogin('student1', 'password123')}>
          🎓 Student (student1)
        </button>
        <button className="demo-btn" onClick={() => quickDemoLogin('dr_angela', 'password123')}>
          👨‍🏫 Instructor (Dr. Angela)
        </button>
        <button className="demo-btn" onClick={() => quickDemoLogin('admin', 'admin123')}>
          🛡️ Admin (admin)
        </button>
      </div>

      <header className="udemy-nav">
        <div className="udemy-nav-container">
          <Link to="/" className="udemy-logo">
            <span>Learn</span><span className="brand-udemy">Path</span>
            <span className="badge-beta">UDEMY EDITION</span>
          </Link>

          <div className="nav-categories-dropdown">
            Categories ▾
          </div>

          <form className="nav-search-bar" onSubmit={handleSearchSubmit}>
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search for anything (React, Python, Figma, AWS...)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </form>

          <div className="nav-actions">
            {user ? (
              <>
                {user.role === 'STUDENT' && (
                  <>
                    <Link to="/courses" className="nav-link">Catalog</Link>
                    <Link to="/my-learning" className="nav-link">My Learning</Link>
                  </>
                )}
                {user.role === 'INSTRUCTOR' && (
                  <>
                    <Link to="/instructor/courses" className="nav-link">My Instructor Courses</Link>
                    <Link to="/instructor/new-course" className="btn btn-nav-solid">+ Create Course</Link>
                  </>
                )}
                {user.role === 'ADMIN' && (
                  <Link to="/admin/courses" className="nav-link">Admin Dashboard</Link>
                )}

                <div className="user-chip">
                  <div className="user-avatar">{user.username.charAt(0).toUpperCase()}</div>
                  <span>{user.username}</span>
                  <span className={`role-badge ${user.role}`}>{user.role}</span>
                </div>

                <button onClick={logout} className="btn-nav-outline">
                  Log Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-nav-outline">Log in</Link>
                <Link to="/register" className="btn-nav-solid">Sign up</Link>
              </>
            )}
          </div>
        </div>
      </header>
    </>
  )
}
