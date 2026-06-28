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

const watches = [
  {
    name: 'Rolex Submariner Date',
    slug: generateSlug('Rolex Submariner Date'),
    brand: 'Rolex',
    price: 10500,
    discountPrice: 9999,
    stock: 10,
    averageRating: 4.9,
    numReviews: 32,
    category: 'Watches',
    description: 'Iconic luxury diver\'s watch with Oystersteel construction and Cerachrom bezel insert.',
    features: ['Oystersteel', 'Cerachrom Bezel', 'Date Display', 'Automatic Movement'],
    specifications: {
      movement: 'Automatic 3235',
      case: 'Oystersteel',
      crystal: 'Sapphire',
      colors: ['Black', 'Blue']
    },
    images: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500'
    ],
    isFeatured: true,
    warranty: '5 Year Rolex Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'Omega Speedmaster Professional',
    slug: generateSlug('Omega Speedmaster Professional'),
    brand: 'Omega',
    price: 6800,
    discountPrice: 6299,
    stock: 15,
    averageRating: 4.8,
    numReviews: 28,
    category: 'Watches',
    description: 'The legendary Moonwatch with manual-winding movement and timeless design.',
    features: ['Manual-Winding', 'Tachymeter Bezel', 'Sapphire Crystal', 'Moonwatch Heritage'],
    specifications: {
      movement: 'Manual-Winding 3861',
      case: 'Stainless Steel',
      crystal: 'Sapphire',
      colors: ['Black']
    },
    images: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500'
    ],
    isFeatured: true,
    warranty: '5 Year Omega Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'Tag Heuer Carrera Calibre 16',
    slug: generateSlug('Tag Heuer Carrera Calibre 16'),
    brand: 'Tag Heuer',
    price: 4500,
    discountPrice: 3999,
    stock: 12,
    averageRating: 4.7,
    numReviews: 23,
    category: 'Watches',
    description: 'Classic chronograph with automatic movement and sporty elegance.',
    features: ['Automatic Movement', 'Chronograph', 'Sapphire Crystal'],
    specifications: {
      movement: 'Automatic',
      case: 'Stainless Steel',
      crystal: 'Sapphire',
      colors: ['Silver', 'Black']
    },
    images: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500'
    ],
    isFeatured: true,
    warranty: '2 Year Tag Heuer Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'Samsung Galaxy Watch 6',
    slug: generateSlug('Samsung Galaxy Watch 6'),
    brand: 'Samsung',
    price: 299,
    discountPrice: 249,
    stock: 80,
    averageRating: 4.5,
    numReviews: 67,
    category: 'Watches',
    description: 'Advanced smartwatch with great health tracking and premium design.',
    features: ['Health Features', 'Premium Design', 'AMOLED Display', 'ECG Monitor'],
    specifications: {
      display: 'Super AMOLED',
      colors: ['Black', 'Silver'],
      features: ['Heart Rate', 'ECG', 'Blood Oxygen']
    },
    images: [
      'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year Samsung Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'Fossil Gen 6 Smartwatch',
    slug: generateSlug('Fossil Gen 6 Smartwatch'),
    brand: 'Fossil',
    price: 299,
    discountPrice: 249,
    stock: 60,
    averageRating: 4.3,
    numReviews: 45,
    category: 'Watches',
    description: 'Stylish smartwatch with Wear OS, heart rate monitor, and premium design.',
    features: ['Wear OS', 'Heart Rate Monitor', 'Premium Design', 'AMOLED Display'],
    specifications: {
      display: 'AMOLED',
      battery: '1 Day',
      connectivity: 'Bluetooth 5.0',
      colors: ['Black', 'Silver']
    },
    images: [
      'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year Fossil Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'Seiko 5 Sports',
    slug: generateSlug('Seiko 5 Sports'),
    brand: 'Seiko',
    price: 299,
    discountPrice: 249,
    stock: 50,
    averageRating: 4.4,
    numReviews: 38,
    category: 'Watches',
    description: 'Classic automatic watch with great design and performance.',
    features: ['Automatic Movement', 'Water Resistant', 'Stainless Steel', 'Date Display'],
    specifications: {
      movement: 'Automatic',
      case: 'Stainless Steel',
      crystal: 'Hardlex',
      colors: ['Black', 'Blue', 'Green']
    },
    images: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500'
    ],
    isFeatured: false,
    warranty: '2 Year Seiko Warranty',
    returnPolicy: '14 Days Return Policy'
  }
];

async function seedWatches() {
  try {
    console.log('📦 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const deleted = await Product.deleteMany({ category: 'Watches' });
    console.log(`🗑️ Deleted ${deleted.deletedCount} existing watches`);

    const result = await Product.insertMany(watches);
    console.log(`✅ ${result.length} Watches seeded successfully!`);
    console.log('⌚ Products:');
    watches.forEach(p => console.log(`   - ${p.name}`));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding watches:', error);
    process.exit(1);
  }
}

seedWatches();