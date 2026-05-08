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

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const item = db.prepare(`SELECT * FROM items WHERE id = ?`).get(id) as ItemRow | undefined

  if (!item) {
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

export async function PUT(
  _request: NextRequest,
  _context: { params: Promise<{ id: string }> }
) {
  return NextResponse.json({ error: 'Not implemented' }, { status: 501 })
}

// ─── DELETE /api/items/:id ────────────────────────────────────────────────────

export async function DELETE(
  _request: NextRequest,
  _context: { params: Promise<{ id: string }> }
) {
  return NextResponse.json({ error: 'Not implemented' }, { status: 501 })
}
