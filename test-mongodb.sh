#!/bin/bash

echo "🔍 Testing MongoDB Atlas connection..."
echo "Your IP: 203.81.242.97"
echo ""

cd /Users/aashishswami/Downloads/MVP-02/backend

# Try to connect to MongoDB
node -e "
const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 5000
})
  .then(() => {
    console.log('✅ SUCCESS! MongoDB connection established');
    console.log('You can now run: ./restart-and-seed.sh');
    process.exit(0);
  })
  .catch((err) => {
    console.log('❌ FAILED! MongoDB connection error');
    console.log('');
    console.log('Please whitelist your IP: 203.81.242.97');
    console.log('Or allow access from anywhere: 0.0.0.0/0');
    console.log('');
    console.log('Go to: https://cloud.mongodb.com/');
    console.log('Then: Security → Network Access → Add IP Address');
    process.exit(1);
  });
" 2>&1

