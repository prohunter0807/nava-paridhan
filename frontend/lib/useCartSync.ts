import { useEffect } from 'react';
import axios from 'axios';
import { useCart } from './store';

export const useCartSync = () => {
  const { setItems, setWishlist } = useCart();

  useEffect(() => {
    const fetchSessionData = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;

      try {
        const [cartRes, wishRes] = await Promise.all([
          axios.get('http://localhost:5000/api/cart', { headers: { Authorization: `Bearer ${token}` } }),
          axios.get('http://localhost:5000/api/wishlist', { headers: { Authorization: `Bearer ${token}` } })
        ]);

        if (cartRes.data) setItems(cartRes.data.items);
        if (wishRes.data) setWishlist(wishRes.data.products);
      } catch (err) {
        console.error("Session fetch failed");
      }
    };
    fetchSessionData();
  }, [setItems, setWishlist]);
};