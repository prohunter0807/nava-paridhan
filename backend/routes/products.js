const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect, admin } = require('../middleware/auth');

// ✅ Helper: Ensures images are stored as {url: "..."} objects 
// This fixes the "N" watermark issue by standardizing data format
const formatImages = (images) => {
  if (!Array.isArray(images)) return [];
  return images.map(img => {
    if (typeof img === 'string') return { url: img };
    if (img && img.url) return img;
    return null;
  }).filter(img => img !== null);
};

// @desc    Get all products (Public)
// ✅ Updated to support the new "Pill" category filters
router.get('/', async (req, res) => {
  try {
    const { search, category, sort } = req.query;
    let query = {};

    // Fuzzy search logic
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ];
    }

    // Category filter logic (Matches your new Pill Filters)
    if (category && category !== 'All') {
      query.category = category;
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'low') sortOption = { price: 1 };
    if (sort === 'high') sortOption = { price: -1 };

    const products = await Product.find(query).sort(sortOption);
    
    // ✅ Use .toJSON() to ensure virtuals like 'discountPercentage' are included
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
} );

// @desc    Create product (Admin Only)
router.post('/', protect, admin, async (req, res) => {
  try {
    const productData = { 
      ...req.body, 
      images: formatImages(req.body.images) 
    };
    const product = await Product.create(productData);
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ error: "Failed to create product: " + error.message });
  }
});

// @desc    Update product (Admin Only)
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const productData = { 
      ...req.body, 
      images: formatImages(req.body.images) 
    };
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      productData,
      { new: true, runValidators: true }
    );
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// @desc    Delete product (Admin Only)
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;