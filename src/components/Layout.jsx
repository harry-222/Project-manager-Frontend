import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import '../index.css'

export default function Layout() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className="app-root">
      <header className="navbar bg-light p-3 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-3">
          <h4 className="mb-0">ProjectManager</h4>
          <nav>
            <Link to="/projects" className="btn btn-sm btn-outline-danger me-2">Projects</Link>
            <Link to="/profile" className="btn btn-sm btn-outline-danger me-2">Profile</Link>
            <Link to="/chat" className="btn btn-sm btn-outline-danger">Chat</Link>
          </nav>
        </div>

        <div className="d-flex align-items-center gap-3">
          {user ? (
            <>
              <span className="me-2">{user.username}</span>
              <button className="btn btn-sm btn-danger" onClick={logout}>Logout</button>
            </>
          ) : (
            <Link to="/login" className="btn btn-sm btn-primary">Login</Link>
          )}
        </div>
      </header>

      <main className="container py-4">
        <Outlet />
      </main>

      <footer className="text-center py-3">© ProjectManager</footer>
    </div>
  )
}
