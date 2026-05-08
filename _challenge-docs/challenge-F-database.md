# Challenge F — Database Layer Challenges

**Type:** Backend Implementation  
**Stack:** SQLite via `better-sqlite3`, Next.js Route Handlers  
**Difficulty:** Junior (BE-6 pagination) → Mid (BE-7/BE-8 CRUD) → Senior (BE-1 N+1, BE-9 transactions, BE-10 schema design)  
**Estimated Time:** 20–45 minutes depending on which challenges are assigned

---

## Database Overview

The app uses SQLite (via `better-sqlite3`) with the following schema:

```sql
users          id, name, email, role, avatar_url
user_sources   user_id, source_id              -- which sources a user can access
items          id, title, description, status, priority, source_id, assignee_id, created_at, updated_at
item_tags      item_id, tag                    -- many-to-many
comments       id, item_id, author_id, body, created_at
```

The database file (`interview.db`) is seeded automatically on first run from the mock data.
Candidates can inspect it with: `sqlite3 interview.db` or any SQLite GUI.

---

## BE-1 — N+1 Query Bug (Mid–Senior)

### Location
`app/api/items/route.ts` — the `GET` handler

### The Bug
```typescript
// The route fetches items in one query, then runs a separate SELECT per item for tags.
// With 25 items: 1 + 25 = 26 queries total. At 1,000 items: 1,001 queries.
const items = db.prepare(`SELECT * FROM items ${where}`).all()
const itemsWithTags = items.map(item => {
  const tags = db.prepare(`SELECT tag FROM item_tags WHERE item_id = ?`).all(item.id)
  return { ...item, tags: tags.map(t => t.tag) }
})
```

### What to Look For
- Does the candidate recognise the pattern without being told the name "N+1"?
- Do they know how to detect it? (logging, query count, `EXPLAIN QUERY PLAN`)
- Do they reach for the right fix?

### Fix Option A — Bulk fetch in application code (already in lib/db.ts)
```typescript
import { getTagsForItems } from '@/lib/db'

const items = db.prepare(`SELECT * FROM items ${where}`).all() as ItemRow[]
const ids   = items.map(i => i.id)
const tagsMap = getTagsForItems(ids)         // one query for all tags

const itemsWithTags = items.map(item => ({
  ...item,
  tags: tagsMap.get(item.id) ?? [],
}))
```

### Fix Option B — SQL aggregation (most elegant)
```sql
SELECT
  i.*,
  GROUP_CONCAT(t.tag, ',') AS tags_csv
FROM items i
LEFT JOIN item_tags t ON t.item_id = i.id
WHERE <conditions>
GROUP BY i.id
ORDER BY i.created_at DESC
```
Then split `tags_csv` by comma in application code.

### Discussion
- "How would you detect this in a production app?" (slow query log, APM tracing, `EXPLAIN`)
- "At what N does this become a real problem?" (depends on query time, but 100+ is noticeable)
- "Is GROUP_CONCAT always safe?" (NULL handling, separator collisions with data)

---

## BE-6 — Pagination (Junior–Mid)

### Location
`app/api/items/route.ts` — the `GET` handler (commented-out TODO)

### Task
The endpoint currently returns all matching items. Add offset-based pagination.

**Params to support:** `page` (default: 1), `pageSize` (default: 20, max: 100)

### Reference Solution
```typescript
const page     = Math.max(1, parseInt(searchParams.get('page') ?? '1'))
const pageSize = Math.max(1, Math.min(100, parseInt(searchParams.get('pageSize') ?? '20')))
const offset   = (page - 1) * pageSize

const items = db
  .prepare(`SELECT * FROM items ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`)
  .all(...params, pageSize, offset) as ItemRow[]

const { total } = db
  .prepare(`SELECT COUNT(*) AS total FROM items ${where}`)
  .get(...params) as { total: number }

return NextResponse.json({
  data:     itemsWithTags,
  total,
  page,
  pageSize,
  totalPages: Math.ceil(total / pageSize),
})
```

### Discussion After Implementation
- "What's wrong with offset pagination at scale?" (slow at high offsets — DB must scan and discard)
- "When would you use cursor-based pagination instead?" (infinite scroll, real-time data, large datasets)
- "How would cursor pagination work for this dataset?" (e.g. `?after=<last_created_at>&afterId=<last_id>`)
- "What happens if `pageSize` is 0 or -1? What if someone passes `pageSize=999999`?" (input sanitisation)

### Difficulty
**Junior.** The SQL is straightforward. The signal is whether they think about the max `pageSize`
guard and what to return in the response envelope (total count, total pages).

---

## BE-7 — POST /api/items (Mid)

### Location
`app/api/items/route.ts` — the `POST` handler stub

