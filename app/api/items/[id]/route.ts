import { NextResponse, type NextRequest } from 'next/server'
import { db, getTagsForItem } from '@/lib/db'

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

// ─── GET /api/items/:id ───────────────────────────────────────────────────────
//
// BUG (Exercise A #4 / BE-2):
//   1. The `id` parameter is used directly in a query with no format validation.
//   2. When no item is found, this route throws an unhandled error (500) instead
//      of returning a structured 404 response.
//
// Fix:
//   - Validate `id` is a non-empty string matching a safe pattern before querying.
//   - Return NextResponse.json({ error: 'Not found' }, { status: 404 }) when missing.

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  // BUG: No validation of `id` before use
  const item = db.prepare(`SELECT * FROM items WHERE id = ?`).get(id) as ItemRow | undefined

  if (!item) {
    // BUG: throws 500 instead of returning a proper 404
    throw new Error(`Item "${id}" not found`)
  }

  const tags = getTagsForItem(item.id)

  return NextResponse.json({
    data: {
      id:          item.id,
      title:       item.title,
      description: item.description,
      status:      item.status,
      priority:    item.priority,
      sourceId:    item.source_id,
      assigneeId:  item.assignee_id,
      createdAt:   item.created_at,
      updatedAt:   item.updated_at,
      tags,
    },
  })
}

// ─── PUT /api/items/:id ───────────────────────────────────────────────────────
//
// BE-8 Exercise: Implement this endpoint.
//
// Requirements:
//   1. Validate `id` exists in the database; return 404 if not found.
//   2. Parse and validate the request body (partial update — all fields optional).
//   3. Update only the fields provided in the body (do not overwrite fields
//      that were not included).
//   4. Always update `updated_at` to the current timestamp.
//   5. If `tags` is included in the body, replace the item's tags entirely
//      (delete existing, insert new) inside a transaction.
//   6. Return 200 OK with the updated item.
//
// Discussion after implementation:
//   - What is the difference between PUT (replace) and PATCH (partial update)?
//     Should this endpoint be a PATCH instead?
//   - Why must the tag replacement be wrapped in a transaction?

export async function PUT(
  _request: NextRequest,
  _context: { params: Promise<{ id: string }> }
) {
  // TODO: implement
  return NextResponse.json({ error: 'Not implemented' }, { status: 501 })
}

// ─── DELETE /api/items/:id ────────────────────────────────────────────────────
//
// BE-9 Exercise: Implement this endpoint.
//
// Requirements:
//   1. Validate `id` exists; return 404 if not.
//   2. Delete the item. Foreign key CASCADE rules will delete item_tags
//      automatically — verify this is working (hint: check PRAGMA foreign_keys).
//   3. Return 204 No Content on success. Return no body.
//
// Discussion:
//   - What happens to the item's comments if foreign_keys are OFF?
//   - When is a soft-delete (status = 'archived') preferable to a hard delete?

export async function DELETE(
  _request: NextRequest,
  _context: { params: Promise<{ id: string }> }
) {
  // TODO: implement
  return NextResponse.json({ error: 'Not implemented' }, { status: 501 })
}
