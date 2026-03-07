const { Schema, model } = require('mongoose')

// Schema describing an individual skill or tool to display on the site
const skillSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    level: { type: String, trim: true }, // e.g. 'Advanced', 'Intermediate'
    category: { type: String, trim: true }, // e.g. 'Frontend', 'Backend', 'Tools'
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  },
)

// Groups skills visually by category and order on the frontend
skillSchema.index({ category: 1, order: 1 })

module.exports = model('Skill', skillSchema) // Used by the skills controller to fetch and expose data

