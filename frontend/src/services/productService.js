import api from './api';

// ============ MOCK DATA WITH REAL IMAGES ============
const mockProducts = [
  {
    _id: '1',
    name: 'Apple iPhone 15 Pro Max 256GB',
    slug: 'apple-iphone-15-pro-max-256gb',
    description: 'The ultimate iPhone with A17 Pro chip, titanium design, and pro camera system.',
    price: 1199,
    discountPrice: 1099,
    category: 'Smartphones',
    brand: 'Apple',
    stock: 50,
    images: [
      '[images.unsplash.com](https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop)',
      '[images.unsplash.com](https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop)'
    ],
    isFeatured: true,
    averageRating: 4.8,
    numReviews: 120,
    features: ['A17 Pro Chip', '48MP Main Camera', 'Titanium Design', 'USB-C', '5G Capable'],
    specifications: {
      display: '6.7-inch Super Retina XDR',
      processor: 'A17 Pro',
      ram: '8GB',
      storage: '256GB',
      battery: '4422mAh'
    },
    warranty: '1 Year Apple Warranty',
    returnPolicy: '14 Days Return Policy',
    deliveryInfo: 'Free 2-day delivery'
  },
  {
    _id: '2',
    name: 'Samsung Galaxy S24 Ultra 512GB',
    slug: 'samsung-galaxy-s24-ultra-512gb',
    description: 'AI-powered smartphone with S Pen, 200MP camera, and Galaxy AI features.',
    price: 1299,
    discountPrice: 1199,
    category: 'Smartphones',
    brand: 'Samsung',
    stock: 45,
    images: [
      '[images.unsplash.com](https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop)',
      '[images.unsplash.com](https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop)'
    ],
    isFeatured: true,
    averageRating: 4.7,
    numReviews: 98,
    features: ['200MP Camera', 'S Pen Included', 'Galaxy AI', 'Snapdragon 8 Gen 3'],
    specifications: {
      display: '6.8-inch Dynamic AMOLED 2X',
      processor: 'Snapdragon 8 Gen 3',
      ram: '12GB',
      storage: '512GB',
      battery: '5000mAh'
    },
    warranty: '1 Year Samsung Warranty',
    returnPolicy: '15 Days Return Policy',
    deliveryInfo: 'Free 2-day delivery'
  },
  {
    _id: '3',
    name: 'Google Pixel 8 Pro 256GB',
    slug: 'google-pixel-8-pro-256gb',
    description: 'The most advanced Pixel phone with Google AI, pro camera system, and 7 years of updates.',
    price: 999,
    discountPrice: 899,
    category: 'Smartphones',
    brand: 'Google',
    stock: 35,
    images: [
      '[images.unsplash.com](https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&h=400&fit=crop)',
      '[images.unsplash.com](https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&h=400&fit=crop)'
    ],
    isFeatured: true,
    averageRating: 4.6,
    numReviews: 87,
    features: ['Google AI', 'Pro Camera', '7 Years Updates', 'Tensor G3'],
    specifications: {
      display: '6.7-inch OLED',
      processor: 'Tensor G3',
      ram: '12GB',
      storage: '256GB',
      battery: '5050mAh'
    },
    warranty: '1 Year Google Warranty',
    returnPolicy: '14 Days Return Policy',
    deliveryInfo: 'Free delivery'
  },
  {
    _id: '4',
    name: 'MacBook Pro 16-inch M3 Max',
    slug: 'macbook-pro-16-m3-max',
    description: 'The most powerful MacBook Pro with M3 Max chip, 48GB RAM, and 1TB SSD.',
    price: 3499,
    discountPrice: 3299,
    category: 'Laptops',
    brand: 'Apple',
    stock: 25,
    images: [
      '[images.unsplash.com](https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop)',
      '[images.unsplash.com](https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop)'
    ],
    isFeatured: true,
    averageRating: 4.9,
    numReviews: 45,
    features: ['M3 Max Chip', '48GB RAM', '1TB SSD', 'Liquid Retina XDR'],
    specifications: {
      processor: 'Apple M3 Max',
      ram: '48GB',
      storage: '1TB SSD',
      display: '16-inch Liquid Retina XDR',
      graphics: '40-core GPU',
      battery: '22 hours'
    },
    warranty: '1 Year Apple Warranty',
    returnPolicy: '14 Days Return Policy',
    deliveryInfo: 'Free 2-day delivery'
  },
  {
    _id: '5',
    name: 'Sony WH-1000XM5 Headphones',
    slug: 'sony-wh-1000xm5',
    description: 'Industry-leading noise cancellation, 30-hour battery life, and exceptional sound quality.',
    price: 399,
    discountPrice: 349,
    category: 'Electronics',
    brand: 'Sony',
    stock: 100,
    images: [
      '[images.unsplash.com](https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop)',
      '[images.unsplash.com](https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop)'
    ],
    isFeatured: true,
    averageRating: 4.6,
    numReviews: 85,
    features: ['Noise Cancelling', '30 Hour Battery', 'Touch Controls', 'Multipoint Connection'],
    specifications: {
      battery: '30 hours',
      connectivity: 'Bluetooth 5.2',
      noiseCancellation: 'Industry-leading'
    },
    warranty: '1 Year Sony Warranty',
    returnPolicy: '14 Days Return Policy',
    deliveryInfo: 'Free delivery'
  },
  {
    _id: '6',
    name: "Men's Italian Leather Jacket",
    slug: 'mens-italian-leather-jacket',
    description: 'Premium Italian leather jacket with modern fit, perfect for any occasion.',
    price: 499,
    discountPrice: 399,
    category: 'Fashion',
    brand: 'Gucci',
    stock: 30,
    images: [
      '[images.unsplash.com](https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop)',
      '[images.unsplash.com](https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop)'
    ],
    isFeatured: true,
    averageRating: 4.8,
    numReviews: 67,
    features: ['Genuine Italian Leather', 'Quilted Lining', 'Multiple Pockets'],
    specifications: {
      material: '100% Italian Leather',
      lining: 'Quilted Satin',
      colors: ['Black', 'Brown', 'Tan']
    },
    warranty: '2 Year Gucci Warranty',
    returnPolicy: '30 Days Return Policy',
    deliveryInfo: 'Free delivery'
  },
  {
    _id: '7',
    name: 'Nike Air Jordan 1 Retro High OG',
    slug: 'nike-air-jordan-1-retro-high-og',
    description: 'Iconic basketball shoes with premium leather, Air-Sole unit, and classic design.',
    price: 179,
    discountPrice: 159,
    category: 'Shoes',
    brand: 'Nike',
    stock: 120,
    images: [
      '[images.unsplash.com](https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400&h=400&fit=crop)',
      '[images.unsplash.com](https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400&h=400&fit=crop)'
    ],
    isFeatured: true,
    averageRating: 4.7,
    numReviews: 210,
    features: ['Premium Leather', 'Air-Sole Unit', 'Cupsole Construction'],
    specifications: {
      material: 'Leather',
      sole: 'Rubber',
      sizes: [7, 8, 9, 10, 11, 12],
      colors: ['Chicago', 'Black Toe']
    },
    warranty: '1 Year Nike Warranty',
    returnPolicy: '30 Days Return Policy',
    deliveryInfo: 'Free delivery'
  },
  {
    _id: '8',
    name: 'Atomic Habits by James Clear',
    slug: 'atomic-habits-james-clear',
    description: 'Tiny Changes, Remarkable Results. The #1 New York Times bestseller.',
    price: 24.99,
    discountPrice: 18.99,
    category: 'Books',
    brand: 'Penguin Random House',
    stock: 200,
    images: [
      '[images.unsplash.com](https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=400&fit=crop)',
      '[images.unsplash.com](https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=400&fit=crop)'
    ],
    isFeatured: true,
    averageRating: 4.9,
    numReviews: 1500,
    features: ['Hardcover', '320 Pages', 'ISBN: 978-0735211292'],
    specifications: {
      format: 'Hardcover',
      pages: '320',
      isbn: '978-0735211292',
      publisher: 'Penguin Random House'
    },
    warranty: '30 Day Satisfaction Guarantee',
    returnPolicy: '30 Days Return Policy',
    deliveryInfo: 'Free delivery'
  },
  {
    _id: '9',
    name: 'Rolex Submariner Date',
    slug: 'rolex-submariner-date',
    description: "Iconic luxury diver's watch with Oystersteel construction and Cerachrom bezel.",
    price: 10500,
    discountPrice: 9999,
    category: 'Watches',
    brand: 'Rolex',
    stock: 10,
    images: [
      '[images.unsplash.com](https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400&h=400&fit=crop)',
      '[images.unsplash.com](https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400&h=400&fit=crop)'
    ],
    isFeatured: true,
    averageRating: 4.9,
    numReviews: 32,
    features: ['Oystersteel', 'Cerachrom Bezel', 'Date Display', 'Automatic Movement'],
    specifications: {
      movement: 'Automatic 3235',
      case: 'Oystersteel',
      crystal: 'Sapphire',
      colors: ['Black', 'Blue']
    },
    warranty: '5 Year Rolex Warranty',
    returnPolicy: '14 Days Return Policy',
    deliveryInfo: 'Free insured delivery'
  },
  {
    _id: '10',
    name: 'KitchenAid Professional Stand Mixer',
    slug: 'kitchenaid-professional-stand-mixer',
    description: 'Premium stand mixer with 5-quart capacity and 10-speed control.',
    price: 349,
    discountPrice: 299,
    category: 'Home & Kitchen',
    brand: 'KitchenAid',
    stock: 50,
    images: [
      '[images.unsplash.com](https://images.unsplash.com/photo-1585515320310-259814577e6a?w=400&h=400&fit=crop)',
      '[images.unsplash.com](https://images.unsplash.com/photo-1585515320310-259814577e6a?w=400&h=400&fit=crop)'
    ],
    isFeatured: true,
    averageRating: 4.8,
    numReviews: 156,
    features: ['5-Quart Capacity', '10-Speed Control', 'Tilt-Head Design'],
    specifications: {
      capacity: '5 Quarts',
      speed: '10',
      power: '575 Watts',
      colors: ['Empire Red', 'Silver', 'Black']
    },
    warranty: '1 Year KitchenAid Warranty',
    returnPolicy: '30 Days Return Policy',
    deliveryInfo: 'Free delivery'
  },
  {
    _id: '11',
    name: 'PlayStation 5 Digital Edition',
    slug: 'playstation-5-digital-edition',
    description: 'Next-gen gaming console with ultra-fast SSD and 4K gaming capabilities.',
    price: 449,
    discountPrice: 399,
    category: 'Gaming',
    brand: 'Sony',
    stock: 30,
    images: [
      '[images.unsplash.com](https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop)',
      '[images.unsplash.com](https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop)'
    ],
    isFeatured: true,
    averageRating: 4.8,
    numReviews: 234,
    features: ['Ultra-Fast SSD', '4K Gaming', 'Ray Tracing', 'Digital Edition'],
    specifications: {
      storage: '825GB SSD',
      resolution: '4K',
      connectivity: 'WiFi 6, Bluetooth 5.0'
    },
    warranty: '1 Year Sony Warranty',
    returnPolicy: '14 Days Return Policy',
    deliveryInfo: 'Free delivery'
  },
  {
    _id: '12',
    name: 'Dyson Airwrap Styler Complete',
    slug: 'dyson-airwrap-styler-complete',
    description: 'Revolutionary hair styling tool with air technology for effortless styling.',
    price: 599,
    discountPrice: 499,
    category: 'Beauty',
    brand: 'Dyson',
    stock: 20,
    images: [
      '[images.unsplash.com](https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400&h=400&fit=crop)',
      '[images.unsplash.com](https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400&h=400&fit=crop)'
    ],
    isFeatured: true,
    averageRating: 4.6,
    numReviews: 78,
    features: ['Air Technology', '6 Attachments', 'Heat Protection', 'Intelligent Heat Control'],
    specifications: {
      attachments: '6',
      technology: 'Air Styling',
      colors: ['Silver/Nickel', 'Copper']
    },
    warranty: '2 Year Dyson Warranty',
    returnPolicy: '30 Days Return Policy',
    deliveryInfo: 'Free delivery'
  }
];

