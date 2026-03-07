const Project = require('../models/Project')

// Returns all public projects, ordered for display on the portfolio
async function getProjects(req, res, next) {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 })
    res.json({ projects })
  } catch (error) {
    next(error) // Delegates error handling to the centralized middleware
  }
}

// Allows an admin client to create a new project via a protected endpoint
async function createProject(req, res, next) {
  try {
    const adminKey = req.headers['x-admin-key']
    if (!adminKey || adminKey !== process.env.ADMIN_API_KEY) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    const project = await Project.create(req.body)
    res.status(201).json({ project })
  } catch (error) {
    next(error) // Surfaces validation and server errors in a consistent format
  }
}

module.exports = {
  getProjects,
  createProject,
}

