'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { ProductStore, Product } from '@/lib/productStore';
import ProductCard from '@/components/ProductCard';
import { getRelevantProducts } from '@/lib/relevantProductSearch'; // Use this util!

export default function ProductSearchPage() {
  const searchParams = useSearchParams();
  const searchQuery = (searchParams?.get('search') || '').trim();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const allProducts = ProductStore.getAll();
    const filtered = getRelevantProducts(searchQuery, allProducts);
    setProducts(filtered.length > 0 ? filtered : allProducts); // Always show related or fallback all
    setLoading(false);
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-4">
            <h1 className="text-3xl font-black text-orange-900">
              {searchQuery ? `Showing results for "${searchQuery}"` : 'Our Products'}
            </h1>
          </div>
          {loading ? (
            <div className="py-16 text-center">
              <div className="animate-spin rounded-full h-10 w-10 border-4 border-orange-200 border-t-orange-600 mx-auto"></div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}