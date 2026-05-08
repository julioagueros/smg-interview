import { forwardRef, type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// ─── Variants ─────────────────────────────────────────────────────────────────

const cardVariants = cva(
  'rounded-[var(--radius)] border border-[var(--color-border)] bg-[var(--color-surface)]',
  {
    variants: {
      variant: {
        default: 'shadow-[var(--shadow-card)]',
        elevated: 'shadow-[var(--shadow-raised)]',
        flat: 'shadow-none',
        ghost: 'border-transparent bg-transparent shadow-none',
      },
      padding: {
        none: 'p-0',
        sm: 'p-3',
        md: 'p-4',
        lg: 'p-6',
      },
    },
    defaultVariants: {
      variant: 'default',
      padding: 'md',
    },
  }
)

// ─── Props ────────────────────────────────────────────────────────────────────

export interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}
export interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {}
export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}

// ─── Sub-components ───────────────────────────────────────────────────────────

const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('border-b border-[var(--color-border)] px-4 py-3', className)}
      {...props}
    />
  )
)
CardHeader.displayName = 'Card.Header'

const CardBody = forwardRef<HTMLDivElement, CardBodyProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-4', className)} {...props} />
  )
)
CardBody.displayName = 'Card.Body'

const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'border-t border-[var(--color-border)] px-4 py-3',
        'flex items-center gap-2',
        className
      )}
      {...props}
    />
  )
)
CardFooter.displayName = 'Card.Footer'

// ─── Card ─────────────────────────────────────────────────────────────────────

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ variant, padding, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ variant, padding }), className)}
      {...props}
    />
  )
)
Card.displayName = 'Card'

export { Card, CardHeader, CardBody, CardFooter, cardVariants }
