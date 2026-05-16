import { Link } from 'react-router-dom'
import { APP_NAME, APP_NAME_LOGO } from '@/utils/constants'
import { cn } from '@/utils/cn'

export function Logo({ className, variant = 'default' }) {
  return (
    <Link
      to="/"
      className={cn('group inline-block', className)}
      aria-label={`${APP_NAME} home`}
    >
      <span
        className={cn(
          'font-sans text-[1.35rem] font-light lowercase tracking-[0.28em] transition-opacity duration-500 group-hover:opacity-60',
          variant === 'light' ? 'text-background' : 'text-foreground'
        )}
      >
        {APP_NAME_LOGO}
      </span>
    </Link>
  )
}