// ============ SERVICE FUNCTIONS ============
const getProducts = async (params = {}) => {
  try {
    // Try to fetch from backend first
    const queryParams = new URLSearchParams(params).toString();
    const response = await api.get(`/products${queryParams ? `?${queryParams}` : ''}`);

    if (response.data && response.data.products && response.data.products.length > 0) {
      return response.data;
    }

    // If no products, return mock data
    return { products: mockProducts, total: mockProducts.length, pages: 1, page: 1 };
  } catch (error) {
    console.warn('⚠️ Backend not available, using mock products');

    // Return mock data
    let filtered = [...mockProducts];

    // Apply filters
    if (params.search) {
      const search = params.search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(search) ||
          p.brand.toLowerCase().includes(search)
      );
    }

    if (params.category) {
      filtered = filtered.filter((p) => p.category === params.category);
    }

    if (params.minPrice) {
      filtered = filtered.filter((p) => p.price >= parseFloat(params.minPrice));
    }

    if (params.maxPrice) {
      filtered = filtered.filter((p) => p.price <= parseFloat(params.maxPrice));
    }

    return {
      products: filtered,
      total: filtered.length,
      pages: 1,
      page: 1
    };
  }
};

const getProductById = async (id) => {
  try {
    const response = await api.get(`/products/${id}`);
    if (response.data) {
      return response.data;
    }

    // Try to find in mock data
    const mockProduct = mockProducts.find((p) => p._id === id);
    return mockProduct || null;
  } catch (error) {
    console.warn('⚠️ Backend not available, using mock product');
    const mockProduct = mockProducts.find((p) => p._id === id);
    return mockProduct || null;
  }
};

