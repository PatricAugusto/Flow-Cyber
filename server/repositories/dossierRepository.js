import { all, run } from '../db.js'

function serialize(row) {
  if (!row) return null
  return {
    id: row.id,
    boardId: row.board_id,
    name: row.name,
    template: row.template,
    blocks: JSON.parse(row.content || '[]'),
  }
}

export const dossierRepository = {
  async findAllByBoardId(boardId) {
    const rows = await all('SELECT * FROM dossiers WHERE board_id = ? ORDER BY created_at ASC, id ASC', [boardId])
    return rows.map(serialize)
  },

  async findById(id) {
    const [row] = await all('SELECT * FROM dossiers WHERE id = ?', [id])
    return serialize(row)
  },

  async create({ boardId, name, template, blocks }) {
    const result = await run(
      'INSERT INTO dossiers (board_id, name, template, content) VALUES (?, ?, ?, ?)',
      [boardId, name, template, JSON.stringify(blocks)],
    )
    return this.findById(result.id)
  },

  async save(id, { name, blocks }) {
    await run(
      'UPDATE dossiers SET name = ?, content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [name, JSON.stringify(blocks), id],
    )
    return this.findById(id)
  },

  async delete(id) {
    const result = await run('DELETE FROM dossiers WHERE id = ?', [id])
    return result.changes > 0
  },
}
