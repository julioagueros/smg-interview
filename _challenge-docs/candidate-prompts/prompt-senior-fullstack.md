# Challenge Prompt — Senior Full-Stack

**Time:** 60 minutes — three phases  
**Focus:** End-to-end ownership — auth/permissions, API design, query optimization, React architecture, production thinking

---

## The App

**Interview Repo** is a work item tracker with a Next.js frontend and a SQLite-backed REST API. Items belong to data sources. Users have permission to see items from specific sources only. Switch users in the header to observe this.

**Stack:** Next.js 15 · TypeScript · React 19 · Zustand · Tailwind CSS · SQLite (`better-sqlite3`) · Jest

```bash
npm install && npm run dev   # → http://localhost:3000
npm test                      # run tests
```

**Key files:**
```
lib/permissions.ts              — client-side permission filter
lib/db-init.ts                  — schema and seed data
lib/db.ts                       — DB connection + getTagsForItems utility
app/api/items/route.ts          — GET all, POST create
app/api/items/[id]/route.ts     — GET one, PUT, DELETE
app/api/recommendations/route.ts — currently returns []
context/auth-context.tsx        — current user, permission filter
```

---

## Phase 1 — Warm-Up & Baseline (~15 min)

**Please share your screen now if you haven't already.**

No AI tools this phase. The interviewer is watching how you read and reason about an unfamiliar codebase.

### Orientation (5 min) — explore freely, no direction

Spend 5 minutes exploring the repo as you would on your first week on this team. Navigate wherever feels natural and talk through what you're reading.

At the end, the interviewer will ask: *"What does this system do? What's the most interesting architectural decision you noticed? What would be your first PR?"*

### Code Review (10 min) — no AI, no typing

Review these files as if they arrived in a PR from a teammate. For each issue: what, why it matters, and what good looks like.

- `lib/permissions.ts`
- `app/api/items/route.ts`
- `app/api/items/[id]/route.ts`
- `components/features/item-list/item-list.tsx`

There are at least five distinct issues across these files.

**The interviewer will ask:**
- *"Which issue would cause a user-visible bug in production tonight — and for which users specifically?"*
- *"Which issue would you block the PR on vs. leave as a follow-up comment?"*
- *"The API has no authentication. A motivated attacker knows the item ID format. What can they do as-is?"*

---

## Phase 2 — Build with AI (~30 min)

All tools open. Use any tools you'd use on the job.

The interviewer will observe how you work — your prompting strategy, how you evaluate output, whether you catch issues in AI-generated code. Think out loud.

Choose one option:

---

### Option A — Fix, optimize, and wire Recommendations

This option spans backend and frontend.

#### Part A-1 — Fix the permission bug (`lib/permissions.ts`, 8 min)
The `filterByPermissions` function has a logic error. Fix it.

Verify:
- **Jordan Kim** sees items from `src-alpha`, `src-beta`, and `src-gamma`
- **Taylor Brooks** sees only `src-gamma` items

Be able to trace exactly which inputs trigger the failure and why.

#### Part A-2 — Fix the N+1 query (`app/api/items/route.ts`, 7 min)
Tags are fetched in a loop — one query per item. Fix it using `getTagsForItems` from `lib/db.ts`. After fixing, tags are fetched in exactly one query regardless of result set size.

#### Part A-3 — Wire the Recommendations panel (15 min)

**API** (`app/api/recommendations/route.ts`):
- Accept `userId` as a query param — `400` if missing or empty
- Call `getMockRecommendations(userId)` from `lib/mock-recommendation-service.ts`
- Return `{ data: [...] }`

**Frontend:**
- A `useRecommendations(userId)` hook — not inline `useEffect` in the page
- Handles **loading**, **error**, and **data** states explicitly
- Re-fetches when `userId` changes; does not re-fetch on unrelated state changes
- Panel on `app/page.tsx` with all three states visually distinct
- Must not block or waterfall with the item list fetch
- At least one test for the hook

---

### Option B — Implement full CRUD + soft delete

Entirely backend.

#### Part B-1 — Fix the N+1 and the 500 (8 min)
- Fix the N+1 in `GET /api/items` (same as A-2)
- Fix `GET /api/items/[id]` to return `404` with `{ "error": "Item not found" }` instead of throwing

#### Part B-2 — Implement `POST /api/items` (7 min)
- Required: `title`, `sourceId` — `400` if missing or empty
- Optional: `status` (default `"pending"`), `priority` (default `"medium"`), `tags` (default `[]`)
- Item + tags inserted in a **single transaction**
- Return `201` with the created item

#### Part B-3 — Implement `PUT /api/items/:id` (8 min)
- Partial update: any subset of `title`, `status`, `priority`, `tags`
- `400` if no valid fields; `404` if not found
- Tag replacement **atomic** (transaction)
- Return `200` with the full updated item

#### Part B-4 — Implement soft delete on `DELETE /api/items/:id` (7 min)
- Add `deleted_at DATETIME` to `items` — schema migration or seed change, your call
- `DELETE` sets `deleted_at` to now instead of removing the row
- `GET /api/items` and `GET /api/items/[id]` exclude soft-deleted items
- Return `204` on success, `404` if not found or already deleted

---

## Phase 3 — Review & Discuss (~15 min)

1. Walk me through every issue you found in Phase 1. Start with what you'd block the PR on.
2. Walk through your implementation. What was the hardest decision?
3. **Option A:** A user rapidly switches between five users in 2 seconds — what happens in your hook? Did you handle it, and how?
4. **Option B:** The soft delete adds `WHERE deleted_at IS NULL` to every query. Six months later, 80% of items are soft-deleted. What happens to query performance and how would you fix it?
5. This app enforces permissions only client-side. A teammate says "the frontend always sends the right user ID." What's the specific exploit, using this codebase?
6. Where did AI help during Phase 2? Was there anything it generated that missed a requirement or didn't fit the codebase?

---

## Note

The interviewer may give you one additional challenge verbally. It will not be in this document.