### Task
Implement the POST endpoint to create a new item.

### Reference Solution
```typescript
export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  // Validate required fields
  if (
    typeof body !== 'object' || body === null ||
    typeof (body as any).title !== 'string' || !(body as any).title.trim() ||
    typeof (body as any).description !== 'string' ||
    !['pending', 'active', 'resolved'].includes((body as any).status) ||
    !['low', 'medium', 'high'].includes((body as any).priority) ||
    typeof (body as any).sourceId !== 'string' || !(body as any).sourceId.trim()
  ) {
    return NextResponse.json(
      { error: 'Missing or invalid required fields: title, description, status, priority, sourceId' },
      { status: 400 }
    )
  }

  const data = body as {
    title: string; description: string; status: string
    priority: string; sourceId: string; assigneeId?: string | null; tags?: string[]
  }

  const id  = `item-${crypto.randomUUID()}`
  const now = new Date().toISOString()

  const insertItem = db.prepare(`
    INSERT INTO items (id, title, description, status, priority, source_id, assignee_id, created_at, updated_at)
    VALUES (@id, @title, @description, @status, @priority, @sourceId, @assigneeId, @now, @now)
  `)
  const insertTag = db.prepare(
    `INSERT OR IGNORE INTO item_tags (item_id, tag) VALUES (?, ?)`
  )

  db.transaction(() => {
    insertItem.run({ id, title: data.title.trim(), description: data.description,
      status: data.status, priority: data.priority, sourceId: data.sourceId,
      assigneeId: data.assigneeId ?? null, now })
    for (const tag of data.tags ?? []) {
      insertTag.run(id, tag.trim().toLowerCase())
    }
  })()

  const created = db.prepare(`SELECT * FROM items WHERE id = ?`).get(id) as any
  return NextResponse.json({ data: created }, { status: 201 })
}
```

### Signal Checklist
- Returns `201 Created` (not 200)
- Uses a transaction for item + tags
- Guards `pageSize` / `assigneeId` with null coalescing
- Validates all required fields before hitting the DB
- Handles malformed JSON separately from missing fields

### With Zod (bonus, install `npm install zod`)
```typescript
import { z } from 'zod'

const CreateItemSchema = z.object({
  title:       z.string().min(1),
  description: z.string(),
  status:      z.enum(['pending', 'active', 'resolved']),
  priority:    z.enum(['low', 'medium', 'high']),
  sourceId:    z.string().min(1),
  assigneeId:  z.string().nullable().optional(),
  tags:        z.array(z.string()).optional().default([]),
})

const result = CreateItemSchema.safeParse(await request.json())
if (!result.success) {
  return NextResponse.json({ error: result.error.flatten() }, { status: 400 })
}
```

---

## BE-8 — PUT /api/items/:id — Partial Update (Mid)

### Location
`app/api/items/[id]/route.ts` — the `PUT` handler stub

### Task
Implement a partial update endpoint. Only update fields that are present in the body.

### Key Concept — Dynamic UPDATE
```typescript
const allowed = ['title', 'description', 'status', 'priority', 'source_id', 'assignee_id']
const updates: string[] = []
const values: unknown[]  = []

if (body.title !== undefined)    { updates.push('title = ?');      values.push(body.title) }
if (body.status !== undefined)   { updates.push('status = ?');     values.push(body.status) }
// ... etc

updates.push('updated_at = ?')
values.push(new Date().toISOString())
values.push(id)  // for WHERE clause

db.prepare(`UPDATE items SET ${updates.join(', ')} WHERE id = ?`).run(...values)
```

### Discussion
- "This endpoint is named PUT but behaves like PATCH. What's the difference?"
  - PUT: replace the entire resource (client sends all fields)
  - PATCH: partial update (client sends only what changed)
- "Why must tag replacement be transactional?"
  - DELETE + INSERT pair — if INSERT fails, you've lost the tags

---

## BE-9 — DELETE /api/items/:id — Cascades & Soft Delete (Mid–Senior)

### Location
`app/api/items/[id]/route.ts` — the `DELETE` handler stub

### Reference Solution
```typescript
export async function DELETE(_req: NextRequest, { params }: ...) {
  const { id } = await params

  const existing = db.prepare(`SELECT id FROM items WHERE id = ?`).get(id)
  if (!existing) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  // foreign_keys = ON means item_tags and comments cascade automatically
  db.prepare(`DELETE FROM items WHERE id = ?`).run(id)

  return new NextResponse(null, { status: 204 })
}
```

### Discussion
- "What happens if `PRAGMA foreign_keys` is OFF?" (item_tags rows become orphans)
- "When is soft delete better than hard delete?"
  - Audit trail requirements, undo functionality, referential integrity
  - Implement as: `UPDATE items SET status = 'archived' WHERE id = ?`
