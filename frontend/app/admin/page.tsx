'use client';

import Link from 'next/link';
import { Package, ShoppingBag, Users, Settings, BarChart3, Tag, Layers } from 'lucide-react';

export default function AdminDashboard() {
  const adminSections = [
    {
      title: 'Products',
      icon: Package,
      link: '/admin/products',
      description: 'Manage products, inventory, and pricing',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Categories',
      icon: Layers,
      link: '/admin/categories',
      description: 'Manage categories, subcategories, and types',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Orders',
      icon: ShoppingBag,
      link: '/admin/orders',
      description: 'View and manage customer orders',
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Customers',
      icon: Users,
      link: '/admin/customers',
      description: 'Manage customer accounts and data',
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Analytics',
      icon: BarChart3,
      link: '/admin/analytics',
      description: 'View sales reports and statistics',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Settings',
      icon: Settings,
      link: '/admin/settings',
      description: 'Configure website settings',
      color: 'from-gray-500 to-slate-500'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-black mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">Manage your Nava Paridhan e-commerce platform</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {adminSections.map((section) => (
            <Link
              key={section.title}
              href={section.link}
              className="group relative bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${section.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
              <div className="relative z-10">
                <div className={`w-14 h-14 bg-gradient-to-br ${section.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <section.icon size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-black mb-2">{section.title}</h3>
                <p className="text-gray-400 text-sm">{section.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}