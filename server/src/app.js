const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const dotenv = require('dotenv')
const projectRoutes = require('./routes/projectRoutes')
const skillRoutes = require('./routes/skillRoutes')
const contactRoutes = require('./routes/contactRoutes')
const { notFound, errorHandler } = require('./middleware/errorHandler')

dotenv.config()

// Creates and configures the core Express application instance
function createApp() {
  const app = express()

  // We accept one or more origins from .env so local dev and production both work
  const clientOrigins = (process.env.CLIENT_ORIGIN || '').split(',').map((o) => o.trim()).filter(Boolean)

  app.use(
    cors({
      // Bug was here before: only one origin string was allowed so localhost could not call the API
      origin: clientOrigins.length > 0 ? clientOrigins : '*',
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    }),
  )
  app.use(express.json())
  app.use(morgan('dev'))

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' })
  })

  app.use('/api/projects', projectRoutes) // Entry point for project-related operations
  app.use('/api/skills', skillRoutes) // Supplies skills data for the frontend skills section
  app.use('/api/contact', contactRoutes) // Accepts contact messages from the React contact form

  app.use(notFound)
  app.use(errorHandler)

  return app
}

module.exports = { createApp } // Used by server.js to wire HTTP server and database together

