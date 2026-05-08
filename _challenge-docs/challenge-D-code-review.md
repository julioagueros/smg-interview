# Challenge D — Code Review & Refactor

**Type:** PR Review + Targeted Refactor  
**Difficulty:** Senior+  
**Estimated Time:** 25–35 minutes  
**Topic of Focus:** Async patterns, module boundaries, derived state anti-patterns, design tokens, test quality  

---

## Overview

Present the candidate with the diff below as if it were a GitHub PR. They should annotate it
as a reviewer in Phase 1, then refactor the two most impactful issues in Phase 2.

**Phase 1 (no AI, ~10 min):** "Leave comments as if you are reviewing this PR."  
**Phase 2 (AI enabled, ~15 min):** "Refactor the `useEffect` and the sequential awaits."

---

## The PR Diff

Present this as a code block or paste it into a separate file. Tell the candidate:
> "This PR adds a `UserDetailPanel` component and a corresponding API route. The code works
> correctly in all cases. Your job is to review it as if it were going to production."

### `app/api/user-detail/route.ts` (new file)

```typescript
import { NextResponse, type NextRequest } from 'next/server'
import { MOCK_USERS } from '@/lib/mock-data'
import { MOCK_ITEMS } from '@/lib/mock-data'  // ← Issue #2: deep import bypass

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get('userId')

  if (!userId) {
    return NextResponse.json({ error: 'userId required' }, { status: 400 })
  }

  // Issue #1: Sequential awaits — these can run in parallel
  const user = await Promise.resolve(MOCK_USERS.find(u => u.id === userId))
  const items = await Promise.resolve(MOCK_ITEMS.filter(i => i.assigneeId === userId))

  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 })
  }

  return NextResponse.json({ data: { user, items } })
}
```

### `components/features/user-detail/user-detail.tsx` (new file)

```tsx
'use client'

import { useEffect, useState } from 'react'
import type { Item } from '@/lib/types'

interface UserDetailPanelProps {
  userId: string
}

export function UserDetailPanel({ userId }: UserDetailPanelProps) {
  const [items, setItems] = useState<Item[]>([])
  const [filteredItems, setFilteredItems] = useState<Item[]>([])

  useEffect(() => {
    fetch(`/api/user-detail?userId=${userId}`)
      .then(r => r.json())
      .then(data => setItems(data.data.items))
  }, [userId])

  // Issue #3: useEffect to sync derived state — should be useMemo or inline
  useEffect(() => {
    setFilteredItems(items.filter(item => item.status === 'active'))
  }, [items])

  return (
    <div>
      <h2>Active Items</h2>
      {filteredItems.map(item => (
        // Issue #4: Hardcoded hex color instead of CSS variable token
        <div key={item.id} style={{ color: '#4f46e5' }}>
          {item.title}
        </div>
      ))}
    </div>
  )
}
```

### `components/features/user-detail/user-detail.test.tsx` (new file)

```tsx
import { render } from '@testing-library/react'
import { UserDetailPanel } from './user-detail'

// Issue #5: Test asserts on implementation detail (internal state variable)
test('initialises with empty state', () => {
  const { container } = render(<UserDetailPanel userId="user-1" />)
  // @ts-ignore
  expect(container.__reactFiber.memoizedState.queue.dispatch).toBeDefined()
})
```

---

## Issues (Full Explanations)

### Issue #1 — Sequential Awaits
**Location:** `app/api/user-detail/route.ts`

```typescript
// BEFORE: sequential — second await waits for first to complete
const user = await Promise.resolve(MOCK_USERS.find(u => u.id === userId))
const items = await Promise.resolve(MOCK_ITEMS.filter(i => i.assigneeId === userId))

// AFTER: parallel — both run concurrently
const [user, items] = await Promise.all([
  Promise.resolve(MOCK_USERS.find(u => u.id === userId)),
  Promise.resolve(MOCK_ITEMS.filter(i => i.assigneeId === userId)),
])
```

**Discussion question:** "Would you ever choose `Promise.allSettled` here instead? When?"
Expected answer: if one failure should not block the other (e.g. items are optional, user is not).

---

### Issue #2 — Deep Import Bypassing Barrel Export
**Location:** `app/api/user-detail/route.ts`

```typescript
// BEFORE: imports directly from the file
import { MOCK_USERS } from '@/lib/mock-data'
import { MOCK_ITEMS } from '@/lib/mock-data'  // same file, redundant import line

// BETTER: could combine into one import
import { MOCK_USERS, MOCK_ITEMS } from '@/lib/mock-data'
```

In this specific case it's the _same_ file, making it a duplicate import statement rather than
a true module boundary violation. A senior candidate may note this and also mention that in a
larger codebase, the pattern of importing from `@/lib/some-subpath` instead of `@/lib` would
bypass barrel exports and create tight coupling.

---

### Issue #3 — `useEffect` to Sync Derived State
**Location:** `components/features/user-detail/user-detail.tsx`

```tsx
// BEFORE: extra state + useEffect = unnecessary render cycle
const [filteredItems, setFilteredItems] = useState<Item[]>([])
useEffect(() => {
  setFilteredItems(items.filter(item => item.status === 'active'))
}, [items])

// AFTER option A: useMemo — good if derivation is expensive
const filteredItems = useMemo(
  () => items.filter(item => item.status === 'active'),
  [items]
)

// AFTER option B: inline derivation — best if derivation is cheap
const filteredItems = items.filter(item => item.status === 'active')
```

The `useEffect` approach causes an extra render: first with `filteredItems = []`, then
after the effect runs with the filtered list. This is a subtle but measurable performance issue
and signals that the author didn't think carefully about derived vs. stored state.

---

### Issue #4 — Hardcoded Hex Color
**Location:** `components/features/user-detail/user-detail.tsx`

```tsx
// BEFORE
<div key={item.id} style={{ color: '#4f46e5' }}>

// AFTER
<div key={item.id} style={{ color: 'var(--color-primary)' }}>
// OR use a Tailwind class:
<div key={item.id} className="text-[var(--color-primary)]">
```

`#4f46e5` is `--scale-indigo-600`, which maps to `--color-primary` in the light theme.
Hardcoding the hex value breaks the dark mode theme.

---

### Issue #5 — Test Asserts on Implementation Detail
**Location:** `components/features/user-detail/user-detail.test.tsx`

```tsx
// BEFORE: accesses React fiber internals — brittle, breaks on any React update
// @ts-ignore
expect(container.__reactFiber.memoizedState.queue.dispatch).toBeDefined()

// AFTER: test observable behavior instead
it('renders active items after fetch', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ data: { user: MOCK_USERS[0], items: MOCK_ITEMS } }),
  })
  render(<UserDetailPanel userId="user-1" />)
  await waitFor(() => {
    const activeItems = MOCK_ITEMS.filter(i => i.status === 'active')
    expect(screen.getByText(activeItems[0].title)).toBeInTheDocument()
  })
})
```

---

## Grading Notes

| Issue | Junior | Mid | Senior |
|-------|--------|-----|--------|
| #1 (sequential awaits) | May miss | ✓ | ✓ + discusses allSettled |
| #2 (duplicate import) | May miss | ✓ (as redundant) | ✓ + discusses barrel exports |
| #3 (useEffect derived state) | May miss | ✓ | ✓ + explains render cycle |
| #4 (hardcoded hex) | Likely miss | Sometimes | ✓ + explains dark mode breakage |
| #5 (brittle test) | Likely miss | Sometimes | ✓ + explains what to test instead |

A senior who catches all five _and_ explains the implications scores highest. A mid who
catches #1, #2, #3 with clear reasoning is a strong result.
