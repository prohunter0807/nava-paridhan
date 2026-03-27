const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const crypto = require('crypto');
// Import your User model

const transporter = nodemailer.createTransport({
  // SMTP config
});

router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email }); // If user exists
  if (!user) return res.json({ success: true });

  const resetToken = crypto.randomBytes(32).toString('hex');
  user.resetPasswordToken = resetToken;
  user.resetPasswordExpires = Date.now() + 3600 * 1000; // 1 hour
  await user.save();

  const resetLink = `http://localhost:3000/reset-password?token=${resetToken}`;

  await transporter.sendMail({
    from: '"Nava Paridhan Support" <support@navaparidhan.com>',
    to: email,
    subject: 'Reset your Nava Paridhan Password',
    html: `<p>Click <a href="${resetLink}">here</a> to reset your password.</p>`
  });
  res.json({ success: true });
});

module.exports = router;