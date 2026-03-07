const express = require('express')
const { getSkills, createSkill } = require('../controllers/skillController')

// Router exposing skills data and a simple admin endpoint
const router = express.Router()

router.get('/', getSkills) // Frontend calls this to fetch categorized skill information
router.post('/', createSkill) // Admin UI posts here to add new skills with a secret key

module.exports = router // Mounted under /api/skills in the central Express application

