# Challenge C — Component Build: StatusBadge

**Type:** UI Component Implementation  
**Difficulty:** Mid–Senior (UI Focus)  
**Estimated Time:** 25–30 minutes  
**Topic of Focus:** CVA component patterns, design tokens, TypeScript (forwardRef, Omit, VariantProps), accessibility  

---

## Overview

The `components/ui/` folder has `chip.tsx`, `card.tsx`, and `input.tsx`. There is no `badge.tsx`.
The mock data has a `status` field (`pending` | `active` | `resolved`).

**Phase 1 (no AI, ~5 min):** "Read the existing components. Describe the patterns you see."  
**Phase 2 (AI enabled, ~20 min):** "Build a `StatusBadge` component using those same patterns."

---

## What the Candidate Should Notice in Phase 1

Walk them through `chip.tsx` and `card.tsx` before they build. Listen for:

| Pattern | Significance |
|---------|-------------|
| `cva()` from `class-variance-authority` | Variant-based styling — learn it before building |
| `VariantProps<typeof chipVariants>` | TypeScript integration with CVA |
| `forwardRef<HTMLSpanElement, ChipProps>` | Ref-forwarding for composability |
| `Omit<HTMLAttributes<...>, 'children' \| 'color'>` | Prevents naming conflicts with native props |
| `Component.displayName = 'Component'` | Improves DevTools readability |
| CSS variable tokens (`var(--color-primary)`) | Design system hook — no hardcoded colors |

---

## Reference Solution

```tsx
// components/ui/badge/badge.tsx
'use client'

import { forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import type { ItemStatus } from '@/lib/types'

const badgeVariants = cva(
  'inline-flex items-center rounded-[var(--radius-sm)] px-2 py-0.5 text-xs font-medium',
  {
    variants: {
      status: {
        pending: 'bg-[var(--color-status-pending-bg)] text-[var(--color-status-pending-text)]',
        active: 'bg-[var(--color-status-active-bg)] text-[var(--color-status-active-text)]',
        resolved: 'bg-[var(--color-status-resolved-bg)] text-[var(--color-status-resolved-text)]',
      },
    },
    defaultVariants: {
      status: 'pending',
    },
  }
)

export interface BadgeProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children' | 'color'>,
    VariantProps<typeof badgeVariants> {
  status: ItemStatus
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ status, className, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(badgeVariants({ status }), className)}
        {...props}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }
)

Badge.displayName = 'Badge'

export { Badge, badgeVariants }
```

### Test
```tsx
// components/ui/badge/badge.test.tsx
import { render, screen } from '@testing-library/react'
import { Badge } from './badge'

describe('Badge', () => {
  it('renders the status text', () => {
    render(<Badge status="active" />)
    expect(screen.getByText('Active')).toBeInTheDocument()
  })

  it('applies the correct variant for each status', () => {
    const { rerender, container } = render(<Badge status="pending" />)
    expect(container.firstChild).toHaveClass('bg-[var(--color-status-pending-bg)]')

    rerender(<Badge status="active" />)
    expect(container.firstChild).toHaveClass('bg-[var(--color-status-active-bg)]')

    rerender(<Badge status="resolved" />)
    expect(container.firstChild).toHaveClass('bg-[var(--color-status-resolved-bg)]')
  })

  it('forwards ref', () => {
    const ref = { current: null }
    render(<Badge ref={ref} status="active" />)
    expect(ref.current).not.toBeNull()
  })
})
```

---

## Grading Rubric

| Criterion | Junior | Mid | Senior |
|-----------|--------|-----|--------|
| Uses CVA | May skip or use plain conditionals | ✓ | ✓ |
| Uses CSS variable tokens (not hex) | May hardcode | ✓ | ✓ |
| `forwardRef` | Likely skipped | May include | ✓ |
| `Omit` conflicting props | Likely skipped | May include | ✓ |
| `displayName` | Likely skipped | Optional | ✓ |
| Writes a test | Likely skipped | ✓ (basic) | ✓ (behavior-focused) |
| Asks about a11y (is the badge decorative?) | Skipped | Sometimes | ✓ |

---

## Intentional Gap — Accessibility

The `chip.tsx` has `aria-pressed` for toggle state, but the badge has no stated accessibility
requirement. Does the candidate:
- Assume it is decorative (fine, but should be stated)?
- Ask whether it needs an `aria-label` or `role`?
- Add `aria-label={status}` proactively?

There is no wrong answer — the signal is whether they raise the question at all.

---

## Estimated Completion Time by Level

| Level | Expected Outcome |
|-------|-----------------|
| Junior | Working badge, probably with inline styles or plain Tailwind classes |
| Mid | CVA + tokens; `forwardRef` may be missing; basic test |
| Senior | Full solution matching the reference above; test; asks about a11y |
