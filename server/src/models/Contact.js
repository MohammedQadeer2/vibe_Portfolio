const { Schema, model } = require('mongoose')

// Schema capturing messages submitted from the portfolio contact form
const contactSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    origin: { type: String, trim: true }, // e.g. which page or campaign sent this
  },
  {
    timestamps: true,
  },
)

// Makes it efficient to query or export messages by creation date
contactSchema.index({ createdAt: -1 })

module.exports = model('Contact', contactSchema) // Used by the contact controller to persist submissions

