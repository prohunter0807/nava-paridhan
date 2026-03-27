'use client';

import { useState, useEffect } from 'react';
import { useCart } from '@/lib/store';

export function useCartSafe() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const store = useCart();

  if (!mounted) {
    return {
      items: [],
      ]
        },
        {
          title: 'Western Wear',
          items: [
            { name: 'Shirts', link: '/products?category=men&type=shirts' },
            { name: 'T-Shirts', link: '/products?category=men&type=tshirts' },
            { name: 'Jeans', link: '/products?category=men&type=jeans' },
          ]
        }
      ]
    },
    {
      id: '2',
      name: 'WOMEN',
      link: '/products?category=women',
      submenu: [
        {
          title: 'Ethnic Wear',
          items: [
            { name: 'Kurtas', link: '/products?category=women&type=kurtas' },
            { name: 'Sarees', link: '/products?category=women&type=sarees' },
            { name: 'Lehengas', link: '/products?category=women&type=lehengas' },
          ]
        },
        {
          title: 'Western Wear',
          items: [
            { name: 'Tops', link: '/products?category=women&type=tops' },
            { name: 'Dresses', link: '/products?category=women&type=dresses' },
          ]
        }
      ]
    },
    {
      id: '3',
      name: 'KIDS',
      link: '/products?category=kids',
      submenu: [
        {
          title: 'Boys',
          items: [
            { name: 'Shirts', link: '/products?category=kids&type=boys-shirts' },
            { name: 'T-Shirts', link: '/products?category=kids&type=boys-tshirts' },
          ]
        },
        {
          title: 'Girls',
          items: [
            { name: 'Dresses', link: '/products?category=kids&type=girls-enu: [
        {
          title: 'Ethnic Wear',
          items: [
            { name: 'Kurtas', link: '/products?category=men&type=kurtas' },
            { name: 'Sherwanis', link: '/products?category=men&type=sherwanis' },
            { name: 'Nehru Jackets', link: '/products?category=men&type=nehru-jackets' },
          ]
        },
        {
          title: 'Western Wear',
          items: [
            { name: 'Shirts', link: '/products?category=men&type=shirts' },
            { name: 'T-Shirts', link: '/products?category=men&type=tshirts' },
            { name: 'Jeans', link: '/products?category=men&type=jeans' },
          ]
        }
      ]
    },
    {
      id: '2',
      name: 'WOMEN',
      link: '/products?category=women',
      submenu: [
        {
          title: 'Ethnic Wear',
          items: [
            { name: 'Kurtas', link: '/products?category=women&type=kurtas' },
            { name: 'Sarees', link: '/products?category=women&type=sarees' },
            { name: 'Lehengas', link: '/products?category=women&type=lehengas' },
          ]
        },
        {
          title: 'Western Wear',
          items: [
            { name: 'Tops', link: '/products?category=women&type=tops' },
            { name: 'Dresses', link: '/products?category=women&type=dresses' },
          ]
        }
      ]
    },
    {
      id: '3',
      name: 'KIDS',
      link: '/products?category=kids',
      submenu: [
        {
          title: 'Boysnull);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState<string | null>(null);

  const { cartCount, wishlistCount, mounted } = useCartSafe();

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  const categories = [
    {
      id: '1',
      name: 'MEN',
      link: '/products?category=men',
      submenu: [
        {
          title: 'Ethnic Wear',
          items: [
            { name: 'Kurtas', link: '/products?category=men&type=kurtas' },
            { name: 'Sherwanis', link: '/products?category=men&type=sherwanis' },
            { name: 'Nehru Jackets', link: '/products?category=men&type=nehru-jackets' },
          ]
        },
        {
          title: 'Western Wear',
          items: [
            { name: 'Shirts', link: '/products?category=men&type=shirts' },
            { name: 'T-Shirts', link: '/products?category=men&type=tshirts' },
            { name: 'Jeans', link: '/products?category=men&type=jeans' },
          d paste this:**

```typescript name=components/navigation.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingCart, Heart, User, Search, Menu, X, ChevronDown, ChevronRight } from 'lucide-react';

export default function Navigation() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState<string | null>(null);

  // Cart/Wishlist count (placeholder - will add store later)
  const cartCount = 0;
  const wishlistCount = 0;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  const categories = [
    {
      id: '1',
      name: 'MEN',
      link: '/products?category=men',
      submenu: [
        {
          title: 'Ethnic(wishlist.length);
        }
      } catch (error) {
        console.error('Error reading cart data:', error);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return { cartCount, wishlistCount };
};

export default function Navigation() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState<string | null>(null);

  const { cartCount, wishlistCount } = useSimpleCart();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  const categories = [
    {
      id: '1',
      name: 'MEN',
      link: '/products?category=men',
      submenu: [
        {
          title: 'Ethnic Wear',
          items: [
            { name: 'Kurtas', link: '/products?category=men&wishlist: [],
      addToCart: () => {},
      removeFromCart: () => {},
      updateQuantity: () => {},
      clearCart: () => {},
      addToWishlist: () => {},
      removeFromWishlist: () => {},
      isInWishlist: () => false,
    };
  }

  return store;
}