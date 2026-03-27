'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ShoppingCart, Heart, Star, Share2, Minus, Plus, Truck, Shield, RefreshCw } from 'lucide-react';
import { ProductStore, Product } from '@/lib/productStore';
import { useCart } from '@/lib/store';
import { ProductAnalytics } from '@/lib/productAnalytics';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart, addToWishlist, wishlist, items } = useCart();
  
  const [mounted, setMounted] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  useEffect(() => {
    setMounted(true);
    loadProduct();
  }, [params.id]);

  const loadProduct = () => {
    setLoading(true);
    
    try {
      const productId = params.id as string;
      console.log('Loading product with ID:', productId);
      
      const foundProduct = ProductStore.getById(productId);
      
      if (foundProduct) {
        setProduct(foundProduct);
        
        // Track product view
        ProductAnalytics.trackView(productId);
        console.log('Product found:', foundProduct.name);
      } else {
        console.error('Product not found:', productId);
        alert('❌ Product not found!');
        router.push('/products');
      }
    } catch (error) {
      console.error('Error loading product:', error);
      alert('❌ Error loading product!');
      router.push('/products');
    } finally {
      setLoading(false);
    }
  };

  // Get cart quantity for this product
  const getCartQuantity = () => {
    if (!product) return 0;
    const cartItem = items.find(item => item.id === product.id);
    return cartItem ? cartItem.quantity : 0;
  };

  const handleAddToCart = () => {
    if (!product) return;

    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: quantity,
      size: selectedSize,
      color: selectedColor,
    });

    ProductAnalytics.trackCartAdd(product.id);
    alert(`✅ ${product.name} (${quantity}) added to cart!`);
  };

  const handleAddToWishlist = () => {
    if (!product) return;

    addToWishlist({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
    });

    ProductAnalytics.trackWishlistAdd(product.id);
    alert(`❤️ ${product.name} added to wishlist!`);
  };

  const isInWishlist = () => {
    if (!product) return false;
    return wishlist.some(item => item.id === product.id);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product?.name,
        text: `Check out ${product?.name} on Nava Paridhan`,
        url: window.location.href,
      }).catch(err => console.log('Error sharing:', err));
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('🔗 Link copied to clipboard!');
    }
  };

  if (!mounted || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-orange-200 border-t-orange-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
          <Link href="/products" className="text-orange-600 hover:underline font-semibold">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const cartQuantity = getCartQuantity();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        
        <Link href="/products" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold mb-6 transition">
          <ArrowLeft size={20} />
          Back to Products
        </Link>

        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* IMAGES SECTION */}
          <div>
            <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-200 p-4 mb-4">
              <div className="relative">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-[500px] object-cover rounded-lg"
                />
                {product.discount > 0 && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    {product.discount}% OFF
                  </div>
                )}
                {product.newArrival && (
                  <div className="absolute top-4 left-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    NEW
                  </div>
                )}
              </div>
            </div>
            
            {/* THUMBNAIL IMAGES */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`border-2 rounded-lg overflow-hidden transition-all ${
                      selectedImage === idx ? 'border-orange-500 ring-2 ring-orange-200' : 'border-gray-300 hover:border-orange-300'
                    }`}
                  >
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-20 object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* PRODUCT DETAILS */}
          <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-200 p-8">
            
            {/* BREADCRUMB */}
            <p className="text-sm text-gray-500 mb-2">
              {product.category} / {product.subcategory || product.type}
            </p>

            <h1 className="text-3xl font-black text-gray-900 mb-3">{product.name}</h1>
            
            <p className="text-orange-600 font-semibold mb-4">{product.brand}</p>

            {/* RATING */}
            {product.rating && (
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < Math.floor(product.rating || 0) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <span className="text-lg font-bold">{product.rating}</span>
                <span className="text-gray-500">({product.reviews} reviews)</span>
              </div>
            )}

            {/* PRICING */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl font-black text-orange-600">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-2xl text-gray-500 line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="px-4 py-2 bg-red-500 text-white rounded-full text-sm font-bold">
                    Save {product.discount}%
                  </span>
                </>
              )}
            </div>

            {/* DESCRIPTION */}
            <p className="text-gray-700 leading-relaxed mb-6 border-b border-gray-200 pb-6">
              {product.description}
            </p>

            {/* SIZES */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-6">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  Select Size
                  {selectedSize && <span className="text-orange-600 text-sm">({selectedSize} selected)</span>}
                </h3>
                <div className="flex gap-3 flex-wrap">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 border-2 rounded-lg font-semibold transition-all ${
                        selectedSize === size
                          ? 'border-orange-500 bg-orange-50 text-orange-600 scale-105'
                          : 'border-gray-300 hover:border-orange-300 hover:bg-orange-50'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* COLORS */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-6">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  Select Color
                  {selectedColor && <span className="text-orange-600 text-sm">({selectedColor} selected)</span>}
                </h3>
                <div className="flex gap-3 flex-wrap">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-6 py-3 border-2 rounded-lg font-semibold transition-all ${
                        selectedColor === color
                          ? 'border-orange-500 bg-orange-50 text-orange-600 scale-105'
                          : 'border-gray-300 hover:border-orange-300 hover:bg-orange-50'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* QUANTITY */}
            <div className="mb-6">
              <h3 className="font-bold text-gray-900 mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center bg-white rounded-lg hover:bg-orange-50 hover:text-orange-600 transition shadow"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-16 text-center font-bold text-2xl">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="w-10 h-10 flex items-center justify-center bg-white rounded-lg hover:bg-orange-50 hover:text-orange-600 transition shadow"
                  >
                    <Plus size={18} />
                  </button>
                </div>
                <div className="text-sm">
                  <p className="text-gray-600">
                    <span className="font-bold text-gray-900">{product.stock}</span> available
                  </p>
                  {product.stock < 10 && product.stock > 0 && (
                    <p className="text-red-600 font-semibold">Only {product.stock} left!</p>
                  )}
                </div>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex gap-3 mb-4">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl font-bold text-lg hover:from-orange-700 hover:to-red-700 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart size={22} />
                {cartQuantity > 0 ? `In Cart (${cartQuantity})` : 'Add to Cart'}
              </button>
              
              <button
                onClick={handleAddToWishlist}
                className={`px-6 py-4 rounded-xl border-2 transition ${
                  isInWishlist()
                    ? 'bg-red-50 border-red-500 text-red-500'
                    : 'border-gray-300 text-gray-600 hover:border-orange-500 hover:text-orange-600'
                }`}
              >
                <Heart size={24} className={isInWishlist() ? 'fill-current' : ''} />
              </button>

              <button
                onClick={handleShare}
                className="px-6 py-4 border-2 border-gray-300 text-gray-600 rounded-xl hover:border-orange-500 hover:text-orange-600 transition"
              >
                <Share2 size={24} />
              </button>
            </div>

            {/* CART STATUS */}
            {cartQuantity > 0 && (
              <div className="mb-4 p-4 bg-green-50 border-2 border-green-200 rounded-lg text-center">
                <p className="text-green-700 font-semibold flex items-center justify-center gap-2">
                  <span className="text-2xl">✓</span>
                  {cartQuantity} item{cartQuantity > 1 ? 's' : ''} already in cart
                </p>
                <Link href="/cart" className="text-green-600 hover:underline text-sm mt-1 inline-block">
                  View Cart →
                </Link>
              </div>
            )}

            {/* OUT OF STOCK */}
            {product.stock === 0 && (
              <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg text-center mb-4">
                <p className="text-red-700 font-bold text-lg">Out of Stock</p>
                <p className="text-red-600 text-sm">This product is currently unavailable</p>
              </div>
            )}

            {/* FEATURES */}
            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Truck className="text-green-600" size={24} />
                </div>
                <p className="text-xs font-semibold text-gray-900">Free Shipping</p>
                <p className="text-xs text-gray-500">Orders above ₹1000</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Shield className="text-blue-600" size={24} />
                </div>
                <p className="text-xs font-semibold text-gray-900">Secure Payment</p>
                <p className="text-xs text-gray-500">100% Protected</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <RefreshCw className="text-purple-600" size={24} />
                </div>
                <p className="text-xs font-semibold text-gray-900">Easy Returns</p>
                <p className="text-xs text-gray-500">7 Days Return</p>
              </div>
            </div>
          </div>
        </div>

        {/* PRODUCT DETAILS TABS */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg border-2 border-orange-200 p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-black text-gray-900 mb-4">Product Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Brand</span>
                  <span className="font-semibold">{product.brand}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Category</span>
                  <span className="font-semibold">{product.category}</span>
                </div>
                {product.subcategory && (
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Type</span>
                    <span className="font-semibold">{product.subcategory}</span>
                  </div>
                )}
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Stock</span>
                  <span className={`font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-black text-gray-900 mb-4">Shipping & Returns</h3>
              <div className="space-y-3 text-sm text-gray-700">
                <p>✓ Free shipping on orders above ₹1,000</p>
                <p>✓ Delivery within 3-7 business days</p>
                <p>✓ Easy returns within 7 days</p>
                <p>✓ Cash on Delivery available</p>
                <p>✓ 100% authentic products</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}