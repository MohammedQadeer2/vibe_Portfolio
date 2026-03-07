const express = require('express')
const { createContact } = require('../controllers/contactController')

// Router handling contact form submissions from the portfolio UI
const router = express.Router()

router.post('/', createContact) // Called by the React contact form via Axios

module.exports = router // Mounted under /api/contact in the central Express app

