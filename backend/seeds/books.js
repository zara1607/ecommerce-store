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

const books = [
  {
    name: 'Atomic Habits by James Clear',
    slug: generateSlug('Atomic Habits by James Clear'),
    brand: 'Penguin Random House',
    price: 24.99,
    discountPrice: 18.99,
    stock: 200,
    averageRating: 4.9,
    numReviews: 1500,
    category: 'Books',
    description: 'Tiny Changes, Remarkable Results. The #1 New York Times bestseller that has transformed millions of lives.',
    features: ['Hardcover', '320 Pages', 'ISBN: 978-0735211292', 'Published 2018'],
    specifications: {
      format: 'Hardcover',
      pages: '320',
      isbn: '978-0735211292',
      publisher: 'Penguin Random House'
    },
    images: [
      'https://images.unsplash.com/photo-1589998059171-988d887df646?w=500'
    ],
    isFeatured: true,
    warranty: '30 Day Satisfaction Guarantee',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'The Psychology of Money by Morgan Housel',
    slug: generateSlug('The Psychology of Money by Morgan Housel'),
    brand: 'Harriman House',
    price: 19.99,
    discountPrice: 14.99,
    stock: 150,
    averageRating: 4.8,
    numReviews: 1200,
    category: 'Books',
    description: 'Timeless lessons on wealth, greed, and happiness. Discover how your mindset affects your financial decisions.',
    features: ['Paperback', '256 Pages', 'ISBN: 978-0857197689', 'Best Seller'],
    specifications: {
      format: 'Paperback',
      pages: '256',
      isbn: '978-0857197689',
      publisher: 'Harriman House'
    },
    images: [
      'https://images.unsplash.com/photo-1589829589366-8a625f9e16cd?w=500'
    ],
    isFeatured: true,
    warranty: '30 Day Satisfaction Guarantee',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'The Alchemist by Paulo Coelho',
    slug: generateSlug('The Alchemist by Paulo Coelho'),
    brand: 'HarperCollins',
    price: 16.99,
    discountPrice: 12.99,
    stock: 180,
    averageRating: 4.7,
    numReviews: 890,
    category: 'Books',
    description: 'A timeless story about following your dreams and listening to your heart.',
    features: ['Paperback', '208 Pages', 'ISBN: 978-0062502175'],
    specifications: {
      format: 'Paperback',
      pages: '208',
      isbn: '978-0062502175',
      publisher: 'HarperCollins'
    },
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500'
    ],
    isFeatured: false,
    warranty: '30 Day Satisfaction Guarantee',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Think Like a Monk by Jay Shetty',
    slug: generateSlug('Think Like a Monk by Jay Shetty'),
    brand: 'Simon & Schuster',
    price: 27.99,
    discountPrice: 22.99,
    stock: 120,
    averageRating: 4.6,
    numReviews: 560,
    category: 'Books',
    description: 'Transform your life with ancient wisdom and modern insights.',
    features: ['Hardcover', '336 Pages', 'ISBN: 978-1982134488'],
    specifications: {
      format: 'Hardcover',
      pages: '336',
      isbn: '978-1982134488',
      publisher: 'Simon & Schuster'
    },
    images: [
      'https://images.unsplash.com/photo-1589998059171-988d887df646?w=500'
    ],
    isFeatured: false,
    warranty: '30 Day Satisfaction Guarantee',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'Dune by Frank Herbert',
    slug: generateSlug('Dune by Frank Herbert'),
    brand: 'Ace Books',
    price: 18.99,
    discountPrice: 14.99,
    stock: 160,
    averageRating: 4.8,
    numReviews: 670,
    category: 'Books',
    description: 'The epic science fiction masterpiece that inspired the blockbuster film.',
    features: ['Paperback', '896 Pages', 'ISBN: 978-0441172719'],
    specifications: {
      format: 'Paperback',
      pages: '896',
      isbn: '978-0441172719',
      publisher: 'Ace Books'
    },
    images: [
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500'
    ],
    isFeatured: false,
    warranty: '30 Day Satisfaction Guarantee',
    returnPolicy: '30 Days Return Policy'
  },
  {
    name: 'The Subtle Art of Not Giving a Fck by Mark Manson',
    slug: generateSlug('The Subtle Art of Not Giving a Fck by Mark Manson'),
    brand: 'HarperOne',
    price: 16.99,
    discountPrice: 12.99,
    stock: 150,
    averageRating: 4.5,
    numReviews: 780,
    category: 'Books',
    description: 'A counter-intuitive approach to living a good life by Mark Manson.',
    features: ['Paperback', '224 Pages', 'ISBN: 978-0062457714'],
    specifications: {
      format: 'Paperback',
      pages: '224',
      isbn: '978-0062457714',
      publisher: 'HarperOne'
    },
    images: [
      'https://images.unsplash.com/photo-1589829589366-8a625f9e16cd?w=500'
    ],
    isFeatured: false,
    warranty: '30 Day Satisfaction Guarantee',
    returnPolicy: '30 Days Return Policy'
  }
];

async function seedBooks() {
  try {
    console.log('📦 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const deleted = await Product.deleteMany({ category: 'Books' });
    console.log(`🗑️ Deleted ${deleted.deletedCount} existing books`);

    const result = await Product.insertMany(books);
    console.log(`✅ ${result.length} Books seeded successfully!`);
    console.log('📚 Products:');
    books.forEach(p => console.log(`   - ${p.name}`));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding books:', error);
    process.exit(1);
  }
}

seedBooks();