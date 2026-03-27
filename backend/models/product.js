const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true
  },
  alt: {
    type: String,
    default: ''
  }
});

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  originalPrice: {
    type: Number,
    min: 0
  },
  category: {
    type: String,
    required: true,
  enum: ['Sarees', 'Kurtas', 'Lehengas', 'Dupattas', 'Accessories', 'Apparels', 'Jewellery', 'Footwear', 'Bags', 'Decor', 'Spiritual']  },
  subcategory: {
    type: String,
    required: true
  },
  material: {
    type: String,
    required: true
  },
  brand: {
    type: String,
    required: true
  },
  colors: [{
    type: String,
    required: true
  }],
  sizes: [{
    type: String,
    required: true,
    enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size', 'Custom'] 
  }],
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  images: [imageSchema],
  tags: [String],
  careInstructions: String,
  features: [String],
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  numReviews: {
    type: Number,
    default: 0
  },
  featured: {
    type: Boolean,
    default: false
  },
  trending: {
    type: Boolean,
    default: false
  },
  newArrival: {
    type: Boolean,
    default: false
  }
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for discount percentage
productSchema.virtual('discountPercentage').get(function() {
  if (this.originalPrice && this.originalPrice > this.price) {
    return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
  }
  return 0;
});

// Virtual for in stock status
productSchema.virtual('inStock').get(function() {
  return this.stock > 0;
});

// Add text index for search
productSchema.index({ name: 'text', description: 'text', tags: 'text' });

productSchema.virtual('discountPercentage').get(function() {
  if (this.originalPrice && this.originalPrice > this.price) {
    return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
  }
  return 0;
});

module.exports = mongoose.models.Product || mongoose.model('Product', productSchema);