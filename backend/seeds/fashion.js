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

const fashion = [
  {
    name: "Men's Italian Leather Jacket",
    slug: generateSlug('Mens Italian Leather Jacket'),
    brand: 'Gucci',
    price: 499,
    discountPrice: 399,
    stock: 30,
    averageRating: 4.8,
    numReviews: 67,
    category: 'Fashion',
    description: 'Premium Italian leather jacket with modern fit, perfect for any occasion.',
    features: ['Genuine Italian Leather', 'Quilted Lining', 'Multiple Pockets', 'YKK Zippers'],
    specifications: {
      material: '100% Italian Leather',
      lining: 'Quilted Satin',
      colors: ['Black', 'Brown', 'Tan']
    },
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500'
    ],
    isFeatured: true,
    warranty: '2 Year Gucci Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: "Women's Designer Silk Evening Gown",
    slug: generateSlug('Womens Designer Silk Evening Gown'),
    brand: 'Armani',
    price: 599,
    discountPrice: 499,
    stock: 15,
    averageRating: 4.9,
    numReviews: 45,
    category: 'Fashion',
    description: 'Elegant silk evening gown with intricate embroidery and floor-length design.',
    features: ['100% Silk', 'Hand Embroidery', 'Floor Length', 'Made in Italy'],
    specifications: {
      material: 'Pure Silk',
      length: 'Floor Length',
      colors: ['Black', 'Navy', 'Burgundy']
    },
    images: [
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Armani Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: "Men's Italian Wool Suit",
    slug: generateSlug('Mens Italian Wool Suit'),
    brand: 'Armani',
    price: 699,
    discountPrice: 599,
    stock: 25,
    averageRating: 4.7,
    numReviews: 56,
    category: 'Fashion',
    description: 'Premium wool blend suit, tailored fit, perfect for business and formal occasions.',
    features: ['Wool Blend', 'Tailored Fit', 'Two-Piece Set', 'Made in Italy'],
    specifications: {
      material: 'Wool Blend',
      fit: 'Tailored',
      colors: ['Navy', 'Charcoal', 'Black']
    },
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500'
    ],
    isFeatured: true,
    warranty: '1 Year Armani Warranty',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: "Women's Cashmere Sweater",
    slug: generateSlug('Womens Cashmere Sweater'),
    brand: 'Ralph Lauren',
    price: 179,
    discountPrice: 149,
    stock: 80,
    averageRating: 4.5,
    numReviews: 78,
    category: 'Fashion',
    description: 'Soft 100% cashmere sweater, available in multiple colors. Perfect for layering.',
    features: ['100% Cashmere', 'Made in Scotland', 'V-Neck', 'Hand Wash Only'],
    specifications: {
      material: '100% Cashmere',
      style: 'V-Neck',
      colors: ['Camel', 'Navy', 'Black', 'Cream']
    },
    images: [
      'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=500'
    ],
    isFeatured: false,
    warranty: '30 Day Satisfaction Guarantee',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: "Women's Luxury Handbag",
    slug: generateSlug('Womens Luxury Handbag'),
    brand: 'Versace',
    price: 4500,
    discountPrice: 3999,
    stock: 10,
    averageRating: 4.9,
    numReviews: 34,
    category: 'Fashion',
    description: 'Iconic quilted leather handbag with chain strap, gold hardware, and premium craftsmanship.',
    features: ['Quilted Leather', 'Chain Strap', 'Gold Hardware', 'Made in France'],
    specifications: {
      material: 'Quilted Leather',
      hardware: 'Gold',
      dimensions: '25cm x 20cm',
      colors: ['Black', 'Beige', 'Red']
    },
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500'
    ],
    isFeatured: true,
    warranty: '2 Year Chanel Warranty',
    returnPolicy: '14 Days Return Policy'
  },
  {
    name: "Men's Designer Sunglasses",
    slug: generateSlug('Mens Designer Sunglasses'),
    brand: 'Ray-Ban',
    price: 199,
    discountPrice: 149,
    stock: 150,
    averageRating: 4.4,
    numReviews: 65,
    category: 'Fashion',
    description: 'Polarized sunglasses with UV400 protection, classic aviator style with premium glass lenses.',
    features: ['Polarized', 'UV400 Protection', 'Glass Lenses', 'Aviator Style'],
    specifications: {
      lens: 'Glass',
      protection: 'UV400',
      style: 'Aviator',
      colors: ['Gold/Green', 'Silver/Black']
    },
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500'
    ],
    isFeatured: false,
    warranty: '1 Year Ray-Ban Warranty',
    returnPolicy: '30 Days Return Policy'
  }
];

async function seedFashion() {
  try {
    console.log('📦 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const deleted = await Product.deleteMany({ category: 'Fashion' });
    console.log(`🗑️ Deleted ${deleted.deletedCount} existing fashion products`);

    const result = await Product.insertMany(fashion);
    console.log(`✅ ${result.length} Fashion products seeded successfully!`);
    console.log('👗 Products:');
    fashion.forEach(p => console.log(`   - ${p.name}`));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding fashion:', error);
    process.exit(1);
  }
}

seedFashion();