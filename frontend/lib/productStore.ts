import { ProductAnalytics } from './productAnalytics';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  category: string;
  subcategory?: string;
  type?: string;
  brand: string;
  description: string;
  images: string[];
  stock: number;
  rating?: number;
  reviews?: number;
  sizes?: string[];
  colors?: string[];
  featured: boolean;
  trending: boolean;
  newArrival: boolean;
  discount: number;
  createdAt: string;
  updatedAt: string;
}

const CUSTOM_STORAGE_KEY = 'nava_paridhan_products_custom_cloud';
const DEFAULT_OVERRIDES_KEY = 'nava_paridhan_default_overrides'; // NEW: stores image overrides for default products
const PRODUCT_UPDATE_EVENT = 'productUpdate';

function safeParse<T>(value: string | null, fallback: T): T {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function triggerUpdate() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(PRODUCT_UPDATE_EVENT, { detail: { timestamp: Date.now() } }));
}

function initializeStorage() {
  if (typeof window === 'undefined') return;
  if (!localStorage.getItem(CUSTOM_STORAGE_KEY)) {
    localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify([]));
  }
  if (!localStorage.getItem(DEFAULT_OVERRIDES_KEY)) {
    localStorage.setItem(DEFAULT_OVERRIDES_KEY, JSON.stringify({}));
  }
}

