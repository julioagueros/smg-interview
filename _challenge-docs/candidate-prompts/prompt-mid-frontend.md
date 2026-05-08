# Challenge Prompt — Mid-Level Frontend

**Time:** 60 minutes — three phases  
**Focus:** React hooks, permission logic, state architecture, component patterns

---

## The App

**Interview Repo** is a work item tracker. Items have a status, priority, tags, and belong to a data source. Users have permissions that control which sources — and therefore which items — they can see. Switch users via the header dropdown — notice how the item list changes.

**Stack:** Next.js 15 · TypeScript · React 19 · Zustand · Tailwind CSS · CVA · Jest

```bash
npm install && npm run dev   # → http://localhost:3000
npm test                      # run tests
```

---

## Phase 1 — Warm-Up & Baseline (~15 min)

**Please share your screen now if you haven't already.**

This phase has no AI tools. The interviewer is watching you navigate and reason — not evaluating your output speed.

### Orientation (5 min) — explore freely, no direction

Spend 5 minutes exploring the repo however you'd start with an unfamiliar codebase. Don't go to any specific file yet — navigate naturally, read what looks interesting, and talk through what you're seeing.

At the end, the interviewer will ask: *"What does this app do? What are the main layers? What's the first thing you noticed that you'd want to dig into?"*

There's no right place to start. How you explore is part of what we're evaluating.

### Code Reading (10 min) — no AI, no typing

Open and read without modifying:

- `lib/permissions.ts`
- `components/ui/chip/chip.tsx`
- `components/features/item-list/item-list.tsx`

Talk through the following. The interviewer will probe further.

**1. `lib/permissions.ts`**
- What does `filterByPermissions` do? Walk through it.
- Trace it by hand with these three exact inputs — give me the return value before checking the browser:
  - `userSourceIds = ['src-alpha', 'src-beta']`, item `sourceId: 'src-alpha'`
  - `userSourceIds = ['src-alpha', 'src-beta']`, item `sourceId: 'src-beta'`
  - `userSourceIds = ['src-alpha', 'src-beta']`, item `sourceId: 'src-gamma'`
- Do all three results look correct to you?

**2. `item-list.tsx`**
- What does the `filteredItems` memo compute? What determines when it recomputes?
- Walk through the data flow when you click the "Active" chip: click → store update → component render → displayed list. Where does it break down?

**3. `chip.tsx`**
- A keyboard user tabs to a chip and presses Enter. What happens? What should happen?

**4. Domain question**
- This app filters items client-side in `filterByPermissions` after fetching them from the API. Name one situation where client-side-only permission filtering is unsafe, and one situation where it's acceptable.

---

## Phase 2 — Build with AI (~30 min)

All tools open. Use whatever you'd use on the job.

The interviewer will observe how you work — your prompting, how you evaluate AI output, how you iterate. Think out loud where you can.

### Task 1 — Fix the permission logic (7 min)

**File:** `lib/permissions.ts`

Switch to **Jordan Kim** in the header (she has access to `src-alpha`, `src-beta`, and `src-gamma`) — items from one of her permitted sources are missing even though she has permission.

Find the bug. Fix it. Verify:
- Jordan Kim sees items from all three permitted sources
- **Taylor Brooks** (access to `src-gamma` only) sees only `src-gamma` items
- **Alex Rivera** (admin, all sources) sees everything

Fix only the function itself — do not change how it is called.

### Task 2 — Fix the stale filter (7 min)

**File:** `components/features/item-list/item-list.tsx`

Status and priority chips update the store but have no effect on the displayed list. Fix `filteredItems` so the list updates in real time.

There are two valid approaches here. Choose one — be ready to explain the trade-off.

### Task 3 — Fix keyboard accessibility (6 min)

**File:** `components/ui/chip/chip.tsx`

Keyboard users cannot activate chips. Fix it so Tab focuses chips and Enter/Space activates them. Run `npm test` — two tests should go from failing to passing.

### Task 4 — Add sort controls (10 min)

**File:** `components/features/filter-bar/filter-bar.tsx`

Find the `// TODO: sort controls` comment. Add sort controls.

Requirements:
- Sort fields: **Date created** (default), **Priority**, **Title**
- Clicking an already-active field toggles ascending/descending
- Sort state in the Zustand store — find and implement the commented-out stubs in `store/items-store.ts`
- Use the existing `Chip` component and CVA patterns — no new UI primitives
- Changing sort must not reset status/priority filters

**Verify:** Set a status filter to "Active," then change the sort field. Confirm the filter is still applied.

---

## Phase 3 — Review & Discuss (~15 min)

1. For the permission bug: trace through exactly why the original code fails for the first element specifically. What does `indexOf` return at position 0, and why is that a problem?
2. Two approaches exist for the stale filter. Which did you use, and why? What does the other approach look like?
3. Sort state resets on page refresh. Walk me through at least two ways to persist it — and the trade-off between them.
4. In Phase 1, you said client-side filtering can be unsafe in some situations. Now that you've read more of the codebase — what specifically would break in this app if a motivated user bypassed the client-side filter?
5. Where did AI help during Phase 2? Did you catch any cases where the AI output didn't fit the codebase or missed a requirement?

---

## Note

The interviewer may give you one additional challenge verbally. It will not be in this document.
