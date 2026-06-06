import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { skills } from '../api/api'
import '../styles/profile.css'

export default function Profile() {
  const [user] = useState(JSON.parse(localStorage.getItem('user') || 'null'))
  const [mySkills, setMySkills] = useState([])
  const [allSkills, setAllSkills] = useState([])
  const [selectedSkill, setSelectedSkill] = useState('')
  const [level, setLevel] = useState('')
  const [newSkillName, setNewSkillName] = useState('')
  const [newSkillLevel, setNewSkillLevel] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadProfile()
  }, [])

  async function loadProfile() {
    setLoading(true)
    setError(null)
    try {
      const [myRes, allRes] = await Promise.all([skills.my(), skills.list()])
      setMySkills(myRes.data || [])
      setAllSkills(allRes.data || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load skills')
    } finally {
      setLoading(false)
    }
  }

  async function createSkill(e) {
    e.preventDefault()
    const skillName = selectedSkill || newSkillName.trim()
    const skillLevel = selectedSkill ? level.trim() : newSkillLevel.trim()
    if (!skillName || !skillLevel) return

    try {
      const res = await skills.create({ name: skillName, level: skillLevel })
      setMySkills((prev) => [...prev, res.data])
      setSelectedSkill('')
      setLevel('')
      setNewSkillName('')
      setNewSkillLevel('')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to create skill')
    }
  }

  return (
    <div className="profile-page">
      <motion.div
        className="profile-intro"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div>
          <h2>My Profile</h2>
          <p>Manage your profile information and skill set from one place.</p>
        </div>
      </motion.div>

      <div className="profile-grid">
        <motion.section
          className="profile-card"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
        >
          <h3>Account details</h3>
          {user ? (
            <div className="profile-info">
              <div>
                <span>Username</span>
                <strong>{user.username}</strong>
              </div>
              <div>
                <span>Email</span>
                <strong>{user.email}</strong>
              </div>
            </div>
          ) : (
            <div className="profile-alert">Not logged in</div>
          )}
        </motion.section>

        <motion.section
          className="profile-card"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
        >
          <h3>Skills</h3>
          <div className="skills-summary">
            {loading ? (
              <div className="skills-empty">Loading skills…</div>
            ) : mySkills.length === 0 ? (
              <div className="skills-empty">No skills added yet.</div>
            ) : (
              <div className="skills-list">
                {mySkills.map((skill) => (
                  <div key={skill._id} className="skill-pill">
                    <span>{skill.name}</span>
                    <strong>{skill.level}</strong>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.section>
      </div>

      <motion.section
        className="profile-card skill-action-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.2 }}
      >
        <div className="skill-action-header">
          <div>
            <h3>Add or create a skill</h3>
            <p>Select an existing skill from the list or create a brand new one.</p>
          </div>
        </div>

        {error && <div className="profile-error">{error}</div>}

        <form className="skill-form" onSubmit={createSkill}>
          <div className="skill-field">
            <label>Choose existing skill</label>
            <select
              value={selectedSkill}
              onChange={(e) => {
                setSelectedSkill(e.target.value)
                setNewSkillName('')
              }}
            >
              <option value="">Select a skill</option>
              {allSkills.map((skill) => (
                <option key={skill._id} value={skill.name}>{skill.name}</option>
              ))}
            </select>
          </div>

          <div className="skill-field">
            <label>Or enter a new skill</label>
            <input
              type="text"
              value={newSkillName}
              onChange={(e) => {
                setNewSkillName(e.target.value)
                setSelectedSkill('')
              }}
              placeholder="e.g. Node.js"
            />
          </div>

          <div className="skill-field">
            <label>Skill level</label>
            <input
              type="text"
              value={selectedSkill ? level : newSkillLevel}
              onChange={(e) => {
                if (selectedSkill) setLevel(e.target.value)
                else setNewSkillLevel(e.target.value)
              }}
              placeholder="e.g. 4"
            />
          </div>

          <button type="submit" className="btn-save">
            Add skill
          </button>
        </form>

        <div className="skill-legend">
          <strong>Available skills</strong>
          <div className="skill-legend-list">
            {allSkills.slice(0, 10).map((skill) => (
              <span key={skill._id} className="skill-legend-pill">{skill.name}</span>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  )
}
