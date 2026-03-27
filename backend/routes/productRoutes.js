const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products from database" });
  }
});

// GET a single product by id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Error fetching product" });
  }
});

// CREATE a new product
router.post('/', async (req, res) => {
  try {
    const data = req.body;

    // Validate main fields
    if (!data.name || !data.price || !data.images || !Array.isArray(data.images)) {
      return res.status(400).json({ message: "Missing required fields: name, price, images[]" });
    }

    // If images is array of strings, fix to array of {url}
    data.images = data.images.map(img =>
      typeof img === 'string' ? { url: img } : img
    );

    const product = new Product({
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE (edit) an existing product by id
router.put('/:id', async (req, res) => {
  try {
    const data = req.body;

    // Validate
    if (!data.name || !data.price || !data.images || !Array.isArray(data.images)) {
      return res.status(400).json({ message: "Missing required fields: name, price, images[]" });
    }

    // Make sure images is an array of {url} objects
    data.images = data.images.map(img =>
      typeof img === 'string' ? { url: img } : img
    );

    data.updatedAt = new Date();

    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: data },
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message || "Product update failed" });
  }
});

// DELETE a product by id
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      await product.deleteOne();
      res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;