import { cn } from '@/utils/cn'

function Skeleton({ className, ...props }) {
  return (
    <span
      className={cn(
        'animate-pulse rounded-2xl bg-white/10 block',
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
