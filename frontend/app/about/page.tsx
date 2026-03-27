'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { ArrowLeft, Heart, Users, Package, Star, Award, Shield, Sparkles } from 'lucide-react';

export default function AboutPage() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    happyCustomers: 0,
    artisanPartners: 0,
    totalOrders: 0,
  });

  useEffect(() => {
    const loadRealTimeStats = async () => {
      try {
        const prodRes = await axios.get('http://localhost:5000/api/products');
        const orderRes = await axios.get('http://localhost:5000/api/orders');
        
        setStats({
          totalProducts: prodRes.data.length,
          totalOrders: orderRes.data.length,
          happyCustomers: new Set(orderRes.data.map((o: any) => o.userId)).size,
          artisanPartners: new Set(prodRes.data.map((p: any) => p.brand)).size || 1,
        });
      } catch (err) {
        console.error("Failed to sync live stats");
      }
    };

    loadRealTimeStats();
    const interval = setInterval(loadRealTimeStats, 30000); // Sync every 30s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <section className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-16 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <Link href="/" className="inline-flex items-center gap-2 mb-6 hover:underline"><ArrowLeft size={20} /> Back Home</Link>
          <h1 className="text-5xl font-black mb-4 uppercase tracking-tighter">Nava Paridhan</h1>
          <p className="text-xl font-light italic">Divine Elegance • Authentic Spiritual Sourcing</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Products', val: stats.totalProducts, icon: <Package />, color: 'text-orange-600' },
            { label: 'Orders', val: stats.totalOrders, icon: <Heart />, color: 'text-red-600' },
            { label: 'Customers', val: stats.happyCustomers, icon: <Users />, color: 'text-blue-600' },
            { label: 'Artisans', val: stats.artisanPartners, icon: <Sparkles />, color: 'text-yellow-600' }
          ].map((s, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border-2 border-orange-100 text-center">
              <div className={`w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-gray-50 rounded-full ${s.color}`}>{s.icon}</div>
              <p className="text-4xl font-black text-gray-900">{s.val}</p>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-10 border-2 border-orange-200">
          <h2 className="text-3xl font-black mb-6 text-gray-900">Our Mission</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            At **Nava Paridhan**, we bridge the gap between traditional craftsmanship and modern accessibility. 
            Currently managing a live catalog of <span className="text-orange-600 font-bold">{stats.totalProducts} unique items</span>, 
            we ensure every piece reflects the spiritual heritage of India.
          </p>
        </div>
      </div>
    </div>
  );
}