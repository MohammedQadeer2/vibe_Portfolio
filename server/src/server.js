const http = require('http')
const dotenv = require('dotenv')
const { createApp } = require('./app')
const { connectDB } = require('./config/db')

dotenv.config()

// Bootstraps database connection and starts the HTTP server
async function startServer() {
  try {
    await connectDB()

    const app = createApp()
    const port = process.env.PORT || 5000
    const server = http.createServer(app)

    server.listen(port, () => {
      console.log(`🚀 Server listening on port ${port}`)
    })

    return server
  } catch (error) {
    console.error('Failed to start server', error)
    process.exit(1) // Exit fast in case of unrecoverable startup failures
  }
}

startServer() // Entry point when running `npm run dev` or `npm start`

