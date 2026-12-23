import { all, run } from '../db.js'

export const mindMapRepository = {
  async findAllByBoardId(boardId) {
    const rows = await all(
      'SELECT * FROM mind_maps WHERE board_id = ? ORDER BY created_at ASC',
      [boardId],
    )
    return rows.map((row) => ({
      id: row.id,
      boardId: row.board_id,
      name: row.name,
      content: JSON.parse(row.content || '{"nodes":[],"edges":[]}'),
    }))
  },

  async findById(id) {
    const [row] = await all('SELECT * FROM mind_maps WHERE id = ?', [id])
    if (!row) return null
    return {
      id: row.id,
      boardId: row.board_id,
      name: row.name,
      content: JSON.parse(row.content || '{"nodes":[],"edges":[]}'),
    }
  },

  async create(boardId, name) {
    const result = await run(
      'INSERT INTO mind_maps (board_id, name, content) VALUES (?, ?, ?)',
      [boardId, name, '{"nodes":[],"edges":[]}'],
    )
    return this.findById(result.id)
  },

  async save(id, content) {
    await run(
      'UPDATE mind_maps SET content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [JSON.stringify(content), id],
    )
    return this.findById(id)
  },

  async rename(id, name) {
    await run(
      'UPDATE mind_maps SET name = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [name, id],
    )
    return this.findById(id)
  },

  async delete(id) {
    const result = await run('DELETE FROM mind_maps WHERE id = ?', [id])
    return result.changes > 0
  },
}
