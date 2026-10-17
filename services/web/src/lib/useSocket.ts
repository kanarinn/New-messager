import { useEffect, useState } from 'react'
import { wsUrl } from './api'

export function useSocket(): WebSocket | null {
  const [socket, setSocket] = useState<WebSocket | null>(null)

  useEffect(() => {
    const ws = new WebSocket(wsUrl())
    ws.onopen = () => setSocket(ws)
    ws.onclose = () => setSocket(null)
    return () => ws.close()
  }, [])

  return socket
}
