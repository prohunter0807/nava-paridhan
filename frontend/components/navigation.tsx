'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ShoppingCart, Heart, User, Search, Menu, X, 
  ChevronDown, LogOut, ShieldCheck, Settings 
} from 'lucide-react';
import { useAuth } from '@/lib/authContext';
import { useCart } from '@/lib/store';
import { useCartSync } from '@/lib/useCartSync';

const JEWELLERY_KEYWORDS = [
  'jewel', 'earring', 'necklace', 'bangle', 'ring', 'jhumka', 'bracelet', 'pendant'
];

function looksLikeJewellery(q: string) {
  const s = q.toLowerCase().replace(/[^a-z]/g, '');
  return JEWELLERY_KEYWORDS.some(kw => s.includes(kw) || kw.includes(s));
}

export default function Navigation() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState<string | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const { user, isAuthenticated, logout } = useAuth();
  const { items, wishlist, _hasHydrated } = useCart();

  useCartSync();

  useEffect(() => { setMounted(true); }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    const path = looksLikeJewellery(q) ? '/products/jewellery' : '/products/search';
    window.location.href = `${path}?search=${encodeURIComponent(q)}`;
  };

  const handleLogout = () => {
    if (confirm('Logout from Nava Paridhan?')) {
      logout();
      setShowUserMenu(false);
      window.location.href = '/';
    }
  };

  const categories = [
    { id: 'apparels', name: 'APPARELS', link: '/products?category=apparels', submenu: [{ title: 'Jewellery', items: [{ name: 'Necklaces', link: '/products?category=apparels&type=necklaces' }, { name: 'Earrings', link: '/products?category=apparels&type=earrings' }] }] },
    { id: 'clothing', name: 'CLOTHING', link: '/products?category=clothing', submenu: [{ title: 'Women', items: [{ name: 'Sarees', link: '/products?category=clothing&type=sarees' }] }] },
    { id: 'bags', name: 'BAGS', link: '/products?category=bags', submenu: [{ title: 'Women', items: [{ name: 'Handbags', link: '/products?category=bags&type=handbags' }] }] },
    { id: 'spiritual', name: 'SPIRITUAL', link: '/products?category=spiritual', submenu: [{ title: 'Prayer', items: [{ name: 'Idols', link: '/products?category=spiritual&type=idols' }] }] },
  ];

  if (!mounted) return null;

  const cartItemCount = _hasHydrated ? items.reduce((sum, item) => sum + item.quantity, 0) : 0;
  const wishlistCount = _hasHydrated ? wishlist.length : 0;

  return (
    <>
      <nav className="bg-white shadow-md sticky top-0 z-50 border-b-2 border-orange-200">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          
          {/* LEFT: MOBILE MENU & LOGO */}
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 hover:bg-orange-50 rounded-md">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="Logo" width={48} height={48} priority />
              <div className="hidden sm:block">
                <span className="text-xl font-black text-gray-900 tracking-tight uppercase">Nava Paridhan</span>
                <p className="text-xs text-orange-600 italic -mt-1 font-bold">Divine Elegance</p>
              </div>
            </Link>
          </div>

          {/* CENTER: SEARCH */}
          <div className="flex-1 max-w-md mx-8 hidden md:block">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for divine products..."
                className="w-full pl-10 pr-4 py-2 border-2 border-gray-100 rounded-xl focus:border-orange-500 outline-none"
              />
            </form>
          </div>

          {/* RIGHT: ACTIONS */}
          <div className="flex items-center gap-5 md:gap-8">
            
            {/* WISHLIST */}
            <Link href="/wishlist" className="flex flex-col items-center group relative">
              <div className="relative">
                <Heart size={24} className={wishlistCount > 0 ? 'text-red-500 fill-red-500' : 'text-gray-700 group-hover:text-red-500'} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center border-2 border-white shadow-sm">
                    {wishlistCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-black text-gray-500 uppercase mt-1 hidden sm:block">Wishlist</span>
            </Link>

            {/* USER / PROFILE TOGGLE */}
            {isAuthenticated && user ? (
              <div className="relative">
                <button onClick={() => setShowUserMenu(!showUserMenu)} className="flex flex-col items-center group">
                  <div className="w-9 h-9 bg-orange-600 rounded-full flex items-center justify-center text-white font-black border-2 border-white shadow-md hover:scale-110 transition">
                    {user.avatar ? <img src={user.avatar} className="w-full h-full rounded-full object-cover" alt="" /> : user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-[10px] font-black text-gray-500 uppercase mt-1 tracking-tighter">{user.name?.split(' ')[0]}</span>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 top-full mt-3 w-64 bg-white border-2 border-orange-100 rounded-2xl shadow-2xl p-4 z-50">
                    <div className="mb-4 pb-4 border-b border-gray-100 text-sm">
                      <p className="font-black text-gray-900">{user.name}</p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase">{user.role}</p>
                    </div>
                    <div className="space-y-1">
                      <Link href="/profile" className="block py-2 text-xs font-bold text-gray-700 hover:text-orange-600">MY PROFILE</Link>
                      {user.role === 'admin' && (
                        <Link href="/admin/products" className="flex items-center gap-2 py-2 text-xs font-black text-orange-600"><ShieldCheck size={14} /> ADMIN DASHBOARD</Link>
                      )}
                      <button onClick={handleLogout} className="w-full text-left py-2 text-xs font-black text-red-600 border-t mt-2">LOGOUT</button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/login" className="flex flex-col items-center group">
                <User size={24} className="text-gray-700 group-hover:text-orange-600 transition" />
                <span className="text-[10px] font-black text-gray-500 uppercase mt-1">Login</span>
              </Link>
            )}

            {/* CART */}
            <Link href="/cart" className="flex flex-col items-center group relative">
              <div className="relative">
                <ShoppingCart size={24} className="text-gray-700 group-hover:text-orange-600" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
                    {cartItemCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-black text-gray-500 uppercase mt-1 hidden sm:block">Cart</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* MOBILE SIDEBAR */}
      <div className={`fixed inset-0 bg-black/50 z-[60] lg:hidden transition-opacity ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => setMobileMenuOpen(false)} />
      <div className={`fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-[70] transform transition-transform duration-300 lg:hidden ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-8 border-b pb-4">
            <span className="text-xl font-black text-orange-600 uppercase">Menu</span>
            <button onClick={() => setMobileMenuOpen(false)}><X size={24} /></button>
          </div>
          <div className="space-y-4">
             <Link href="/wishlist" className="flex justify-between font-black py-2 border-b" onClick={() => setMobileMenuOpen(false)}>WISHLIST <span>{wishlistCount}</span></Link>
             <Link href="/cart" className="flex justify-between font-black py-2 border-b" onClick={() => setMobileMenuOpen(false)}>MY CART <span>{cartItemCount}</span></Link>
             {user?.role === 'admin' && <Link href="/admin/products" className="block py-2 text-orange-600 font-black border-b" onClick={() => setMobileMenuOpen(false)}>ADMIN DASHBOARD</Link>}
          </div>
        </div>
      </div>
    </>
  );
}