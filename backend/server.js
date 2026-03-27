const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const passport = require('passport');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const compression = require('compression');
const morgan = require('morgan');

dotenv.config();
require('./config/passport'); // ONLY ONCE

const app = express();


// 🔐 Security Headers
app.use(helmet());

// 🚦 Rate Limiting
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  })
);

// 🧼 Prevent Mongo Injection
app.use(mongoSanitize());

// 🛡 Prevent XSS
app.use(xss());

// ⚡ Compression
app.use(compression());

// 📊 Logging
app.use(morgan('dev'));

// 🌐 CORS
app.use(
  cors({
    origin: ['http://127.0.0.1:3000', 'http://localhost:3000'],
    credentials: true,
  })
);

// 📦 Body Parser
app.use(express.json());

// 🔑 Passport Init
app.use(passport.initialize());


// 🗄 MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch((err) => {
    console.error('❌ MongoDB Error:', err.message);
    process.exit(1);
  });


// 🚀 ROUTES
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/users', require('./routes/user'));
app.use('/api/wishlist', require('./routes/wishlist'));
app.use('/api/settings', require('./routes/settings'));
app.use('/api', require('./routes/forgotpassword'));
app.use('/api', require('./routes/resetPassword'));


// 🏠 ROOT
app.get('/', (req, res) => {
  res.json({ message: '🕉️ Nava Paridhan API Running' });
});


// ❌ GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {
  console.error("🔥 FULL ERROR:", err);
  console.error("🔥 STACK:", err.stack);

  res.status(500).json({
    error: err.message,
    stack: err.stack
  });
});


// 🚀 START SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🕉️ API running on http://127.0.0.1:${PORT}`);
});