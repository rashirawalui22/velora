import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export function SuggestionCards({ suggestions, onSelect, disabled }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-muted">
        <Sparkles className="h-4 w-4 text-accent stroke-[1.25]" />
        <p className="text-[10px] uppercase tracking-[0.35em]">Begin with an idea</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {suggestions.map((item, i) => (
          <motion.button
            key={item.id}
            type="button"
            disabled={disabled}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.06, duration: 0.5 }}
            onClick={() => onSelect(item.prompt)}
            className="group border border-border bg-background/50 p-5 text-left transition-all duration-500 hover:border-foreground/20 hover:bg-surface disabled:opacity-50"
          >
            <p className="font-serif text-lg font-medium text-foreground transition-opacity group-hover:opacity-70">
              {item.label}
            </p>
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
              {item.prompt}
            </p>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
