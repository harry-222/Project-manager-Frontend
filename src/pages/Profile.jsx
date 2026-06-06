import React, { useEffect, useState } from 'react'
import { skills } from '../api/api'

export default function Profile() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'))
  const [mySkills, setMySkills] = useState([])
  const [allSkills, setAllSkills] = useState([])
  const [selectedSkill, setSelectedSkill] = useState('')
  const [level, setLevel] = useState('')

  useEffect(() => {
    fetchSkills()
    fetchAllSkills()
  }, [])

  async function fetchSkills() {
    try {
      const res = await skills.my()
      setMySkills(res.data || [])
    } catch (err) {
      console.error(err)
    }
  }

  async function fetchAllSkills() {
    try {
      const res = await skills.list()
      setAllSkills(res.data || [])
    } catch (err) {
      console.error(err)
    }
  }

  async function addSkill(e) {
    e.preventDefault()
    if (!selectedSkill || !level) return
    try {
      const res = await skills.create({ name: selectedSkill, level })
      setMySkills((s) => [...s, res.data])
      setSelectedSkill('')
      setLevel('')
    } catch (err) {
      alert(err.response?.data?.message || err.message)
    }
  }

  return (
    <div>
      <h3>My Profile</h3>
      {user ? (
        <div className="card p-3 mb-3">
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      ) : (
        <div className="alert alert-warning">Not logged in</div>
      )}

      <div className="card p-3 mb-3">
        <h5>Skills</h5>
        <ul className="list-group mb-3">
          {mySkills.map((s) => (
            <li key={s._id} className="list-group-item d-flex justify-content-between align-items-center">
              <span>{s.name}</span>
              <span className="badge bg-secondary">{s.level}</span>
            </li>
          ))}
          {mySkills.length === 0 && <li className="list-group-item text-muted">No skills added</li>}
        </ul>

        <form className="row g-2" onSubmit={addSkill}>
          <div className="col-md-6">
            <select value={selectedSkill} onChange={(e) => setSelectedSkill(e.target.value)} className="form-select">
              <option value="">Choose skill</option>
              {allSkills.map((s) => <option key={s._id} value={s.name}>{s.name}</option>)}
            </select>
          </div>
          <div className="col-md-3">
            <input value={level} onChange={(e) => setLevel(e.target.value)} placeholder="Level (e.g. 3)" className="form-control" />
          </div>
          <div className="col-md-3">
            <button className="btn btn-danger w-100">Add Skill</button>
          </div>
        </form>
      </div>
    </div>
  )
}
