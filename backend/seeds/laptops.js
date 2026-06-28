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

const laptops = [
  {
    name: 'Apple MacBook Pro 16-inch',
    slug: generateSlug('Apple MacBook Pro 16-inch'),
    brand: 'Apple',
    price: 3499,
    discountPrice: 3199,
    stock: 20,
    averageRating: 4.9,
    numReviews: 45,
    category: 'Laptops',
    description: 'The most powerful MacBook with M3 Max chip, 48GB RAM, and 1TB SSD.',
    features: ['M3 Max Chip', '48GB RAM', '1TB SSD', 'Liquid Retina XDR', '22 Hours Battery'],
    specifications: {
      processor: 'Apple M3 Max',
      ram: '48GB',
      storage: '1TB SSD',
      display: '16-inch Liquid Retina XDR',
      battery: '22 hours',
      os: 'macOS Sonoma'
    },
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Apple Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'Apple MacBook Air 15-inch',
    slug: generateSlug('Apple MacBook Air 15-inch'),
    brand: 'Apple',
    price: 1299,
    discountPrice: 1199,
    stock: 45,
    averageRating: 4.7,
    numReviews: 52,
    category: 'Laptops',
    description: 'Thin and light MacBook with M3 chip, 15-inch display, and all-day battery life.',
    features: ['M3 Chip', '16GB RAM', '512GB SSD', '15-inch Liquid Retina', '18 Hours Battery'],
    specifications: {
      processor: 'Apple M3',
      ram: '16GB',
      storage: '512GB SSD',
      display: '15-inch Liquid Retina',
      battery: '18 hours',
      os: 'macOS Sonoma'
    },
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Apple Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'Dell XPS 16',
    slug: generateSlug('Dell XPS 16'),
    brand: 'Dell',
    price: 2899,
    discountPrice: 2699,
    stock: 15,
    averageRating: 4.7,
    numReviews: 32,
    category: 'Laptops',
    description: 'Premium ultrabook with Intel Core Ultra 9, 64GB RAM, 2TB SSD, and 4K OLED display.',
    features: ['Intel Core Ultra 9', '64GB RAM', '2TB SSD', '16-inch 4K+ OLED'],
    specifications: {
      processor: 'Intel Core Ultra 9',
      ram: '64GB',
      storage: '2TB SSD',
      display: '16-inch 4K+ OLED',
      battery: 'Up to 18 hours',
      os: 'Windows 11 Pro'
    },
    images: [
      'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Dell Warranty',
    returnPolicy: '15 Days Return Policy'
  },
  {
    name: 'Lenovo ThinkPad X1 Carbon',
    slug: generateSlug('Lenovo ThinkPad X1 Carbon'),
    brand: 'Lenovo',
    price: 2199,
    discountPrice: 1999,
    stock: 20,
    averageRating: 4.8,
    numReviews: 35,
    category: 'Laptops',
    description: 'Ultra-light business laptop with Intel vPro, 32GB RAM, 1TB SSD, and MIL-STD durability.',
    features: ['Intel vPro', 'Ultra-Light', '32GB RAM', '1TB SSD', 'MIL-STD Build'],
    specifications: {
      processor: 'Intel Core Ultra 7 vPro',
      ram: '32GB',
      storage: '1TB SSD',
      display: '14-inch WQXGA+',
      battery: 'Up to 15 hours',
      os: 'Windows 11 Pro'
    },
    images: [
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500'
    ],
    isFeatured: true,
    warranty: '3 Year Lenovo Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'ASUS ROG Strix G16',
    slug: generateSlug('ASUS ROG Strix G16'),
    brand: 'ASUS',
    price: 2499,
    discountPrice: 2299,
    stock: 15,
    averageRating: 4.8,
    numReviews: 45,
    category: 'Laptops',
    description: 'Ultimate gaming laptop with Intel i9-13980HX, RTX 4080, 32GB RAM, and 240Hz display.',
    features: ['i9-13980HX', 'RTX 4080', '32GB RAM', '1TB SSD', '240Hz Display'],
    specifications: {
      processor: 'Intel i9-13980HX',
      gpu: 'NVIDIA RTX 4080',
      ram: '32GB',
      storage: '1TB SSD',
      display: '16-inch QHD+',
      refreshRate: '240Hz',
      os: 'Windows 11 Pro'
    },
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year ASUS Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'HP Spectre x360 16',
    slug: generateSlug('HP Spectre x360 16'),
    brand: 'HP',
    price: 1899,
    discountPrice: 1799,
    stock: 25,
    averageRating: 4.6,
    numReviews: 30,
    category: 'Laptops',
    description: 'Premium 2-in-1 laptop with OLED display, Intel Core i7, 32GB RAM, and great performance.',
    features: ['OLED Display', '2-in-1 Design', 'Intel Core i7', '32GB RAM'],
    specifications: {
      processor: 'Intel Core Ultra 7',
      ram: '32GB',
      storage: '1TB SSD',
      display: '16-inch OLED',
      battery: 'Up to 16 hours',
      os: 'Windows 11 Pro'
    },
    images: [
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year HP Warranty',
    returnPolicy: '14 Days Return Policy'
  }
];

async function seedLaptops() {
  try {
    console.log('📦 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const deleted = await Product.deleteMany({ category: 'Laptops' });
    console.log(`🗑️ Deleted ${deleted.deletedCount} existing laptops`);

    const result = await Product.insertMany(laptops);
    console.log(`✅ ${result.length} Laptops seeded successfully!`);
    console.log('💻 Products:');
    laptops.forEach(p => console.log(`   - ${p.name}`));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding laptops:', error);
    process.exit(1);
  }
}

seedLaptops();