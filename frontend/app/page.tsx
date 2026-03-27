'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingCart, Heart, Star, TrendingUp, Sparkles, Award, Eye } from 'lucide-react';
import { useCart } from '@/lib/store';
import { ProductStore, Product } from '@/lib/productStore';
import { ProductAnalytics } from '@/lib/productAnalytics';

export default function HomePage() {
  const { addToCart, addToWishlist, wishlist, items } = useCart();
  const [mounted, setMounted] = useState(false);

  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [mostViewed, setMostViewed] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    loadProducts();

    // Subscribe to product updates
    const unsubscribe = ProductStore.subscribe(() => {
      loadProducts();
    });
    return () => unsubscribe();
  }, []);

  const loadProducts = () => {
    setLoading(true);
    setFeaturedProducts(ProductStore.getSmartFeatured(8));
    setBestSellers(ProductStore.getBestSellers(8));
    setNewArrivals(ProductStore.getNewArrivals());
    setMostViewed(ProductStore.getMostViewed(8));
    setLoading(false);
  };

  const handleProductClick = (productId: string) => {
    ProductAnalytics.trackView(productId);
  };

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: 1,
    });
    ProductAnalytics.trackCartAdd(product.id);
    alert(`✅ ${product.name} added to cart!`);
  };

  const handleAddToWishlist = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToWishlist({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
    });
    ProductAnalytics.trackWishlistAdd(product.id);
    alert(`❤️ ${product.name} added to wishlist!`);
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some(item => item.id === productId);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-orange-200 border-t-orange-600"></div>
      </div>
    );
  }

  // Single ProductCard used everywhere
  const ProductCard = ({ product, badge }: { product: Product; badge?: { icon: any; text: string; color: string } }) => {
    const cartItem = items.find(i => i.id === product.id);
    const cartQty = cartItem ? cartItem.quantity : 0;

    return (
      <Link
        href={`/products/${product.id}`}
        onClick={() => handleProductClick(product.id)}
        className="group block bg-white rounded-xl overflow-hidden shadow border border-orange-200 hover:border-orange-300"
        style={{ minWidth: 0 }}
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-orange-100 to-amber-100">
          <img
            src={product.images[0]}
            alt={product.name}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
          />
          {badge && (
            <div className={`absolute top-2 left-2 ${badge.color} text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1`}>
              <badge.icon size={14} />
              {badge.text}
            </div>
          )}
          {product.discount > 0 && (
            <div className="absolute top-2 right-2 bg-gradient-to-r from-orange-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow border border-orange-200">
              {product.discount}% OFF
            </div>
          )}
        </div>
        <div className="p-3 bg-gradient-to-br from-orange-50 to-amber-50">
          <h3 className="font-bold text-orange-500 text-xs mb-1">{product.brand}</h3>
          <p className="text-gray-900 text-xs mb-2 truncate font-medium">{product.name}</p>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-bold text-gray-900">₹{product.price.toLocaleString('en-IN')}</span>
            <span className="text-xs text-gray-400 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
            {product.discount > 0 && <span className="text-xs text-orange-500 font-semibold">({product.discount}% OFF)</span>}
          </div>
          {typeof product.rating === 'number' && (
            <div className="flex items-center gap-1">
              <div className="flex items-center gap-1 bg-green-600 text-white text-xs px-2 py-0.5 rounded">
                <span className="font-semibold">{product.rating}</span>
                <span>⭐</span>
              </div>
              {typeof product.reviews === 'number' && (
                <span className="text-xs text-gray-500">({product.reviews} reviews)</span>
              )}
            </div>
          )}
          {/* CART INDICATOR */}
          {cartQty > 0 && (
            <div className="mb-2 p-2 bg-green-50 border border-green-200 rounded-lg text-center">
              <p className="text-xs text-green-700 font-semibold">
                ✓ {cartQty} in cart
              </p>
            </div>
          )}
          <div className="flex gap-2">
            <button
              onClick={(e) => handleAddToCart(product, e)}
              className="flex-1 flex items-center justify-center gap-2 py-2 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg font-bold hover:from-orange-700 hover:to-red-700 transition"
            >
              <ShoppingCart size={16} />
              {cartQty > 0 ? `In Cart (${cartQty})` : 'Add to Cart'}
            </button>
            <button
              onClick={(e) => handleAddToWishlist(product, e)}
              className={`p-2 rounded-lg border-2 transition ${
                isInWishlist(product.id)
                  ? 'bg-red-50 border-red-500 text-red-500'
                  : 'border-gray-300 text-gray-600 hover:border-orange-500 hover:text-orange-600'
              }`}
            >
              <Heart size={20} className={isInWishlist(product.id) ? 'fill-current' : ''} />
            </button>
          </div>
        </div>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50">
      
      {/* HERO SECTION WITH FADED LOGO */}
      <section className="relative h-[420px] bg-gradient-to-br from-orange-300 via-orange-200 to-orange-400 flex items-center justify-center text-white overflow-hidden">
        {/* FADED LOGO */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <img
            src="/logo-bg.svg"
            alt="Brand Logo"
            className="w-[780px] opacity-30 blur-sm"
            draggable={false}
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl font-black mb-4 drop-shadow">NAVA PARIDHAN</h1>
          <p className="text-xl font-light mb-8 drop-shadow">Divine Elegance in Every Thread</p>
          <Link
            href="/products"
            className="inline-block px-8 py-4 bg-white text-orange-600 rounded-full font-bold text-lg hover:bg-orange-50 transition shadow-2xl"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* FEATURED PRODUCTS GRID - CARD STYLE APPLIES EVERYWHERE */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Sparkles size={32} className="text-orange-600" />
              <h2 className="text-4xl font-black text-orange-900">Featured Products</h2>
              <Sparkles size={32} className="text-orange-600" />
            </div>
            <p className="text-gray-600">Handpicked best sellers and trending items</p>
          </div>
          {loading ? (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-orange-200 border-t-orange-600 mx-auto"></div>
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  badge={product.featured
                    ? { icon: Award, text: 'Featured', color: 'bg-yellow-500' }
                    : undefined
                  }
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl font-bold text-gray-600 mb-4">No featured products yet</p>
              <Link href="/admin/products" className="text-orange-600 hover:underline">
                Add products in admin panel →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Elegant Jewels for Women Section - SAME CARD/GAP/GRID AS ABOVE */}
      <section className="bg-gradient-to-br from-pink-100 via-orange-50 to-yellow-50 rounded-3xl border-t-4 border-pink-200 py-12 mt-12">
  <div className="max-w-7xl mx-auto px-4">
    <div className="text-center mb-6">
      <a
        href="/products/jewellery"
        className="text-3xl font-Charlotte font-black text-pink-700  tracking-wide mb-2 hover:underline"
        style={{ cursor: 'pointer' }}
      >
        Jewellery
      </a>
      <p className="text-lg text-gray-700">
        Exquisite jewellery and accessories, handcrafted for your divine elegance.
      </p>
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
      {featuredProducts
        .filter(product =>
          product.category === 'jewellery' || product.category === 'apparels'
        )
        .map(product => (
          <ProductCard key={product.id} product={product} />
        ))
      }
    </div>
  </div>
</section>

      {/* Best Sellers */}
      {bestSellers.length > 0 && (
        <section className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <TrendingUp size={32} className="text-green-600" />
                <h2 className="text-4xl font-black text-gray-900">Best Sellers</h2>
              </div>
              <p className="text-gray-600">Most purchased products by our customers</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {bestSellers.slice(0, 6).map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  badge={{ icon: Award, text: 'Best Seller', color: 'bg-green-600' }}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Trending Now */}
      {mostViewed.length > 0 && (
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Eye size={32} className="text-blue-600" />
                <h2 className="text-4xl font-black text-gray-900">Trending Now</h2>
              </div>
              <p className="text-gray-600">Products everyone is looking at</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {mostViewed.slice(0, 6).map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  badge={{ icon: Eye, text: 'Trending', color: 'bg-blue-600' }}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="py-16 px-4 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Sparkles size={32} className="text-purple-600" />
                <h2 className="text-4xl font-black text-gray-900">New Arrivals</h2>
              </div>
              <p className="text-gray-600">Fresh additions to our collection</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {newArrivals.slice(0, 6).map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  badge={{ icon: Sparkles, text: 'New', color: 'bg-purple-600' }}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA SECTION */}
      <section className="py-20 px-4 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-4">Discover Your Style</h2>
          <p className="text-xl mb-8 opacity-90">
            Explore our complete collection of authentic Indian ethnic wear
          </p>
          <Link
            href="/products"
            className="inline-block px-8 py-4 bg-white text-orange-600 rounded-full font-bold text-lg hover:bg-orange-50 transition shadow-2xl"
          >
            View All Products
          </Link>
        </div>
      </section>
    </div>
  );
}