'use client';

import React, { useState, useCallback, useRef } from 'react';
import axios from 'axios';
import { X, Upload, Save, Loader2 } from 'lucide-react';

interface ProductFormProps {
  product?: any | null;
  onClose: () => void;
  onSuccess?: () => void;
}

const CATEGORIES = ['Apparels', 'Clothing', 'Accessories', 'Jewellery', 'Footwear', 'Bags', 'Spiritual', 'Decor'];

export default function ProductForm({ product, onClose, onSuccess }: ProductFormProps) {
  const [name, setName] = useState(product?.name || '');
  const [price, setPrice] = useState(product?.price?.toString() || '');
  const [originalPrice, setOriginalPrice] = useState(product?.originalPrice?.toString() || '');
  const [category, setCategory] = useState(product?.category?.toLowerCase() || CATEGORIES[0].toLowerCase());
  const [subcategory, setSubcategory] = useState(product?.subcategory || '');
  const [brand, setBrand] = useState(product?.brand || 'Nava Paridhan');
  const [stock, setStock] = useState(product?.stock?.toString() || '');
  const [description, setDescription] = useState(product?.description || '');
  const [featured, setFeatured] = useState(product?.featured || false);
  const [trending, setTrending] = useState(product?.trending || false);
  const [newArrival, setNewArrival] = useState(product?.newArrival || true);

  const initialImages = product?.images?.map((img: any) => typeof img === 'string' ? img : img.url) || [];
  const [imageUrls, setImageUrls] = useState<string[]>(initialImages);
  const [urlInput, setUrlInput] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    // ✅ FIXED: Get token from localStorage to satisfy backend security
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    try {
      const payload = {
        name: name.trim(),
        price: parseFloat(price),
        originalPrice: parseFloat(originalPrice),
        category,
        subcategory: subcategory.trim(),
        brand: brand.trim(),
        description: description.trim(),
        images: imageUrls,
        stock: parseInt(stock, 10),
        featured, trending, newArrival
      };

      const config = {
        headers: { Authorization: `Bearer ${token}` } // ✅ Pass token for admin routes
      };

      if (product?._id) {
        await axios.put(`http://localhost:5000/api/products/${product._id}`, payload, config);
        alert('✅ Product updated in MongoDB!');
      } else {
        await axios.post('http://localhost:5000/api/products', payload, config);
        alert('✅ Product added to MongoDB!');
      }
      onSuccess?.();
      onClose();
    } catch (err: any) {
      alert(`❌ Error: ${err.response?.data?.message || "You are not authorized to perform this action"}`);
    } finally {
      setIsSaving(false);
    }
  };

  const uploadToCloudinary = useCallback(async (file: File) => {
    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('/api/cloudinary-upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (res.ok) setImageUrls(prev => [...prev, data.url]);
    } catch (err) { alert('Upload failed'); }
    finally { setIsUploading(false); }
  }, []);

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border-2 border-gray-700">
        <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-6 flex justify-between items-center z-10">
          <h2 className="text-2xl font-black text-white">{product ? '✏️ Edit Product' : '➕ Add Product'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition"><X size={24} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <input type="text" value={name} placeholder="Product Name" onChange={(e) => setName(e.target.value)} required className="w-full px-4 py-3 bg-gray-900 border-2 border-gray-700 rounded-lg text-white" />
            <input type="text" value={brand} placeholder="Brand" onChange={(e) => setBrand(e.target.value)} className="w-full px-4 py-3 bg-gray-900 border-2 border-gray-700 rounded-lg text-white" />
            <input type="number" value={price} placeholder="Sale Price (₹)" onChange={(e) => setPrice(e.target.value)} required className="w-full px-4 py-3 bg-gray-900 border-2 border-gray-700 rounded-lg text-white" />
            <input type="number" value={originalPrice} placeholder="Original Price (₹)" onChange={(e) => setOriginalPrice(e.target.value)} required className="w-full px-4 py-3 bg-gray-900 border-2 border-gray-700 rounded-lg text-white" />
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-4 py-3 bg-gray-900 border-2 border-gray-700 rounded-lg text-white capitalize">
              {CATEGORIES.map(cat => <option key={cat} value={cat.toLowerCase()}>{cat}</option>)}
            </select>
            <input type="text" value={subcategory} placeholder="Subcategory" onChange={(e) => setSubcategory(e.target.value)} className="w-full px-4 py-3 bg-gray-900 border-2 border-gray-700 rounded-lg text-white" />
            <input type="number" value={stock} placeholder="Stock Quantity" onChange={(e) => setStock(e.target.value)} required className="w-full px-4 py-3 bg-gray-900 border-2 border-gray-700 rounded-lg text-white" />
          </div>

          <textarea value={description} placeholder="Description" onChange={(e) => setDescription(e.target.value)} rows={4} className="w-full px-4 py-3 bg-gray-900 border-2 border-gray-700 rounded-lg text-white" />

          <div className="flex gap-6 text-gray-300 font-bold">
            {['Featured', 'Trending', 'New Arrival'].map(label => (
              <label key={label} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={label === 'Featured' ? featured : label === 'Trending' ? trending : newArrival} onChange={(e) => label === 'Featured' ? setFeatured(e.target.checked) : label === 'Trending' ? setTrending(e.target.checked) : setNewArrival(e.target.checked)} className="accent-orange-500 w-4 h-4" />
                {label}
              </label>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex gap-2">
              <input type="text" value={urlInput} placeholder="Paste image URL here..." onChange={(e) => setUrlInput(e.target.value)} className="flex-1 px-4 py-3 bg-gray-900 border-2 border-gray-700 rounded-lg text-white" />
              <button type="button" onClick={() => { if(urlInput.startsWith('http')) setImageUrls(p => [...p, urlInput]); setUrlInput(''); }} className="px-6 bg-orange-600 text-white rounded-lg font-bold">Add URL</button>
            </div>
            <div onClick={() => fileInputRef.current?.click()} className="border-2 border-dashed border-gray-700 rounded-lg p-6 text-center cursor-pointer text-orange-400">
              <Upload size={32} className="mx-auto mb-2" />
              <p>{isUploading ? 'Uploading...' : 'Click to Upload Cloudinary Images'}</p>
              <input ref={fileInputRef} type="file" multiple onChange={(e) => Array.from(e.target.files || []).forEach(uploadToCloudinary)} className="hidden" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {imageUrls.map((url, idx) => (
                <div key={idx} className="relative group">
                  <img src={url} className="w-full h-32 object-cover rounded-lg border-2 border-gray-700" alt="Preview" />
                  <button type="button" onClick={() => setImageUrls(p => p.filter((_, i) => i !== idx))} className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full"><X size={16} /></button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-6 border-t border-gray-700">
            <button type="button" onClick={onClose} className="flex-1 py-3 bg-gray-700 text-white rounded-lg font-bold">Cancel</button>
            <button type="submit" disabled={isSaving || isUploading} className="flex-1 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg font-bold flex justify-center items-center gap-2">
              {isSaving ? <Loader2 className="animate-spin" /> : <Save size={20} />}
              {isSaving ? 'Saving...' : product ? 'Update Product' : 'Save Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}