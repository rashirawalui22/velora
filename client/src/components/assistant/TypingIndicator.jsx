export function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 px-1 py-2" aria-label="Studio is thinking">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent [animation-delay:0ms]" />
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent [animation-delay:150ms]" />
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent [animation-delay:300ms]" />
    </div>
  )
}
