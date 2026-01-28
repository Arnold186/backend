 // src/config/db.js
 const mongoose = require('mongoose');
 const connectDB = async () => {
 const uri = process.env.MONGODB_URI;
 try {
 await mongoose.connect(uri);
 console.log('MongoDB connected');
 } catch (err) {
 console.error('MongoDB connection error:', err.message);
 // exit process with failure
 process.exit(1);
 }
 };
 module.exports = connectDB;