import { useEffect, useState } from 'react'
import { api, errorMessage, setToken } from '../lib/api'
import { navigate } from '../lib/router'
import type { User } from '../lib/types'

export default function Me() {
  const [me, setMe] = useState<User | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api<User>('/users/@me')
      .then(setMe)
      .catch((err) => setError(errorMessage(err)))
  }, [])

  function logout() {
    setToken(null)
    navigate('/login')
  }

  return (
    <div className="box">
      <p>
        Logged in as <b>{me?.username ?? '…'}</b> <button onClick={logout}>Log out</button>
      </p>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
