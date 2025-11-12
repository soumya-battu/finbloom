const mongoose = require('mongoose');
// require('dotenv').config();
const path = require('path');
require('dotenv').config({
    // Go up one directory (..) from the script's location
    // and look for the .env file there.
    path: path.resolve(__dirname, '..', '.env') 
});
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

module.exports = connectDB;