const getProductsByCategory = async (category, params = {}) => {
  try {
    const queryParams = new URLSearchParams(params).toString();
    const response = await api.get(`/products/category/${category}${queryParams ? `?${queryParams}` : ''}`);

    if (response.data && response.data.products && response.data.products.length > 0) {
      return response.data;
    }

    // Return empty array instead of mock products for category
    return { products: [], total: 0, pages: 1, page: 1, category };
  } catch (error) {
    console.warn('⚠️ Backend not available, returning empty category products');
    return { products: [], total: 0, pages: 1, page: 1, category };
  }
};

const getFeaturedProducts = async () => {
  try {
    const response = await api.get('/products/featured');
    if (response.data && Array.isArray(response.data) && response.data.length > 0) {
      return response.data;
    }
    return mockProducts.filter((p) => p.isFeatured);
  } catch (error) {
    console.warn('⚠️ Backend not available, using mock featured products');
    return mockProducts.filter((p) => p.isFeatured);
  }
};

const getCategories = async () => {
  try {
    const response = await api.get('/products/categories');
    if (response.data && Array.isArray(response.data) && response.data.length > 0) {
      return response.data;
    }
    return ['Smartphones', 'Laptops', 'Electronics', 'Fashion', 'Shoes', 'Watches', 'Books', 'Home & Kitchen', 'Gaming', 'Beauty', 'Sports', 'Accessories'];
  } catch (error) {
    console.warn('⚠️ Backend not available, using mock categories');
    return ['Smartphones', 'Laptops', 'Electronics', 'Fashion', 'Shoes', 'Watches', 'Books', 'Home & Kitchen', 'Gaming', 'Beauty', 'Sports', 'Accessories'];
  }
};

