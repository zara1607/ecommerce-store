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

const sports = [
  {
    name: 'NordicTrack Commercial 1750 Treadmill',
    slug: generateSlug('NordicTrack Commercial 1750 Treadmill'),
    brand: 'NordicTrack',
    price: 1999,
    discountPrice: 1699,
    stock: 15,
    averageRating: 4.7,
    numReviews: 56,
    category: 'Sports',
    description: 'Premium treadmill with 10-inch touchscreen and auto-adjust technology for the ultimate workout experience.',
    features: ['10-inch Touchscreen', 'Auto-Adjust', '3.0 CHP Motor', 'Incline'],
    specifications: {
      motor: '3.0 CHP',
      screen: '10-inch',
      incline: '0-12%',
      colors: ['Black/Silver']
    },
    images: [
      'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=500'
    ],
    isFeatured: true,
    warranty: '2 Year NordicTrack Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'YETI Tundra 65 Cooler',
    slug: generateSlug('YETI Tundra 65 Cooler'),
    brand: 'YETI',
    price: 349,
    discountPrice: 299,
    stock: 40,
    averageRating: 4.8,
    numReviews: 67,
    category: 'Sports',
    description: 'Premium cooler with ice retention for days. Perfect for camping and outdoor adventures.',
    features: ['Ice Retention', 'Premium Build', 'Bear-Resistant'],
    specifications: {
      capacity: '65 Quarts',
      iceRetention: 'Up to 7 days',
      colors: ['White', 'Tan', 'Navy']
    },
    images: [
      'https://images.unsplash.com/photo-1535776148995-08f7f36d8b1b?w=500'
    ],
    isFeatured: true,
    warranty: '5 Year YETI Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Peloton Bike+',
    slug: generateSlug('Peloton Bike+'),
    brand: 'Peloton',
    price: 2499,
    discountPrice: 2299,
    stock: 20,
    averageRating: 4.9,
    numReviews: 45,
    category: 'Sports',
    description: 'Premium indoor cycling bike with rotating touchscreen and immersive classes.',
    features: ['Rotating Touchscreen', 'Auto-Follow Resistance', 'Premium Build'],
    specifications: {
      screen: '24-inch HD Touchscreen',
      resistance: 'Magnetic',
      colors: ['Black/White']
    },
    images: [
      'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Peloton Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Garmin Forerunner 955',
    slug: generateSlug('Garmin Forerunner 955'),
    brand: 'Garmin',
    price: 599,
    discountPrice: 549,
    stock: 35,
    averageRating: 4.6,
    numReviews: 34,
    category: 'Sports',
    description: 'Premium GPS running watch with advanced training features and performance insights.',
    features: ['GPS', 'Heart Rate Monitor', 'Training Insights'],
    specifications: {
      battery: '15 days',
      connectivity: 'Bluetooth',
      features: ['GPS', 'Heart Rate', 'Sleep Tracking'],
      colors: ['Black', 'White']
    },
    images: [
      'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year Garmin Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Columbia Outdoor Jacket',
    slug: generateSlug('Columbia Outdoor Jacket'),
    brand: 'Columbia',
    price: 199,
    discountPrice: 169,
    stock: 40,
    averageRating: 4.5,
    numReviews: 56,
    category: 'Sports',
    description: 'Great outdoor jacket with Omni-Heat technology and great warmth.',
    features: ['Omni-Heat', 'Water Resistant', 'Lightweight'],
    specifications: {
      material: 'Polyester',
      insulation: 'Omni-Heat',
      colors: ['Black', 'Blue', 'Red']
    },
    images: [
      'https://images.unsplash.com/photo-1535776148995-08f7f36d8b1b?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year Columbia Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Patagonia Fleece Jacket',
    slug: generateSlug('Patagonia Fleece Jacket'),
    brand: 'Patagonia',
    price: 189,
    discountPrice: 159,
    stock: 40,
    averageRating: 4.6,
    numReviews: 48,
    category: 'Sports',
    description: 'Premium fleece jacket for outdoor activities and great warmth.',
    features: ['Fleece Material', 'Lightweight', 'Comfortable'],
    specifications: {
      material: 'Fleece',
      insulation: 'Warm',
      colors: ['Navy', 'Green', 'Black']
    },
    images: [
      'https://images.unsplash.com/photo-1535776148995-08f7f36d8b1b?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year Patagonia Warranty',
    returnPolicy: '30 Days Return Policy'
  }
];

async function seedSports() {
  try {
    console.log('📦 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const deleted = await Product.deleteMany({ category: 'Sports' });
    console.log(`🗑️ Deleted ${deleted.deletedCount} existing sports products`);

    const result = await Product.insertMany(sports);
    console.log(`✅ ${result.length} Sports products seeded successfully!`);
    console.log('⚽ Products:');
    sports.forEach(p => console.log(`   - ${p.name}`));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding sports:', error);
    process.exit(1);
  }
}

seedSports();