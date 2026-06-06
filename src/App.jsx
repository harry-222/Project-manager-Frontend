import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Projects from './pages/Projects'
import Profile from './pages/Profile'
import Chatroom from './pages/Chatroom'
import Layout from './components/Layout'
import './App.css'

export default function App() {
  const isAuthenticated = !!localStorage.getItem('token')

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/"
        element={isAuthenticated ? <Layout /> : <Navigate to="/login" replace />}
      >
        <Route index element={<Navigate to="/projects" replace />} />
        <Route path="projects" element={<Projects />} />
        <Route path="profile" element={<Profile />} />
        <Route path="chat" element={<Chatroom />} />
      </Route>
      <Route path="*" element={<Navigate to={isAuthenticated ? '/projects' : '/login'} replace />} />
    </Routes>
  )
}
