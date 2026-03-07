const { Schema, model } = require('mongoose')

// Schema describing a portfolio project stored in MongoDB
const projectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    techStack: [{ type: String, trim: true }],
    liveUrl: { type: String, trim: true },
    repoUrl: { type: String, trim: true },
    highlight: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    thumbnail: { type: String, trim: true },
  },
  {
    timestamps: true,
  },
)

// Ensures projects are returned in a meaningful order on the frontend
projectSchema.index({ order: 1, createdAt: -1 })

module.exports = model('Project', projectSchema) // Consumed by controllers for CRUD operations

