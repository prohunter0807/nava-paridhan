const fs = require('fs');
const path = require('path');

// Curated products with proper pricing
const generateProducts = () => {
  const products = [];
  let id = 1;
  
  // Prayer Shawls (1-20)
  for (let i = 0; i < 20; i++) {
    const price = Math.floor(Math.random() * 1500) + 1500;
    products.push({
      id: id++,
      name: `Tibetan Buddhist Meditation Shawl - ${['Blue', 'Maroon', 'Saffron', 'White'][i % 4]}`,
      brand: 'Nava Paridhan',
      category: 'Prayer Shawls',
      price: price,
      originalPrice: Math.floor(price * 1.4),
      images: [`/products/${id - 1}.svg`],
      rating: parseFloat((4.5 + Math.random() * 0.5).toFixed(1)),
      reviews: Math.floor(Math.random() * 300) + 50,
      sizes: ['Free Size'],
      colors: ['Blue', 'Maroon', 'Saffron', 'White'],
      description: 'Authentic Tibetan-style meditation and prayer shawl perfect for yoga, meditation, and temple visits.',
      features: ['Pure cotton blend', 'Om mantra design', 'Large 2m x 1m', 'Soft comfortable', 'Perfect for prayer']
    });
  }
  
  // Kurtas (21-50)
  for (let i = 0; i < 30; i++) {
    const price = Math.floor(Math.random() * 2000) + 1500;
    products.push({
      id: id++,
      name: `Traditional ${['Cotton', 'Silk', 'Khadi', 'Linen'][i % 4]} Kurta Pajama - ${['White', 'Cream', 'Yellow', 'Orange'][i % 4]}`,
      brand: 'Nava Paridhan',
      category: 'Kurtas',
      price: price,
      originalPrice: Math.floor(price * 1.35),
      images: [`/products/${id - 1}.svg`],
      rating: parseFloat((4.3 + Math.random() * 0.7).toFixed(1)),
      reviews: Math.floor(Math.random() * 400) + 100,
      sizes: ['S', 'M', 'L', 'XL', '2XL'],
      colors: ['White', 'Cream', 'Yellow', 'Orange', 'Blue'],
      description: 'Classic Indian kurta pajama set perfect for pujas, temple visits, and festive occasions.',
      features: ['Pure cotton fabric', 'Traditional design', 'Comfortable fit', 'Machine washable', 'Perfect for occasions']
    });
  }
  
  // Sarees (51-80)
  for (let i = 0; i < 30; i++) {
    const price = Math.floor(Math.random() * 4000) + 2500;
    products.push({
      id: id++,
      name: `${['Banarasi', 'Kanjivaram', 'Silk', 'Temple Border'][i % 4]} Traditional Saree - ${['Red', 'Green', 'Blue', 'Yellow'][i % 4]}`,
      brand: 'Nava Paridhan',
      category: 'Sarees',
      price: price,
      originalPrice: Math.floor(price * 1.45),
      images: [`/products/${id - 1}.svg`],
      rating: parseFloat((4.6 + Math.random() * 0.4).toFixed(1)),
      reviews: Math.floor(Math.random() * 500) + 150,
      sizes: ['Free Size'],
      colors: ['Red', 'Green', 'Blue', 'Yellow', 'Maroon'],
      description: 'Authentic handwoven traditional saree perfect for weddings, festivals, and temple ceremonies.',
      features: ['Pure silk', 'Handwoven design', '6-meter length', 'Traditional patterns', 'Festival-ready']
    });
  }
  
  // Jholas (81-100)
  for (let i = 0; i < 20; i++) {
    const price = Math.floor(Math.random() * 800) + 500;
    products.push({
      id: id++,
      name: `${['Embroidered', 'Printed', 'Canvas', 'Cotton'][i % 4]} Ethnic Jhola Bag - ${['Multi', 'Red', 'Blue', 'Green'][i % 4]}`,
      brand: 'Nava Paridhan',
      category: 'Jholas',
      price: price,
      originalPrice: Math.floor(price * 1.3),
      images: [`/products/${id - 1}.svg`],
      rating: parseFloat((4.4 + Math.random() * 0.6).toFixed(1)),
      reviews: Math.floor(Math.random() * 200) + 50,
      sizes: ['Free Size'],
      colors: ['Multi', 'Red', 'Blue', 'Green', 'Yellow'],
      description: 'Traditional Indian jhola bag with ethnic prints. Perfect for carrying prayer items or daily essentials.',
      features: ['Durable fabric', 'Ethnic design', 'Spacious', 'Adjustable strap', 'Eco-friendly']
    });
  }
  
  return products;
};

const products = generateProducts();

const tsContent = `// Curated Nava Paridhan Product Database
// Generated: ${new Date().toISOString()}

export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice: number;
  images: string[];
  rating: number;
  reviews: number;
  sizes: string[];
  colors: string[];
  description: string;
  features: string[];
}

export const PRODUCTS_DATABASE: Product[] = ${JSON.stringify(products, null, 2)};
`;

fs.writeFileSync(path.join(__dirname, '..', 'lib', 'productsData.ts'), tsContent);
console.log(`✅ Generated ${products.length} products with proper pricing!`);
