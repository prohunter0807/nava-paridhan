'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { ArrowLeft, Plus, Edit2, Trash2, Package, Activity } from 'lucide-react';
import ProductForm from '@/components/ProductForm';

export default function AdminProductsPage() {
  const [mounted, setMounted] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
  const token = localStorage.getItem('token'); // Get the saved token
  try {
    const { data } = await axios.get('http://localhost:5000/api/products', {
      headers: { Authorization: `Bearer ${token}` } // Send it in headers
    });
    setProducts(data);
  } catch (err) {
    console.error("Failed to load products", err);
  } finally {
    setLoading(false);
  }
};

const handleDelete = async (id: string) => {
  if (!confirm("Delete this product?")) return;
  const token = localStorage.getItem('token');
  try {
    await axios.delete(`http://localhost:5000/api/products/${id}`, {
      headers: { Authorization: `Bearer ${token}` } // Crucial for protected routes
    });
    alert("✅ Deleted from MongoDB");
    fetchProducts();
  } catch (err) {
    alert("❌ Delete failed: Not authorized");
  }
};

  if (!mounted || loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-orange-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-8 px-4 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black">Nava Paridhan Inventory</h1>
            <p className="text-gray-400">Manage your MongoDB-backed product catalog</p>
          </div>
          <button 
            onClick={() => { setEditingProduct(null); setShowProductForm(true); }}
            className="flex items-center gap-2 px-6 py-3 bg-orange-600 rounded-lg font-bold hover:bg-orange-700 transition shadow-lg"
          >
            <Plus size={20} /> Add Product
          </button>
        </div>

        {error && <div className="bg-red-900/20 border border-red-500 text-red-200 p-4 rounded-lg mb-6">{error}</div>}

        <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
          {products.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-900 border-b border-gray-700 text-gray-400 text-xs font-bold uppercase">
                  <tr>
                    <th className="px-6 py-4">Product</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Stock</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {products.map((product) => (
                    <tr key={product._id} className="hover:bg-gray-750 transition">
                      <td className="px-6 py-4 flex items-center gap-4">
                        <img 
                          src={product.images?.[0]?.url || product.images?.[0] || '/placeholder.png'} 
                          className="w-12 h-12 object-cover rounded border border-gray-700" 
                          alt={product.name}
                        />
                        <span className="font-bold">{product.name}</span>
                      </td>
                      <td className="px-6 py-4 uppercase text-xs font-bold text-orange-400">{product.category}</td>
                      <td className="px-6 py-4 font-bold">₹{product.price.toLocaleString('en-IN')}</td>
                      <td className="px-6 py-4 text-green-400 font-bold">{product.stock}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => { setEditingProduct(product); setShowProductForm(true); }} className="p-2 text-blue-400 hover:bg-blue-900 rounded"><Edit2 size={18} /></button>
                          <button onClick={() => handleDelete(product._id)} className="p-2 text-red-400 hover:bg-red-900 rounded"><Trash2 size={18} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-20 text-gray-500"><Package size={48} className="mx-auto mb-2" /><p>No products found in database</p></div>
          )}
        </div>
      </div>
      {showProductForm && (
        <ProductForm 
          product={editingProduct} 
          onClose={() => setShowProductForm(false)} 
          onSuccess={() => { fetchProducts(); setShowProductForm(false); }}
        />
      )}
    </div>
  );
}