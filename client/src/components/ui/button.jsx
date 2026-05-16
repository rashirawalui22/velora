import { forwardRef } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '@/utils/cn'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap text-[11px] font-normal uppercase tracking-[0.25em] transition-all duration-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/30 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'bg-foreground text-background hover:bg-foreground/85',
        secondary:
          'border border-foreground/20 bg-transparent text-foreground hover:border-foreground/40',
        ghost:
          'text-foreground/70 hover:text-foreground p-0 h-auto tracking-[0.2em]',
        editorial:
          'border-b border-foreground pb-1 rounded-none hover:opacity-50 p-0 h-auto',
        link: 'text-accent underline-offset-4 hover:underline p-0 h-auto normal-case tracking-normal',
      },
      size: {
        default: 'h-11 px-8',
        sm: 'h-9 px-6 text-[10px]',
        lg: 'h-12 px-10',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

const Button = forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
