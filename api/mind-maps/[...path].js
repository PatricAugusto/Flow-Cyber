import 'dotenv/config'
import { createApp } from '../../server/app.js'
import { initializeDatabase } from '../../server/db.js'

const app = createApp()

export default async function handler(request, response) {
  try {
    await initializeDatabase()
    return app(request, response)
  } catch (error) {
    console.error(error)
    return response.status(500).json({ error: 'Erro ao iniciar o servidor.' })
  }
}
