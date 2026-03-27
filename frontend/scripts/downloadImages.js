const https = require('https');
const fs = require('fs');
const path = require('path');

// Sample image URLs (replace with real product images)
const imageUrls = [
  // Prayer Shawls (1-20)
  'https://images.unsplash.com/photo-1585399000684-d2f72660f092?w=500',
  'https://images.unsplash.com/photo-1601925260692-e97d51d98cd2?w=500',
  // Add more URLs...
];

async function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      const file = fs.createWriteStream(filepath);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', reject);
  });
}

async function main() {
  const publicDir = path.join(__dirname, '..', 'public', 'products');
  
  for (let i = 1; i <= 100; i++) {
    const url = imageUrls[i % imageUrls.length];
    const filepath = path.join(publicDir, `${i}.jpg`);
    
    try {
      await downloadImage(url, filepath);
      console.log(`✅ Downloaded ${i}.jpg`);
    } catch (error) {
      console.log(`❌ Failed ${i}.jpg`);
    }
  }
}

main();
