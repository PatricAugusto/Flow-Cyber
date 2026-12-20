import 'dotenv/config'
import { createApp } from '../../../server/app.js'
import { initializeDatabase } from '../../../server/db.js'

const app = createApp()

export default async function handler(request, response) {
  await initializeDatabase()
  return app(request, response)
}
