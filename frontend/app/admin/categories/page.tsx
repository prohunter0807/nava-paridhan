'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Plus, Edit2, Trash2, ChevronDown, ChevronRight, Save, X, Package } from 'lucide-react';

export default function AdminCategoriesPage() {
  const [mounted, setMounted] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategory, setNewCategory] = useState({ name: '', slug: '', icon: '📦' });

  useEffect(() => {
    setMounted(true);
  }, []);

  const categories = [
    {
      id: '1',
      name: 'APPARELS',
      slug: 'apparels',
      icon: '💍',
      description: 'Jewellery & Accessories',
      productCount: 45,
      subcategories: [
        { name: 'Necklaces', count: 12 },
        { name: 'Earrings', count: 15 },
        { name: 'Jhumkas', count: 8 },
        { name: 'Bangles', count: 10 },
      ]
    },
    {
      id: '2',
      name: 'CLOTHING',
      slug: 'clothing',
      icon: '👗',
      description: 'All Apparel Items',
      productCount: 120,
      subcategories: [
        { name: 'Women - Kurtas', count: 30 },
        { name: 'Women - Sarees', count: 25 },
        { name: 'Men - Kurtas', count: 20 },
        { name: 'Men - Shirts', count: 25 },
        { name: 'Kids Clothing', count: 20 },
      ]
    },
    {
      id: '3',
      name: 'BAGS',
      slug: 'bags',
      icon: '👜',
      description: 'Handbags & Accessories',
      productCount: 35,
      subcategories: [
        { name: 'Handbags', count: 15 },
        { name: 'Clutches', count: 8 },
        { name: 'Backpacks', count: 12 },
      ]
    },
    {
      id: '4',
      name: 'SPIRITUAL',
      slug: 'spiritual',
      icon: '🕉️',
      description: 'Prayer & Worship Items',
      productCount: 28,
      subcategories: [
        { name: 'Prayer Shawls', count: 8 },
        { name: 'Idols', count: 12 },
        { name: 'Incense', count: 8 },
      ]
    },
    {
      id: '5',
      name: 'DECOR',
      slug: 'decor',
      icon: '🏠',
      description: 'Home Decoration',
      productCount: 42,
      subcategories: [
        { name: 'Wall Art', count: 15 },
        { name: 'Lamps', count: 10 },
        { name: 'Cushions', count: 17 },
      ]
    },
    {
      id: '6',
      name: 'ACCESSORIES',
      slug: 'accessories',
      icon: '🎀',
      description: 'Fashion Accessories',
      productCount: 38,
      subcategories: [
        { name: 'Scarves', count: 12 },
        { name: 'Belts', count: 10 },
        { name: 'Watches', count: 16 },
      ]
    },
    {
      id: '7',
      name: 'FOOTWEAR',
      slug: 'footwear',
      icon: '👠',
      description: 'All Footwear',
      productCount: 52,
      subcategories: [
        { name: 'Women Heels', count: 15 },
        { name: 'Men Formal', count: 12 },
        { name: 'Ethnic Footwear', count: 25 },
      ]
    },
  ];

  const toggleExpand = (categoryId: string) => {
    setExpandedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleAddCategory = () => {
    if (!newCategory.name || !newCategory.slug) {
      alert('Please fill in category name and slug');
      return;
    }
    console.log('Adding category:', newCategory);
    setIsAddingCategory(false);
    setNewCategory({ name: '', slug: '', icon: '📦' });
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="p-2 hover:bg-white/10 rounded-lg transition">
              <ArrowLeft size={24} />
            </Link>
            <div>
              <h1 className="text-3xl font-black">Category Management</h1>
              <p className="text-gray-400">Manage website categories, subcategories, and items</p>
            </div>
          </div>
          
          <button
            onClick={() => setIsAddingCategory(true)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg font-bold hover:from-orange-600 hover:to-red-600 transition"
          >
            <Plus size={20} />
            Add Category
          </button>
        </div>

        {/* STATS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div className="text-3xl mb-2">📦</div>
            <div className="text-2xl font-black mb-1">{categories.length}</div>
            <div className="text-sm text-gray-400">Total Categories</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div className="text-3xl mb-2">🏷️</div>
            <div className="text-2xl font-black mb-1">
              {categories.reduce((sum, cat) => sum + cat.subcategories.length, 0)}
            </div>
            <div className="text-sm text-gray-400">Subcategories</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div className="text-3xl mb-2">📊</div>
            <div className="text-2xl font-black mb-1">
              {categories.reduce((sum, cat) => sum + cat.productCount, 0)}
            </div>
            <div className="text-sm text-gray-400">Total Products</div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div className="text-3xl mb-2">✅</div>
            <div className="text-2xl font-black mb-1">{categories.length}</div>
            <div className="text-sm text-gray-400">Active Categories</div>
          </div>
        </div>

        {/* ADD CATEGORY FORM */}
        {isAddingCategory && (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-6 border border-white/20">
            <h3 className="text-xl font-bold mb-4">Add New Category</h3>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-bold mb-2">Category Name</label>
                <input
                  type="text"
                  value={newCategory.name}
                  onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                  placeholder="e.g., APPARELS"
                  className="w-full px-4 py-2 bg-black/30 border border-white/20 rounded-lg text-white focus:outline-none focus:border-orange-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold mb-2">Slug (URL)</label>
                <input
                  type="text"
                  value={newCategory.slug}
                  onChange={(e) => setNewCategory({ ...newCategory, slug: e.target.value })}
                  placeholder="e.g., apparels"
                  className="w-full px-4 py-2 bg-black/30 border border-white/20 rounded-lg text-white focus:outline-none focus:border-orange-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold mb-2">Icon (Emoji)</label>
                <input
                  type="text"
                  value={newCategory.icon}
                  onChange={(e) => setNewCategory({ ...newCategory, icon: e.target.value })}
                  placeholder="💍"
                  className="w-full px-4 py-2 bg-black/30 border border-white/20 rounded-lg text-white focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={handleAddCategory}
                className="flex items-center gap-2 px-6 py-2 bg-green-600 rounded-lg font-bold hover:bg-green-700 transition"
              >
                <Save size={18} />
                Save Category
              </button>
              <button
                onClick={() => setIsAddingCategory(false)}
                className="flex items-center gap-2 px-6 py-2 bg-gray-600 rounded-lg font-bold hover:bg-gray-700 transition"
              >
                <X size={18} />
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* CATEGORIES LIST */}
        <div className="space-y-4">
          {categories.map((category) => (
            <div key={category.id} className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden">
              
              {/* CATEGORY HEADER */}
              <div className="flex items-center justify-between p-6 bg-gradient-to-r from-orange-500/20 to-red-500/20">
                <div className="flex items-center gap-4 flex-1">
                  <button
                    onClick={() => toggleExpand(category.id)}
                    className="p-2 hover:bg-white/10 rounded-lg transition"
                  >
                    {expandedCategories.includes(category.id) ? (
                      <ChevronDown size={20} />
                    ) : (
                      <ChevronRight size={20} />
                    )}
                  </button>
                  
                  <span className="text-4xl">{category.icon}</span>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="text-2xl font-black">{category.name}</h3>
                      <Link
                        href={`/products?category=${category.slug}`}
                        className="text-xs px-3 py-1 bg-orange-500 rounded-full hover:bg-orange-600 transition"
                      >
                        View Public Page
                      </Link>
                    </div>
                    <p className="text-sm text-gray-400">{category.description}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 mr-4">
                  <div className="text-center">
                    <div className="text-2xl font-black text-orange-400">{category.productCount}</div>
                    <div className="text-xs text-gray-400">Products</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-black text-blue-400">{category.subcategories.length}</div>
                    <div className="text-xs text-gray-400">Subcategories</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-white/10 rounded-lg transition">
                    <Edit2 size={18} />
                  </button>
                  
                  <button
                    onClick={() => {
                      if (confirm('Delete this category?')) {
                        console.log('Deleting category:', category.id);
                      }
                    }}
                    className="p-2 hover:bg-red-600 rounded-lg transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              {/* EXPANDED CONTENT */}
              {expandedCategories.includes(category.id) && (
                <div className="p-6 bg-black/20">
                  <h4 className="font-bold mb-4 flex items-center gap-2">
                    <Package size={20} />
                    Subcategories & Product Count
                  </h4>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {category.subcategories.map((sub, idx) => (
                      <div
                        key={idx}
                        className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition group"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold text-sm">{sub.name}</span>
                          <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500 rounded transition">
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <Package size={14} className="text-orange-400" />
                          <span className="text-xs text-gray-400">{sub.count} products</span>
                        </div>
                      </div>
                    ))}
                    
                    {/* ADD SUBCATEGORY BUTTON */}
                    <button className="bg-white/5 rounded-lg p-4 border border-dashed border-white/20 hover:bg-white/10 transition flex flex-col items-center justify-center gap-2">
                      <Plus size={20} className="text-orange-400" />
                      <span className="text-xs text-gray-400">Add Subcategory</span>
                    </button>
                  </div>
                  
                  <div className="mt-6 flex gap-3">
                    <Link
                      href={`/admin/products?category=${category.slug}`}
                      className="px-4 py-2 bg-blue-600 rounded-lg text-sm font-bold hover:bg-blue-700 transition"
                    >
                      Manage Products
                    </Link>
                    <Link
                      href={`/products?category=${category.slug}`}
                      className="px-4 py-2 bg-orange-600 rounded-lg text-sm font-bold hover:bg-orange-700 transition"
                    >
                      View Public Page →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}