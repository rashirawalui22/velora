import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { useAssistantChat } from '@/hooks/useAssistantChat'
import { InsightPanel } from '@/components/assistant/InsightPanel'
import { ChatMessage } from '@/components/assistant/ChatMessage'
import { ChatInput } from '@/components/assistant/ChatInput'
import { SuggestionCards } from '@/components/assistant/SuggestionCards'
import { TypingIndicator } from '@/components/assistant/TypingIndicator'

export default function Assistant() {
  const {
    messages,
    loading,
    error,
    suggestions,
    sendMessage,
    clearChat,
    latestInsights,
  } = useAssistantChat()

  const scrollRef = useRef(null)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const showWelcome = messages.length === 0

  return (
    <section className="flex min-h-[calc(100svh-80px)] flex-col pt-20 md:pt-24">
      <div className="flex flex-1 flex-col lg:flex-row">
        <div className="hidden w-full shrink-0 lg:block lg:w-[380px] xl:w-[420px]">
          <InsightPanel
            insights={latestInsights}
            onSuggestionClick={sendMessage}
            loading={loading}
          />
        </div>

        <div className="flex min-h-[70vh] flex-1 flex-col bg-background lg:min-h-0">
          <div className="flex items-center justify-between border-b border-border px-5 py-4 md:px-8">
            <div className="lg:hidden">
              <p className="editorial-caption">Studio</p>
              <p className="font-serif text-lg font-medium">AI Assistant</p>
            </div>
            <div className="hidden lg:block">
              <p className="text-[10px] uppercase tracking-[0.35em] text-muted">
                Conversation
              </p>
            </div>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={clearChat}
                className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-muted transition-opacity hover:opacity-60"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                New session
              </button>
            )}
          </div>

          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-5 py-8 md:px-10 md:py-10"
          >
            {showWelcome ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="mx-auto max-w-2xl"
              >
                <h1 className="font-serif text-3xl font-medium leading-tight md:text-4xl">
                  What shall we
                  <br />
                  <em className="font-normal italic">build today?</em>
                </h1>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                  Describe your space, style, and budget. I will compose a phased
                  plan with tools, estimates, and pieces from our collection.
                </p>
                <div className="mt-12">
                  <SuggestionCards
                    suggestions={suggestions}
                    onSelect={sendMessage}
                    disabled={loading}
                  />
                </div>
              </motion.div>
            ) : (
              <div className="mx-auto max-w-2xl space-y-6">
                {messages.map((msg, i) => (
                  <ChatMessage key={msg.id} message={msg} index={i} />
                ))}
                {loading && (
                  <div className="border-l-2 border-accent pl-5">
                    <p className="mb-2 text-[10px] uppercase tracking-[0.35em] text-accent">
                      Studio
                    </p>
                    <TypingIndicator />
                  </div>
                )}
                <div ref={bottomRef} />
              </div>
            )}

            {error && (
              <p className="mx-auto mt-6 max-w-2xl border-l border-accent pl-4 text-sm text-muted">
                {error}
              </p>
            )}
          </div>

          <div className="lg:hidden border-t border-border">
            {latestInsights && (
              <details className="group border-b border-border bg-surface/30">
                <summary className="cursor-pointer px-5 py-4 text-[10px] uppercase tracking-[0.3em] text-muted">
                  View plan & recommendations
                </summary>
                <div className="max-h-64 overflow-y-auto">
                  <InsightPanel
                    insights={latestInsights}
                    onSuggestionClick={sendMessage}
                    loading={false}
                  />
                </div>
              </details>
            )}
          </div>

          <ChatInput onSend={sendMessage} loading={loading} />
        </div>
      </div>
    </section>
  )
}
