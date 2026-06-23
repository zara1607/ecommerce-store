export const categoryData = {
  'smartphones': {
    icon: '📱',
    name: 'Smartphones',
    banner: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200',
    color: 'from-blue-500 to-cyan-500',
    description: 'Latest smartphones from top brands'
  },
  'laptops': {
    icon: '💻',
    name: 'Laptops',
    banner: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200',
    color: 'from-purple-500 to-indigo-500',
    description: 'Powerful laptops for work and gaming'
  },
  'electronics': {
    icon: '📷',
    name: 'Electronics',
    banner: 'https://images.unsplash.com/photo-1498049794561-7780e1234567?w=1200',
    color: 'from-green-500 to-teal-500',
    description: 'Latest electronics and gadgets'
  },
  'fashion': {
    icon: '👕',
    name: 'Fashion',
    banner: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200',
    color: 'from-pink-500 to-rose-500',
    description: 'Trendy fashion for men and women'
  },
  'shoes': {
    icon: '👟',
    name: 'Shoes',
    banner: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200',
    color: 'from-orange-500 to-red-500',
    description: 'Premium footwear for every occasion'
  },
  'watches': {
    icon: '⌚',
    name: 'Watches',
    banner: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=1200',
    color: 'from-yellow-500 to-amber-500',
    description: 'Luxury and smart watches'
  },
  'books': {
    icon: '📚',
    name: 'Books',
    banner: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1200',
    color: 'from-indigo-500 to-purple-500',
    description: 'Best selling books and more'
  },
  'home & kitchen': {
    icon: '🏠',
    name: 'Home & Kitchen',
    banner: 'https://images.unsplash.com/photo-1585164172675-fc1d8840351a?w=1200',
    color: 'from-emerald-500 to-green-500',
    description: 'Premium home and kitchen essentials'
  },
  'gaming': {
    icon: '🎮',
    name: 'Gaming',
    banner: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=1200',
    color: 'from-violet-500 to-purple-500',
    description: 'Gaming consoles and accessories'
  },
  'beauty': {
    icon: '💄',
    name: 'Beauty',
    banner: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=1200',
    color: 'from-rose-500 to-pink-500',
    description: 'Premium beauty and skincare products'
  },
  'sports': {
    icon: '⚽',
    name: 'Sports',
    banner: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=1200',
    color: 'from-sky-500 to-blue-500',
    description: 'Sports equipment and accessories'
  },
  'accessories': {
    icon: '🎯',
    name: 'Accessories',
    banner: 'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=1200',
    color: 'from-cyan-500 to-blue-500',
    description: 'Premium accessories for your lifestyle'
  }
};

export const getCategoryFromSlug = (slug) => {
  const found = Object.keys(categoryData).find(key => 
    key.toLowerCase() === slug.toLowerCase()
  );
  return found || null;
};

export const getCategoryDisplayName = (slug) => {
  const category = categoryData[slug?.toLowerCase()];
  return category ? category.name : slug;
};