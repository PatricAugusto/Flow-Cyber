import { noteRepository } from '../repositories/noteRepository.js'

export const noteController = {
  async list(request, response, next) {
    try {
      const boardId = Number(request.query.boardId)
      if (!boardId) return response.status(400).json({ error: 'O quadro é obrigatório.' })
      response.json(await noteRepository.findAll(boardId))
    } catch (error) {
      next(error)
    }
  },

  async create(request, response, next) {
    const boardId = Number(request.body.boardId)
    if (!boardId) return response.status(400).json({ error: 'O quadro é obrigatório.' })

    try {
      response.status(201).json(await noteRepository.create({ ...request.body, boardId }))
    } catch (error) {
      next(error)
    }
  },

  async update(request, response, next) {
    try {
      const note = await noteRepository.update(Number(request.params.id), request.body)
      if (!note) return response.status(404).json({ error: 'Nota não encontrada.' })
      response.json(note)
    } catch (error) {
      next(error)
    }
  },

  async remove(request, response, next) {
    try {
      const deleted = await noteRepository.delete(Number(request.params.id))
      if (!deleted) return response.status(404).json({ error: 'Nota não encontrada.' })
      response.status(204).end()
    } catch (error) {
      next(error)
    }
  },
}
