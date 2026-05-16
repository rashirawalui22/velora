import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

export function ChatMessage({ message, index = 0 }) {
  const isUser = message.role === 'user'

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
      className={cn('flex', isUser ? 'justify-end' : 'justify-start')}
    >
      <div
        className={cn(
          'max-w-[90%] sm:max-w-[85%]',
          isUser
            ? 'bg-foreground px-5 py-4 text-background'
            : 'border-l-2 border-accent bg-surface/60 px-5 py-4'
        )}
      >
        {!isUser && (
          <p className="mb-2 text-[10px] uppercase tracking-[0.35em] text-accent">
            Studio
          </p>
        )}
        <p
          className={cn(
            'text-sm leading-[1.85] whitespace-pre-wrap',
            isUser ? 'text-background/90' : 'text-foreground'
          )}
        >
          {message.content}
        </p>
      </div>
    </motion.div>
  )
}
