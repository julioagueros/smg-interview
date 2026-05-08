import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// ─── Variants ─────────────────────────────────────────────────────────────────

const inputVariants = cva(
  [
    'w-full rounded-[var(--radius)] border bg-[var(--color-surface)]',
    'text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]',
    'transition-colors duration-150',
    'focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] focus:ring-offset-1',
    'disabled:cursor-not-allowed disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: 'border-[var(--color-border)] hover:border-[var(--color-border-strong)]',
        error: 'border-[var(--color-danger)] focus:ring-[var(--color-danger)]',
        ghost: 'border-transparent bg-[var(--color-primary-subtle)]',
      },
      inputSize: {
        sm: 'h-8 px-2.5 text-sm',
        md: 'h-10 px-3 text-sm',
        lg: 'h-12 px-4 text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      inputSize: 'md',
    },
  }
)

// ─── Props ────────────────────────────────────────────────────────────────────

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  /** Optional label text — rendered above the input. */
  label?: string
  /** Optional helper text — rendered below the input. */
  helperText?: string
  /** Error message — triggers error variant and replaces helperText. */
  errorMessage?: string
  /** Icon or element rendered on the left side of the input. */
  startAdornment?: ReactNode
  /** Icon or element rendered on the right side of the input. */
  endAdornment?: ReactNode
}

// ─── Component ────────────────────────────────────────────────────────────────

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      errorMessage,
      startAdornment,
      endAdornment,
      variant,
      inputSize,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined)
    const resolvedVariant = errorMessage ? 'error' : variant

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-[var(--color-text-primary)]"
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {startAdornment && (
            <span className="absolute left-3 flex items-center text-[var(--color-text-muted)]">
              {startAdornment}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            className={cn(
              inputVariants({ variant: resolvedVariant, inputSize }),
              startAdornment && 'pl-9',
              endAdornment && 'pr-9',
              className
            )}
            aria-invalid={!!errorMessage}
            aria-describedby={
              errorMessage
                ? `${inputId}-error`
                : helperText
                  ? `${inputId}-helper`
                  : undefined
            }
            {...props}
          />

          {endAdornment && (
            <span className="absolute right-3 flex items-center text-[var(--color-text-muted)]">
              {endAdornment}
            </span>
          )}
        </div>

        {errorMessage && (
          <p
            id={`${inputId}-error`}
            role="alert"
            className="text-xs text-[var(--color-danger)]"
          >
            {errorMessage}
          </p>
        )}

        {helperText && !errorMessage && (
          <p
            id={`${inputId}-helper`}
            className="text-xs text-[var(--color-text-muted)]"
          >
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export { Input, inputVariants }
