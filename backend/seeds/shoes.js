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

const shoes = [
  {
    name: 'Nike Air Jordan 1 Retro High OG',
    slug: generateSlug('Nike Air Jordan 1 Retro High OG'),
    brand: 'Nike',
    price: 179,
    discountPrice: 159,
    stock: 120,
    averageRating: 4.7,
    numReviews: 210,
    category: 'Shoes',
    description: 'Iconic basketball shoes with premium leather, Air-Sole unit, and classic design that never goes out of style.',
    features: ['Premium Leather', 'Air-Sole Unit', 'Cupsole Construction', 'Perforated Toe'],
    specifications: {
      material: 'Leather',
      sole: 'Rubber',
      sizes: ['7', '8', '9', '10', '11', '12'],
      colors: ['Chicago', 'Black Toe', 'Shadow']
    },
    images: [
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Nike Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Adidas Ultraboost 22 Running Shoes',
    slug: generateSlug('Adidas Ultraboost 22 Running Shoes'),
    brand: 'Adidas',
    price: 179,
    discountPrice: 149,
    stock: 100,
    averageRating: 4.6,
    numReviews: 145,
    category: 'Shoes',
    description: 'Responsive Boost cushioning and energy return for all-day comfort. Perfect for running and casual wear.',
    features: ['Boost Midsole', 'Primeknit Upper', 'Stretchweb Outsole', 'Continental Rubber'],
    specifications: {
      material: 'Primeknit',
      sole: 'Continental Rubber',
      sizes: ['7', '8', '9', '10', '11', '12'],
      colors: ['Cloud White', 'Black', 'Core Black']
    },
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Adidas Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Nike Air Max 90',
    slug: generateSlug('Nike Air Max 90'),
    brand: 'Nike',
    price: 149,
    discountPrice: 129,
    stock: 110,
    averageRating: 4.6,
    numReviews: 156,
    category: 'Shoes',
    description: 'Iconic Air Max with visible Air-Sole unit and durable leather/mesh upper.',
    features: ['Visible Air-Sole', 'Leather/Mesh Upper', 'Durable Rubber Outsole'],
    specifications: {
      material: 'Leather/Mesh',
      sole: 'Rubber',
      sizes: ['7', '8', '9', '10', '11', '12'],
      colors: ['White/Red', 'Black/White', 'Blue/Red']
    },
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Nike Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Converse Chuck Taylor All Star',
    slug: generateSlug('Converse Chuck Taylor All Star'),
    brand: 'Converse',
    price: 59,
    discountPrice: 49,
    stock: 200,
    averageRating: 4.3,
    numReviews: 234,
    category: 'Shoes',
    description: 'Classic canvas sneakers with iconic design and durable rubber sole.',
    features: ['Canvas Upper', 'Rubber Sole', 'Classic Design'],
    specifications: {
      material: 'Canvas',
      sole: 'Rubber',
      sizes: ['6', '7', '8', '9', '10', '11'],
      colors: ['Black', 'White', 'Red']
    },
    images: [
      'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year Converse Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Vans Old Skool',
    slug: generateSlug('Vans Old Skool'),
    brand: 'Vans',
    price: 69,
    discountPrice: 59,
    stock: 150,
    averageRating: 4.4,
    numReviews: 189,
    category: 'Shoes',
    description: 'Classic skate shoes with suede/canvas upper and iconic side stripe.',
    features: ['Suede/Canvas Upper', 'Side Stripe', 'Durable Rubber Sole'],
    specifications: {
      material: 'Suede/Canvas',
      sole: 'Rubber',
      sizes: ['6', '7', '8', '9', '10', '11'],
      colors: ['Black/White', 'Navy/White', 'Red/White']
    },
    images: [
      'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year Vans Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Adidas Stan Smith',
    slug: generateSlug('Adidas Stan Smith'),
    brand: 'Adidas',
    price: 89,
    discountPrice: 79,
    stock: 130,
    averageRating: 4.5,
    numReviews: 145,
    category: 'Shoes',
    description: 'Minimalist tennis-inspired sneakers with premium leather and clean design.',
    features: ['Premium Leather', 'Perforated 3-Stripes', 'Durable Rubber Sole'],
    specifications: {
      material: 'Leather',
      sole: 'Rubber',
      sizes: ['7', '8', '9', '10', '11'],
      colors: ['White', 'Black', 'Green']
    },
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year Adidas Warranty',
    returnPolicy: '30 Days Return Policy'
  }
];

async function seedShoes() {
  try {
    console.log('📦 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const deleted = await Product.deleteMany({ category: 'Shoes' });
    console.log(`🗑️ Deleted ${deleted.deletedCount} existing shoes`);

    const result = await Product.insertMany(shoes);
    console.log(`✅ ${result.length} Shoes seeded successfully!`);
    console.log('👟 Products:');
    shoes.forEach(p => console.log(`   - ${p.name}`));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding shoes:', error);
    process.exit(1);
  }
}

seedShoes();