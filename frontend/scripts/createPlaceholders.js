const fs = require('fs');
const path = require('path');

// Create simple colored placeholder SVG images
function createSVGPlaceholder(id, category, color) {
  const categoryNames = {
    'shawl': 'Prayer Shawl',
    'kurta': 'Kurta',
    'saree': 'Saree',
    'bag': 'Jhola Bag'
  };
  
  const svg = `
<svg width="500" height="600" xmlns="http://www.w3.org/2000/svg">
  <rect width="500" height="600" fill="${color}"/>
  <text x="250" y="280" font-family="Arial" font-size="32" fill="white" text-anchor="middle" font-weight="bold">
    Nava Paridhan
  </text>
  <text x="250" y="330" font-family="Arial" font-size="24" fill="white" text-anchor="middle">
    ${categoryNames[category]}
  </text>
  <text x="250" y="370" font-family="Arial" font-size="20" fill="rgba(255,255,255,0.7)" text-anchor="middle">
    Product #${id}
  </text>
</svg>`;
  
  return svg;
}

// Convert SVG to base64 data URL (works in Next.js)
function main() {
  console.log('🎨 Creating SVG placeholder images...\n');
  
  const publicDir = path.join(__dirname, '..', 'public', 'products');
  
  const categories = [
    { name: 'shawl', range: [1, 20], color: '#FF6B35' },      // Orange
    { name: 'kurta', range: [21, 50], color: '#004E89' },     // Blue
    { name: 'saree', range: [51, 80], color: '#9B5DE5' },     // Purple
    { name: 'bag', range: [81, 100], color: '#00A878' }       // Green
  ];
  
  let created = 0;
  let failed = 0;
  
  for (const cat of categories) {
    const [start, end] = cat.range;
    
    for (let i = start; i <= end; i++) {
      try {
        const svg = createSVGPlaceholder(i, cat.name, cat.color);
        const filepath = path.join(publicDir, `${i}.svg`);
        
        fs.writeFileSync(filepath, svg);
        console.log(`✅ Created ${i}.svg (${cat.name})`);
        created++;
      } catch (error) {
        console.log(`❌ Failed ${i}.svg: ${error.message}`);
        failed++;
      }
    }
  }
  
  console.log(`\n🎉 Done!`);
  console.log(`✅ Created: ${created} images`);
  console.log(`❌ Failed: ${failed} images`);
  console.log(`📂 Location: public/products/\n`);
  console.log(`⚠️  Note: Using SVG files (works perfectly in Next.js)`);
}

main();
