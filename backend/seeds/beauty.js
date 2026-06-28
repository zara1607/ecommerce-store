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

const beauty = [
  {
    name: 'Dyson Airwrap Styler Complete',
    slug: generateSlug('Dyson Airwrap Styler Complete'),
    brand: 'Dyson',
    price: 599,
    discountPrice: 499,
    stock: 20,
    averageRating: 4.6,
    numReviews: 78,
    category: 'Beauty',
    description: 'Revolutionary hair styling tool with air technology for effortless styling without extreme heat damage.',
    features: ['Air Technology', '6 Attachments', 'Heat Protection', 'Intelligent Heat Control'],
    specifications: {
      attachments: '6',
      technology: 'Air Styling',
      colors: ['Silver/Nickel', 'Copper']
    },
    images: [
      'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500'
    ],
    isFeatured: true,
    warranty: '2 Year Dyson Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Dyson Supersonic Hair Dryer',
    slug: generateSlug('Dyson Supersonic Hair Dryer'),
    brand: 'Dyson',
    price: 399,
    discountPrice: 349,
    stock: 30,
    averageRating: 4.7,
    numReviews: 89,
    category: 'Beauty',
    description: 'Professional hair dryer with intelligent heat control and fast drying.',
    features: ['Intelligent Heat Control', 'Fast Drying', 'Quiet Operation'],
    specifications: {
      power: '1600W',
      attachments: '4',
      colors: ['Nickel/Copper', 'White/Silver']
    },
    images: [
      'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500'
    ],
    isFeatured: true,
    warranty: '2 Year Dyson Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Tatcha The Rice Wash',
    slug: generateSlug('Tatcha The Rice Wash'),
    brand: 'Tatcha',
    price: 35,
    discountPrice: 28,
    stock: 100,
    averageRating: 4.5,
    numReviews: 45,
    category: 'Beauty',
    description: 'Luxurious Japanese cleansing cream with rice powder and green tea for radiant skin.',
    features: ['Rice Powder', 'Green Tea', 'Algae Extract', 'Gentle Cleansing'],
    specifications: {
      size: '120ml',
      skinType: 'All Skin Types',
      ingredients: 'Rice, Green Tea, Algae'
    },
    images: [
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500'
    ],
    isFeatured: false,
    warranty: '30 Day Satisfaction Guarantee',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'SK-II Facial Treatment Essence',
    slug: generateSlug('SK-II Facial Treatment Essence'),
    brand: 'SK-II',
    price: 199,
    discountPrice: 179,
    stock: 60,
    averageRating: 4.8,
    numReviews: 67,
    category: 'Beauty',
    description: 'Award-winning facial essence with Pitera for radiant, glowing skin.',
    features: ['Pitera Formula', 'Radiance Boosting', 'Anti-Aging'],
    specifications: {
      size: '230ml',
      skinType: 'All Skin Types',
      ingredients: 'Pitera'
    },
    images: [
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500'
    ],
    isFeatured: true,
    warranty: '30 Day Satisfaction Guarantee',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'La Mer Crème de la Mer',
    slug: generateSlug('La Mer Creme de la Mer'),
    brand: 'La Mer',
    price: 395,
    discountPrice: 349,
    stock: 40,
    averageRating: 4.9,
    numReviews: 78,
    category: 'Beauty',
    description: 'Luxurious moisturizing cream with great hydration and rejuvenation.',
    features: ['Deep Hydration', 'Anti-Aging', 'Premium Ingredients'],
    specifications: {
      size: '60ml',
      skinType: 'All Skin Types',
      ingredients: 'Miracle Broth'
    },
    images: [
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500'
    ],
    isFeatured: true,
    warranty: '30 Day Satisfaction Guarantee',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Charlotte Tilbury Magic Cream',
    slug: generateSlug('Charlotte Tilbury Magic Cream'),
    brand: 'Charlotte Tilbury',
    price: 79,
    discountPrice: 69,
    stock: 100,
    averageRating: 4.6,
    numReviews: 89,
    category: 'Beauty',
    description: 'Award-winning moisturizer for glowing skin and great hydration.',
    features: ['Hydrating', 'Glowing Effect', 'Anti-Aging'],
    specifications: {
      size: '50ml',
      skinType: 'All Skin Types',
      ingredients: 'Hyaluronic Acid, Vitamin C'
    },
    images: [
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500'
    ],
    isFeatured: false,
    warranty: '30 Day Satisfaction Guarantee',
    returnPolicy: '30 Days Return Policy'
  }
];

async function seedBeauty() {
  try {
    console.log('📦 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const deleted = await Product.deleteMany({ category: 'Beauty' });
    console.log(`🗑️ Deleted ${deleted.deletedCount} existing beauty products`);

    const result = await Product.insertMany(beauty);
    console.log(`✅ ${result.length} Beauty products seeded successfully!`);
    console.log('💄 Products:');
    beauty.forEach(p => console.log(`   - ${p.name}`));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding beauty:', error);
    process.exit(1);
  }
}

seedBeauty();