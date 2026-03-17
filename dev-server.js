/**
 * Local development API server.
 * Runs alongside Vite dev server to serve serverless functions locally.
 *
 * Usage: node dev-server.js
 * Starts on port 3001. Vite proxies /api/* to this server.
 */

import express from 'express'
import cors from 'cors'

// Import serverless function handlers
import yahooHandler from './api/yahoo.js'
import explainHandler from './api/explain.js'

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

// Adapt Vercel serverless signature (req, res) to Express
app.get('/api/yahoo', yahooHandler)
app.get('/api/explain', explainHandler)

app.listen(PORT, () => {
  console.log(`\n  🔧 Dev API server running on http://localhost:${PORT}`)
  console.log(`     Endpoints:`)
  console.log(`       GET /api/yahoo?symbol=SPY`)
  console.log(`       GET /api/explain?assets=all`)
  console.log(``)
  console.log(`  💡 Set env vars for full functionality:`)
  console.log(`     OPENAI_API_KEY=sk-...  → AI explanations`)
  console.log(`     NEWSAPI_KEY=...        → Better news data`)
  console.log(`     OPENAI_MODEL=gpt-4o-mini  → Model selection`)
  console.log(``)
})
