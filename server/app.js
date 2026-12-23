import express from 'express'
import cors from 'cors'
import { registerRoutes } from './routes.js'
import { requireAuth } from './auth.js'

export function createApp() {
  const app = express()

  app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }))
  app.use(express.json())
  app.use('/api', requireAuth)

  registerRoutes(app)

  app.use((error, _request, response, _next) => {
    console.error(error)
    response.status(500).json({ error: 'Erro interno do servidor.' })
  })

  return app
}
