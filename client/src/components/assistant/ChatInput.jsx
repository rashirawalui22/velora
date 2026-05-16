import { useState } from 'react'
import { Send } from 'lucide-react'

export function ChatInput({ onSend, loading, placeholder = 'Describe your project…' }) {
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim() || loading) return
    onSend(input)
    setInput('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-border bg-background/80 backdrop-blur-sm"
    >
      <div className="flex items-end gap-3 p-4 md:p-5">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              handleSubmit(e)
            }
          }}
          placeholder={placeholder}
          rows={1}
          disabled={loading}
          className="max-h-32 min-h-[44px] flex-1 resize-none border-0 bg-transparent py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-0 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="flex h-11 w-11 shrink-0 items-center justify-center bg-foreground text-background transition-opacity hover:opacity-80 disabled:opacity-30"
          aria-label="Send message"
        >
          <Send className="h-4 w-4 stroke-[1.5]" />
        </button>
      </div>
    </form>
  )
}
