import { mindMapRepository } from '../repositories/mindMapRepository.js'

export const mindMapController = {
  async list(request, response, next) {
    try {
      const boardId = Number(request.params.boardId)
      response.json(await mindMapRepository.findAllByBoardId(boardId))
    } catch (error) {
      next(error)
    }
  },

  async create(request, response, next) {
    try {
      const boardId = Number(request.params.boardId)
      const name = request.body.name?.trim()
      if (!name) return response.status(400).json({ error: 'O nome do mapa é obrigatório.' })
      response.status(201).json(await mindMapRepository.create(boardId, name))
    } catch (error) {
      next(error)
    }
  },

  async save(request, response, next) {
    try {
      const id = Number(request.params.id)
      const { nodes, edges } = request.body
      if (!Array.isArray(nodes) || !Array.isArray(edges)) {
        return response.status(400).json({ error: 'Formato do mapa mental inválido.' })
      }
      const saved = await mindMapRepository.save(id, { nodes, edges })
      if (!saved) return response.status(404).json({ error: 'Mapa mental não encontrado.' })
      response.json(saved)
    } catch (error) {
      next(error)
    }
  },

  async rename(request, response, next) {
    try {
      const name = request.body.name?.trim()
      if (!name) return response.status(400).json({ error: 'O nome do mapa é obrigatório.' })
      const renamed = await mindMapRepository.rename(Number(request.params.id), name)
      if (!renamed) return response.status(404).json({ error: 'Mapa mental não encontrado.' })
      response.json(renamed)
    } catch (error) {
      next(error)
    }
  },

  async remove(request, response, next) {
    try {
      const deleted = await mindMapRepository.delete(Number(request.params.id))
      if (!deleted) return response.status(404).json({ error: 'Mapa mental não encontrado.' })
      response.status(204).end()
    } catch (error) {
      next(error)
    }
  },
}
