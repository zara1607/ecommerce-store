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

const accessories = [
  {
    name: 'Gold Plated Bracelet with Crystals',
    slug: generateSlug('Gold Plated Bracelet with Crystals'),
    brand: 'Pandora',
    price: 89,
    discountPrice: 69,
    stock: 120,
    averageRating: 4.6,
    numReviews: 78,
    category: 'Accessories',
    description: 'Elegant gold plated bracelet with sparkling crystals. Perfect for any occasion.',
    features: ['Gold Plated', 'Crystal Details', 'Adjustable', 'Luxury Design'],
    specifications: {
      material: 'Gold Plated',
      stones: 'Crystals',
      length: '7.5 inches',
      colors: ['Gold', 'Silver']
    },
    images: [
      'https://images.unsplash.com/photo-1611591437281-46040bea9b43?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Pandora Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Sterling Silver Infinity Ring',
    slug: generateSlug('Sterling Silver Infinity Ring'),
    brand: 'Tiffany & Co.',
    price: 149,
    discountPrice: 129,
    stock: 60,
    averageRating: 4.8,
    numReviews: 45,
    category: 'Accessories',
    description: 'Elegant sterling silver infinity ring with premium finish. A symbol of eternal love.',
    features: ['Sterling Silver', 'Infinity Design', 'Premium Finish', 'Hypoallergenic'],
    specifications: {
      material: 'Sterling Silver',
      design: 'Infinity',
      sizes: ['5', '6', '7', '8', '9'],
      colors: ['Silver']
    },
    images: [
      'https://images.unsplash.com/photo-1605100804763-247e5c5c2d92?w=500'
    ],
    isFeatured: true,
    warranty: '2 Year Tiffany Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Pearl Drop Earrings',
    slug: generateSlug('Pearl Drop Earrings'),
    brand: 'Swarovski',
    price: 129,
    discountPrice: 99,
    stock: 80,
    averageRating: 4.7,
    numReviews: 56,
    category: 'Accessories',
    description: 'Elegant pearl drop earrings with premium finish. Perfect for weddings and special occasions.',
    features: ['Freshwater Pearls', 'Drop Design', 'Swarovski Crystals', 'Hypoallergenic'],
    specifications: {
      material: 'Sterling Silver',
      pearls: 'Freshwater Pearls',
      length: '1.5 inches',
      colors: ['White', 'Pink']
    },
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Swarovski Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Silver Anklet with Charms',
    slug: generateSlug('Silver Anklet with Charms'),
    brand: 'Tiffany & Co.',
    price: 79,
    discountPrice: 59,
    stock: 100,
    averageRating: 4.4,
    numReviews: 34,
    category: 'Accessories',
    description: 'Beautiful silver anklet with delicate charms. Perfect for summer and beach wear.',
    features: ['Sterling Silver', 'Charm Details', 'Adjustable', 'Lightweight'],
    specifications: {
      material: 'Sterling Silver',
      charms: 'Heart, Star, Flower',
      length: '9 inches',
      colors: ['Silver']
    },
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year Tiffany Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Gold Hoop Earrings',
    slug: generateSlug('Gold Hoop Earrings'),
    brand: 'Pandora',
    price: 99,
    discountPrice: 79,
    stock: 90,
    averageRating: 4.5,
    numReviews: 67,
    category: 'Accessories',
    description: 'Classic gold hoop earrings with modern design. Perfect for everyday wear.',
    features: ['14K Gold', 'Hoop Design', 'Hypoallergenic', 'Lightweight'],
    specifications: {
      material: '14K Gold',
      size: 'Medium',
      diameter: '1.5 inches',
      colors: ['Gold']
    },
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year Pandora Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Diamond Tennis Bracelet',
    slug: generateSlug('Diamond Tennis Bracelet'),
    brand: 'Swarovski',
    price: 299,
    discountPrice: 249,
    stock: 30,
    averageRating: 4.9,
    numReviews: 28,
    category: 'Accessories',
    description: 'Luxurious diamond tennis bracelet with premium Swarovski crystals. A statement piece for special occasions.',
    features: ['Swarovski Crystals', 'Tennis Design', 'Premium Finish', 'Luxury Gift Box'],
    specifications: {
      material: 'Rhodium Plated',
      crystals: 'Swarovski',
      length: '7.5 inches',
      colors: ['Silver']
    },
    images: [
      'https://images.unsplash.com/photo-1611591437281-46040bea9b43?w=500'
    ],
    isFeatured: true,
    warranty: '2 Year Swarovski Warranty',
    returnPolicy: '30 Days Return Policy'
  }
];

async function seedAccessories() {
  try {
    console.log('📦 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const deleted = await Product.deleteMany({ category: 'Accessories' });
    console.log(`🗑️ Deleted ${deleted.deletedCount} existing accessories`);

    const result = await Product.insertMany(accessories);
    console.log(`✅ ${result.length} Accessories seeded successfully!`);
    console.log('🎯 Products:');
    accessories.forEach(p => console.log(`   - ${p.name}`));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding accessories:', error);
    process.exit(1);
  }
}

seedAccessories();