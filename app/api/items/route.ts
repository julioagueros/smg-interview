import { NextResponse, type NextRequest } from 'next/server'
import { db } from '@/lib/db'

// ─── Types ────────────────────────────────────────────────────────────────────

interface ItemRow {
  id: string
  title: string
  description: string
  status: string
  priority: string
  source_id: string
  assignee_id: string | null
  created_at: string
  updated_at: string
}

// ─── GET /api/items ───────────────────────────────────────────────────────────
//
// Supports optional query params: status, priority, sourceId, search
//
// BE-1 Exercise: This route fetches items and then fetches tags for each item
// in a loop — a classic N+1 query pattern. It makes 1 + N database round trips.
//
// The fix is to either:
//   a) Use a JOIN query to fetch tags alongside items in a single query.
//   b) Fetch all relevant tags in one query and merge in application code.
//      (See lib/db.ts → getTagsForItems() for the efficient version.)
//
// BE-6 Exercise (Pagination): This route currently returns ALL matching items.
// Add offset-based pagination using `page` and `pageSize` query params.
// Return a total count alongside the data so the client can render page controls.
// Then discuss: when would cursor-based pagination be a better choice?

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl

  const status   = searchParams.get('status')
  const priority = searchParams.get('priority')
  const sourceId = searchParams.get('sourceId')
  const search   = searchParams.get('search')

  // Build a dynamic WHERE clause
  const conditions: string[] = []
  const params: (string | number)[] = []

  if (status)   { conditions.push(`status = ?`);    params.push(status) }
  if (priority) { conditions.push(`priority = ?`);  params.push(priority) }
  if (sourceId) { conditions.push(`source_id = ?`); params.push(sourceId) }
  if (search) {
    conditions.push(`(title LIKE ? OR description LIKE ?)`)
    params.push(`%${search}%`, `%${search}%`)
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''

  // TODO (BE-6): Add pagination here.
  // const page     = Math.max(1, parseInt(searchParams.get('page') ?? '1'))
  // const pageSize = Math.max(1, Math.min(100, parseInt(searchParams.get('pageSize') ?? '20')))
  // const offset   = (page - 1) * pageSize
  // Then use: SELECT * FROM items ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?
  // And:      SELECT COUNT(*) AS total FROM items ${where}

  const items = db.prepare(`SELECT * FROM items ${where} ORDER BY created_at DESC`).all(...params) as ItemRow[]

  // BUG (BE-1 — N+1 Query):
  // This loop executes one additional SELECT per item to fetch its tags.
  // With 25 items it's 26 total queries. At scale (1000+ items) this is a
  // serious performance problem.
  //
  // Fix option A: use getTagsForItems(ids) from lib/db.ts (one bulk query).
  // Fix option B: JOIN item_tags in the main query and aggregate in SQL.
  const itemsWithTags = items.map(item => {
    const tags = db
      .prepare(`SELECT tag FROM item_tags WHERE item_id = ?`)
      .all(item.id) as { tag: string }[]

    return {
      id:          item.id,
      title:       item.title,
      description: item.description,
      status:      item.status,
      priority:    item.priority,
      sourceId:    item.source_id,
      assigneeId:  item.assignee_id,
      createdAt:   item.created_at,
      updatedAt:   item.updated_at,
      tags:        tags.map(t => t.tag),
    }
  })

  return NextResponse.json({
    data:     itemsWithTags,
    total:    itemsWithTags.length,
    page:     1,
    pageSize: itemsWithTags.length,
  })
}

// ─── POST /api/items ──────────────────────────────────────────────────────────
//
// BE-7 Exercise: Implement this endpoint.
//
// Requirements:
//   1. Parse and validate the request body. Required fields:
//        title (string, non-empty)
//        description (string, non-empty)
//        status ('pending' | 'active' | 'resolved')
//        priority ('low' | 'medium' | 'high')
//        sourceId (string, non-empty)
//      Optional:
//        assigneeId (string | null)
//        tags (string[])
//
//   2. Insert the item into the database. Generate a unique ID.
//      Hint: crypto.randomUUID() or `item-${Date.now()}` for simplicity.
//
//   3. Insert tags into item_tags in the same transaction.
//
//   4. Return 201 Created with the new item in the response body.
//      Return 400 Bad Request with a descriptive error if validation fails.
//
// Discussion after implementation:
//   - Why use a transaction for item + tags insert?
//   - What HTTP status code does a successful POST return?
//   - How would you add Zod for request body validation?

export async function POST(_request: NextRequest) {
  // TODO: implement
  return NextResponse.json({ error: 'Not implemented' }, { status: 501 })
}
