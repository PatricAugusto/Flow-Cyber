import fs from 'node:fs'
import path from 'node:path'
import { all, run } from '../db.js'

export const researchActivityRepository = {
  async findComments(researchId) {
    return all(
      'SELECT * FROM research_comments WHERE research_id = ? ORDER BY created_at DESC',
      [researchId],
    )
  },

  async addComment(researchId, content) {
    const result = await run(
      'INSERT INTO research_comments (research_id, content) VALUES (?, ?)',
      [researchId, content],
    )
    const [comment] = await all(
      'SELECT * FROM research_comments WHERE id = ?',
      [result.id],
    )
    return comment
  },

  async deleteComment(commentId) {
    const result = await run(
      'DELETE FROM research_comments WHERE id = ?',
      [commentId],
    )
    return result.changes > 0
  },

  async findAttachments(researchId) {
    return all(
      'SELECT * FROM research_attachments WHERE research_id = ? ORDER BY created_at DESC',
      [researchId],
    )
  },

  async addAttachment(researchId, file) {
    const result = await run(
      `INSERT INTO research_attachments
       (research_id, original_name, stored_name, mime_type, size_bytes)
       VALUES (?, ?, ?, ?, ?)`,
      [researchId, file.originalname, file.filename, file.mimetype, file.size],
    )
    const [attachment] = await all(
      'SELECT * FROM research_attachments WHERE id = ?',
      [result.id],
    )
    return attachment
  },

  async deleteAttachment(attachmentId) {
    const [attachment] = await all(
      'SELECT * FROM research_attachments WHERE id = ?',
      [attachmentId],
    )
    if (!attachment) return false

    await run('DELETE FROM research_attachments WHERE id = ?', [attachmentId])
    const uploadDirectory = path.resolve(process.cwd(), 'data', 'uploads')
    const filePath = path.join(uploadDirectory, attachment.stored_name)
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath)
    return true
  },
}
