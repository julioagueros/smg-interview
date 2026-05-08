# Challenge Prompt — Mid-Level Backend

**Time:** 60 minutes — three phases  
**Focus:** SQL query performance, REST CRUD, input validation, transactions, error handling

---

## The App

**Interview Repo** is a work item tracker backed by a SQLite database. The API is built with Next.js 15 Route Handlers. Items have a status, priority, tags, and belong to a data source.

**Stack:** Next.js 15 · TypeScript · Node.js · SQLite (`better-sqlite3`) · Jest

```bash
npm install && npm run dev   # → http://localhost:3000
```

**Key files:**
```
lib/db-init.ts              — schema and seed data
lib/db.ts                   — DB connection + getTagsForItem / getTagsForItems utilities
app/api/items/route.ts      — GET all items, POST create
app/api/items/[id]/route.ts — GET, PUT, DELETE single item
```

---

## Phase 1 — Warm-Up & Baseline (~15 min)

**Please share your screen now if you haven't already.**

No AI tools this phase. The interviewer is watching how you read and reason.

### Orientation (5 min) — explore freely, no direction

Spend 5 minutes exploring the repo as you would on your first day on this team. Navigate wherever feels natural and talk through what you're reading.

At the end, the interviewer will ask: *"What does this backend do? What are the data models? What's the first thing that stood out to you — good or bad?"*

### Code Reading (10 min) — no AI, no typing

Open and read without modifying:

- `lib/db.ts`
- `app/api/items/route.ts`
- `app/api/items/[id]/route.ts`

Talk through the following:

**1. The tag fetch in `GET /api/items`**
- Walk through the code that fetches tags for items. Count the SQL queries executed for a response with 25 items — exact number.
- This pattern has a well-known name. What is it, and why is it a problem at scale?
- `lib/db.ts` exports `getTagsForItem` and `getTagsForItems`. What's the difference? Which belongs in a list endpoint?

**2. Error handling in `GET /api/items/[id]`**
- Run `curl http://localhost:3000/api/items/nonexistent-id`. What status code comes back? What should it be?
- What in the code produces the wrong behaviour? Is there more than one problem?

**3. The `PUT` and `DELETE` stubs**
- Before implementing `PUT`: what inputs need validation? What are the failure cases and what should each return?
- `PUT` must update tags. Tags live in a separate table. Describe the sequence of steps. What could go wrong if those steps aren't atomic — describe a specific failure scenario?

---

## Phase 2 — Build with AI (~30 min)

All tools open. Use whatever you'd use on the job.

The interviewer will observe how you work — your prompting, how you evaluate AI output, how you debug. Think out loud.

### Task 1 — Fix the N+1 query (8 min)

**File:** `app/api/items/route.ts`

Tags are fetched in a loop — one query per item. Fix it so tags for all items are fetched in a **single SQL query** regardless of result set size. Use `getTagsForItems` from `lib/db.ts`.

The response shape must be unchanged — each item must still have a `tags` string array.

### Task 2 — Add pagination (10 min)

**File:** `app/api/items/route.ts`

Requirements:
- Accept `page` (default `1`) and `pageSize` (default `20`, max `100`) as query params
- Return `400` for out-of-range values
- Response: `{ "data": [...], "total": 42, "page": 1, "pageSize": 20 }`
  - `total` = count of items matching the **current filters**, not `COUNT(*)` of the whole table
- Existing `status`, `priority`, `search` filters must work alongside pagination

### Task 3 — Implement `PUT /api/items/:id` (12 min)

**File:** `app/api/items/[id]/route.ts`

Partial update (patch semantics):

- Accepts any subset of: `title`, `status`, `priority`, `tags`
- Returns `400` if the body is empty or has no recognised fields
- Returns `404` if the item doesn't exist
- Tag replacement must be **atomic**: delete existing `item_tags` rows and insert new ones in a **single transaction**
- Returns `200` with the full updated item including the recalculated `tags` array
- Does not allow updating `id`, `sourceId`, or `createdAt`

**Verify:**
```bash
curl -X PUT http://localhost:3000/api/items/item-1 \
  -H "Content-Type: application/json" \
  -d '{"status":"resolved","tags":["fixed","v2"]}'

curl -X PUT http://localhost:3000/api/items/nonexistent \
  -H "Content-Type: application/json" \
  -d '{"status":"resolved"}'  # → 404
```

---

## Phase 3 — Review & Discuss (~15 min)

1. Walk me through the N+1 fix. How does `getTagsForItems` work — what SQL does it use, and what does `GROUP_CONCAT` return for an item with zero tags?
2. For `PUT` with tag replacement: you used a transaction. Walk me through a specific failure scenario that would occur without it.
3. Your `total` in pagination — does it use the same filter conditions as the `data` query? Walk me through the SQL. What would a user see if they didn't match?
4. `PUT` currently allows setting `status` to any string. What would you add to prevent invalid values?
5. Where did AI help during Phase 2? Was there anything it generated that didn't match the spec or the codebase's patterns?

---

## Note

The interviewer may give you one additional challenge verbally. It will not be in this document.
