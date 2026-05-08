# Challenge Prompt — Senior Frontend

**Time:** 60 minutes — three phases  
**Focus:** Code quality, React architecture, state design, accessibility systems, production thinking

---

## The App

**Interview Repo** is a work item tracker. Items have a status, priority, tags, and belong to a data source. Users have permissions that control which sources — and therefore which items — they can see. Switch users via the header dropdown.

**Stack:** Next.js 15 · TypeScript · React 19 · Zustand · Tailwind CSS · CVA · Jest

```bash
npm install && npm run dev   # → http://localhost:3000
npm test                      # run tests
```

---

## Phase 1 — Warm-Up & Baseline (~15 min)

**Please share your screen now if you haven't already.**

No AI tools this phase. The interviewer is observing how you read and reason about unfamiliar code.

### Orientation (5 min) — explore freely, no direction

Spend 5 minutes exploring the repo as you would on your first day on a new team. Don't target any specific file — navigate naturally, read what draws your eye, and narrate what you're seeing.

At the end, the interviewer will ask: *"What does this app do? What would you change about how it's structured? What's the first pull request you'd want to open?"*

### Code Review (10 min) — no AI, no typing

Review these files as if they arrived in a PR from a teammate you respect. Call out bugs, design issues, and production concerns. For each issue: what, why it matters, and what good looks like.

- `lib/permissions.ts`
- `components/ui/chip/chip.tsx`
- `components/features/item-list/item-list.tsx`
- `store/items-store.ts`

There are at least five distinct issues across these files — some are correctness bugs, some are design concerns a senior would flag even if they don't cause visible failures today.

**As you review, the interviewer will ask:**
- *"If this shipped tonight, what's the first thing that would visibly break, and for which users?"*
- *"With 50,000 items in the store — what concerns you about performance?"*
- *"This codebase is maintained by 10 engineers. What here would cause problems at that scale?"*

---

## Phase 2 — Build with AI (~30 min)

All tools open. Use any tools you'd use on the job.

The interviewer will observe how you work — your prompting strategy, how you evaluate AI output, and how you catch or miss issues in AI-generated code. Think out loud where you can.

Choose one option:

---

### Option A — Add sort controls

**Goal:** Sort the item list by field and direction.

Read first: `store/items-store.ts`, `components/features/filter-bar/filter-bar.tsx`, `lib/types.ts`

Requirements:
- Sort fields: **Created date** (default, descending), **Updated date**, **Priority**, **Title**
- Clicking an active field toggles ascending/descending
- Sort state in the Zustand store alongside existing filter state
- UI uses the existing `Chip` pattern — no new libraries
- Sort persists across user-switches (it's a UI preference, not permission-scoped)
- Active direction visually indicated (your call how)
- Does not break existing filter tests; write at least one test for the sort logic

---

### Option B — Wire the Recommendations panel

**Goal:** The API has a `/api/recommendations` endpoint that always returns `[]`. Make it useful and build the UI panel.

Read first: `app/api/recommendations/route.ts`, `lib/mock-recommendation-service.ts`, `app/page.tsx`

**API** (`app/api/recommendations/route.ts`):
- Accept `userId` as a query param — return `400` if missing or empty
- Call `getMockRecommendations(userId)` from `lib/mock-recommendation-service.ts`
- Return `200` with `{ data: [...] }`

**Frontend:**
- A `useRecommendations(userId)` custom hook — not inline `useEffect` in the page component
- Handles **loading**, **error**, and **data** states explicitly
- Re-fetches when `userId` changes; does not re-fetch on unrelated state changes
- Panel on the dashboard with all three states visually distinct
- Must not block or waterfall with the main item list
- At least one test for the hook (mock `fetch`)

---

## Phase 3 — Review & Discuss (~15 min)

1. Walk me through every issue you found in Phase 1. Start with what you'd block the PR on.
2. Walk through your implementation. What was the decision that took the most thought?
3. **Option A:** If sort needed to be shareable via URL, what specifically would change? What breaks first?
4. **Option B:** A user rapidly switches between five users in 2 seconds. What happens in your hook implementation? Did you handle it?
5. The permission filter runs entirely client-side. A senior engineer says "the API also checks permissions, so this is fine." When are they right, and when are they dangerously wrong?
6. Where did AI help during Phase 2, and where did you have to correct it or work around it?

---

## Note

The interviewer may give you one additional challenge verbally. It will not be in this document.
