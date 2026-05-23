const mongoose = require('mongoose');

const connectDB = async () => {
  if (process.env.USE_MOCK_DB === 'true') {
    console.log('USE_MOCK_DB=true detected; skipping MongoDB connection and using mock database.');
    return;
  }

  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error('MONGO_URI environment variable is not defined');
    }

    console.log('Attempting to connect to MongoDB:', mongoUri.replace(/:[^:]*@/, ':****@'));
    
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
    });

    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    console.log('\n📝 To fix this:');
    console.log('1. If using local MongoDB: Install MongoDB Community Edition and ensure mongod service is running');
    console.log('2. If using MongoDB Atlas: Update MONGO_URI in .env with your connection string');
    console.log('   Format: mongodb+srv://username:password@cluster.mongodb.net/taskflow\n');
    
    // Allow server to start anyway for API testing
    console.log('⚠️  Server will start, but database operations will fail\n');
  }
};

module.exports = connectDB;
