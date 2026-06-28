import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';

dotenv.config();

const generateSlug = (name) => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

const electronics = [
  {
    name: 'Sony WH-1000XM5 Headphones',
    slug: generateSlug('Sony WH-1000XM5 Headphones'),
    brand: 'Sony',
    price: 399,
    discountPrice: 349,
    stock: 80,
    averageRating: 4.6,
    numReviews: 85,
    category: 'Electronics',
    description: 'Industry-leading noise cancellation with exceptional sound quality and premium comfort.',
    features: ['Noise Cancelling', '30 Hour Battery', 'Touch Controls', 'Multipoint Connection'],
    specifications: {
      battery: '30 hours',
      connectivity: 'Bluetooth 5.2',
      noiseCancellation: 'Industry-leading',
      charging: 'USB-C Fast Charging',
      colors: ['Black', 'Silver', 'Midnight Blue']
    },
    images: [
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Sony Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'Bose QuietComfort Ultra Headphones',
    slug: generateSlug('Bose QuietComfort Ultra Headphones'),
    brand: 'Bose',
    price: 429,
    discountPrice: 399,
    stock: 75,
    averageRating: 4.7,
    numReviews: 92,
    category: 'Electronics',
    description: 'Immersive audio with spatial noise cancellation and premium comfort.',
    features: ['Spatial Audio', 'Noise Cancellation', '24-hour Battery', 'Bluetooth 5.3'],
    specifications: {
      battery: '24 hours',
      connectivity: 'Bluetooth 5.3',
      noiseCancellation: 'Spatial NC',
      colors: ['Black', 'White', 'Sandstone']
    },
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Bose Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'Apple AirPods Max',
    slug: generateSlug('Apple AirPods Max'),
    brand: 'Apple',
    price: 549,
    discountPrice: 499,
    stock: 60,
    averageRating: 4.6,
    numReviews: 89,
    category: 'Electronics',
    description: 'Premium over-ear headphones with spatial audio, active noise cancellation, and premium design.',
    features: ['Active Noise Cancellation', 'Spatial Audio', 'Premium Design', '20-hour Battery'],
    specifications: {
      battery: '20 hours',
      connectivity: 'Bluetooth 5.0',
      colors: ['Silver', 'Space Gray', 'Blue', 'Pink']
    },
    images: [
      'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Apple Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'Samsung Galaxy Watch 6 Classic',
    slug: generateSlug('Samsung Galaxy Watch 6 Classic'),
    brand: 'Samsung',
    price: 399,
    discountPrice: 349,
    stock: 70,
    averageRating: 4.5,
    numReviews: 67,
    category: 'Electronics',
    description: 'Premium smartwatch with rotating bezel, advanced health features, and premium design.',
    features: ['Rotating Bezel', 'Health Features', 'Premium Design', 'ECG Monitor'],
    specifications: {
      display: 'Super AMOLED',
      colors: ['Black', 'Silver'],
      features: ['Heart Rate', 'ECG', 'Blood Oxygen']
    },
    images: [
      'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Samsung Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'Apple Watch Series 9',
    slug: generateSlug('Apple Watch Series 9'),
    brand: 'Apple',
    price: 399,
    discountPrice: 349,
    stock: 100,
    averageRating: 4.7,
    numReviews: 95,
    category: 'Electronics',
    description: 'Advanced smartwatch with health features, great display, and powerful performance.',
    features: ['Health Features', 'Great Display', 'Powerful Performance', 'Always-On Display'],
    specifications: {
      display: 'Always-On Retina',
      battery: '18 hours',
      connectivity: 'GPS + Cellular',
      colors: ['Midnight', 'Starlight', 'Silver', 'Product Red']
    },
    images: [
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Apple Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'Logitech MX Master 3S Mouse',
    slug: generateSlug('Logitech MX Master 3S Mouse'),
    brand: 'Logitech',
    price: 99,
    discountPrice: 79,
    stock: 200,
    averageRating: 4.6,
    numReviews: 156,
    category: 'Electronics',
    description: 'Premium wireless mouse with 8K DPI, ergonomic design, and great performance.',
    features: ['8K DPI', 'Ergonomic Design', 'USB-C Charging', 'Multi-device'],
    specifications: {
      dpi: '8K',
      connectivity: 'Bluetooth/USB',
      battery: '70 days',
      colors: ['Graphite', 'Pale Gray']
    },
    images: [
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year Logitech Warranty',
    returnPolicy: '14 Days Return Policy'
  }
];

async function seedElectronics() {
  try {
    console.log('📦 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const deleted = await Product.deleteMany({ category: 'Electronics' });
    console.log(`🗑️ Deleted ${deleted.deletedCount} existing electronics`);

    const result = await Product.insertMany(electronics);
    console.log(`✅ ${result.length} Electronics seeded successfully!`);
    console.log('📱 Products:');
    electronics.forEach(p => console.log(`   - ${p.name}`));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding electronics:', error);
    process.exit(1);
  }
}

seedElectronics();