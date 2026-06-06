import React, { useEffect, useState } from 'react'
import { projects } from '../api/api'

export default function Projects() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [editing, setEditing] = useState(null)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState(null)

  useEffect(() => {
    fetchProjects()
  }, [])

  async function fetchProjects() {
    setLoading(true)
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
  }

  function startEdit(p) {
    setEditing(p._id)
    setTitle(p.title || '')
    setDescription(p.description || '')
    setImage(null)
  }

  async function submitForm(e) {
    e.preventDefault()
    try {
      const form = new FormData()
      form.append('title', title)
      form.append('description', description)
      if (image) form.append('image', image)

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
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Projects</h3>
        <div>
          <button className="btn btn-sm btn-outline-secondary me-2" onClick={startCreate}>New</button>
          <button className="btn btn-sm btn-danger" onClick={fetchProjects}>Refresh</button>
        </div>
      </div>

      <div className="card mb-3 p-3">
        <form onSubmit={submitForm} className="row g-2 align-items-end">
          <div className="col-md-4">
            <label className="form-label">Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="form-control" />
          </div>
          <div className="col-md-5">
            <label className="form-label">Description</label>
            <input value={description} onChange={(e) => setDescription(e.target.value)} className="form-control" />
          </div>
          <div className="col-md-2">
            <label className="form-label">Image</label>
            <input type="file" onChange={(e) => setImage(e.target.files[0])} className="form-control" />
          </div>
          <div className="col-md-1">
            <button className="btn btn-danger">{editing ? 'Save' : 'Create'}</button>
          </div>
        </form>
      </div>

      {loading && <div>Loading...</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="list-group">
        {items.map((p) => (
          <div key={p._id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <h5 className="mb-1">{p.title}</h5>
              <p className="mb-0 text-muted">{p.description}</p>
            </div>
            <div>
              <button className="btn btn-sm btn-outline-primary me-2" onClick={() => startEdit(p)}>Edit</button>
              <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
