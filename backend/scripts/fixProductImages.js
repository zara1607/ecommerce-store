import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';

dotenv.config();

// ===== BETTER IMAGE MAPPINGS =====
const imageMappings = {
  // ===== WATCHES =====
  'Rolex': [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  'Omega': [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  'Apple Watch': [
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&h=500&fit=crop'
  ],
  
  // ===== SMARTPHONES =====
  'iPhone': [
    'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
    'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500'
  ],
  'Samsung': [
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop'
  ],
  'Google Pixel': [
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&h=500&fit=crop'
  ],

  // ===== ELECTRONICS =====
  'Sony WH-1000XM5': [
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500',
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop'
  ],
  'Bose': [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'
  ],

  // ===== SHOES =====
  'Nike Air Jordan': [
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&h=500&fit=crop'
  ],
  'Adidas Ultraboost': [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
  ],

  // ===== FASHION =====
  'Leather Jacket': [
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop'
  ],
  'Suit': [
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&h=500&fit=crop'
  ],

  // ===== BOOKS =====
  'Atomic Habits': [
    'https://images.unsplash.com/photo-1589998059171-988d887df646?w=500',
    'https://images.unsplash.com/photo-1589998059171-988d887df646?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1589998059171-988d887df646?w=500&h=500&fit=crop'
  ],
  'Psychology of Money': [
    'https://images.unsplash.com/photo-1589829589366-8a625f9e16cd?w=500',
    'https://images.unsplash.com/photo-1589829589366-8a625f9e16cd?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1589829589366-8a625f9e16cd?w=500&h=500&fit=crop'
  ],
};

const getBetterImages = (productName, brand) => {
  // Check by brand
  for (const [key, images] of Object.entries(imageMappings)) {
    if (brand && brand.includes(key)) {
      return images;
    }
    if (productName && productName.includes(key)) {
      return images;
    }
  }
  // Default fallback - keep original images
  return null;
};

async function fixProductImages() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const products = await Product.find({});
    console.log(`📦 Found ${products.length} products`);

    let fixedCount = 0;

    for (const product of products) {
      const betterImages = getBetterImages(product.name, product.brand);
      
      if (betterImages && betterImages.length > 0) {
        // Check if current images are different
        const currentImages = product.images || [];
        const needsUpdate = currentImages.length === 0 || 
          currentImages.some(img => img.includes('placeholder') || img.includes('via.placeholder'));
        
        if (needsUpdate) {
          product.images = betterImages;
          await product.save();
          fixedCount++;
          console.log(`✅ Fixed images for: ${product.name}`);
        }
      }
    }

    console.log(`✅ Fixed ${fixedCount} products`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

fixProductImages();