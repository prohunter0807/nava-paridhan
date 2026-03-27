'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { ProductStore, Product } from '@/lib/productStore';
import ProductCard from '@/components/ProductCard';

// List all jewellery-related keywords!
const JEWELLERY_KEYWORDS = [
  'jewel', 'jwllery', 'jwelery', 'jewellery', 'jwellery', 'adorment', 'adornment', 'earring', 'earrings',
  'necklace', 'necklaces', 'bangle', 'bangles', 'ring', 'rings', 'jhumka', 'bracelet', 'bracelets',
  'pendant', 'nosepin', 'maang', 'chain', 'charm'
];

function isJewellery(product: Product) {
  return [product.category, product.subcategory, product.type, product.name, product.description]
    .filter(Boolean)
    .map(s => s.toLowerCase())
    .some(field =>
      JEWELLERY_KEYWORDS.some(kw => field.includes(kw))
    );
}

function fuzzyMatch(product: Product, term: string) {
  const search = term?.toLowerCase().trim();
  if (!search) return true;
  return [product.name, product.brand, product.category, product.subcategory, product.type, product.description]
    .filter(Boolean)
    .map(val => val.toLowerCase())
    .some(val => val.includes(search));
}

export default function JewelleryPage() {
  const searchParams = useSearchParams();
  const searchQuery = (searchParams?.get('search') || '').trim();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // Always get only jewellery items...
    const adornments = ProductStore.getAll().filter(isJewellery);
    // ...and further filter by search value
    const finalProducts = searchQuery
      ? adornments.filter(product => fuzzyMatch(product, searchQuery))
      : adornments;
    setProducts(finalProducts);
    setLoading(false);
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-100">
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-black text-pink-700 font-serif italic mb-2">
              NAVA ADORNMENTS
            </h1>
            <p className="text-base text-gray-700 mb-4">
              Exquisite jewellery and accessories, handcrafted for your divine elegance.
            </p>
            {searchQuery && (
              <h2 className="mt-4 text-xl font-bold text-orange-700">
                Showing results for "{searchQuery}"
              </h2>
            )}
          </div>
          {loading ? (
            <div className="py-10 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-4 border-pink-200 border-t-pink-700 mx-auto"></div>
              <div className="mt-2 text-gray-400">Loading products...</div>
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-10 text-center text-lg text-gray-600">
              <span className="text-red-600 font-bold">✖ Product not found!<br/></span>
              <span>Try a different jewellery term.</span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}