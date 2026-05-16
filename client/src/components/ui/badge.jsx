import { cva } from 'class-variance-authority'
import { cn } from '@/utils/cn'

const badgeVariants = cva(
  'inline-flex items-center text-[10px] font-normal uppercase tracking-[0.3em]',
  {
    variants: {
      variant: {
        default: 'text-muted-foreground',
        accent: 'text-accent',
        light: 'text-background/70',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

function Badge({ className, variant, ...props }) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
