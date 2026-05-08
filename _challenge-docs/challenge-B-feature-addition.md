# Challenge B — Feature Addition: Sort Controls

**Type:** Feature Implementation  
**Difficulty:** Mid–Senior  
**Estimated Time:** 25–35 minutes  
**Topic of Focus:** State management (Zustand vs URL state), component composition (CVA), design tokens  

---

## Overview

The item list has search and status/priority filters, but no sorting. The candidate must add
sort controls to the filter bar.

**Phase 1 (no AI, ~10 min):** Walk through the approach verbally.  
**Phase 2 (AI enabled, ~20 min):** Implement it.

---

## Setup Hooks

The `TODO` comment is already in the codebase:

- `components/features/filter-bar/filter-bar.tsx` — `// TODO: sort controls (Exercise B)`
- `store/items-store.ts` — commented-out `setSortField` and `setSortDirection` action stubs

The `FilterState` type in `lib/types.ts` already includes `sortField` and `sortDirection`.
The `selectFilteredItems` selector in `store/items-store.ts` already handles sorting.

---

## What the Candidate Needs to Do

1. **Uncomment / implement the Zustand actions:**
   ```typescript
   // In store/items-store.ts
   setSortField: (sortField) =>
     set(state => ({ filters: { ...state.filters, sortField } }), false, 'setSortField'),
   setSortDirection: (sortDirection) =>
     set(state => ({ filters: { ...state.filters, sortDirection } }), false, 'setSortDirection'),
   ```

2. **Add UI controls to `FilterBar`** — button group, chips using CVA, or a `<select>`.

3. **Connect to the store** — call `setSortField` and `setSortDirection` on change.

4. **(Bonus)** Persist sort state in URL search params.

---

## Reference Solution (Minimal)

```tsx
// In filter-bar.tsx — add after the priority chips section

const SORT_FIELDS: { label: string; value: SortField }[] = [
  { label: 'Date', value: 'createdAt' },
  { label: 'Priority', value: 'priority' },
  { label: 'Title', value: 'title' },
]

// In the JSX:
<div className="flex flex-wrap items-center gap-2">
  <span className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wide">
    Sort
  </span>
  {SORT_FIELDS.map(option => (
    <Chip
      key={option.value}
      label={option.label}
      selected={filters.sortField === option.value}
      onToggle={() => {
        if (filters.sortField === option.value) {
          setSortDirection(filters.sortDirection === 'asc' ? 'desc' : 'asc')
        } else {
          setSortField(option.value)
        }
      }}
      size="sm"
    />
  ))}
</div>
```

---

## What to Look For (Interviewer)

### Phase 1 Signals (no AI)
- Do they identify where state lives (Zustand store) before reaching for `useState`?
- Do they notice that `selectFilteredItems` already handles sorting logic?
- Do they consider URL state for shareability?
- Do they ask about the interaction between sort and filter (should changing sort reset the page)?

### Phase 2 Signals (with AI)
- Do they use the existing CVA `Chip` component, or invent a new pattern?
- Do they use CSS variable tokens for the active sort indicator color?
- Does sort not reset the existing filters when changed?
- Do they write or update a test?

### Bonus Signal
Ask: "How would you make the sort order persist through a page refresh?"

**Expected answers:**
- URL search params (`useSearchParams`, `useRouter`) — most shareable, works across tabs
- `localStorage` — persists per user, not shareable by URL
- Zustand `persist` middleware — already used in `ui-store.ts`

Interestingly, `ui-store.ts` already uses `persist` middleware — a senior candidate may
notice this and propose using the same pattern in `items-store.ts`.

---

## Multiple Valid Approaches

| Approach | Trade-offs |
|----------|-----------|
| Zustand store (default) | Simple; not URL-shareable |
| URL search params | Shareable, works server-side; adds boilerplate |
| Local component state | Simple; lost on remount; inconsistent with filter state |
| Zustand + persist middleware | Persistent; not URL-shareable; easy given existing pattern |

All are acceptable. The signal is whether the candidate articulates _why_ they chose their
approach relative to the codebase's existing patterns.

---

## Estimated Completion Time by Level

| Level | Expected Outcome |
|-------|-----------------|
| Junior | Gets sort working with basic button/select; may not use CVA or store correctly |
| Mid | Implements with Zustand + Chip CVA; may not write a test |
| Senior | Full implementation, test, considers URL state, uses design tokens |
