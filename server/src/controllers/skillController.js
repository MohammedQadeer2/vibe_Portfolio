const Skill = require('../models/Skill')

// Returns all skills grouped and sorted for the skills section
async function getSkills(req, res, next) {
  try {
    const skills = await Skill.find().sort({ category: 1, order: 1 })
    res.json({ skills })
  } catch (error) {
    next(error) // Sends errors to one place so responses stay consistent
  }
}

// Lets an admin create a new skill using the same secret key as projects
async function createSkill(req, res, next) {
  try {
    const adminKey = req.headers['x-admin-key']
    if (!adminKey || adminKey !== process.env.ADMIN_API_KEY) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    const skill = await Skill.create(req.body)
    res.status(201).json({ skill })
  } catch (error) {
    next(error) // Passes validation or server errors to the error handler
  }
}

module.exports = {
  getSkills,
  createSkill, // Used in the skills routes so the admin UI can add items
}

