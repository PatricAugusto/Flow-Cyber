import { boardRepository } from '../repositories/boardRepository.js'

export const boardController = {
  async list(_request, response, next) {
    try {
      response.json(await boardRepository.findAll())
    } catch (error) {
      next(error)
    }
  },

  async create(request, response, next) {
    const { name, description = '' } = request.body
    if (!name?.trim()) {
      return response.status(400).json({ error: 'O nome do quadro é obrigatório.' })
    }

    try {
      response.status(201).json(await boardRepository.create({ name, description }))
    } catch (error) {
      next(error)
    }
  },

  async remove(request, response, next) {
    try {
      const id = Number(request.params.id)
      const deleted = await boardRepository.delete(id)
      if (!deleted) return response.status(404).json({ error: 'Quadro não encontrado.' })
      response.status(204).end()
    } catch (error) {
      next(error)
    }
  },
}
