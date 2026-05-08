'use client'

import { forwardRef, type KeyboardEvent } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// ─── Variants ─────────────────────────────────────────────────────────────────

const chipVariants = cva(
  [
    'inline-flex items-center gap-1.5 px-3 py-1 text-sm font-medium',
    'border transition-colors duration-150 cursor-pointer select-none',
  ],
  {
    variants: {
      selected: {
        true: [
          'bg-[var(--color-primary)] text-[var(--color-primary-text)]',
          'border-[var(--color-primary)]',
        ],
        false: [
          'bg-[var(--color-surface)] text-[var(--color-text-secondary)]',
          'border-[var(--color-border)] hover:border-[var(--color-primary)]',
          'hover:text-[var(--color-primary)]',
        ],
      },
      size: {
        sm: 'text-xs px-2 py-0.5 rounded-[var(--radius-sm)]',
        md: 'text-sm px-3 py-1 rounded-[var(--radius)]',
        lg: 'text-base px-4 py-1.5 rounded-[var(--radius-lg)]',
      },
    },
    defaultVariants: {
      selected: false,
      size: 'md',
    },
  }
)

// ─── Props ────────────────────────────────────────────────────────────────────

export interface ChipProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children' | 'color'>,
    VariantProps<typeof chipVariants> {
  /** Text label displayed inside the chip. */
  label: string
  /** Whether the chip is currently selected/active. */
  selected?: boolean
  /** Called when the chip is toggled via click or keyboard. */
  onToggle?: () => void
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Chip — a toggleable filter pill.
 *
 * BUG (Exercise A #3): This component handles mouse clicks but is not keyboard
 * accessible. It is missing:
 *   - `role="button"` (so screen readers announce it as interactive)
 *   - `tabIndex={0}` (so keyboard users can focus it)
 *   - `onKeyDown` handler (so Enter/Space activates it)
 *
 * A user navigating with a keyboard cannot activate this chip.
 */
const Chip = forwardRef<HTMLSpanElement, ChipProps>(
  ({ label, selected = false, onToggle, size, className, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(chipVariants({ selected, size }), className)}
        onClick={onToggle}
        aria-pressed={selected}
        // Missing: role="button"
        // Missing: tabIndex={0}
        // Missing: onKeyDown handler for Enter/Space
        {...props}
      >
        {label}
      </span>
    )
  }
)

Chip.displayName = 'Chip'

export { Chip, chipVariants }
