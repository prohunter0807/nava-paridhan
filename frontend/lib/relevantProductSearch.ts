import { Product } from './productStore';

export function getRelevantProducts(search: string, allProducts: Product[]) {
  const s = (search || '').toLowerCase().trim();
  if (!s) return allProducts;
  return allProducts.filter(product =>
    [
      product.name,
      product.brand,
      product.category,
      product.subcategory,
      product.type,
      product.description
    ]
      .filter(Boolean)
      .map(val => val.toLowerCase())
      .some(val => val.includes(s))
  );
}