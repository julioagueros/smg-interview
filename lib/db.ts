/**
 * Database singleton — better-sqlite3
 *
 * Exports a single shared `db` instance. Uses a global variable so that
 * Next.js hot reload in development does not open multiple connections.
 *
 * WAL mode is enabled for better concurrent read performance.
 * Foreign key enforcement is on — don't turn it off.
 */
import BetterSqlite3, { type Database } from 'better-sqlite3'
import path from 'path'
import { initDb } from './db-init'

const DB_PATH = path.join(process.cwd(), 'interview.db')

declare global {
  // eslint-disable-next-line no-var
  var _db: Database | undefined
}

function createDb(): Database {
  const database = new BetterSqlite3(DB_PATH)
  database.pragma('journal_mode = WAL')
  database.pragma('foreign_keys = ON')
  initDb(database)
  return database
}

export const db: Database = globalThis._db ?? (globalThis._db = createDb())

// ─── Query helpers ─────────────────────────────────────────────────────────────

/**
 * Fetches tags for a single item.
 * Used in routes that retrieve one item at a time.
 */
export function getTagsForItem(itemId: string): string[] {
  const rows = db
    .prepare(`SELECT tag FROM item_tags WHERE item_id = ? ORDER BY tag`)
    .all(itemId) as { tag: string }[]
  return rows.map(r => r.tag)
}

/**
 * Fetches all tags grouped by item ID.
 * Efficient bulk version — one query instead of N.
 */
export function getTagsForItems(itemIds: string[]): Map<string, string[]> {
  if (itemIds.length === 0) return new Map()

  const placeholders = itemIds.map(() => '?').join(', ')
  const rows = db
    .prepare(
      `SELECT item_id, tag FROM item_tags
       WHERE item_id IN (${placeholders})
       ORDER BY item_id, tag`
    )
    .all(...itemIds) as { item_id: string; tag: string }[]

  const map = new Map<string, string[]>()
  for (const row of rows) {
    const existing = map.get(row.item_id) ?? []
    existing.push(row.tag)
    map.set(row.item_id, existing)
  }
  return map
}
