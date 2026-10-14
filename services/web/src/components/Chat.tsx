import { useEffect, useRef, useState, type FormEvent } from 'react'
import { api, errorMessage } from '../lib/api'
import type { Message, User } from '../lib/types'

const POLL_MS = 2000

interface Props {
  me: User
  peer: User
}

export default function Chat({ me, peer }: Props) {
  const [messages, setMessages] = useState<Message[]>([])
  const [draft, setDraft] = useState('')
  const [error, setError] = useState<string | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cancelled = false
    function load() {
      api<{ messages: Message[] }>(`/messages/${peer.id}`)
        .then((res) => {
          if (!cancelled) setMessages(res.messages)
        })
        .catch((err) => {
          if (!cancelled) setError(errorMessage(err))
        })
    }
    load()
    // No push channel yet: ask the server every couple of seconds.
    const timer = window.setInterval(load, POLL_MS)
    return () => {
      cancelled = true
      window.clearInterval(timer)
    }
  }, [peer.id])

  useEffect(() => {
    bottomRef.current?.scrollIntoView()
  }, [messages])

  async function send(e: FormEvent) {
    e.preventDefault()
    const body = draft.trim()
    if (!body) return
    setError(null)
    try {
      const m = await api<Message>(`/messages/${peer.id}`, {
        method: 'POST',
        body: JSON.stringify({ body }),
      })
      setMessages((prev) => (prev.some((x) => x.id === m.id) ? prev : [...prev, m]))
      setDraft('')
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  return (
    <>
      <h3>Chat with {peer.username}</h3>
      <div className="messages">
        {messages.length === 0 && <p>No messages yet.</p>}
        {messages.map((m) => (
          <p key={m.id}>
            <b>{m.senderId === me.id ? me.username : peer.username}:</b> {m.body}
          </p>
        ))}
        <div ref={bottomRef} />
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <form className="compose" onSubmit={send}>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a message"
        />
        <button type="submit" disabled={!draft.trim()}>
          Send
        </button>
      </form>
    </>
  )
}
