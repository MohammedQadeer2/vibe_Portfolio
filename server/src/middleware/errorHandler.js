// Express middleware that centralizes 404 and error responses
function notFound(req, res, next) {
  res.status(404).json({ message: 'Route not found' })
}

// Formats unexpected errors into a clean JSON structure for the frontend
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const status = err.status || 500
  const message = err.message || 'Something went wrong'

  if (process.env.NODE_ENV !== 'production') {
    console.error(err)
  }

  res.status(status).json({
    message,
  })
}

module.exports = {
  notFound,
  errorHandler, // Attached at the end of the middleware chain in app.js
}

