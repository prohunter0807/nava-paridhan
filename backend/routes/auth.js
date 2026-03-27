const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const passport = require('passport');
const mongoose = require('mongoose');

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

// ✅ LOGIN: Standard Email/Password
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email: email.toLowerCase() });
    if (user && (await user.comparePassword(password))) {
      res.json({
        user: { id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar },
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ error: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Server connection error' });
  }
});

// ✅ SIGNUP: Standard
router.post('/signup', async (req, res) => {
  console.log("👉 Signup body:", req.body);

  try {
    const { name, email, password, phone } = req.body;

    console.log("👉 Creating user...");

    const user = await User.create({
      name,
      email,
      password,
      phone
    });

    console.log("✅ User created:", user);

    res.status(201).json({
  user: {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar
  },
  token: generateToken(user._id)
});

  } catch (error) {
    console.error("❌ SIGNUP ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// ✅ GOOGLE OAUTH ROUTES
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// ✅ Corrected Google Callback
router.get(
  '/google/callback',
  passport.authenticate('google', {
    session: false,
    failureRedirect: 'http://localhost:3000/login?error=auth_failed'
  }),
  (req, res) => {
    const token = generateToken(req.user._id);

    const userData = encodeURIComponent(
      JSON.stringify({
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
        avatar: req.user.avatar
      })
    );

    res.redirect(`http://localhost:3000/login?token=${token}&user=${userData}`);
  }
);

module.exports = router;