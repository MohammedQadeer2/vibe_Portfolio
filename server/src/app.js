const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const dotenv = require('dotenv')
const path = require('path')
const projectRoutes = require('./routes/projectRoutes')
const skillRoutes = require('./routes/skillRoutes')
const contactRoutes = require('./routes/contactRoutes')
const { notFound, errorHandler } = require('./middleware/errorHandler')

dotenv.config()

// Builds the Express app (middleware, API routes, and production static frontend)
function createApp() {
  const app = express()

  const clientOrigins = (process.env.CLIENT_ORIGIN || '').split(',').map((o) => o.trim()).filter(Boolean)

  app.use(
    cors({
      // Fix: allow a comma-separated list of origins (Render + localhost), otherwise calls will fail in the browser
      origin: clientOrigins.length > 0 ? clientOrigins : '*',
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    }),
  )
  app.use(express.json())
  app.use(morgan('dev'))

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' })
  })

  app.use('/api/projects', projectRoutes)
  app.use('/api/skills', skillRoutes)
  app.use('/api/contact', contactRoutes)

  // Fix: serve the React build and allow /admin (and any route) to work after deployment
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, '../../client/dist')
    app.use(express.static(distPath))
    app.get(/.*/, (req, res) => {
      if (req.path.startsWith('/api')) return res.status(404).json({ message: 'Route not found' })
      res.sendFile(path.join(distPath, 'index.html'))
    })
  }

  app.use(notFound)
  app.use(errorHandler)

  return app
}

module.exports = { createApp }

