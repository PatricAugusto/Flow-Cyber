import { all, run } from '../db.js'

export const boardRepository = {
  async findAll() {
    return all(`
      SELECT boards.*, COUNT(researches.id) AS research_count
      FROM boards
      LEFT JOIN researches ON researches.board_id = boards.id
      GROUP BY boards.id
      ORDER BY boards.created_at ASC
    `)
  },

  async create(input) {
    const result = await run(
      'INSERT INTO boards (name, description) VALUES (?, ?)',
      [input.name.trim(), input.description?.trim() || ''],
    )
    const [board] = await all('SELECT * FROM boards WHERE id = ?', [result.id])
    return { ...board, research_count: 0 }
  },

  async findById(id) {
    const [board] = await all('SELECT * FROM boards WHERE id = ?', [id])
    return board || null
  },

  async delete(id) {
    await run('DELETE FROM notes WHERE board_id = ?', [id])
    await run('DELETE FROM mind_maps WHERE board_id = ?', [id])
    await run('DELETE FROM dossiers WHERE board_id = ?', [id])
    await run('DELETE FROM researches WHERE board_id = ?', [id])
    const result = await run('DELETE FROM boards WHERE id = ?', [id])
    return result.changes > 0
  },
}