const getBrands = async () => {
  try {
    const response = await api.get('/products/brands');
    if (response.data && Array.isArray(response.data)) {
      return response.data;
    }
    return ['Apple', 'Samsung', 'Sony', 'Nike', 'Adidas', 'Gucci', 'Rolex'];
  } catch (error) {
    console.warn('⚠️ Backend not available, using mock brands');
    return ['Apple', 'Samsung', 'Sony', 'Nike', 'Adidas', 'Gucci', 'Rolex'];
  }
};

const addReview = async (productId, reviewData) => {
  try {
    const response = await api.post(`/products/${productId}/reviews`, reviewData);
    return response.data;
  } catch (error) {
    console.error('Error adding review:', error.message);
    throw error;
  }
};

const getProductReviews = async (productId) => {
  try {
    const response = await api.get(`/products/${productId}/reviews`);
    return response.data;
  } catch (error) {
    console.warn('⚠️ Backend not available');
    return { reviews: [], averageRating: 0, numReviews: 0 };
  }
};

const getRelatedProducts = async (productId) => {
  try {
    const response = await api.get(`/products/${productId}/related`);
    if (response.data && Array.isArray(response.data)) {
      return response.data;
    }

    // Return random mock products as related
    return mockProducts.filter((p) => p._id !== productId).slice(0, 4);
  } catch (error) {
    console.warn('⚠️ Backend not available, using mock related products');
    return mockProducts.filter((p) => p._id !== productId).slice(0, 4);
  }
};

// Export all functions
export {
  getProducts,
  getProductById,
  getProductsByCategory,
  getFeaturedProducts,
  getCategories,
  getBrands,
  addReview,
  getProductReviews,
  getRelatedProducts
};

// Default export
const productService = {
  getProducts,
  getProductById,
  getProductsByCategory,
  getFeaturedProducts,
  getCategories,
  getBrands,
  addReview,
  getProductReviews,
  getRelatedProducts
};

export default productService;