- "How would you implement a trash/restore feature on top of this?"

---

## BE-10 — Schema Design (Senior)

### Setup
Present this prompt verbally — no existing code to look at.

> "The product team wants to add a `comments` table to items. Each comment has:
> a body, an author (a user), and a timestamp. The `comments` table already
> exists in the schema (check `lib/db-init.ts`). Implement:
>   1. `GET /api/items/:id/comments` — return all comments for an item, newest first
>   2. `POST /api/items/:id/comments` — add a comment"

### What to Look For
- Do they check the existing schema before designing (`lib/db-init.ts`)?
- Do they validate that the item exists before inserting a comment?
- Do they return the author's name (requires a JOIN) or just `author_id`?
- Do they paginate the comments response?
- Do they think about what index would make this query fast? (`idx_comments_item_id` already exists)

### Reference Solution (GET)
```typescript
export async function GET(_req: NextRequest, { params }: ...) {
  const { id } = await params

  const item = db.prepare(`SELECT id FROM items WHERE id = ?`).get(id)
  if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const comments = db.prepare(`
    SELECT c.id, c.body, c.created_at,
           u.id AS author_id, u.name AS author_name
    FROM comments c
    JOIN users u ON u.id = c.author_id
    WHERE c.item_id = ?
    ORDER BY c.created_at DESC
  `).all(id)

  return NextResponse.json({ data: comments })
}
```

---

## Difficulty Summary

| Challenge | Level | Primary Skill |
|-----------|-------|---------------|
| BE-6 (Pagination) | Junior–Mid | SQL LIMIT/OFFSET, response envelope design |
| BE-7 (POST create) | Mid | Input validation, transactions, HTTP conventions |
| BE-8 (PUT update) | Mid | Dynamic SQL, PATCH vs PUT semantics |
| BE-9 (DELETE) | Mid | FK cascades, soft delete tradeoffs |
| BE-1 (N+1 fix) | Mid–Senior | Query analysis, JOIN vs app-level aggregation |
| BE-10 (Schema design) | Senior | Schema design, JOINs, index reasoning |

---

## AI Trap Moments (Phase 2 Observation Guide)

When candidates implement these tasks using AI tools, watch for these common failure modes. Do not prompt toward them — observe whether the candidate catches them independently.

| Challenge | AI Trap | What to watch for |
|---|---|---|
| BE-6 Pagination | AI generates `SELECT COUNT(*) FROM items` for `total` — ignoring active filters | Does the candidate test `total` with a status filter applied? Does it still say the full item count? |
| BE-7 POST create | AI inserts item and tags in two separate statements, no transaction | Does the candidate wrap both inserts in `db.transaction(fn)`? Do they catch it if AI didn't? |
| BE-8 PUT update | Same as BE-7 — AI almost always generates non-transactional tag replacement | Does the candidate proactively add a transaction, or only notice when the explicit requirement is pointed out? |
| BE-9 DELETE soft | AI implements the DELETE handler correctly but forgets to update `GET /api/items/[id]` to exclude soft-deleted items | Does the candidate test `GET /api/items/[id]` with a deleted ID and verify the response? |
| BE-1 N+1 fix | AI fixes the N+1 correctly but may drop the `tags` array from the response shape | Does the candidate verify the response shape is unchanged after the fix? |

See `interviewer-guide.md` for full Phase 2 observation guidance.

---

## Verbal Extension Challenges

If the candidate finishes early or you want to probe deeper, use one of the following. These are not in the candidate-facing prompt. Deliver them verbally.

**BE-VE-1 — The Race Condition** (Junior/Mid, ~4 min)
> "Your POST uses `'item-' + Date.now()` as the ID. Two requests arrive in the same millisecond. What specifically happens in the database, and what would you use instead?"
Look for: SQLite PRIMARY KEY violation; solution = `crypto.randomUUID()` or `nanoid`.

**BE-VE-2 — The Pagination Lie** (Mid, ~5 min)
> "Your endpoint returns `total: 47`. A UI engineer calls `GET /api/items?pageSize=47` expecting to get the same 47 items as across 5 pages. Is that guaranteed?"
Look for: offset pagination is not stable — inserts between requests cause page drift; cursor-based pagination solves this.

**BE-VE-3 — The Soft Delete Archaeology Problem** (Senior, ~5 min)
> "Six months later, 150,000 of 200,000 items are soft-deleted. The most common query is `GET /api/items?status=active`. What's happening to performance?"
Look for: `WHERE deleted_at IS NULL` can't use the status index efficiently; solutions = partial index on `(status) WHERE deleted_at IS NULL`, archival job, or separate `deleted_items` table.

Full rubric and scoring criteria: see `scoring-rubric.md`.
