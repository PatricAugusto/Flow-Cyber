import { researchRepository } from '../repositories/researchRepository.js'
import { boardRepository } from '../repositories/boardRepository.js'

const editableFields = ['title', 'description', 'status', 'priority', 'assignee', 'due_date', 'tags']

export const researchController = {
  async list(request, response, next) {
    try {
      response.json(await researchRepository.findAll(request.query.boardId))
    } catch (error) {
      next(error)
    }
  },

  async create(request, response, next) {
    const {
      title,
      description = '',
      status = 'todo',
      priority = 'medium',
      tags = [],
      assignee = '',
      due_date = null,
      board_id,
    } = request.body

    if (!title?.trim()) {
      return response.status(400).json({ error: 'O título é obrigatório.' })
    }

    try {
      let resolvedBoardId = board_id ? Number(board_id) : null
      if (!resolvedBoardId) {
        const boards = await boardRepository.findAll()
        resolvedBoardId = boards[0]?.id || null
      }
      const created = await researchRepository.create({
        title: title.trim(),
        description: description.trim(),
        status,
        priority,
        tags: Array.isArray(tags) ? tags : [],
        assignee: assignee.trim(),
        due_date,
        board_id: resolvedBoardId,
      })
      response.status(201).json(created)
    } catch (error) {
      next(error)
    }
  },

  async update(request, response, next) {
    try {
      const fields = Object.fromEntries(
        Object.entries(request.body).filter(([key]) => editableFields.includes(key)),
      )
      if (Object.keys(fields).length === 0) {
        return response.status(400).json({ error: 'Nenhum campo válido foi informado.' })
      }

      const id = Number(request.params.id)
      const updated = await researchRepository.update(id, fields)
      if (!updated) return response.status(404).json({ error: 'Pesquisa não encontrada.' })
      response.json(updated)
    } catch (error) {
      next(error)
    }
  },

  async remove(request, response, next) {
    try {
      const deleted = await researchRepository.delete(Number(request.params.id))
      if (!deleted) return response.status(404).json({ error: 'Pesquisa não encontrada.' })
      response.status(204).end()
    } catch (error) {
      next(error)
    }
  },
}
