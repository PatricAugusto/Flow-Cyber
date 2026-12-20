import 'dotenv/config'
import { initializeDatabase } from './db.js'
import { createApp } from './app.js'

await initializeDatabase()

const port = Number(process.env.PORT || 3001)
const app = createApp()

app.listen(port, () => {
  console.log(`Flow Cyber API em http://localhost:${port}`)
})
