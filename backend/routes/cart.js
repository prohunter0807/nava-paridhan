const express = require('express');
const router = express.Router();
// ✅ FIX: You must import the 'protect' middleware here
const { protect } = require('../middleware/auth'); 
const Cart = require('../models/cart'); 
console.log("Protect type:", typeof protect);

// GET user cart from MongoDB
router.get('/', protect, async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
  res.json(cart || { items: [] });
});

// SYNC frontend cart to MongoDB
router.post('/sync', protect, async (req, res) => {
  const { items } = req.body;
  try {
    let cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.items = items;
      await cart.save();
    } else {
      await Cart.create({ user: req.user._id, items });
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;