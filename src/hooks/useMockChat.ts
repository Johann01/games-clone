import { useState, useEffect } from 'react'
import type { ChatMessage } from '../types/chat'
import { USERNAMES, CHAT_MESSAGES, AVATAR_COLORS } from '../data/mockChat'

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function useMockChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [onlineCount, setOnlineCount] = useState<number>(randomBetween(400, 600))

  useEffect(() => {
    const addMessage = () => {
      const message: ChatMessage = {
        id: crypto.randomUUID(),
        username: USERNAMES[Math.floor(Math.random() * USERNAMES.length)],
        message: CHAT_MESSAGES[Math.floor(Math.random() * CHAT_MESSAGES.length)],
        timestamp: Date.now(),
        avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
      }

      setMessages((prev) => {
        const updated = [...prev, message]
        if (updated.length > 50) {
          updated.shift()
        }
        return updated
      })
    }

    const scheduleNext = () => {
      const delay = randomBetween(2000, 4000)
      return setTimeout(() => {
        addMessage()
        timerId = scheduleNext()
      }, delay)
    }

    let timerId = scheduleNext()

    return () => clearTimeout(timerId)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineCount(randomBetween(400, 600))
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  return { messages, onlineCount }
}
