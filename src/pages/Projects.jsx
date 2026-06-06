import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../api/api'
import '../styles/projects.css'

export default function Projects() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(null)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState(null)
  const [githubLink, setGithubLink] = useState('')
  const [liveLink, setLiveLink] = useState('')

  useEffect(() => {
    fetchProjects()
  }, [])

  async function fetchProjects() {
    setLoading(true)
    setError(null)
    try {
      const res = await projects.list()
      setItems(res.data || [])
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    } finally {
      setLoading(false)
    }
  }

  function startCreate() {
    setEditing(null)
    setTitle('')
    setDescription('')
    setImage(null)
    setGithubLink('')
    setLiveLink('')
  }

  function startEdit(p) {
    setEditing(p._id)
    setTitle(p.title || '')
    setDescription(p.description || '')
    setImage(null)
    setGithubLink(p.githubLink || '')
    setLiveLink(p.liveLink || '')
  }

  async function submitForm(e) {
    e.preventDefault()
    const form = new FormData()
    form.append('title', title)
    form.append('description', description)
    form.append('githubLink', githubLink)
    form.append('liveLink', liveLink)
    if (image) form.append('image', image)

    try {
      if (editing) {
        const res = await projects.update(editing, form)
        setItems((s) => s.map((it) => (it._id === editing ? res.data : it)))
      } else {
        const res = await projects.create(form)
        setItems((s) => [res.data, ...s])
      }
      startCreate()
    } catch (err) {
      alert(err.response?.data?.message || err.message)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this project?')) return
    try {
      await projects.remove(id)
      setItems((s) => s.filter((p) => p._id !== id))
    } catch (err) {
      alert(err.response?.data?.message || err.message)
    }
  }

  return (
    <div className="projects-page">
      <div className="projects-header">
        <div>
          <h2>Projects</h2>
          <p>Manage your projects with quick edits, image uploads, and fast updates.</p>
        </div>
        <div className="projects-actions">
          <button className="btn-secondary" onClick={startCreate}>New Project</button>
          <button className="btn-primary" onClick={fetchProjects}>Refresh</button>
        </div>
      </div>

      <motion.div className="project-card form-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="project-card-header">
          <div>
            <h3>{editing ? 'Edit Project' : 'Create Project'}</h3>
            <span>{editing ? 'Update existing project details' : 'Add a new project to your list'}</span>
          </div>
        </div>

        <form className="project-form" onSubmit={submitForm}>
          <div className="field-grid">
            <div className="field-item">
              <label>Title</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Project title" required />
            </div>
            <div className="field-item">
              <label>Description</label>
              <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short summary" required />
            </div>
            <div className="field-item">
              <label>Image</label>
              <input type="file" onChange={(e) => setImage(e.target.files[0])} />
            </div>
            <div className="field-item">
              <label>GitHub Link *</label>
              <input value={githubLink} onChange={(e) => setGithubLink(e.target.value)} placeholder="https://github.com/..." required />
            </div>
            <div className="field-item">
              <label>Live Link *</label>
              <input value={liveLink} onChange={(e) => setLiveLink(e.target.value)} placeholder="https://yourproject.com" required />
            </div>
          </div>
          <button className="btn-submit">{editing ? 'Save Project' : 'Create Project'}</button>
        </form>
      </motion.div>

      {error && <div className="projects-error">{error}</div>}
      {loading ? (
        <div className="projects-empty">Loading projects...</div>
      ) : items.length === 0 ? (
        <div className="projects-empty">No projects found. Create one to get started.</div>
      ) : (
        <div className="projects-grid">
          {items.map((p) => (
            <motion.div key={p._id} className="project-item" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
              <div className="project-item-top">
                <div>
                  <h4>{p.title}</h4>
                  <p>{p.description}</p>
                </div>
                <div className="project-badge">Project</div>
              </div>

              {p.image && (
                <div className="project-image-wrap">
                  <img src={p.image} alt={p.title} className="project-image" />
                </div>
              )}

              <div className="project-links">
                {p.githubLink && (
                  <a href={p.githubLink} target="_blank" rel="noopener noreferrer" className="link-btn github">
                    GitHub
                  </a>
                )}
                {p.liveLink && (
                  <a href={p.liveLink} target="_blank" rel="noopener noreferrer" className="link-btn live">
                    Live Demo
                  </a>
                )}
              </div>

              <div className="project-item-footer">
                <button className="btn-link" onClick={() => startEdit(p)}>Edit</button>
                <button className="btn-delete" onClick={() => handleDelete(p._id)}>Delete</button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
