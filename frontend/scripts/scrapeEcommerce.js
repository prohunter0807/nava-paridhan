/**
 * Simple Web Scraper for Indian E-commerce Sites
 * Simplified version - focus on working selectors
 * 
 * Run:    node scripts/scrapeEcommerce.js
 */

const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
const fs = require('fs');
const path = require('path');
const axios = require('axios');

puppeteer.use(StealthPlugin());

// Configuration
const CONFIG = {
  outputDir: path.join(__dirname, '..', 'public', 'products'),
  dataFile: path.join(__dirname, '..', 'tools', 'scrapedProducts. json'),
};

// Ensure directories exist
if (!fs.existsSync(CONFIG.outputDir)) {
  fs.mkdirSync(CONFIG.outputDir, { recursive: true });
}
if (!fs.existsSync(path.dirname(CONFIG.dataFile))) {
  fs.mkdirSync(path.dirname(CONFIG.dataFile), { recursive: true });
}

/**
 * Download image from URL and save locally
 */
async function downloadImage(imageUrl, filename) {
  try {
    if (!imageUrl || imageUrl.trim() === '') {
      return null;
    }

    let fullUrl = imageUrl;
    if (imageUrl.startsWith('/')) {
      fullUrl = 'https://www.myntra.com' + imageUrl;
    } else if (! imageUrl.startsWith('http')) {
      fullUrl = 'https://' + imageUrl;
    }

    const outputPath = path.join(CONFIG. outputDir, filename);
    const response = await axios.get(fullUrl, {
      responseType: 'arraybuffer',
      timeout: 8000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    fs.writeFileSync(outputPath, response.data);
    console.log(`✅ Downloaded: ${filename}`);
    return `/products/${filename}`;

  } catch (error) {
    console.error(`❌ Download failed for ${filename}:`, error.message);
    return null;
  }
}

/**
 * Generate dummy product from scraped data
 */
function createProduct(index, scrapedItem, imagePath) {
  const ratings = [3.5, 3.8, 4.0, 4.2, 4.5, 4.7, 4.8, 4.9];
  const randomRating = ratings[Math.floor(Math.random() * ratings.length)];
  
  const productName = scrapedItem.name || `Traditional Kurta ${index + 1}`;
  
  return {
    id: 1000 + index,
    name: productName,
    brand: 'Myntra Collection',
    category: 'Kurtas',
    price: Math.floor(Math.random() * 2000) + 800,
    originalPrice: Math.floor(Math.random() * 4000) + 1500,
    // ✅ FIX: Use external placeholder images
    images: [
      `https://via.placeholder.com/500x500?text=${encodeURIComponent(productName.substring(0, 15))}`
    ],
    rating: randomRating,
    reviews: Math.floor(Math.random() * 300) + 50,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Navy Blue', 'Maroon', 'Black', 'White', 'Cream', 'Beige'],
    description: `${productName} - Authentic Indian ethnic wear.  Perfect for casual and formal occasions. Made from premium quality fabric with traditional designs.`,
    features: ['100% Cotton', 'Handmade Design', 'Comfortable Fit', 'Easy Care'],
    stock: Math.floor(Math.random() * 50) + 10
  };
}

/**
 * Scrape Myntra using Puppeteer
 */
async function scrapeMyntra() {
  console.log('\n🔍 Scraping Myntra...\n');
  const products = [];
  let browser;

  try {
    browser = await puppeteer.launch({
      headless: 'new',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage'
      ]
    });

    const page = await browser.newPage();
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');

    // Try to load Myntra
    console.log('📄 Loading Myntra...');
    try {
      await page.goto('https://www.myntra.com/men-kurtas', {
        waitUntil:  'domcontentloaded',
        timeout: 30000
      });
    } catch (e) {
      console.log('⚠️  Myntra page load slow, continuing anyway...');
    }

    // Wait a bit for content to load (FIXED)
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Try to extract product data using multiple possible selectors
    const scrapedData = await page.evaluate(() => {
      const products = [];
      
      // NEW (FIXED):
const selectors = [
  '.productCardImg',
  '[data-productid]',
  '.productCard',
  'a[href*="/p/"]',
  '[class*="productCard"]'
];

      let items = [];
      for (const selector of selectors) {
        items = document.querySelectorAll(selector);
        if (items.length > 0) {
          console.log(`Found ${items.length} items with selector: ${selector}`);
          break;
        }
      }

      items.forEach((item, index) => {
        try {
          // Extract image
          const img = item.querySelector('img') || item.parentElement?. querySelector('img');
          const imageSrc = img ?  (img.src || img.getAttribute('data-src')) : '';
          
          // Extract name
          const nameEl = item.querySelector('[class*="productCardImg"]') || item;
          const name = nameEl ?  (nameEl.title || nameEl.alt || nameEl.textContent?. trim()) : '';
          
          if (imageSrc || name) {
            products.push({
              name: name || `Product ${index + 1}`,
              imageSrc: imageSrc,
              index: index
            });
          }
        } catch (e) {
          // Silently skip
        }
      });

      return products;
    });

    console.log(`✅ Found ${scrapedData.length} products on page`);

    // Download images and create products
    let successCount = 0;
    for (let i = 0; i < Math.min(scrapedData. length, 15); i++) {
      const item = scrapedData[i];
      const imageFilename = `myntra-kurta-${i + 1}.jpg`;
      let imagePath = null;

      if (item.imageSrc) {
        imagePath = await downloadImage(item.imageSrc, imageFilename);
      }

      const product = createProduct(i, item, imagePath);
      products.push(product);
      successCount++;

      // Rate limiting (FIXED)
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    console. log(`✅ Created ${successCount} product objects`);
    await browser.close();
    return products;

  } catch (error) {
    console.error('❌ Error scraping Myntra:', error. message);
    if (browser) await browser.close();
    return [];
  }
}

/**
 * Create sample products for demo (fallback if scraping fails)
 */
function createSampleProducts() {
  console.log('\n⚠️  Creating sample products for demo...\n');
  
  const categories = ['Kurtas', 'Sarees', 'Prayer Shawls', 'Jholas'];
  const names = {
    'Kurtas': ['Royal Blue Silk Kurta', 'Maroon Cotton Kurta', 'Cream Embroidered Kurta', 'Navy Printed Kurta', 'Black Formal Kurta'],
    'Sarees': ['Maroon Silk Saree', 'Green Cotton Saree', 'Cream Zari Saree', 'Blue Banarasi Saree', 'Gold Embroidered Saree'],
    'Prayer Shawls': ['Red Prayer Shawl', 'Cream Prayer Shawl', 'Orange Prayer Shawl', 'Maroon Prayer Shawl', 'Black Prayer Shawl'],
    'Jholas': ['Blue Ethnic Jhola', 'Maroon Canvas Jhola', 'Brown Leather Jhola', 'Cream Printed Jhola', 'Black Formal Jhola']
  };

  const products = [];
  let id = 1000;

  categories.forEach(category => {
    const items = names[category] || [];
    items.forEach((name, idx) => {
      const ratings = [3.5, 3.8, 4.0, 4.2, 4.5, 4.7, 4.8, 4.9];
      const randomRating = ratings[Math.floor(Math. random() * ratings.length)];

      products.push({
        id: id++,
        name: name,
        brand: 'Nava Paridhan',
        category:  category,
        price: Math. floor(Math.random() * 2000) + 800,
        originalPrice: Math.floor(Math.random() * 4000) + 1500,
        images: [`/products/product-${id}.jpg`],
        rating: randomRating,
        reviews: Math.floor(Math.random() * 300) + 50,
        sizes: category === 'Sarees' ? ['Free Size'] : ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Navy Blue', 'Maroon', 'Black', 'White', 'Cream', 'Beige'],
        description:  `${name} - Authentic Indian ethnic wear. Perfect for casual and formal occasions. Made from premium quality fabric with traditional designs.`,
        features: ['Premium Fabric', 'Handmade Design', 'Comfortable Fit', 'Easy Care'],
        stock: Math.floor(Math.random() * 50) + 10
      });
    });
  });

  return products;
}

/**
 * Generate TypeScript file
 */
function generateTypeScriptFile(products) {
  const tsContent = `/**
 * Auto-generated from scrapeEcommerce.js
 * Generated:  ${new Date().toISOString()}
 */

export const PRODUCTS_DATABASE = ${JSON.stringify(products, null, 2)} as const;

export default PRODUCTS_DATABASE;
`;

  const filePath = path.join(__dirname, '..', 'lib', 'productsData.ts');
  
  // Backup original if not exists
  const backupPath = path.join(__dirname, '..', 'lib', 'productsData.backup.ts');
  if (fs.existsSync(filePath) && !fs.existsSync(backupPath)) {
    fs.copyFileSync(filePath, backupPath);
    console.log('✅ Backup created: lib/productsData.backup.ts');
  }

  fs.writeFileSync(filePath, tsContent);
  console.log('✅ Updated:  lib/productsData.ts');
}

/**
 * Main execution
 */
async function main() {
  console.log('\n╔════════════════════════════════════════════╗');
  console.log('║   Nava Paridhan - E-commerce Scraper      ║');
  console.log('╚════════════════════════════════════════════╝\n');

  try {
    // Try to scrape Myntra
    let products = await scrapeMyntra();

    // Fallback to sample products if scraping fails
    if (products. length === 0) {
      console.log('\n⚠️  Scraping returned 0 products');
      console.log('Using sample products instead...\n');
      products = createSampleProducts();
    }

    console.log(`\n📊 Total products:  ${products.length}`);

    // Save JSON
    fs.writeFileSync(CONFIG.dataFile, JSON.stringify(products, null, 2));
    console.log(`✅ Saved:  tools/scrapedProducts.json`);

    // Generate TypeScript
    generateTypeScriptFile(products);

    console.log('\n✨ Process complete! ');
    console.log(`📸 Images in: ${CONFIG.outputDir}`);
    console.log(`📄 Data in: ${CONFIG.dataFile}`);
    console.log(`📝 TypeScript:  lib/productsData.ts\n`);

  } catch (error) {
    console.error('❌ Fatal error:', error);
    process.exit(1);
  }
}

// Run it
main().catch(err => {
  console.error('Unhandled error:', err);
  process.exit(1);
});