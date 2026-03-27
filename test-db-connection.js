require('dotenv').config();
const mongoose = require('mongoose');

const uri = process.env.MONGO_URI;

console.log('Attempting to connect to MongoDB...');

mongoose.connect(uri)
  .then(() => {
    console.log('Database connected successfully');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Database connection failed');
    console.error(err.message);
    process.exit(1);
  });