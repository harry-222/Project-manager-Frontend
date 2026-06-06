import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import '../styles/layout.css'

export default function Layout() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className="layout-root">
      <header className="layout-header">
        <div className="layout-brand">
          <div className="brand-mark">PM</div>
          <div>
            <h1>ProjectManager</h1>
            <p>Manage your projects, skills and team chat.</p>
          </div>
        </div>

        <div className="layout-user-panel">
          {user ? (
            <>
              <div className="user-badge">{user.username}</div>
              <button className="btn-secondary" onClick={logout}>Logout</button>
            </>
          ) : (
            <Link to="/login" className="btn-primary">Login</Link>
          )}
        </div>
      </header>

      <nav className="layout-nav">
        <Link to="/projects" className="nav-link">Projects</Link>
        <Link to="/profile" className="nav-link">Profile</Link>
        <Link to="/chat" className="nav-link">Chatroom</Link>
      </nav>

      <main className="layout-content">
        <Outlet />
      </main>

      <footer className="layout-footer">
        <span>© ProjectManager</span>
      </footer>
    </div>
  )
}
