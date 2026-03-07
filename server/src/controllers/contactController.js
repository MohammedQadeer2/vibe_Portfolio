const Contact = require('../models/Contact')

// Accepts and validates contact form submissions from the frontend
async function createContact(req, res, next) {
  try {
    const { name, email, message, origin } = req.body

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email and message are required.' })
    }

    const contact = await Contact.create({ name, email, message, origin })
    res.status(201).json({ contact })
  } catch (error) {
    next(error) // Passes any validation or database errors to the shared handler
  }
}

module.exports = {
  createContact,
}