function generateId() {
  return `prod_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
}

function nowISO() {
  return new Date().toISOString();
}

function calcDiscount(price: number, originalPrice: number) {
  if (!price || !originalPrice) return 0;
  if (originalPrice <= 0) return 0;
  return Math.max(0, Math.round(((originalPrice - price) / originalPrice) * 100));
}

/**
 * Ensures only valid URLs are stored (never base64 data URIs).
 * This prevents localStorage quota from being exceeded.
 */
function sanitizeImages(images: string[]): string[] {
  if (!Array.isArray(images)) return [];
  return images.filter(
    (img) =>
      typeof img === 'string' &&
      (img.startsWith('http://') || img.startsWith('https://'))
  );
}

/**
 * Safe localStorage write — catches QuotaExceededError
 * Returns true if write succeeded, false if it failed.
 */
function safeSetItem(key: string, value: string): boolean {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (e: any) {
    if (e?.name === 'QuotaExceededError' || e?.code === 22) {
      console.error(
        `[ProductStore] localStorage quota exceeded when writing "${key}". ` +
        `Attempting cleanup...`
      );
      // Try to clean up any legacy base64 data in old keys
      try {
        const legacyKeys = [
          'nava_paridhan_products_custom',
          'nava_paridhan_products',
        ];
        legacyKeys.forEach((k) => localStorage.removeItem(k));
        // Retry after cleanup
        localStorage.setItem(key, value);
        return true;
      } catch {
        console.error('[ProductStore] Still cannot write after cleanup. Data NOT saved.');
        return false;
      }
    }
    console.error('[ProductStore] Unexpected localStorage error:', e);
    return false;
  }
}

/**
 * ✅ DEFAULT PRODUCTS (these always exist even if localStorage is cleared)
 */
const DEFAULT_PRODUCTS: Product[] = [
  // --- Your earlier defaults ---
  {
    id: 'default_1',
    name: 'Traditional Jhumka Earrings',
    price: 899,
    originalPrice: 1299,
    category: 'apparels',
    subcategory: 'earrings',
    type: 'jhumkas',
    brand: 'Nava Paridhan',
    description:
      'Beautiful traditional jhumka earrings with intricate designs. Perfect for weddings and festive occasions. Made with high-quality materials and traditional craftsmanship.',
    images: ['https://via.placeholder.com/500x500/FF6B6B/FFFFFF?text=Jhumka+Earrings'],
    stock: 50,
    rating: 4.5,
    reviews: 128,
    featured: true,
    trending: true,
    newArrival: false,
    discount: calcDiscount(899, 1299),
    createdAt: nowISO(),
    updatedAt: nowISO(),
  },
  {
    id: 'default_2',
    name: 'Royal Maroon Cotton Kurta',
    price: 1899,
    originalPrice: 2499,
    category: 'clothing',
    subcategory: 'kurtas',
    type: 'women-kurtas',
    brand: 'Nava Paridhan',
    description:
      'Premium quality maroon cotton kurta for women. Comfortable fabric perfect for daily wear and special occasions. Available in multiple sizes.',
    images: ['https://via.placeholder.com/500x500/8B0000/FFFFFF?text=Maroon+Kurta'],
    stock: 30,
    rating: 4.7,
    reviews: 89,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featured: true,
    trending: false,
    newArrival: true,
    discount: calcDiscount(1899, 2499),
    createdAt: nowISO(),
    updatedAt: nowISO(),
  },

  // --- ✅ Your Anti-tarnish Jewellery collection (11 items) ---
  {
    id: 'jwl_001_aurelia_starfall_earrings',
    name: 'Aurelia Starfall Earrings',
    price: 899,
    originalPrice: 1499,
    category: 'apparels',
    subcategory: 'jewellery',
    type: 'earrings',
    brand: 'Nava Paridhan',
    description: `Meaning: Aurelia means "golden glow" — inspired by radiant shine.

Bold, sculpted and effortlessly striking — the Aurelia Starfall Earrings are designed to capture light from every angle. Their fluid star-inspired silhouette gives a modern statement while maintaining timeless elegance.

• Premium gold-plated finish
• Anti-tarnish & water-resistant
• Lightweight despite bold look
• Perfect for parties, dinners & festive styling
• Skin-friendly & long-lasting shine

Anti-Tarnish Jewellery Care:
• Store in a dry place
• Avoid perfumes & harsh chemicals
• Wipe gently after use
• Water-resistant & durable finish`,
    images: [
      'https://via.placeholder.com/800x800/F6D365/111111?text=Aurelia+Starfall+Earrings',
    ],
    stock: 30,
    rating: 4.7,
    reviews: 0,
    featured: true,
    trending: true,
    newArrival: true,
    discount: calcDiscount(899, 1499),
    createdAt: nowISO(),
    updatedAt: nowISO(),
  },
  {
    id: 'jwl_002_velina_v_glow_earrings',
    name: 'Velina V Glow Earrings',
    price: 799,
    originalPrice: 1399,
    category: 'apparels',
    subcategory: 'jewellery',
    type: 'earrings',
    brand: 'Nava Paridhan',
    description: `Meaning: Velina means delicate beauty.

Minimal yet powerful, the Velina V Glow Earrings are crafted for women who love refined elegance. The sleek V silhouette enhances facial structure while adding a subtle golden glow.

• Anti-tarnish coated finish
• Lightweight & daily wear friendly
• Modern minimal design
• Elegant office-to-evening piece

Anti-Tarnish Jewellery Care:
• Store in a dry place
• Avoid perfumes & harsh chemicals
• Wipe gently after use
• Water-resistant & durable finish`,
    images: ['https://via.placeholder.com/800x800/F6D365/111111?text=Velina+V+Glow+Earrings'],
    stock: 35,
    rating: 4.6,
    reviews: 0,
    featured: false,
    trending: true,
    newArrival: true,
    discount: calcDiscount(799, 1399),
    createdAt: nowISO(),
    updatedAt: nowISO(),
  },
  {
    id: 'jwl_003_nayara_radiance_initial_necklace_n',
    name: 'Nayara Radiance Initial Necklace (N)',
    price: 999,
    originalPrice: 1699,
    category: 'apparels',
    subcategory: 'jewellery',
    type: 'necklace',
    brand: 'Nava Paridhan',
    description: `Meaning: Nayara means shining light.

Personal, polished and radiant — the Nayara Radiance Necklace features a bold gold "N" pendant designed to shine with meaning. A timeless piece that celebrates identity with elegance.

• Premium anti-tarnish gold plating
• Elegant snake chain
• Water-resistant finish
• Perfect gifting option
• Everyday luxury essential

Anti-Tarnish Jewellery Care:
• Store in a dry place
• Avoid perfumes & harsh chemicals
• Wipe gently after use
• Water-resistant & durable finish`,
    images: ['https://via.placeholder.com/800x800/F6D365/111111?text=Nayara+Initial+Necklace+N'],
    stock: 20,
    rating: 4.8,
    reviews: 0,
    featured: true,
    trending: true,
    newArrival: true,
    discount: calcDiscount(999, 1699),
    createdAt: nowISO(),
    updatedAt: nowISO(),
  },
  {
    id: 'jwl_004_lumora_manifest_heart_necklace',
    name: 'Lumora Manifest Heart Necklace',
    price: 1099,
    originalPrice: 1799,
    category: 'apparels',
    subcategory: 'jewellery',
    type: 'necklace',
    brand: 'Nava Paridhan',
    description: `Meaning: Lumora means "light of love."

A symbol of love, intention and manifestation — the Lumora Necklace carries the powerful 11:11 engraving within a golden heart. Designed for dreamers who believe in signs and sparkle.

• Anti-tarnish shine
• Lightweight delicate chain
• Meaningful & trendy
• Romantic gifting piece

Anti-Tarnish Jewellery Care:
• Store in a dry place
• Avoid perfumes & harsh chemicals
• Wipe gently after use
• Water-resistant & durable finish`,
    images: ['https://via.placeholder.com/800x800/F6D365/111111?text=Lumora+Manifest+Heart+Necklace'],
    stock: 20,
    rating: 4.7,
    reviews: 0,
    featured: false,
    trending: true,
    newArrival: true,
    discount: calcDiscount(1099, 1799),
    createdAt: nowISO(),
    updatedAt: nowISO(),
  },
  {
    id: 'jwl_005_zafira_crystal_brilliance_necklace',
    name: 'Zafira Crystal Brilliance Necklace',
    price: 1199,
    originalPrice: 1899,
    category: 'apparels',
    subcategory: 'jewellery',
    type: 'necklace',
    brand: 'Nava Paridhan',
    description: `Meaning: Zafira means sparkling jewel.

Framed in delicate brilliance, the Zafira Necklace features a radiant square-cut crystal that catches light beautifully. An elegant statement for festive and evening occasions.

• Premium anti-tarnish coating
• High-shine crystal center
• Luxury-inspired frame design
• Long-lasting gold polish

Anti-Tarnish Jewellery Care:
• Store in a dry place
• Avoid perfumes & harsh chemicals
• Wipe gently after use
• Water-resistant & durable finish`,
    images: ['https://via.placeholder.com/800x800/F6D365/111111?text=Zafira+Crystal+Brilliance+Necklace'],
    stock: 25,
    rating: 4.8,
    reviews: 0,
    featured: true,
    trending: false,
    newArrival: true,
    discount: calcDiscount(1199, 1899),
    createdAt: nowISO(),
    updatedAt: nowISO(),
  },
  {
    id: 'jwl_006_lunara_dainty_heart_necklace',
    name: 'Lunara Dainty Heart Necklace',
    price: 899,
    originalPrice: 1499,
    category: 'apparels',
    subcategory: 'jewellery',
    type: 'necklace',
    brand: 'Nava Paridhan',
    description: `Meaning: Lunara means moonlight glow.

Soft, romantic and timeless — the Lunara Necklace is a delicate gold heart crafted for everyday elegance. Subtle yet meaningful, it layers beautifully or shines on its own.

• Anti-tarnish gold finish
• Lightweight & minimal
• Perfect for daily wear
• Elegant gifting jewellery

Anti-Tarnish Jewellery Care:
• Store in a dry place
• Avoid perfumes & harsh chemicals
• Wipe gently after use
• Water-resistant & durable finish`,
    images: ['https://via.placeholder.com/800x800/F6D365/111111?text=Lunara+Dainty+Heart+Necklace'],
    stock: 30,
    rating: 4.7,
    reviews: 0,
    featured: false,
    trending: true,
    newArrival: true,
    discount: calcDiscount(899, 1499),
    createdAt: nowISO(),
    updatedAt: nowISO(),
  },
  {
    id: 'jwl_007_auraya_signature_initial_necklace_a',
    name: 'Auraya Signature Initial Necklace (A)',
    price: 999,
    originalPrice: 1699,
    category: 'apparels',
    subcategory: 'jewellery',
    type: 'necklace',
    brand: 'Nava Paridhan',
    description: `Meaning: Auraya means golden aura.

A beautiful blend of identity and love, the Auraya Necklace features a sleek gold "A" paired with a delicate heart charm. A signature piece for effortless everyday glamour.

• Premium anti-tarnish plating
• Elegant slim chain
• Meaningful personalized jewellery
• Perfect gift for loved ones

Anti-Tarnish Jewellery Care:
• Store in a dry place
• Avoid perfumes & harsh chemicals
• Wipe gently after use
• Water-resistant & durable finish`,
    images: ['https://via.placeholder.com/800x800/F6D365/111111?text=Auraya+Initial+Necklace+A'],
    stock: 20,
    rating: 4.8,
    reviews: 0,
    featured: true,
    trending: true,
    newArrival: true,
    discount: calcDiscount(999, 1699),
    createdAt: nowISO(),
    updatedAt: nowISO(),
  },
  {
    id: 'jwl_008_seraphine_luxe_nail_bracelet',
    name: 'Seraphine Luxe Nail Bracelet',
    price: 1499,
    originalPrice: 2499,
    category: 'apparels',
    subcategory: 'jewellery',
    type: 'bracelet',
    brand: 'Nava Paridhan',
    description: `Meaning: Seraphine symbolizes radiant elegance.

Inspired by modern luxury, the Seraphine Nail Bracelet wraps your wrist in bold brilliance. Embedded crystals add refined sparkle to this powerful design.

• Anti-tarnish & water-resistant
• Premium luxury finish
• Adjustable & comfortable fit
• Perfect for stacking

Anti-Tarnish Jewellery Care:
• Store in a dry place
• Avoid perfumes & harsh chemicals
• Wipe gently after use
• Water-resistant & durable finish`,
    images: ['https://via.placeholder.com/800x800/F6D365/111111?text=Seraphine+Luxe+Nail+Bracelet'],
    stock: 15,
    rating: 4.7,
    reviews: 0,
    featured: true,
    trending: true,
    newArrival: true,
    discount: calcDiscount(1499, 2499),
    createdAt: nowISO(),
    updatedAt: nowISO(),
  },
  {
    id: 'jwl_009_evara_eternal_shine_bracelet',
    name: 'Evara Eternal Shine Bracelet',
    price: 1399,
    originalPrice: 2299,
    category: 'apparels',
    subcategory: 'jewellery',
    type: 'bracelet',
    brand: 'Nava Paridhan',
    description: `Meaning: Evara means everlasting brilliance.

Timeless and iconic in style, the Evara Bracelet is designed for women who appreciate subtle luxury. The sleek gold band with refined detailing makes it a versatile classic.

• Anti-tarnish gold coating
• Elegant everyday piece
• Durable & skin-friendly
• Long-lasting shine

Anti-Tarnish Jewellery Care:
• Store in a dry place
• Avoid perfumes & harsh chemicals
• Wipe gently after use
• Water-resistant & durable finish`,
    images: ['https://via.placeholder.com/800x800/F6D365/111111?text=Evara+Eternal+Shine+Bracelet'],
    stock: 18,
    rating: 4.6,
    reviews: 0,
    featured: false,
    trending: true,
    newArrival: true,
    discount: calcDiscount(1399, 2299),
    createdAt: nowISO(),
    updatedAt: nowISO(),
  },
  {
    id: 'jwl_010_noirelle_clover_royale_bracelet',
    name: 'Noirelle Clover Royale Bracelet',
    price: 1299,
    originalPrice: 2199,
    category: 'apparels',
    subcategory: 'jewellery',
    type: 'bracelet',
    brand: 'Nava Paridhan',
    description: `Meaning: Noirelle means black elegance.

A symbol of luck wrapped in luxury — the Noirelle Bracelet features alternating black enamel and textured gold clover charms for a refined statement.

• Anti-tarnish finish
• Lightweight & elegant
• Premium statement jewellery
• Perfect for special occasions

Anti-Tarnish Jewellery Care:
• Store in a dry place
• Avoid perfumes & harsh chemicals
• Wipe gently after use
• Water-resistant & durable finish`,
    images: ['https://via.placeholder.com/800x800/F6D365/111111?text=Noirelle+Clover+Royale+Bracelet'],
    stock: 20,
    rating: 4.7,
    reviews: 0,
    featured: true,
    trending: true,
    newArrival: true,
    discount: calcDiscount(1299, 2199),
    createdAt: nowISO(),
    updatedAt: nowISO(),
  },
  {
    id: 'jwl_011_nazira_protection_glow_bracelet',
    name: 'Nazira Protection Glow Bracelet',
    price: 999,
    originalPrice: 1699,
    category: 'apparels',
    subcategory: 'jewellery',
    type: 'bracelet',
    brand: 'Nava Paridhan',
    description: `Meaning: Nazira means protector.

The Nazira Bracelet combines protective symbolism with modern elegance. Featuring blue evil eye charms set in gold, it offers both style and spiritual meaning.

• Anti-tarnish gold tone
• Adjustable & comfortable
• Meaningful everyday jewellery
• Stylish protective charm

Anti-Tarnish Jewellery Care:
• Store in a dry place
• Avoid perfumes & harsh chemicals
• Wipe gently after use
• Water-resistant & durable finish`,
    images: ['https://via.placeholder.com/800x800/F6D365/111111?text=Nazira+Protection+Glow+Bracelet'],
    stock: 25,
    rating: 4.7,
    reviews: 0,
    featured: false,
    trending: true,
    newArrival: true,
    discount: calcDiscount(999, 1699),
    createdAt: nowISO(),
    updatedAt: nowISO(),
  },
];

export const ProductStore = {
  init() {
    initializeStorage();
  },

  /**
   * Returns all products (defaults + custom), with any saved overrides
   * (e.g. Cloudinary image URLs) applied on top of defaults.
   */
  getAll(): Product[] {
    if (typeof window === 'undefined') return DEFAULT_PRODUCTS;

    const custom = safeParse<Product[]>(localStorage.getItem(CUSTOM_STORAGE_KEY), []);
    const overrides = safeParse<Record<string, Partial<Product>>>(
      localStorage.getItem(DEFAULT_OVERRIDES_KEY),
      {}
    );

    // Apply overrides to defaults (e.g. Cloudinary images uploaded for default products)
    const defaults = DEFAULT_PRODUCTS.map((p) => {
      const ov = overrides[p.id];
      if (!ov) return p;
      return {
        ...p,
        ...ov,
        // Always keep the original id, createdAt
        id: p.id,
        createdAt: p.createdAt,
      };
    });

    const merged = [...defaults, ...custom];

    // de-dupe by id (later entry wins — custom overrides default)
    return Array.from(new Map(merged.map((p) => [p.id, p])).values());
  },

  getById(id: string): Product | undefined {
    return this.getAll().find((p) => p.id === id);
  },

  search(query: string): Product[] {
    const q = query.toLowerCase();
    return this.getAll().filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.subcategory?.toLowerCase().includes(q)
    );
  },

  getFeatured(): Product[] {
    return this.getAll().filter((p) => p.featured);
  },

  getTrending(): Product[] {
    return this.getAll().filter((p) => p.trending);
  },

  getNewArrivals(): Product[] {
    return this.getAll().filter((p) => p.newArrival);
  },

  getSmartFeatured(limit: number = 8): Product[] {
    const allProducts = this.getAll();
    if (allProducts.length === 0) return [];

    const topProductIds = ProductAnalytics.getTopProducts(20);

    const analyticsProducts = topProductIds
      .map((id) => allProducts.find((p) => p.id === id))
      .filter(Boolean) as Product[];

    const manuallyFeatured = allProducts.filter((p) => p.featured);

    const combined = [...manuallyFeatured, ...analyticsProducts];
    const unique = Array.from(new Map(combined.map((p) => [p.id, p])).values());

    const remaining = allProducts.filter((p) => !unique.find((u) => u.id === p.id));
    const randomCount = Math.max(0, limit - unique.length);
    const random = [...remaining].sort(() => Math.random() - 0.5).slice(0, randomCount);

    return [...unique, ...random].slice(0, limit);
  },

  getBestSellers(limit: number = 10): Product[] {
    const allProducts = this.getAll();
    const allAnalytics = ProductAnalytics.getAll();

    return allProducts
      .map((product) => ({
        product,
        purchases: allAnalytics[product.id]?.purchases || 0,
      }))
      .sort((a, b) => b.purchases - a.purchases)
      .slice(0, limit)
      .map(({ product }) => product);
  },

  getMostViewed(limit: number = 10): Product[] {
    const allProducts = this.getAll();
    const allAnalytics = ProductAnalytics.getAll();

    return allProducts
      .map((product) => ({
        product,
        score: allAnalytics[product.id]?.score || 0,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(({ product }) => product);
  },

  /**
   * Add a new custom (admin-created) product.
   * Images MUST be Cloudinary URLs — base64 is stripped to prevent quota errors.
   */
  add(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product {
    if (typeof window === 'undefined') throw new Error('Cannot add product on server');

    const newProduct: Product = {
      ...product,
      id: generateId(),
      images: sanitizeImages(product.images), // ✅ Only keep valid URLs
      createdAt: nowISO(),
      updatedAt: nowISO(),
      discount: calcDiscount(product.price, product.originalPrice),
    };

    const custom = safeParse<Product[]>(localStorage.getItem(CUSTOM_STORAGE_KEY), []);
    custom.push(newProduct);

    const success = safeSetItem(CUSTOM_STORAGE_KEY, JSON.stringify(custom));
    if (!success) {
      console.error('[ProductStore] Failed to save new product — storage full.');
    }

    triggerUpdate();
    return newProduct;
  },

  /**
   * Update a product by id.
   * - For default/jwl products: saves overrides separately (only changed fields + images).
   * - For custom (admin) products: updates in the custom array as before.
   * Images are always sanitized to URLs only.
   */
  update(id: string, updates: Partial<Product>): Product | null {
    if (typeof window === 'undefined') throw new Error('Cannot update product on server');

    // Sanitize images if they're being updated
    if (updates.images) {
      updates.images = sanitizeImages(updates.images);
    }

    // ── Default / jewellery products: save overrides separately ──
    if (id.startsWith('default_') || id.startsWith('jwl_')) {
      const overrides = safeParse<Record<string, Partial<Product>>>(
        localStorage.getItem(DEFAULT_OVERRIDES_KEY),
        {}
      );

      // Merge with any existing overrides for this product
      overrides[id] = {
        ...(overrides[id] || {}),
        ...updates,
        updatedAt: nowISO(),
      };

      // Recalculate discount if price or originalPrice changed
      const base = DEFAULT_PRODUCTS.find((p) => p.id === id);
      if (base) {
        const merged = { ...base, ...overrides[id] };
        overrides[id].discount = calcDiscount(merged.price, merged.originalPrice);
      }

      const success = safeSetItem(DEFAULT_OVERRIDES_KEY, JSON.stringify(overrides));
      if (!success) {
        console.error('[ProductStore] Failed to save default product override — storage full.');
        return null;
      }

      triggerUpdate();
      // Return the fully merged product
      return base ? { ...base, ...overrides[id] } as Product : null;
    }

    // ── Custom (admin-added) products ──
    const custom = safeParse<Product[]>(localStorage.getItem(CUSTOM_STORAGE_KEY), []);
    const idx = custom.findIndex((p) => p.id === id);
    if (idx === -1) return null;

    const merged = {
      ...custom[idx],
      ...updates,
      updatedAt: nowISO(),
    } as Product;

    // Recalculate discount if price/originalPrice updated
    merged.discount = calcDiscount(merged.price, merged.originalPrice);

    custom[idx] = merged;

    const success = safeSetItem(CUSTOM_STORAGE_KEY, JSON.stringify(custom));
    if (!success) {
      console.error('[ProductStore] Failed to save updated product — storage full.');
      return null;
    }

    triggerUpdate();
    return merged;
  },

  delete(id: string): boolean {
    if (typeof window === 'undefined') throw new Error('Cannot delete product on server');

    // Prevent deleting defaults from UI persistence
    if (id.startsWith('default_') || id.startsWith('jwl_')) {
      return false;
    }

    const custom = safeParse<Product[]>(localStorage.getItem(CUSTOM_STORAGE_KEY), []);
    const filtered = custom.filter((p) => p.id !== id);
    if (filtered.length === custom.length) return false;

    const success = safeSetItem(CUSTOM_STORAGE_KEY, JSON.stringify(filtered));
    if (!success) {
      console.error('[ProductStore] Failed to delete product — storage write failed.');
      return false;
    }

    triggerUpdate();
    return true;
  },

  subscribe(callback: () => void): () => void {
    if (typeof window === 'undefined') return () => {};
    const handler = () => callback();
    window.addEventListener(PRODUCT_UPDATE_EVENT, handler);
    return () => window.removeEventListener(PRODUCT_UPDATE_EVENT, handler);
  },
};

if (typeof window !== 'undefined') {
  ProductStore.init();
}