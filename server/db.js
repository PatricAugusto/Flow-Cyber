import fs from 'node:fs'
import path from 'node:path'
import { createClient } from '@libsql/client'

const isTursoUrl = Boolean(process.env.TURSO_DATABASE_URL)
const dataDirectory = path.resolve(process.cwd(), 'data')

if (!isTursoUrl) fs.mkdirSync(dataDirectory, { recursive: true })

export const db = createClient({
  url: process.env.TURSO_DATABASE_URL || `file:${path.join(dataDirectory, 'flow-cyber.sqlite')}`,
  authToken: process.env.TURSO_AUTH_TOKEN,
})

let initialization

export async function initializeDatabase() {
  if (initialization) return initialization

  initialization = (async () => {
    await db.execute('PRAGMA foreign_keys = ON')
    await db.execute(`
      CREATE TABLE IF NOT EXISTS boards (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `)
    await db.execute(`
      CREATE TABLE IF NOT EXISTS researches (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        status TEXT NOT NULL DEFAULT 'todo',
        priority TEXT NOT NULL DEFAULT 'medium',
        tags TEXT NOT NULL DEFAULT '[]',
        assignee TEXT,
        due_date TEXT,
        board_id INTEGER,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (board_id) REFERENCES boards(id) ON DELETE CASCADE
      )
    `)
    await db.execute(`
      CREATE TABLE IF NOT EXISTS mind_maps (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        board_id INTEGER NOT NULL,
        name TEXT NOT NULL DEFAULT 'Mapa mental',
        content TEXT NOT NULL DEFAULT '{"nodes":[],"edges":[]}',
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (board_id) REFERENCES boards(id) ON DELETE CASCADE
      )
    `)
    await db.execute(`
      CREATE TABLE IF NOT EXISTS research_comments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        research_id INTEGER NOT NULL,
        content TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (research_id) REFERENCES researches(id) ON DELETE CASCADE
      )
    `)
    await db.execute(`
      CREATE TABLE IF NOT EXISTS research_attachments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        research_id INTEGER NOT NULL,
        original_name TEXT NOT NULL,
        stored_name TEXT NOT NULL,
        mime_type TEXT,
        size_bytes INTEGER NOT NULL,
        attachment_data TEXT,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (research_id) REFERENCES researches(id) ON DELETE CASCADE
      )
    `)
    await db.execute(`
      CREATE TABLE IF NOT EXISTS notes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        board_id INTEGER NOT NULL,
        title TEXT NOT NULL DEFAULT '',
        content TEXT NOT NULL DEFAULT '',
        color TEXT NOT NULL DEFAULT 'yellow',
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (board_id) REFERENCES boards(id) ON DELETE CASCADE
      )
    `)

    await db.execute(`
      CREATE TABLE IF NOT EXISTS dossiers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        board_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        template TEXT NOT NULL DEFAULT 'blank',
        content TEXT NOT NULL DEFAULT '[]',
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (board_id) REFERENCES boards(id) ON DELETE CASCADE
      )
    `)

    const researchColumns = await db.execute('PRAGMA table_info(researches)')
    if (!researchColumns.rows.some((column) => column.name === 'board_id')) {
      await db.execute('ALTER TABLE researches ADD COLUMN board_id INTEGER')
    }

    const attachmentColumns = await db.execute('PRAGMA table_info(research_attachments)')
    if (!attachmentColumns.rows.some((column) => column.name === 'attachment_data')) {
      await db.execute('ALTER TABLE research_attachments ADD COLUMN attachment_data TEXT')
    }

    await db.execute(`
      INSERT INTO boards (name, description)
      SELECT 'Quadro principal', 'Pesquisas gerais de cibersegurança'
      WHERE NOT EXISTS (SELECT 1 FROM boards)
    `)
    await db.execute(`
      UPDATE researches SET board_id = (SELECT id FROM boards ORDER BY id LIMIT 1)
      WHERE board_id IS NULL
    `)
    await db.execute(`
      INSERT INTO researches (title, description, status, priority, tags, assignee)
      SELECT 'Analisar vazamento da AWS', 'Investigar exposição de credenciais em ambientes cloud.', 'todo', 'high', '["Cloud","AWS"]', 'Ana Lima'
      WHERE NOT EXISTS (SELECT 1 FROM researches)
    `)
  })()

  return initialization
}

export async function all(sql, params = []) {
  const result = await db.execute({ sql, args: params })
  return result.rows
}

export async function run(sql, params = []) {
  const result = await db.execute({ sql, args: params })
  return {
    id: result.lastInsertRowid ? Number(result.lastInsertRowid) : null,
    changes: Number(result.rowsAffected || 0),
  }
}
