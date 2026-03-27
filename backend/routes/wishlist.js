const express = require('express');
const router = express.Router();
const Wishlist = require('../models/Wishlist');
const { protect } = require('../middleware/auth');

// @desc Get user wishlist
router.get('/', protect, async (req, res) => {
  let wishlist = await Wishlist.findOne({ user: req.user._id }).populate('products');
  if (!wishlist) {
    wishlist = await Wishlist.create({ user: req.user._id, products: [] });
  }
  res.json(wishlist);
});

// @desc Add or Remove product from wishlist (Toggle)
router.post('/toggle', protect, async (req, res) => {
  const { productId } = req.body;
  try {
    let wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) wishlist = await Wishlist.create({ user: req.user._id, products: [] });

    const index = wishlist.products.indexOf(productId);
    if (index > -1) {
      wishlist.products.splice(index, 1); // Remove
    } else {
      wishlist.products.push(productId); // Add
    }

    await wishlist.save();
    const updated = await Wishlist.findById(wishlist._id).populate('products');
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: "Could not update wishlist" });
  }
});

module.exports = router;