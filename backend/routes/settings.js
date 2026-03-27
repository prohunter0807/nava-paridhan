const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Define a simple Schema for Store Settings
const settingsSchema = new mongoose.Schema({
  storePhone: String,
  storeEmail: String,
  storeAddress: String,
});

const Settings = mongoose.models.Settings || mongoose.model('Settings', settingsSchema);

// GET settings
router.get('/', async (req, res) => {
  try {
    const settings = await Settings.findOne() || {
      storePhone: '+91 8433767810',
      storeEmail: 'contact@navaparidhan.com',
      storeAddress: 'Mumbai, India'
    };
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE settings (POST)
router.post('/', async (req, res) => {
  try {
    const settings = await Settings.findOneAndUpdate({}, req.body, { upsert: true, new: true });
    res.json(settings);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;