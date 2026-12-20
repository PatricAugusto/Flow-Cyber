import { researchController } from './controllers/researchController.js'
import { boardController } from './controllers/boardController.js'
import { mindMapController } from './controllers/mindMapController.js'
import fs from 'node:fs'
import path from 'node:path'
import multer from 'multer'
import { researchActivityController } from './controllers/researchActivityController.js'
import { noteController } from './controllers/noteController.js'

const uploadDirectory = path.resolve(process.cwd(), 'data', 'uploads')
fs.mkdirSync(uploadDirectory, { recursive: true })

const storage = multer.diskStorage({
  destination: (_request, _file, callback) => callback(null, uploadDirectory),
  filename: (_request, file, callback) => {
    const extension = path.extname(file.originalname).replace(/[^a-zA-Z0-9.]/g, '')
    callback(null, `${Date.now()}-${cryptoRandomHex()}${extension}`)
  },
})

function cryptoRandomHex() {
  return Math.random().toString(36).slice(2, 10)
}

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_request, file, callback) => {
    const blocked = [
      'application/x-msdownload',
      'application/x-msdos-program',
      'application/javascript',
    ]
    callback(blocked.includes(file.mimetype) ? new Error('Tipo de arquivo não permitido.') : null, true)
  },
})

export function registerRoutes(app) {
  app.get('/api/health', (_request, response) => {
    response.json({ status: 'ok' })
  })

  app.get('/api/researches', researchController.list)
  app.post('/api/researches', researchController.create)
  app.patch('/api/researches/:id', researchController.update)
  app.delete('/api/researches/:id', researchController.remove)

  app.get('/api/boards', boardController.list)
  app.post('/api/boards', boardController.create)
  app.delete('/api/boards/:id', boardController.remove)

  app.get('/api/notes', noteController.list)
  app.post('/api/notes', noteController.create)
  app.patch('/api/notes/:id', noteController.update)
  app.delete('/api/notes/:id', noteController.remove)

  app.get('/api/mind-maps/boards/:boardId', mindMapController.list)
  app.post('/api/mind-maps/boards/:boardId', mindMapController.create)
  app.put('/api/mind-maps/:id', mindMapController.save)
  app.delete('/api/mind-maps/:id', mindMapController.remove)

  app.get('/api/researches/:researchId/activity', researchActivityController.list)
  app.post('/api/researches/:researchId/comments', researchActivityController.addComment)
  app.delete('/api/researches/comments/:commentId', researchActivityController.removeComment)
  app.post(
    '/api/researches/:researchId/attachments',
    upload.single('file'),
    researchActivityController.addAttachment,
  )
  app.delete('/api/researches/attachments/:attachmentId', researchActivityController.removeAttachment)
  app.get('/api/researches/attachments/:attachmentId/download', async (request, response, next) => {
    try {
      const [attachment] = await import('./db.js').then(({ all }) =>
        all('SELECT * FROM research_attachments WHERE id = ?', [Number(request.params.attachmentId)]),
      )
      if (!attachment) return response.status(404).json({ error: 'Anexo não encontrado.' })

      const filePath = path.join(uploadDirectory, attachment.stored_name)
      if (!fs.existsSync(filePath)) return response.status(404).json({ error: 'Arquivo não encontrado.' })

      response.setHeader('Content-Disposition', `attachment; filename="${attachment.original_name}"`)
      response.sendFile(filePath)
    } catch (error) {
      next(error)
    }
  })
}
