import { all, run } from '../db.js'
import fs from 'node:fs'
import path from 'node:path'

function serialize(row) {
  if (!row) return null
  return { ...row, tags: JSON.parse(row.tags || '[]') }
}

export const researchRepository = {
  async findAll(boardId) {
    const params = boardId ? [boardId] : []
    const sql = boardId
      ? 'SELECT * FROM researches WHERE board_id = ? ORDER BY created_at DESC'
      : 'SELECT * FROM researches ORDER BY created_at DESC'
    const rows = await all(sql, params)
    return rows.map(serialize)
  },

  async findById(id) {
    const [row] = await all('SELECT * FROM researches WHERE id = ?', [id])
    return serialize(row)
  },

  async create(input) {
    const result = await run(
      `INSERT INTO researches (title, description, status, priority, tags, assignee, due_date, board_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        input.title,
        input.description,
        input.status,
        input.priority,
        JSON.stringify(input.tags),
        input.assignee,
        input.due_date,
        input.board_id,
      ],
    )
    return this.findById(result.id)
  },

  async update(id, fields) {
    if (Object.keys(fields).length === 0) return null

    const entries = Object.entries(fields)
    const setClause = entries.map(([key]) => `${key} = ?`).join(', ')
    const values = entries.map(([key, value]) =>
      key === 'tags' ? JSON.stringify(Array.isArray(value) ? value : []) : value,
    )

    await run(
      `UPDATE researches SET ${setClause}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
      [...values, id],
    )
    return this.findById(id)
  },

  async delete(id) {
    const attachments = await all(
      'SELECT stored_name FROM research_attachments WHERE research_id = ?',
      [id],
    )
    for (const attachment of attachments) {
      const filePath = path.resolve(process.cwd(), 'data', 'uploads', attachment.stored_name)
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath)
    }
    const result = await run('DELETE FROM researches WHERE id = ?', [id])
    return result.changes > 0
  },
}
