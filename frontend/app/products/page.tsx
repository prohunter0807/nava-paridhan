'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Heart, ShoppingBag, Star, SlidersHorizontal } from 'lucide-react';
import { useCart } from '@/lib/store';

const CATEGORIES = ['Sarees', 'Kurtas', 'Lehengas', 'Accessories', 'Jewellery', 'Bags'];

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(5000);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await axios.get('http://localhost:5000/api/products');
      setProducts(data);
      setFilteredProducts(data);
    };
    fetchProducts();
  }, []);

  // Filter Logic
  useEffect(() => {
    let result = products;
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }
    result = result.filter(p => p.price <= priceRange);
    setFilteredProducts(result);
  }, [selectedCategory, priceRange, products]);

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-8 flex gap-8">
      {/* --- LEFT SIDEBAR FILTERS --- */}
      <aside className="w-64 hidden lg:block sticky top-24 h-fit border-r border-gray-100 pr-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-black text-gray-900 uppercase tracking-tighter">Filters</h2>
          <button className="text-orange-600 text-xs font-bold" onClick={() => {setSelectedCategory('All'); setPriceRange(5000)}}>CLEAR ALL</button>
        </div>

        <div className="mb-8">
          <h3 className="font-bold text-sm mb-4 uppercase">Categories</h3>
          <div className="space-y-2">
            {CATEGORIES.map(cat => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="radio" 
                  name="cat" 
                  checked={selectedCategory === cat}
                  onChange={() => setSelectedCategory(cat)}
                  className="accent-orange-600 w-4 h-4" 
                />
                <span className={`text-sm ${selectedCategory === cat ? 'text-gray-900 font-bold' : 'text-gray-500 group-hover:text-gray-700'}`}>{cat}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold text-sm mb-4 uppercase">Price (Up to ₹{priceRange})</h3>
          <input 
            type="range" min="500" max="5000" step="100" 
            value={priceRange}
            onChange={(e) => setPriceRange(Number(e.target.value))}
            className="w-full accent-orange-600" 
          />
        </div>
      </aside>

      {/* --- RIGHT PRODUCT GRID --- */}
      <main className="flex-1">
        <div className="flex justify-between items-center mb-8 border-b pb-4">
          <p className="text-gray-500 text-sm">Showing <span className="font-bold text-gray-900">{filteredProducts.length}</span> items</p>
          <select className="border-none bg-transparent font-bold text-sm focus:ring-0 cursor-pointer">
            <option>Sort by: Recommended</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10">
          {filteredProducts.map((product) => (
            <div key={product._id} className="group cursor-pointer relative">
              <div className="aspect-[3/4] overflow-hidden bg-gray-100 mb-3 relative">
                <img 
                  src={product.images?.[0]?.url || product.images?.[0]} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <button className="absolute top-3 right-3 p-2 bg-white/80 rounded-full hover:bg-white shadow-sm transition">
                  <Heart size={18} className="text-gray-400 hover:text-red-500" />
                </button>
                {/* Add to Cart Overlay like Myntra */}
                <button 
                  onClick={() => addToCart(product)}
                  className="absolute bottom-0 w-full bg-white/90 py-3 text-sm font-black text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity border-t border-gray-200 uppercase tracking-tighter"
                >
                  Add to Cart
                </button>
              </div>

              <div>
                <h3 className="font-black text-gray-900 text-sm uppercase truncate mb-1">{product.brand || 'Nava Paridhan'}</h3>
                <p className="text-gray-500 text-xs truncate mb-2">{product.name}</p>
                <div className="flex items-center gap-2">
                  <span className="font-black text-sm">₹{product.price}</span>
                  {product.originalPrice > product.price && (
                    <>
                      <span className="text-gray-400 line-through text-xs italic">₹{product.originalPrice}</span>
                      <span className="text-orange-600 text-[10px] font-black uppercase">({product.discountPercentage}% OFF)</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}