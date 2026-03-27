'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '@/components/ProductCard';

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState([]);

  const fetchWishlist = async () => {
    const token = localStorage.getItem('token');
    const { data } = await axios.get('http://localhost:5000/api/wishlist', {
      headers: { Authorization: `Bearer ${token}` }
    });
    setWishlistItems(data.products || []);
  };

  useEffect(() => { fetchWishlist(); }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-black text-gray-900 mb-8 italic">My Sacred Wishlist</h1>
      {wishlistItems.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <p className="text-gray-400 font-bold">Your wishlist is empty.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {wishlistItems.map((item: any) => (
            <ProductCard key={item._id} product={item} isWishlisted={true} onUpdate={fetchWishlist} />
          ))}
        </div>
      )}
    </div>
  );
}
const handleDelete = async (productId: string) => {
  const token = localStorage.getItem('token');
  try {
    // We use the toggle route: calling it on an existing item removes it
    await axios.post('http://localhost:5000/api/wishlist/toggle', 
      { productId }, 
      { headers: { Authorization: `Bearer ${token}` } }
    );
    
    // ✅ Refresh the UI instantly
    fetchWishlist(); 
  } catch (err) {
    alert("Could not remove item from wishlist");
  }
};
