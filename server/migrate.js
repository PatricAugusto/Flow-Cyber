import 'dotenv/config'
import { initializeDatabase } from './db.js'

await initializeDatabase()
console.log('Migration do Turso/LibSQL concluida.')
