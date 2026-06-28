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

const gaming = [
  {
    name: 'PlayStation 5 Digital Edition',
    slug: generateSlug('PlayStation 5 Digital Edition'),
    brand: 'Sony',
    price: 449,
    discountPrice: 399,
    stock: 30,
    averageRating: 4.8,
    numReviews: 234,
    category: 'Gaming',
    description: 'Next-gen gaming console with ultra-fast SSD and 4K gaming capabilities.',
    features: ['Ultra-Fast SSD', '4K Gaming', 'Ray Tracing', 'Digital Edition'],
    specifications: {
      storage: '825GB SSD',
      resolution: '4K',
      connectivity: 'WiFi 6, Bluetooth 5.0',
      colors: ['White']
    },
    images: [
      'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Sony Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'Xbox Series X 1TB',
    slug: generateSlug('Xbox Series X 1TB'),
    brand: 'Microsoft',
    price: 499,
    discountPrice: 449,
    stock: 25,
    averageRating: 4.7,
    numReviews: 189,
    category: 'Gaming',
    description: 'The most powerful Xbox console with 12 teraflops of processing power and 1TB SSD.',
    features: ['12 Teraflops', '1TB SSD', '4K Gaming', 'Quick Resume'],
    specifications: {
      storage: '1TB SSD',
      resolution: '4K',
      connectivity: 'WiFi 6, Bluetooth 5.0',
      colors: ['Black']
    },
    images: [
      'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Microsoft Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'Nintendo Switch OLED Model',
    slug: generateSlug('Nintendo Switch OLED Model'),
    brand: 'Nintendo',
    price: 349,
    discountPrice: 329,
    stock: 40,
    averageRating: 4.6,
    numReviews: 156,
    category: 'Gaming',
    description: 'Hybrid gaming console with vibrant OLED display and amazing game library.',
    features: ['OLED Display', 'Hybrid Design', 'Joy-Con Controllers'],
    specifications: {
      display: '7-inch OLED',
      storage: '64GB',
      battery: '4.5-9 hours',
      colors: ['White', 'Neon']
    },
    images: [
      'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year Nintendo Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'SteelSeries Arctis 7 Wireless Headset',
    slug: generateSlug('SteelSeries Arctis 7 Wireless Headset'),
    brand: 'SteelSeries',
    price: 149,
    discountPrice: 129,
    stock: 60,
    averageRating: 4.4,
    numReviews: 89,
    category: 'Gaming',
    description: 'Premium wireless gaming headset with lossless audio and long battery life.',
    features: ['Wireless', 'Lossless Audio', '24-Hour Battery'],
    specifications: {
      battery: '24 hours',
      connectivity: 'Wireless',
      frequency: '20-20000Hz',
      colors: ['White', 'Black']
    },
    images: [
      'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year SteelSeries Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'Razer BlackWidow V4 Pro Keyboard',
    slug: generateSlug('Razer BlackWidow V4 Pro Keyboard'),
    brand: 'Razer',
    price: 229,
    discountPrice: 199,
    stock: 100,
    averageRating: 4.5,
    numReviews: 67,
    category: 'Gaming',
    description: 'Premium mechanical keyboard with Chroma RGB, programmable macros, and magnetic wrist rest.',
    features: ['Mechanical Switches', 'Chroma RGB', 'Programmable Macros', 'Magnetic Wrist Rest'],
    specifications: {
      switches: 'Razer Green',
      rgb: 'Chroma',
      connectivity: 'USB-C',
      colors: ['Black']
    },
    images: [
      'https://images.unsplash.com/photo-1618384887929-16ec33add9a1?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year Razer Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: 'Logitech G Pro X Superlight Mouse',
    slug: generateSlug('Logitech G Pro X Superlight Mouse'),
    brand: 'Logitech',
    price: 159,
    discountPrice: 139,
    stock: 70,
    averageRating: 4.6,
    numReviews: 89,
    category: 'Gaming',
    description: 'Ultra-light wireless gaming mouse with great performance.',
    features: ['Ultra-Light', 'Wireless', 'Hero Sensor', 'RGB Lighting'],
    specifications: {
      weight: '63g',
      dpi: '25,600',
      connectivity: 'Wireless',
      battery: '70 hours',
      colors: ['Black', 'White']
    },
    images: [
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year Logitech Warranty',
    returnPolicy: '14 Days Return Policy'
  }
];

async function seedGaming() {
  try {
    console.log('📦 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const deleted = await Product.deleteMany({ category: 'Gaming' });
    console.log(`🗑️ Deleted ${deleted.deletedCount} existing gaming products`);

    const result = await Product.insertMany(gaming);
    console.log(`✅ ${result.length} Gaming products seeded successfully!`);
    console.log('🎮 Products:');
    gaming.forEach(p => console.log(`   - ${p.name}`));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding gaming:', error);
    process.exit(1);
  }
}

seedGaming();