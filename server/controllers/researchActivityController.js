import { researchActivityRepository } from '../repositories/researchActivityRepository.js'

export const researchActivityController = {
  async list(request, response, next) {
    try {
      const researchId = Number(request.params.researchId)
      const [comments, attachments] = await Promise.all([
        researchActivityRepository.findComments(researchId),
        researchActivityRepository.findAttachments(researchId),
      ])
      response.json({ comments, attachments })
    } catch (error) {
      next(error)
    }
  },

  async addComment(request, response, next) {
    try {
      const researchId = Number(request.params.researchId)
      const content = request.body.content?.trim()
      if (!content) return response.status(400).json({ error: 'O comentário não pode estar vazio.' })
      response.status(201).json(await researchActivityRepository.addComment(researchId, content))
    } catch (error) {
      next(error)
    }
  },

  async removeComment(request, response, next) {
    try {
      const deleted = await researchActivityRepository.deleteComment(Number(request.params.commentId))
      if (!deleted) return response.status(404).json({ error: 'Comentário não encontrado.' })
      response.status(204).end()
    } catch (error) {
      next(error)
    }
  },

  async addAttachment(request, response, next) {
    try {
      if (!request.file) return response.status(400).json({ error: 'Nenhum arquivo enviado.' })
      const attachment = await researchActivityRepository.addAttachment(
        Number(request.params.researchId),
        request.file,
      )
      response.status(201).json(attachment)
    } catch (error) {
      next(error)
    }
  },

  async removeAttachment(request, response, next) {
    try {
      const deleted = await researchActivityRepository.deleteAttachment(Number(request.params.attachmentId))
      if (!deleted) return response.status(404).json({ error: 'Anexo não encontrado.' })
      response.status(204).end()
    } catch (error) {
      next(error)
    }
  },
}
