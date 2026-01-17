import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import extractRouter from './routes/extract'

const app = express()
const PORT = process.env.PORT || 4000

// Middleware
app.use(cors())
app.use(express.json())

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Routes
app.use('/api', extractRouter)

// Start server
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`)
  console.log(`Health check: http://localhost:${PORT}/health`)
})
