# Challenge Prompt — Junior Backend

**Time:** 60 minutes — three phases  
**Focus:** REST API design, SQL fundamentals, HTTP semantics, input validation

---

## The App

**Interview Repo** is a work item tracker backed by a SQLite database. The API is built with Next.js 15 Route Handlers. Items have a status, priority, tags, and belong to a data source.

**Stack:** Next.js 15 · TypeScript · Node.js · SQLite (`better-sqlite3`) · Jest

```bash
npm install && npm run dev   # → http://localhost:3000
```

**Try the live API:**
```bash
curl http://localhost:3000/api/items
curl http://localhost:3000/api/items/item-1
curl http://localhost:3000/api/items/nonexistent-id
```

---

## Phase 1 — Warm-Up & Baseline (~15 min)

**Please share your screen now if you haven't already.**

No AI tools this phase. The interviewer is watching how you read and reason — not how fast you type.

### Orientation (5 min) — explore freely, no direction

Spend 5 minutes exploring the repo however you'd approach an unfamiliar backend codebase. Navigate wherever feels natural. Talk through what you're reading.

At the end, the interviewer will ask: *"What does this app's backend do? What data does it store and serve? What's the first thing you'd want to understand better?"*

### Code Reading (10 min) — no AI, no typing

Open and read without modifying:

- `lib/db-init.ts`
- `app/api/items/route.ts`
- `app/api/items/[id]/route.ts`

Talk through the following:

**1. The schema**
- What tables exist? Describe the relationship between `items` and `item_tags` in your own words.
- What does `REFERENCES items(id) ON DELETE CASCADE` do? When does it matter?
- Pick one index in the schema. Why does it exist, and what queries does it help?

**2. `GET /api/items`**
- Walk through what happens when a request comes in. What SQL runs?
- Count the SQL queries executed for a response containing 20 items. Give me the exact number. Is that a concern?

**3. `GET /api/items/[id]`**
- Run `curl http://localhost:3000/api/items/nonexistent-id`. What status code do you get? What should you get, and why?

**4. `POST /api/items`**
- Read the handler. What does it currently do? What would you expect it to do?

---

## Phase 2 — Build with AI (~30 min)

All tools open. Use whatever you'd use on the job.

The interviewer will observe how you work. Think out loud where you can.

### Task 1 — Add pagination to `GET /api/items` (12 min)

**File:** `app/api/items/route.ts`

The endpoint returns all items. Add offset-based pagination.

Requirements:
- Accept `page` (integer ≥ 1, default `1`) and `pageSize` (integer 1–100, default `20`) as query params
- Return `400` with a descriptive error for invalid values
- Response shape:
  ```json
  { "data": [...], "total": 42, "page": 1, "pageSize": 20 }
  ```
  `total` must be the count of items matching the **current filters** — not `COUNT(*)` of the whole table
- Existing `status`, `priority`, and `search` filters must still work

**Verify:**
```bash
curl "http://localhost:3000/api/items?page=1&pageSize=5"
curl "http://localhost:3000/api/items?page=2&pageSize=5"
curl "http://localhost:3000/api/items?pageSize=0"
curl "http://localhost:3000/api/items?status=active&page=1&pageSize=5"
```

### Task 2 — Implement `POST /api/items` (18 min)

**File:** `app/api/items/route.ts`

The handler returns `501 Not Implemented`. Implement it.

Requirements:
- Accept JSON: `title` (required string), `sourceId` (required string), `status` (optional, default `"pending"`), `priority` (optional, default `"medium"`), `tags` (optional string array, default `[]`)
- Return `400` with a clear message if `title` or `sourceId` is missing or an empty string
- Generate `id` as `'item-' + Date.now()`
- Insert the item row and any tag rows — **use a single transaction** for both inserts
- Return `201` with the full created item including its `tags` array

**Verify:**
```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"title":"New bug","sourceId":"src-alpha","tags":["urgent","backend"]}'

curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"sourceId":"src-alpha"}'  # → 400
```

---

## Phase 3 — Review & Discuss (~15 min)

1. Walk me through your pagination implementation. The `total` field — what SQL produces it, and why does it need to match the same filter conditions as `data`?
2. For `POST`: you used a transaction for the item + tags insert. What would happen if you didn't — describe a specific failure scenario.
3. Walk me through every HTTP status code your implementation uses and why each is the right choice.
4. `POST` generates IDs with `Date.now()`. Two requests arrive in the same millisecond — what specifically happens in the database? What would you use instead in production?
5. Where did AI help during Phase 2? Was there anything it generated that you had to fix or adjust?

---

## Note

The interviewer may give you one additional challenge verbally. It will not be in this document.
