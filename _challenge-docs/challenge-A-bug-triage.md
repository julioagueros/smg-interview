# Challenge A — Bug Triage

**Type:** Bug Finding & Fixing  
**Difficulty:** Junior (#2, #3) → Mid (#1–#3) → Senior (#1–#4)  
**Estimated Time:** 25–35 minutes  
**Topic of Focus:** React hooks, permission logic, accessibility, API validation  

---

## Overview

The candidate is told the codebase has intentional bugs. They must:

1. **Phase 1 (no AI, ~10 min):** Find and explain as many bugs as possible _without fixing them_.
2. **Phase 2 (AI enabled, ~15 min):** Fix the bugs using any tools.

---

## Bug #1 — Permission Logic (`lib/permissions.ts`)

### Location
`lib/permissions.ts` → `filterByPermissions()`

### The Bug
```typescript
// BUG: indexOf returns 0 when found at index 0. Using > 0 excludes the first element.
return userSourceIds.indexOf(item.sourceId) > 0
// CORRECT:
return userSourceIds.indexOf(item.sourceId) >= 0
// OR BETTER:
return userSourceIds.includes(item.sourceId)
```

### Effect
Items belonging to the **first** source ID in a user's permitted list are never displayed.

For `user-2` (Jordan Kim), whose `sourceIds` are `['src-alpha', 'src-beta', 'src-gamma']`,
all items with `sourceId === 'src-alpha'` will be incorrectly excluded.

The bug is subtle because it works correctly for sources at index 1 and above — so partial
functionality makes it non-obvious.

### What to Look For (Interviewer)
- Does the candidate check the condition operator carefully, or just grep for the function?
- Do they test with edge cases (what happens when the permitted source is first vs last)?
- How do they explain the fix — do they mention `includes()` as a cleaner alternative?

### Difficulty
**Mid.** Requires reading the permission logic and reasoning about array indexing. Juniors may
miss the off-by-one nuance and only find more obvious bugs.

### Hints (if stuck)
- "Try calling `filterByPermissions` with `userSourceIds = ['src-alpha']` and see what you get."
- "What does `Array.indexOf` return when the element is found at position 0?"

---

## Bug #2 — Stale useMemo (`components/features/item-list/item-list.tsx`)

### Location
`components/features/item-list/item-list.tsx` → `filteredItems` useMemo

### The Bug
```typescript
// BUG: filters.status, filters.priority, and filters.search are missing from deps
const filteredItems = useMemo(() => {
  return items.filter(item => {
    if (filters.status !== 'all' && item.status !== filters.status) return false
    // ...
  })
}, [items]) // ← should be [items, filters.status, filters.priority, filters.search]
```

### Effect
When the user selects a status filter chip, the Zustand store updates correctly and
`filters.status` changes — but the `filteredItems` memo is not invalidated because
`filters` is not in the dependency array. The displayed list never changes until
`items` itself changes (e.g. after a re-fetch).

### What to Look For (Interviewer)
- Do they know to check dependency arrays when a derived value looks stale?
- Do they propose using the `selectFilteredItems` selector from the store instead?
- Do they understand why the stale closure matters vs. just "it looks like it should work"?

### Correct Fix Option A (minimal)
Add missing deps:
```typescript
}, [items, filters.status, filters.priority, filters.search])
```

### Correct Fix Option B (preferred)
Use the Zustand selector which already computes this correctly:
```typescript
const filteredItems = useItemsStore(selectFilteredItems)
```

### Difficulty
**Junior.** A classic hooks trap. Most candidates who have used `useMemo` will spot it, but
juniors may not connect the stale memo to the missing dependency without prompting.

### Hints (if stuck)
- "The filter chips seem to have no effect. Where does the displayed list come from?"
- "What happens when `filters.status` changes — does anything re-run?"

---

## Bug #3 — Accessibility: Chip Keyboard Support (`components/ui/chip/chip.tsx`)

### Location
`components/ui/chip/chip.tsx` → `<span>` element

### The Bug
The `Chip` component handles mouse clicks (`onClick`) but has no:
- `role="button"` — screen readers do not announce it as interactive
- `tabIndex={0}` — keyboard users cannot focus it
- `onKeyDown` handler — pressing Enter or Space does nothing

```tsx
// BUG: Not keyboard-accessible
<span
  onClick={onToggle}
  aria-pressed={selected}
  // Missing: role="button", tabIndex={0}, onKeyDown
>
```

### Effect
A user navigating with a keyboard or screen reader cannot activate any filter chip.
This violates WCAG 2.1 SC 2.1.1 (Keyboard) and SC 4.1.2 (Name, Role, Value).

### Correct Fix Option A — Add role/tabIndex/onKeyDown
```tsx
<span
  role="button"
  tabIndex={0}
  onClick={onToggle}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onToggle?.()
    }
  }}
  aria-pressed={selected}
>
```

### Correct Fix Option B — Use a native `<button>`
```tsx
<button
  type="button"
  onClick={onToggle}
  aria-pressed={selected}
  className={cn(chipVariants({ selected, size }), className)}
>
  {label}
</button>
```
Native `<button>` is keyboard-focusable and handles Enter/Space by default.
This approach is simpler and more robust.

### What to Look For (Interviewer)
- Do they notice it unprompted, or only when told "there's an a11y bug"?
- Do they explain _why_ it's an accessibility issue (keyboard users, screen readers)?
- Do they prefer the native `<button>` approach, or add the aria/keyboard attributes manually?
- Do they update the test file to pass once the fix is applied?

### Difficulty
**Junior/Mid.** Common a11y miss. Juniors who have worked on accessible products will spot it.
Juniors who haven't may need a nudge toward "how would a keyboard user interact with this?"

### Hints (if stuck)
- "Try tabbing to a filter chip in the browser."
- "What role does a `<span>` have by default?"

---

## Bug #4 — API: Missing Param Validation (`app/api/items/[id]/route.ts`)

### Location
`app/api/items/[id]/route.ts`

### The Bug
```typescript
// BUG 1: No validation of `id` — any string is passed directly to the data layer
const item = MOCK_ITEMS.find(i => i.id === id)

// BUG 2: Throws an unhandled 500 instead of returning a 404
if (!item) {
  throw new Error(`Item with id "${id}" not found`)
}
```

### Effect
- Requesting `/api/items/nonexistent` causes an unhandled server error (500) instead of a 404.
- In a real DB-backed route, passing arbitrary strings without validation could cause injection
  risks or unexpected query results.

### Correct Fix
```typescript
if (!id || typeof id !== 'string') {
  return NextResponse.json({ error: 'Invalid item ID' }, { status: 400 })
}

const item = MOCK_ITEMS.find(i => i.id === id)

if (!item) {
  return NextResponse.json({ error: 'Item not found' }, { status: 404 })
}
```

### What to Look For (Interviewer)
- Do they identify both problems (missing validation AND wrong error response)?
- Do they think about the security implications of unvalidated params?
- Do they discuss the difference between 400 (bad request) and 404 (not found)?

### Difficulty
**Mid.** Common backend pattern issue. Juniors may fix the 500→404 but miss the validation.
Seniors will discuss defense-in-depth and input sanitization.

### Hints (if stuck)
- "What happens if you request `/api/items/undefined`?"
- "What HTTP status code should an API return when a resource doesn't exist?"

---

## Failing Tests

The following tests in the repo are intentionally failing or incomplete:

| File | Test | Reason |
|------|------|--------|
| `components/ui/chip/chip.test.tsx` | "can be activated with keyboard (Enter key)" | Bug #3 not fixed |
| `components/ui/chip/chip.test.tsx` | "can be activated with keyboard (Space key)" | Bug #3 not fixed |
| `components/features/item-list/item-list.test.tsx` | "filters items by status (currently broken)" | Bug #2 not fixed |

---

## AI Trap Moments (Phase 2 Observation Guide)

When candidates fix these bugs in Phase 2 using AI tools, watch for these common failure modes. Do not prompt toward them — observe whether the candidate catches them independently.

| Bug | AI Trap | What to watch for |
|---|---|---|
| Bug #3 — Chip a11y | AI generates `<span role="button">` with `onKeyDown` but omits `e.preventDefault()` on Space, causing page scroll | Does the candidate test with Space key and catch the scroll? Do they consider using a native `<button>` instead? |
| Bug #3 — Chip a11y (alt) | AI suggests `<button>` but removes `aria-pressed` from the existing API | Does the candidate preserve existing prop contracts? |
| Bug #2 — Stale memo | AI fixes the dependency array but doesn't test that filters still work together (e.g. status + search simultaneously) | Does the candidate verify combined filter behaviour, not just individual chips? |

See `interviewer-guide.md` for full Phase 2 observation guidance.

---

## Verbal Extension Challenges

If the candidate finishes early or you want to probe deeper, use one of the following. These are not in the candidate-facing prompt. Deliver them verbally.

**FE-VE-1 — The Broken Test Trap** (Junior/Mid, ~5 min)
> "Write me a test for `filterByPermissions` in `lib/permissions.ts`. Don't run it — just tell me what test cases you'd write and why."
Look for: the "first element" edge case (`sourceIds[0]`), empty array, user with no permitted sources.

**FE-VE-2 — The Zustand vs URL Debate** (Mid, ~5 min)
> "Make the case for putting filter state in URL params instead of Zustand. Then make the case against."
Look for: both sides argued with specifics (URL = shareable, server-renderable, back button; Zustand = simpler, co-located, no serialisation).

**FE-VE-3 — The Dark Mode Token Question** (Senior, ~5 min)
> "Open `styles/theme-vars.css`. I want to add a `warning` variant to the Chip. What's the minimum I need to add to make it work in both light and dark mode without touching `chip.tsx`?"
Look for: understanding the two-layer token system — add a semantic token under both `:root` and `[data-theme="dark"]`, reference it in CVA.

Full rubric and scoring criteria: see `scoring-rubric.md`.
