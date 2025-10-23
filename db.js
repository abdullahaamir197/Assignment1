const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

// Prefer MONGODB_URI from environment; fall back to IPv4 localhost to avoid
// environments where MongoDB is bound only to 127.0.0.1 and not ::1 (IPv6).
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/assignment1';

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
