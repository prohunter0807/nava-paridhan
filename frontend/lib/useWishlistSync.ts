import { useEffect } from 'react';
import axios from 'axios';
import { useCart } from './store';

export const useWishlistSync = () => {
  const { setWishlist } = useCart();

  useEffect(() => {
    const sync = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;

      try {
        const { data } = await axios.get('http://localhost:5000/api/wishlist', {
          headers: { Authorization: `Bearer ${token}` }
        });
        // ✅ Update the global store with actual MongoDB data
        setWishlist(data.products); 
      } catch (err) {
        console.error("Wishlist sync failed");
      }
    };
    sync();
  }, []);
};