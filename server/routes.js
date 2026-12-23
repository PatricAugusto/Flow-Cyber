import { researchController } from './controllers/researchController.js'
import { boardController } from './controllers/boardController.js'
import { mindMapController } from './controllers/mindMapController.js'
import multer from 'multer'
import { dossierController } from './controllers/dossierController.js'
import { authController } from './auth.js'
import { researchActivityController } from './controllers/researchActivityController.js'
import { noteController } from './controllers/noteController.js'

const storage = multer.memoryStorage()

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

  app.post('/api/auth/login', authController.login)
  app.post('/api/auth/logout', authController.logout)
  app.get('/api/auth/me', authController.session)

  app.get('/api/researches', researchController.list)
  app.post('/api/researches', researchController.create)
  app.patch('/api/researches/:id', researchController.update)
  app.delete('/api/researches/:id', researchController.remove)

  app.get('/api/boards', boardController.list)
  app.post('/api/boards', boardController.create)
  app.delete('/api/boards/:id', boardController.remove)

  app.get('/api/dossiers', dossierController.list)
  app.post('/api/dossiers', dossierController.create)
  app.put('/api/dossiers/:id', dossierController.save)
  app.delete('/api/dossiers/:id', dossierController.remove)

  app.get('/api/notes', noteController.list)
  app.post('/api/notes', noteController.create)
  app.patch('/api/notes/:id', noteController.update)
  app.delete('/api/notes/:id', noteController.remove)

  app.get('/api/mind-maps/boards/:boardId', mindMapController.list)
  app.post('/api/mind-maps/boards/:boardId', mindMapController.create)
  app.put('/api/mind-maps/:id', mindMapController.save)
  app.patch('/api/mind-maps/:id', mindMapController.rename)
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
      if (!attachment.attachment_data) return response.status(404).json({ error: 'Arquivo não encontrado.' })

      response.setHeader('Content-Disposition', `attachment; filename="${attachment.original_name}"`)
      if (attachment.mime_type) response.setHeader('Content-Type', attachment.mime_type)
      response.send(Buffer.from(attachment.attachment_data, 'base64'))
    } catch (error) {
      next(error)
    }
  })
}
