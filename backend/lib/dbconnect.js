const mongoose = require('mongoose');

async function dbConnect() {
  if (mongoose.connection.readyState >= 1) return;
  await mongoose.connect(process.env.MONGODB_URI, {
    dbName: 'nava_paridhan_db',
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
}

module.exports = dbConnect;