import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { messages } from '../api/api'
import '../styles/chatroom.css'

export default function Chatroom() {
  const [msgs, setMsgs] = useState([])
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchMessages()
    const interval = setInterval(fetchMessages, 4000)
    return () => clearInterval(interval)
  }, [])

  async function fetchMessages() {
    setError(null)
    try {
      const res = await messages.list()
      console.log(res.data)
      setMsgs(res.data?.data || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load messages')
    } finally {
      setLoading(false)
    }
  }

  async function sendMessage(e) {
    e.preventDefault()
    if (!text.trim()) return
    try {
      const res = await messages.create({ message: text.trim() })
      setMsgs((prev) => [...prev, res.data])
      setText('')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to send message')
    }
  }

  return (
    <div className="chatroom-page">
      <div className="chatroom-header">
        <div>
          <h2>Global Chatroom</h2>
          <p>See all messages from your team in one place.</p>
        </div>
      </div>

      <motion.div
        className="chatroom-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {error && <div className="chat-error">{error}</div>}

        <div className="chat-messages">
          {loading ? (
            <div className="chat-empty">Loading messages...</div>
          ) : msgs.length === 0 ? (
            <div className="chat-empty">No messages yet. Send the first message.</div>
          ) : (
            msgs.map((m) => (
              <div key={m._id} className="chat-message">
                <div className="message-avatar">{m.sender?.username?.[0] || 'U'}</div>
                <div className="message-body">
                  <div className="message-meta">
                    <span className="message-author">{m.sender?.username || 'Unknown'}</span>
                    <span className="message-time">{m.createdAt ? new Date(m.createdAt).toLocaleString() : ''}</span>
                  </div>
                  <p>{m.message}</p>
                </div>
              </div>
            ))
          )}
        </div>

        <form className="chat-input-form" onSubmit={sendMessage}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type your message here..."
            className="chat-input"
          />
          <button type="submit" className="chat-send-btn">
            Send
          </button>
        </form>
      </motion.div>
    </div>
  )
}
