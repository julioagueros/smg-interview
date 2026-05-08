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

  const items = db.prepare(`SELECT * FROM items ${where} ORDER BY created_at DESC`).all(...params) as ItemRow[]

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

export async function POST(_request: NextRequest) {
  return NextResponse.json({ error: 'Not implemented' }, { status: 501 })
}
