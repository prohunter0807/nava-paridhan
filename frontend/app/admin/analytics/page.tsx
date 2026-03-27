'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, TrendingUp, ShoppingCart, Eye, Heart, Package, Award, Activity } from 'lucide-react';

export default function AdminAnalyticsPage() {
  const [mounted, setMounted] = useState(false);
  const [analytics, setAnalytics] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    setMounted(true);
    load();
  }, []);

  const load = async () => {
    const allProducts = await fetch('/api/products').then(res => res.json());
    setProducts(allProducts);
    setAnalytics([]); // Replace with DB analytics if needed
  };

  // Placeholder stats functions: update when analytics API is setup
  const getTotalViews = () => analytics.reduce((sum, a) => sum + (a.views || 0), 0);
  const getTotalCartAdds = () => analytics.reduce((sum, a) => sum + (a.cartAdds || 0), 0);
  const getTotalPurchases = () => analytics.reduce((sum, a) => sum + (a.purchases || 0), 0);
  const getTotalWishlistAdds = () => analytics.reduce((sum, a) => sum + (a.wishlistAdds || 0), 0);
  const getConversionRate = () => {
    const totalViews = getTotalViews();
    const totalPurchases = getTotalPurchases();
    return totalViews > 0 ? ((totalPurchases / totalViews) * 100).toFixed(2) : '0.00';
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-orange-200 border-t-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <Link href="/admin/products" className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-400 font-semibold mb-4">
            <ArrowLeft size={20} />
            Back to Products
          </Link>
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-black text-white">Product Analytics</h1>
              <p className="text-gray-400 mt-1">Track product performance and customer behavior</p>
            </div>
          </div>
        </div>
        {/* OVERVIEW STATS */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <Eye className="text-blue-500" size={24} />
              <p className="text-sm text-gray-400">Total Views</p>
            </div>
            <p className="text-3xl font-black text-white">{getTotalViews().toLocaleString()}</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <ShoppingCart className="text-green-500" size={24} />
              <p className="text-sm text-gray-400">Cart Adds</p>
            </div>
            <p className="text-3xl font-black text-white">{getTotalCartAdds().toLocaleString()}</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <Package className="text-orange-500" size={24} />
              <p className="text-sm text-gray-400">Purchases</p>
            </div>
            <p className="text-3xl font-black text-white">{getTotalPurchases().toLocaleString()}</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <Heart className="text-red-500" size={24} />
              <p className="text-sm text-gray-400">Wishlist</p>
            </div>
            <p className="text-3xl font-black text-white">{getTotalWishlistAdds().toLocaleString()}</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="text-purple-500" size={24} />
              <p className="text-sm text-gray-400">Conversion</p>
            </div>
            <p className="text-3xl font-black text-white">{getConversionRate()}%</p>
          </div>
        </div>
        {/* PRODUCT ANALYTICS TABLE */}
        <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
          <div className="p-6 border-b border-gray-700">
            <h2 className="text-xl font-black text-white">Product Performance</h2>
          </div>
          {/* Empty placeholder as there's no analytics data from DB */}
          <div className="text-center py-20">
            <Activity size={64} className="text-gray-600 mx-auto mb-4" />
            <p className="text-xl font-bold text-gray-400 mb-2">No analytics data yet</p>
            <p className="text-gray-500">Analytics will appear as customers interact with products</p>
          </div>
        </div>
      </div>
    </div>
  );
}