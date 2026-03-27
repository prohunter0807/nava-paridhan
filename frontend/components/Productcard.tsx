'use client';

import { ShoppingBag, Heart, Minus, Plus, Trash2, Star } from 'lucide-react';
import { useCart } from '@/lib/store';
import { useAuth } from '@/lib/authContext';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function ProductCard({ product }: any) {
  const { items, addToCart, removeFromCart, updateQuantity, wishlist, setWishlist } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  // ✅ 1. Sync Cart State
  const cartItem = items.find((item) => item.id === product._id);
  const quantity = cartItem ? cartItem.quantity : 0;

  // ✅ 2. Sync Wishlist State
  const isInWishlist = wishlist.some((w: any) => w._id === product._id || w === product._id);

  // ✅ 3. Smart Image Logic (Fixes the "N" watermark issue)
  const displayImage = product.images?.[0]?.url || product.images?.[0] || '/placeholder.png';

  const handleWishlist = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated) return router.push('/login');

    try {
      const token = localStorage.getItem('token');
      const { data } = await axios.post('http://localhost:5000/api/wishlist/toggle', 
        { productId: product._id }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setWishlist(data.products); // Update global store
    } catch (err) {
      console.error("Wishlist toggle failed");
    }
  };

  return (
    <div className="group bg-white rounded-[2rem] border border-orange-50 overflow-hidden hover:shadow-2xl transition-all duration-500 relative flex flex-col h-full">
      
      {/* --- IMAGE SECTION --- */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        <img 
          src={displayImage} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Wishlist Button */}
        <button 
          onClick={handleWishlist}
          className={`absolute top-4 right-4 p-2.5 rounded-full shadow-xl backdrop-blur-md transition-all z-10 ${
            isInWishlist ? 'bg-red-500 text-white' : 'bg-white/80 text-gray-400 hover:text-red-500'
          }`}
        >
          <Heart size={18} fill={isInWishlist ? "currentColor" : "none"} />
        </button>

        {/* Discount Badge */}
        {product.discountPercentage > 0 && (
          <div className="absolute top-4 left-4 bg-orange-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-lg">
            {product.discountPercentage}% OFF
          </div>
        )}
      </div>

      {/* --- DETAILS SECTION --- */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-1">
          <p className="text-[10px] text-orange-600 font-black uppercase tracking-[0.2em]">
            {product.category}
          </p>
          <div className="flex items-center gap-1 bg-green-50 px-2 py-0.5 rounded-md">
            <span className="text-[10px] font-bold text-green-700">{product.rating || '4.5'}</span>
            <Star size={10} className="text-green-700 fill-green-700" />
          </div>
        </div>

        <h3 className="font-bold text-gray-900 text-sm line-clamp-1 group-hover:text-orange-600 transition-colors">
          {product.name}
        </h3>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-xl font-black text-gray-900">₹{product.price.toLocaleString()}</span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-gray-400 line-through italic font-medium">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* --- ACTIONS SECTION --- */}
        <div className="mt-auto pt-4">
          {quantity > 0 ? (
            <div className="flex items-center justify-between bg-orange-50 border-2 border-orange-600 rounded-2xl p-1 animate-in zoom-in-95 duration-200">
              <button 
                onClick={() => quantity === 1 ? removeFromCart(product._id) : updateQuantity(product._id, quantity - 1)}
                className="p-2.5 bg-white rounded-xl text-orange-600 shadow-sm hover:bg-red-50 hover:text-red-600 transition-all"
              >
                {quantity === 1 ? <Trash2 size={16} /> : <Minus size={16} />}
              </button>
              
              <div className="flex flex-col items-center">
                <span className="font-black text-orange-900 text-xs leading-none">{quantity}</span>
                <span className="text-[8px] font-bold text-orange-600 uppercase tracking-tighter">In Cart</span>
              </div>
              
              <button 
                onClick={() => updateQuantity(product._id, quantity + 1)}
                className="p-2.5 bg-white rounded-xl text-orange-600 shadow-sm hover:bg-orange-600 hover:text-white transition-all"
              >
                <Plus size={16} />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => addToCart(product)}
              className="w-full bg-gray-900 text-white py-3.5 rounded-2xl font-black text-xs flex items-center justify-center gap-2 hover:bg-orange-600 hover:shadow-[0_10px_20px_rgba(234,88,12,0.3)] transition-all duration-300"
            >
              <ShoppingBag size={16} /> ADD TO BAG
            </button>
          )}
        </div>
      </div>
    </div>
  );
}