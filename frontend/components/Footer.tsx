'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import axios from 'axios';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube, Heart } from 'lucide-react';

export default function Footer() {
  const [settings, setSettings] = useState({
    phone: '+91 8433767810',
    email: 'contact@navaparidhan.com',
    address: 'Mumbai, India'
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/settings');
        if (data) setSettings({
          phone: data.storePhone || settings.phone,
          email: data.storeEmail || settings.email,
          address: data.storeAddress || settings.address
        });
      } catch (err) { console.error("Footer sync failed"); }
    };
    fetchSettings();
  }, []);

  const cleanPhone = settings.phone.replace(/\s+/g, '');

  return (
    <footer className="bg-gray-950 text-white pt-16 pb-8 border-t border-orange-900/30">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        {/* BRAND SECTION WITH LOGO */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="Logo" width={40} height={40} className="brightness-110" />
            <span className="text-xl font-black tracking-tighter italic">NAVA PARIDHAN</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Discover the sacred essence of spirituality through divine products. 
            Crafted with tradition, delivered with elegance.
          </p>
          <div className="flex gap-4 pt-2">
            <Facebook className="text-gray-400 hover:text-blue-500 cursor-pointer transition" size={20} />
            <Instagram className="text-gray-400 hover:text-pink-500 cursor-pointer transition" size={20} />
            <Twitter className="text-gray-400 hover:text-sky-400 cursor-pointer transition" size={20} />
            <Youtube className="text-gray-400 hover:text-red-500 cursor-pointer transition" size={20} />
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="text-orange-500 font-bold mb-6 uppercase text-xs tracking-widest">Quick Links</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link href="/" className="hover:text-white transition underline-offset-4 hover:underline">Home</Link></li>
            <li><Link href="/products" className="hover:text-white transition underline-offset-4 hover:underline">All Products</Link></li>
            <li><Link href="/about" className="hover:text-white transition underline-offset-4 hover:underline">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white transition underline-offset-4 hover:underline">Contact</Link></li>
            <li><Link href="/profile" className="hover:text-white transition underline-offset-4 hover:underline">My Account</Link></li>
          </ul>
        </div>

        {/* POLICIES */}
        <div>
          <h4 className="text-orange-500 font-bold mb-6 uppercase text-xs tracking-widest">Policies</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link href="/privacy" className="hover:text-white transition underline-offset-4 hover:underline">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white transition underline-offset-4 hover:underline">Terms & Conditions</Link></li>
            <li><Link href="/returns" className="hover:text-white transition underline-offset-4 hover:underline">Return & Refund</Link></li>
            <li><Link href="/shipping" className="hover:text-white transition underline-offset-4 hover:underline">Shipping Policy</Link></li>
          </ul>
        </div>

        {/* DYNAMIC CLICKABLE CONTACT */}
        <div>
          <h4 className="text-orange-500 font-bold mb-6 uppercase text-xs tracking-widest">Contact Us</h4>
          <ul className="space-y-4 text-sm">
            <li>
              <a href={`mailto:${settings.email}`} className="flex items-start gap-3 text-gray-400 hover:text-orange-400 transition group">
                <Mail size={18} className="text-orange-600 shrink-0 group-hover:scale-110 transition" />
                <span className="break-all">{settings.email}</span>
              </a>
            </li>
            <li>
              <a href={`tel:${cleanPhone}`} className="flex items-start gap-3 text-gray-400 hover:text-orange-400 transition group">
                <Phone size={18} className="text-orange-600 shrink-0 group-hover:scale-110 transition" />
                <span>{settings.phone}</span>
              </a>
            </li>
            <li>
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address)}`} 
                target="_blank" 
                className="flex items-start gap-3 text-gray-400 hover:text-orange-400 transition group"
              >
                <MapPin size={18} className="text-orange-600 shrink-0 group-hover:scale-110 transition" />
                <span>{settings.address}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
        <p>© 2026 Nava Paridhan. All rights reserved. | Made with <Heart size={12} className="inline text-red-600 animate-pulse" /> in Mumbai</p>
      </div>
    </footer>
  );
}