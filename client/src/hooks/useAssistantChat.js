import { useState, useCallback, useEffect } from 'react'
import { aiService } from '@/services/aiService'
import {
  STORAGE_KEYS,
  getStorageItem,
  setStorageItem,
  removeStorageItem,
} from '@/utils/storage'

function loadHistory() {
  try {
    const raw = getStorageItem(STORAGE_KEYS.studioChat)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveHistory(messages) {
  setStorageItem(STORAGE_KEYS.studioChat, JSON.stringify(messages.slice(-50)))
}

export function useAssistantChat() {
  const [messages, setMessages] = useState(loadHistory)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [suggestions, setSuggestions] = useState([])

  useEffect(() => {
    aiService.getSuggestions().then((data) => setSuggestions(data.suggestions))
  }, [])

  useEffect(() => {
    saveHistory(messages)
  }, [messages])

  const sendMessage = useCallback(async (content) => {
    const trimmed = content.trim()
    if (!trimmed || loading) return

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    }

    const nextMessages = [...messages, userMsg]
    setMessages(nextMessages)
    setLoading(true)
    setError(null)

    try {
      const apiMessages = nextMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }))

      const { reply } = await aiService.chat(apiMessages)

      const assistantMsg = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: reply.content,
        suggestions: reply.suggestions,
        budget: reply.budget,
        tools: reply.tools,
        steps: reply.steps,
        products: reply.products,
        timestamp: new Date().toISOString(),
      }

      setMessages((prev) => [...prev, assistantMsg])
    } catch (err) {
      setError(err.response?.data?.message || 'Studio is temporarily unavailable')
    } finally {
      setLoading(false)
    }
  }, [messages, loading])

  const clearChat = useCallback(() => {
    setMessages([])
    setError(null)
    removeStorageItem(STORAGE_KEYS.studioChat)
  }, [])

  const latestInsights = [...messages]
    .reverse()
    .find((m) => m.role === 'assistant' && (m.budget || m.tools?.length || m.products?.length))

  return {
    messages,
    loading,
    error,
    suggestions,
    sendMessage,
    clearChat,
    latestInsights,
  }
}
