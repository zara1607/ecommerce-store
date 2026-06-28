import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';

dotenv.config();

// Helper to generate slug from name
const generateSlug = (name) => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

const smartphones = [
  {
    name: 'Apple iPhone 15 Pro Max 256GB',
    slug: generateSlug('Apple iPhone 15 Pro Max 256GB'),
    brand: 'Apple',
    price: 1199,
    discountPrice: 1099,
    stock: 45,
    averageRating: 4.8,
    numReviews: 120,
    category: 'Smartphones',
    description: 'The ultimate iPhone with A17 Pro chip, titanium design, and pro camera system.',
    features: ['A17 Pro Chip', '48MP Main Camera', 'Titanium Design', 'USB-C', '5G Capable'],
    specifications: {
      display: '6.7-inch Super Retina XDR',
      processor: 'A17 Pro',
      ram: '8GB',
      storage: '256GB',
      battery: '4422mAh',
      camera: '48MP Main + 12MP Ultra Wide + 12MP Telephoto',
      os: 'iOS 17'
    },
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500'
    ],
    isFeatured: true,
    reviews: [],
    warranty: '1 Year Apple Warranty',
    returnPolicy: '14 Days Return Policy',
    deliveryInfo: 'Free 2-day delivery'
  },
  {
    name: 'Samsung Galaxy S24 Ultra 512GB',
    slug: generateSlug('Samsung Galaxy S24 Ultra 512GB'),
    brand: 'Samsung',
    price: 1299,
    discountPrice: 1199,
    stock: 35,
    averageRating: 4.7,
    numReviews: 98,
    category: 'Smartphones',
    description: 'AI-powered smartphone with S Pen, 200MP camera, and Galaxy AI features.',
    features: ['200MP Camera', 'S Pen Included', 'Galaxy AI', 'Snapdragon 8 Gen 3'],
    specifications: {
      display: '6.8-inch Dynamic AMOLED 2X',
      processor: 'Snapdragon 8 Gen 3',
      ram: '12GB',
      storage: '512GB',
      battery: '5000mAh',
      camera: '200MP Main + 12MP Ultra Wide + 10MP Telephoto + 50MP Periscope',
      os: 'Android 14 (One UI 6.1)'
    },
    images: [
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500'
    ],
    isFeatured: true,
    reviews: [],
    warranty: '1 Year Samsung Warranty',
    returnPolicy: '15 Days Return Policy',
    deliveryInfo: 'Free 2-day delivery'
  },
  {
    name: 'Google Pixel 9 Pro 256GB',
    slug: generateSlug('Google Pixel 9 Pro 256GB'),
    brand: 'Google',
    price: 999,
    discountPrice: 899,
    stock: 35,
    averageRating: 4.6,
    numReviews: 87,
    category: 'Smartphones',
    description: 'The most advanced Pixel with Google AI, pro camera system, and 7 years of updates.',
    features: ['Google AI', 'Pro Camera', '7 Years Updates', 'Tensor G4'],
    specifications: {
      display: '6.7-inch OLED',
      processor: 'Tensor G4',
      ram: '16GB',
      storage: '256GB',
      battery: '5050mAh',
      camera: '50MP Main + 48MP Ultra Wide + 48MP Telephoto',
      os: 'Android 14'
    },
    images: [
      'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500'
    ],
    isFeatured: true,
    reviews: [],
    warranty: '1 Year Google Warranty',
    returnPolicy: '14 Days Return Policy',
    deliveryInfo: 'Free delivery'
  },
  {
    name: 'OnePlus 12 256GB',
    slug: generateSlug('OnePlus 12 256GB'),
    brand: 'OnePlus',
    price: 799,
    discountPrice: 699,
    stock: 45,
    averageRating: 4.5,
    numReviews: 76,
    category: 'Smartphones',
    description: 'Flagship killer with Snapdragon 8 Gen 3, Hasselblad camera, and 100W fast charging.',
    features: ['Snapdragon 8 Gen 3', 'Hasselblad Camera', '100W Charging', '120Hz Display'],
    specifications: {
      display: '6.82-inch AMOLED',
      processor: 'Snapdragon 8 Gen 3',
      ram: '12GB',
      storage: '256GB',
      battery: '5400mAh',
      camera: '50MP Main + 48MP Ultra Wide + 64MP Periscope',
      os: 'Android 14 (OxygenOS 14)'
    },
    images: [
      'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500'
    ],
    isFeatured: true,
    reviews: [],
    warranty: '1 Year OnePlus Warranty',
    returnPolicy: '14 Days Return Policy',
    deliveryInfo: 'Free delivery'
  },
  {
    name: 'Nothing Phone (2) 256GB',
    slug: generateSlug('Nothing Phone 2 256GB'),
    brand: 'Nothing',
    price: 599,
    discountPrice: 499,
    stock: 40,
    averageRating: 4.4,
    numReviews: 54,
    category: 'Smartphones',
    description: 'Glyph Interface, transparent design, and clean Android experience with premium build.',
    features: ['Glyph Interface', 'Transparent Design', 'Clean Android', 'Snapdragon 8+ Gen 1'],
    specifications: {
      display: '6.7-inch OLED',
      processor: 'Snapdragon 8+ Gen 1',
      ram: '12GB',
      storage: '256GB',
      battery: '4700mAh',
      camera: '50MP Main + 50MP Ultra Wide',
      os: 'Android 13 (Nothing OS 2.0)'
    },
    images: [
      'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500'
    ],
    isFeatured: true,
    reviews: [],
    warranty: '1 Year Nothing Warranty',
    returnPolicy: '14 Days Return Policy',
    deliveryInfo: 'Free delivery'
  }
];

async function seedSmartphones() {
  try {
    console.log('📦 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Delete all existing smartphones
    const deleted = await Product.deleteMany({ category: 'Smartphones' });
    console.log(`🗑️ Deleted ${deleted.deletedCount} existing smartphones`);

    // Insert 5 new smartphones
    const result = await Product.insertMany(smartphones);
    console.log(`✅ ${result.length} Smartphones seeded successfully!`);
    console.log('📱 Products:');
    smartphones.forEach(p => console.log(`   - ${p.name}`));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding smartphones:', error);
    process.exit(1);
  }
}

seedSmartphones();