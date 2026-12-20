import { all, run } from '../db.js'

export const noteRepository = {
  async findAll(boardId) {
    return all(
      'SELECT * FROM notes WHERE board_id = ? ORDER BY created_at DESC',
      [boardId],
    )
  },

  async create(input) {
    const result = await run(
      'INSERT INTO notes (board_id, title, content, color) VALUES (?, ?, ?, ?)',
      [input.boardId, input.title?.trim() || '', input.content?.trim() || '', input.color || 'yellow'],
    )
    const [note] = await all('SELECT * FROM notes WHERE id = ?', [result.id])
    return note
  },

  async update(id, input) {
    const fields = []
    const params = []

    if (input.title !== undefined) {
      fields.push('title = ?')
      params.push(input.title.trim())
    }
    if (input.content !== undefined) {
      fields.push('content = ?')
      params.push(input.content)
    }
    if (input.color !== undefined) {
      fields.push('color = ?')
      params.push(input.color)
    }

    if (!fields.length) {
      const [note] = await all('SELECT * FROM notes WHERE id = ?', [id])
      return note || null
    }

    fields.push('updated_at = CURRENT_TIMESTAMP')
    params.push(id)
    await run(`UPDATE notes SET ${fields.join(', ')} WHERE id = ?`, params)
    const [note] = await all('SELECT * FROM notes WHERE id = ?', [id])
    return note || null
  },

  async delete(id) {
    const result = await run('DELETE FROM notes WHERE id = ?', [id])
    return result.changes > 0
  },
}
