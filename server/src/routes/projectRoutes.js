const express = require('express')
const { getProjects, createProject } = require('../controllers/projectController')

// Router exposing public and admin endpoints for portfolio projects
const router = express.Router()

router.get('/', getProjects) // Consumed by the frontend projects section to list work
router.post('/', createProject) // Simple admin POST route secured via API key header

module.exports = router // Mounted under /api/projects in the main Express app

