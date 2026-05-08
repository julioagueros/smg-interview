import type { Database } from 'better-sqlite3'
import { MOCK_USERS, MOCK_ITEMS } from './mock-data'

// ─── Schema ───────────────────────────────────────────────────────────────────

const SCHEMA = /* sql */ `
  CREATE TABLE IF NOT EXISTS users (
    id         TEXT PRIMARY KEY,
    name       TEXT NOT NULL,
    email      TEXT NOT NULL UNIQUE,
    role       TEXT NOT NULL DEFAULT 'member'
                    CHECK (role IN ('admin', 'member', 'viewer')),
    avatar_url TEXT
  );

  CREATE TABLE IF NOT EXISTS user_sources (
    user_id   TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    source_id TEXT NOT NULL,
    PRIMARY KEY (user_id, source_id)
  );

  CREATE TABLE IF NOT EXISTS items (
    id          TEXT PRIMARY KEY,
    title       TEXT NOT NULL,
    description TEXT NOT NULL,
    status      TEXT NOT NULL DEFAULT 'pending'
                      CHECK (status IN ('pending', 'active', 'resolved')),
    priority    TEXT NOT NULL DEFAULT 'medium'
                      CHECK (priority IN ('low', 'medium', 'high')),
    source_id   TEXT NOT NULL,
    assignee_id TEXT REFERENCES users (id) ON DELETE SET NULL,
    created_at  TEXT NOT NULL,
    updated_at  TEXT NOT NULL
  );

  -- Indexes for common filter/sort queries
  CREATE INDEX IF NOT EXISTS idx_items_status      ON items (status);
  CREATE INDEX IF NOT EXISTS idx_items_priority    ON items (priority);
  CREATE INDEX IF NOT EXISTS idx_items_source_id   ON items (source_id);
  CREATE INDEX IF NOT EXISTS idx_items_assignee_id ON items (assignee_id);
  CREATE INDEX IF NOT EXISTS idx_items_created_at  ON items (created_at);

  CREATE TABLE IF NOT EXISTS item_tags (
    item_id TEXT NOT NULL REFERENCES items (id) ON DELETE CASCADE,
    tag     TEXT NOT NULL,
    PRIMARY KEY (item_id, tag)
  );

  CREATE INDEX IF NOT EXISTS idx_item_tags_item_id ON item_tags (item_id);

  CREATE TABLE IF NOT EXISTS comments (
    id         TEXT PRIMARY KEY,
    item_id    TEXT NOT NULL REFERENCES items (id) ON DELETE CASCADE,
    author_id  TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    body       TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
  );

  CREATE INDEX IF NOT EXISTS idx_comments_item_id ON comments (item_id);
`

// ─── Seed ─────────────────────────────────────────────────────────────────────

function isSeeded(db: Database): boolean {
  const row = db.prepare(`SELECT COUNT(*) AS count FROM items`).get() as { count: number }
  return row.count > 0
}

export function initDb(db: Database): void {
  db.exec(SCHEMA)

  if (isSeeded(db)) return

  const insertUser = db.prepare(`
    INSERT OR IGNORE INTO users (id, name, email, role, avatar_url)
    VALUES (@id, @name, @email, @role, @avatarUrl)
  `)
  const insertUserSource = db.prepare(`
    INSERT OR IGNORE INTO user_sources (user_id, source_id)
    VALUES (@userId, @sourceId)
  `)
  const insertItem = db.prepare(`
    INSERT OR IGNORE INTO items
      (id, title, description, status, priority, source_id, assignee_id, created_at, updated_at)
    VALUES
      (@id, @title, @description, @status, @priority, @sourceId, @assigneeId, @createdAt, @updatedAt)
  `)
  const insertTag = db.prepare(`
    INSERT OR IGNORE INTO item_tags (item_id, tag) VALUES (@itemId, @tag)
  `)

  const seedAll = db.transaction(() => {
    for (const user of MOCK_USERS) {
      insertUser.run({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatarUrl: user.avatarUrl,
      })
      for (const sourceId of user.sourceIds) {
        insertUserSource.run({ userId: user.id, sourceId })
      }
    }

    for (const item of MOCK_ITEMS) {
      insertItem.run({
        id: item.id,
        title: item.title,
        description: item.description,
        status: item.status,
        priority: item.priority,
        sourceId: item.sourceId,
        assigneeId: item.assigneeId,
        createdAt: item.createdAt,
        updatedAt: item.updatedAt,
      })
      for (const tag of item.tags) {
        insertTag.run({ itemId: item.id, tag })
      }
    }
  })

  seedAll()
}
