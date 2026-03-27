const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
// Import your User model (adjust path if needed)
const User = require('../models/User');

router.post('/reset-password', async (req, res) => {
  try {
    const { token, password } = req.body;

    // 1. Find user with valid token & not expired
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ success: false, error: 'Invalid or expired token' });
    }

    // 2. Validate password (you may want stricter validation here)
    if (!password || password.length < 6) {
      return res.status(400).json({ success: false, error: 'Password must be at least 6 characters' });
    }

    // 3. Hash and set new password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    // 4. Clear the reset token and expiry
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;

    await user.save();

    res.json({ success: true, message: 'Password reset successfully' });
  } catch (err) {
    console.error('Reset password error:', err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

module.exports = router;