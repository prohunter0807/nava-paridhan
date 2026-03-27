import { create } from 'zustand';
import axios from 'axios';

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  wishlist: any[];
  _hasHydrated: boolean; // ✅ Prevents infinite loops
  addToCart: (product: any) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, qty: number) => void;
  setItems: (items: any[]) => void;
  setWishlist: (list: any[]) => void;
  syncWithDB: () => void;
}

export const useCart = create<CartStore>((set, get) => ({
  items: [],
  wishlist: [],
  _hasHydrated: false,

  setItems: (items) => set({ items, _hasHydrated: true }),
  setWishlist: (wishlist) => set({ wishlist }),

  addToCart: (product) => {
    const items = get().items;
    const prodId = product._id || product.id;
    const existing = items.find(i => i.id === prodId);
    
    let newItems;
    if (existing) {
      newItems = items.map(i => i.id === existing.id ? { ...i, quantity: i.quantity + 1 } : i);
    } else {
      newItems = [...items, { 
        id: prodId, 
        name: product.name, 
        price: product.price, 
        // ✅ Handles both String and Object image formats
        image: product.images?.[0]?.url || product.images?.[0] || '/placeholder.png', 
        quantity: 1 
      }];
    }
    set({ items: newItems });
    get().syncWithDB(); 
  },

  updateQuantity: (id, quantity) => {
    const newItems = get().items.map(i => i.id === id ? { ...i, quantity } : i);
    set({ items: newItems });
    if (quantity > 0) get().syncWithDB();
  },

  removeFromCart: (id) => {
    const newItems = get().items.filter(i => i.id !== id);
    set({ items: newItems });
    get().syncWithDB();
  },

  syncWithDB: async () => {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
      await axios.post('http://localhost:5000/api/cart/sync', 
        { items: get().items }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (err) { console.error("Sync failed"); }
  }
}));