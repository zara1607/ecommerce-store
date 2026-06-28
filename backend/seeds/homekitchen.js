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

const homekitchen = [
  {
    name: 'KitchenAid Professional Stand Mixer',
    slug: generateSlug('KitchenAid Professional Stand Mixer'),
    brand: 'KitchenAid',
    price: 349,
    discountPrice: 299,
    stock: 50,
    averageRating: 4.8,
    numReviews: 156,
    category: 'Home & Kitchen',
    description: 'Premium stand mixer with 5-quart capacity and 10-speed control. Perfect for serious bakers.',
    features: ['5-Quart Capacity', '10-Speed Control', 'Tilt-Head Design'],
    specifications: {
      capacity: '5 Quarts',
      speed: '10',
      power: '575 Watts',
      colors: ['Empire Red', 'Silver', 'Black']
    },
    images: [
      'https://images.unsplash.com/photo-1585515320310-259814577e6a?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year KitchenAid Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Zwilling Professional Chef Knife Set',
    slug: generateSlug('Zwilling Professional Chef Knife Set'),
    brand: 'Zwilling',
    price: 299,
    discountPrice: 249,
    stock: 40,
    averageRating: 4.9,
    numReviews: 89,
    category: 'Home & Kitchen',
    description: 'Premium German stainless steel knife set with 5 essential knives. Perfect for professional and home chefs.',
    features: ['German Stainless Steel', 'Ergonomic Handle', '5-Piece Set', 'Lifetime Sharpness'],
    specifications: {
      material: 'German Stainless Steel',
      pieces: '5',
      includes: 'Chef Knife, Paring Knife, Bread Knife, Utility Knife, Sharpening Steel',
      colors: ['Silver/Black']
    },
    images: [
      'https://images.unsplash.com/photo-1593618998160-e34014e67546?w=500'
    ],
    isFeatured: true,
    warranty: 'Lifetime Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Modern Fabric Sofa 3-Seater',
    slug: generateSlug('Modern Fabric Sofa 3-Seater'),
    brand: 'West Elm',
    price: 899,
    discountPrice: 799,
    stock: 15,
    averageRating: 4.6,
    numReviews: 45,
    category: 'Home & Kitchen',
    description: 'Elegant 3-seater fabric sofa with modern design and comfortable seating. Perfect for any living room.',
    features: ['Premium Fabric', 'Modern Design', 'Comfortable Seating', 'Durable Frame'],
    specifications: {
      material: 'Premium Fabric',
      seating: '3-Seater',
      dimensions: '85" x 36" x 34"',
      colors: ['Charcoal', 'Navy', 'Beige']
    },
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500'
    ],
    isFeatured: true,
    warranty: '2 Year Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Gas Stove 4-Burner',
    slug: generateSlug('Gas Stove 4-Burner'),
    brand: 'Whirlpool',
    price: 499,
    discountPrice: 429,
    stock: 25,
    averageRating: 4.5,
    numReviews: 67,
    category: 'Home & Kitchen',
    description: '4-burner gas stove with auto-ignition and stainless steel finish. Perfect for modern kitchens.',
    features: ['4-Burner', 'Auto-Ignition', 'Stainless Steel', 'Easy Clean'],
    specifications: {
      burners: '4',
      material: 'Stainless Steel',
      ignition: 'Auto-Ignition',
      dimensions: '24" x 22" x 8"',
      colors: ['Stainless Steel']
    },
    images: [
      'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year Whirlpool Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Mid-Century Modern Dining Chair',
    slug: generateSlug('Mid-Century Modern Dining Chair'),
    brand: 'IKEA',
    price: 129,
    discountPrice: 99,
    stock: 80,
    averageRating: 4.3,
    numReviews: 45,
    category: 'Home & Kitchen',
    description: 'Stylish mid-century modern dining chair with wooden legs and comfortable seating.',
    features: ['Wooden Legs', 'Comfortable Seating', 'Mid-Century Design'],
    specifications: {
      material: 'Wood/Metal',
      dimensions: '18" x 18" x 32"',
      colors: ['Walnut', 'White', 'Black']
    },
    images: [
      'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year IKEA Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Ninja Foodi 8-Quart Pressure Cooker',
    slug: generateSlug('Ninja Foodi 8-Quart Pressure Cooker'),
    brand: 'Ninja',
    price: 249,
    discountPrice: 199,
    stock: 40,
    averageRating: 4.7,
    numReviews: 89,
    category: 'Home & Kitchen',
    description: 'Versatile pressure cooker, air fryer, and slow cooker all in one.',
    features: ['Pressure Cooker', 'Air Fryer', 'Slow Cooker', '8-Quart Capacity'],
    specifications: {
      capacity: '8 Quarts',
      functions: '14-in-1',
      material: 'Stainless Steel',
      colors: ['Silver']
    },
    images: [
      'https://images.unsplash.com/photo-1585164172675-fc1d8840351a?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year Ninja Warranty',
    returnPolicy: '30 Days Return Policy'
  }
];

async function seedHomeKitchen() {
  try {
    console.log('📦 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const deleted = await Product.deleteMany({ category: 'Home & Kitchen' });
    console.log(`🗑️ Deleted ${deleted.deletedCount} existing home & kitchen products`);

    const result = await Product.insertMany(homekitchen);
    console.log(`✅ ${result.length} Home & Kitchen products seeded successfully!`);
    console.log('🏠 Products:');
    homekitchen.forEach(p => console.log(`   - ${p.name}`));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding home & kitchen:', error);
    process.exit(1);
  }
}

seedHomeKitchen();