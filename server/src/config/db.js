const mongoose = require('mongoose')

// Connects to MongoDB using the URL from environment variables
async function connectDB() {
  const uri = process.env.MONGO_URI



  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    })
    console.log('✅ Connected to MongoDB')
  } catch (error) {
    console.error('❌ Failed to connect to MongoDB', error)
    throw error // Let the caller decide whether to exit or retry
  }
}

module.exports = { connectDB } // Used by server bootstrap to initialize database

