import fs from 'node:fs'
import path from 'node:path'
import sqlite3 from 'sqlite3'

const dataDirectory = path.resolve(process.cwd(), 'data')
const databasePath = path.join(dataDirectory, 'flow-cyber.sqlite')

fs.mkdirSync(dataDirectory, { recursive: true })

sqlite3.verbose()

export const db = new sqlite3.Database(databasePath)

export function initializeDatabase() {
  db.serialize(() => {
    db.run('DROP TABLE IF EXISTS sessions')
    db.run('DROP TABLE IF EXISTS team_members')
    db.run('DROP TABLE IF EXISTS board_members')
    db.run('DROP TABLE IF EXISTS teams')
    db.run('DROP TABLE IF EXISTS users')
    db.run('PRAGMA foreign_keys = ON')
    db.run('PRAGMA journal_mode = WAL')
    db.run(`
      CREATE TABLE IF NOT EXISTS researches (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        status TEXT NOT NULL DEFAULT 'todo',
        priority TEXT NOT NULL DEFAULT 'medium',
        tags TEXT NOT NULL DEFAULT '[]',
        assignee TEXT,
        due_date TEXT,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `)
    db.run(`
      CREATE TABLE IF NOT EXISTS boards (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `)
    db.run(`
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
    db.run(`
      CREATE TABLE IF NOT EXISTS research_comments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        research_id INTEGER NOT NULL,
        content TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (research_id) REFERENCES researches(id) ON DELETE CASCADE
      )
    `)
    db.run(`
      CREATE TABLE IF NOT EXISTS research_attachments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        research_id INTEGER NOT NULL,
        original_name TEXT NOT NULL,
        stored_name TEXT NOT NULL,
        mime_type TEXT,
        size_bytes INTEGER NOT NULL,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (research_id) REFERENCES researches(id) ON DELETE CASCADE
      )
    `)
    db.run(`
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
    db.all('PRAGMA table_info(mind_maps)', (_error, columns) => {
      if (!columns?.some((column) => column.name === 'name')) {
        db.serialize(() => {
          db.run('ALTER TABLE mind_maps RENAME TO mind_maps_legacy')
          db.run(`
            CREATE TABLE mind_maps (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              board_id INTEGER NOT NULL,
              name TEXT NOT NULL DEFAULT 'Mapa mental',
              content TEXT NOT NULL DEFAULT '{"nodes":[],"edges":[]}',
              created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
              updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
              FOREIGN KEY (board_id) REFERENCES boards(id) ON DELETE CASCADE
            )
          `)
          db.run(`
            INSERT INTO mind_maps (id, board_id, name, content, created_at, updated_at)
            SELECT id, board_id, 'Mapa mental', content, created_at, updated_at
            FROM mind_maps_legacy
          `)
          db.run('DROP TABLE mind_maps_legacy')
        })
      }
    })
    db.run(
      `INSERT INTO boards (name, description)
       SELECT 'Quadro principal', 'Pesquisas gerais de cibersegurança'
       WHERE NOT EXISTS (SELECT 1 FROM boards)`,
    )

    db.all('PRAGMA table_info(researches)', (_error, columns) => {
      if (!columns?.some((column) => column.name === 'board_id')) {
        db.run('ALTER TABLE researches ADD COLUMN board_id INTEGER')
      }
      db.run(
        `UPDATE researches SET board_id = (SELECT id FROM boards ORDER BY id LIMIT 1)
         WHERE board_id IS NULL`,
      )
    })

    db.run(
      `INSERT INTO researches (title, description, status, priority, tags, assignee)
       SELECT 'Analisar vazamento da AWS', 'Investigar exposição de credenciais em ambientes cloud.', 'todo', 'high', '["Cloud","AWS"]', 'Ana Lima'
       WHERE NOT EXISTS (SELECT 1 FROM researches)`,
    )
  })
}

export function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (error, rows) => {
      if (error) reject(error)
      else resolve(rows)
    })
  })
}

export function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function onRun(error) {
      if (error) reject(error)
      else resolve({ id: this.lastID, changes: this.changes })
    })
  })
}

