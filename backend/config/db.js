require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/nava_paridhan_db';
    
    console.log('\n🔄 Connecting to MongoDB...');
    console.log(`   URI: ${mongoURI}`);
    
    await mongoose.connect(mongoURI);
    
    console.log('\n✅ MongoDB Connected Successfully!');
    console.log(`📊 Database: ${mongoose.connection.name}`);
    console.log(`🔗 Connection: ${mongoose.connection.host}:${mongoose.connection.port}\n`);
    
  } catch (error) {
    console.error('\n❌ MongoDB Connection Failed!');
    console.error(`   Error: ${error.message}`);
    console.error('\n   ⚠️  Troubleshooting:');
    console.error('   1. Is MongoDB running? (mongod or net start MongoDB)');
    console.error('   2. Is the URI correct in .env?');
    console.error('   3. Is port 27017 accessible?\n');
    process.exit(1);
  }
};

module.exports = connectDB;