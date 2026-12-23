import { dossierRepository } from '../repositories/dossierRepository.js'
import { boardRepository } from '../repositories/boardRepository.js'

function parseInput(body = {}) {
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const { blocks } = body
  if (!name) return { error: 'O nome do dossiê é obrigatório.' }
  if (!Array.isArray(blocks) || blocks.some((block) => !block || typeof block.id !== 'string')) {
    return { error: 'Formato do dossiê inválido.' }
  }
  return { name, blocks }
}

export const dossierController = {
  async list(request, response, next) {
    try {
      response.json(await dossierRepository.findAllByBoardId(Number(request.query.boardId)))
    } catch (error) {
      next(error)
    }
  },

  async create(request, response, next) {
    try {
      const input = parseInput(request.body)
      if (input.error) return response.status(400).json({ error: input.error })
      const boardId = Number(request.body.boardId)
      if (!(await boardRepository.findById(boardId))) {
        return response.status(404).json({ error: 'Quadro não encontrado.' })
      }
      const template = String(request.body.template || 'blank')
      response.status(201).json(await dossierRepository.create({ boardId, template, ...input }))
    } catch (error) {
      next(error)
    }
  },

  async save(request, response, next) {
    try {
      const input = parseInput(request.body)
      if (input.error) return response.status(400).json({ error: input.error })
      const saved = await dossierRepository.save(Number(request.params.id), input)
      if (!saved) return response.status(404).json({ error: 'Dossiê não encontrado.' })
      response.json(saved)
    } catch (error) {
      next(error)
    }
  },

  async remove(request, response, next) {
    try {
      const deleted = await dossierRepository.delete(Number(request.params.id))
      if (!deleted) return response.status(404).json({ error: 'Dossiê não encontrado.' })
      response.status(204).end()
    } catch (error) {
      next(error)
    }
  },
}
