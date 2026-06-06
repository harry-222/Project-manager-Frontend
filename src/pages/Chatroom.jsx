import React, { useEffect, useState } from 'react'
import { messages } from '../api/api'

export default function Chatroom() {
  const [msgs, setMsgs] = useState([])
  const [text, setText] = useState('')

  useEffect(() => {
    fetchMessages()
    const iv = setInterval(fetchMessages, 3000)
    return () => clearInterval(iv)
  }, [])

  async function fetchMessages() {
    try {
      const res = await messages.list()
      setMsgs(res.data || [])
    } catch (err) {
      console.error(err)
    }
  }

  async function sendMessage(e) {
    e.preventDefault()
    if (!text) return
    try {
      const res = await messages.create({ text })
      setText('')
      setMsgs((s) => [...s, res.data])
    } catch (err) {
      alert(err.response?.data?.message || err.message)
    }
  }

  return (
    <div>
      <h3>Global Chat</h3>
      <div className="card p-3 mb-3" style={{ maxHeight: '50vh', overflowY: 'auto' }}>
        {msgs.map((m) => (
          <div key={m._id} className="mb-2">
            <strong>{m.author?.username || 'Unknown'}</strong>: <span>{m.text}</span>
            <div className="text-muted small">{new Date(m.createdAt).toLocaleString()}</div>
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} className="d-flex gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)} className="form-control" placeholder="Write a message" />
        <button className="btn btn-danger">Send</button>
      </form>
    </div>
  )
}
