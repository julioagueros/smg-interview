import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

interface UserRow {
  id: string
  name: string
  email: string
  role: string
  avatar_url: string | null
}

/**
 * GET /api/users
 *
 * Returns the list of users (without source permissions).
 * In a real application this would be protected by authentication.
 */
export async function GET() {
  const users = db
    .prepare(`SELECT id, name, email, role, avatar_url FROM users ORDER BY name`)
    .all() as UserRow[]

  return NextResponse.json({
    data: users.map(u => ({
      id:        u.id,
      name:      u.name,
      email:     u.email,
      role:      u.role,
      avatarUrl: u.avatar_url,
    })),
    total: users.length,
  })
}
