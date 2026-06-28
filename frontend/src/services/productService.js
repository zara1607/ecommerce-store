import api from './api';

// Flash sale product data (for when database doesn't have them)
const flashSaleProducts = [
  {
    _id: 'flash-iphone-15-pro-max',
    name: 'Apple iPhone 15 Pro Max 256GB',
    price: 1199,
    discountPrice: 999,
    brand: 'Apple',
    category: 'Smartphones',
    stock: 15,
    averageRating: 4.8,
    numReviews: 120,
    description: 'The ultimate iPhone with A17 Pro chip, titanium design, and pro camera system.',
    features: ['A17 Pro Chip', '48MP Main Camera', 'Titanium Design', 'USB-C'],
    specifications: {
      display: '6.7-inch Super Retina XDR',
      processor: 'A17 Pro',
      ram: '8GB',
      storage: '256GB',
      battery: '4422mAh'
    },
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
      'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500'
    ],
    warranty: '1 Year Apple Warranty',
    returnPolicy: '14 Days Return Policy',
    deliveryInfo: 'Free 2-day delivery'
  },
  {
    _id: 'flash-samsung-s24-ultra',
    name: 'Samsung Galaxy S24 Ultra 512GB',
    price: 1299,
    discountPrice: 1099,
    brand: 'Samsung',
    category: 'Smartphones',
    stock: 10,
    averageRating: 4.7,
    numReviews: 98,
    description: 'AI-powered smartphone with S Pen, 200MP camera, and Galaxy AI features.',
    features: ['200MP Camera', 'S Pen Included', 'Galaxy AI', 'Snapdragon 8 Gen 3'],
    specifications: {
      display: '6.8-inch Dynamic AMOLED 2X',
      processor: 'Snapdragon 8 Gen 3',
      ram: '12GB',
      storage: '512GB',
      battery: '5000mAh'
    },
    images: [
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500',
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop'
    ],
    warranty: '1 Year Samsung Warranty',
    returnPolicy: '15 Days Return Policy',
    deliveryInfo: 'Free 2-day delivery'
  },
  {
    _id: 'flash-sony-wh1000xm5',
    name: 'Sony WH-1000XM5 Headphones',
    price: 399,
    discountPrice: 299,
    brand: 'Sony',
    category: 'Electronics',
    stock: 25,
    averageRating: 4.6,
    numReviews: 85,
    description: 'Industry-leading noise cancellation with exceptional sound quality.',
    features: ['Noise Cancelling', '30 Hour Battery', 'Touch Controls'],
    specifications: {
      battery: '30 hours',
      connectivity: 'Bluetooth 5.2',
      noiseCancellation: 'Industry-leading'
    },
    images: [
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500',
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop'
    ],
    warranty: '1 Year Sony Warranty',
    returnPolicy: '14 Days Return Policy',
    deliveryInfo: 'Free delivery'
  },
  {
    _id: 'flash-macbook-pro-16',
    name: 'Apple MacBook Pro 16 M3 Max',
    price: 3499,
    discountPrice: 2999,
    brand: 'Apple',
    category: 'Laptops',
    stock: 8,
    averageRating: 4.9,
    numReviews: 45,
    description: 'The most powerful MacBook with M3 Max chip, 48GB RAM, 1TB SSD.',
    features: ['M3 Max Chip', '48GB RAM', '1TB SSD', 'Liquid Retina XDR'],
    specifications: {
      processor: 'Apple M3 Max',
      ram: '48GB',
      storage: '1TB SSD',
      display: '16-inch Liquid Retina XDR'
    },
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop'
    ],
    warranty: '1 Year Apple Warranty',
    returnPolicy: '14 Days Return Policy',
    deliveryInfo: 'Free 2-day delivery'
  },
  {
    _id: 'flash-nike-jordan-1',
    name: 'Nike Air Jordan 1 Retro High OG',
    price: 179,
    discountPrice: 139,
    brand: 'Nike',
    category: 'Shoes',
    stock: 30,
    averageRating: 4.7,
    numReviews: 210,
    description: 'Iconic basketball shoes with premium leather and Air-Sole unit.',
    features: ['Premium Leather', 'Air-Sole Unit', 'Cupsole Construction'],
    specifications: {
      material: 'Leather',
      sole: 'Rubber',
      sizes: [7, 8, 9, 10, 11, 12]
    },
    images: [
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500',
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&h=500&fit=crop'
    ],
    warranty: '1 Year Nike Warranty',
    returnPolicy: '30 Days Return Policy',
    deliveryInfo: 'Free delivery'
  },
  {
    _id: 'flash-dyson-airwrap',
    name: 'Dyson Airwrap Styler Complete',
    price: 599,
    discountPrice: 499,
    brand: 'Dyson',
    category: 'Beauty',
    stock: 12,
    averageRating: 4.6,
    numReviews: 78,
    description: 'Revolutionary hair styling tool with air technology.',
    features: ['Air Technology', '6 Attachments', 'Heat Protection'],
    specifications: {
      attachments: '6',
      technology: 'Air Styling'
    },
    images: [
      'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500',
      'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500&h=500&fit=crop'
    ],
    warranty: '2 Year Dyson Warranty',
    returnPolicy: '30 Days Return Policy',
    deliveryInfo: 'Free delivery'
  },
  {
    _id: 'flash-samsung-watch-6',
    name: 'Samsung Galaxy Watch 6 Classic',
    price: 399,
    discountPrice: 299,
    brand: 'Samsung',
    category: 'Electronics',
    stock: 20,
    averageRating: 4.5,
    numReviews: 67,
    description: 'Premium smartwatch with rotating bezel and advanced health features.',
    features: ['Rotating Bezel', 'Health Features', 'Premium Design'],
    specifications: {
      display: 'Super AMOLED',
      colors: ['Black', 'Silver']
    },
    images: [
      'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500',
      'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop'
    ],
    warranty: '1 Year Samsung Warranty',
    returnPolicy: '14 Days Return Policy',
    deliveryInfo: 'Free delivery'
  },
  {
    _id: 'flash-ps5-digital',
    name: 'PlayStation 5 Digital Edition',
    price: 449,
    discountPrice: 399,
    brand: 'Sony',
    category: 'Gaming',
    stock: 15,
    averageRating: 4.8,
    numReviews: 234,
    description: 'Next-gen gaming console with ultra-fast SSD and 4K gaming.',
    features: ['Ultra-Fast SSD', '4K Gaming', 'Ray Tracing'],
    specifications: {
      storage: '825GB SSD',
      resolution: '4K',
      connectivity: 'WiFi 6, Bluetooth 5.0'
    },
    images: [
      'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=500',
      'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=500&h=500&fit=crop'
    ],
    warranty: '1 Year Sony Warranty',
    returnPolicy: '14 Days Return Policy',
    deliveryInfo: 'Free delivery'
  }
];

// ============ GET PRODUCT BY ID - FIXED ============
const getProductById = async (id) => {
  try {
    if (!id) {
      console.error('No product ID provided');
      return null;
    }

    if (id.startsWith('flash-')) {
      const flashProduct = flashSaleProducts.find((p) => p._id === id);
      if (flashProduct) {
        return flashProduct;
      }
      return null;
    }

    const response = await api.get(`/products/${id}`);
    if (response.data && response.data._id) {
      return response.data;
    }

    return null;
  } catch (error) {
    console.error('Error fetching product by ID:', error.message);

    if (id.startsWith('flash-')) {
      const flashProduct = flashSaleProducts.find((p) => p._id === id);
      if (flashProduct) {
        return flashProduct;
      }
    }

    return null;
  }
};

// ============ OTHER SERVICES ============
const getProducts = async (params = {}) => {
  try {
    const queryParams = new URLSearchParams(params).toString();
    const response = await api.get(`/products${queryParams ? `?${queryParams}` : ''}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error.message);
    return { products: [], total: 0, pages: 1, page: 1 };
  }
};

// ===== GET PRODUCTS BY CATEGORY =====
const getProductsByCategory = async (category, params = {}) => {
  try {
    console.log('🔍 API Call - Category:', category);
    const queryParams = new URLSearchParams(params).toString();
    const url = `/products/category/${encodeURIComponent(category)}${queryParams ? `?${queryParams}` : ''}`;
    console.log('📡 Request URL:', url);

    const response = await api.get(url);
    console.log('✅ Response:', response.data.products?.length || 0, 'products');
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching products by category:', error.message);
    return { products: [], total: 0, pages: 1, page: 1 };
  }
};

const getFeaturedProducts = async () => {
  try {
    const response = await api.get('/products/featured');
    return response.data || [];
  } catch (error) {
    console.error('Error fetching featured products:', error.message);
    return [];
  }
};

const getCategories = async () => {
  try {
    const response = await api.get('/products/categories');
    return response.data || [];
  } catch (error) {
    console.error('Error fetching categories:', error.message);
    return [];
  }
};

const getBrands = async () => {
  try {
    const response = await api.get('/products/brands');
    return response.data || [];
  } catch (error) {
    console.error('Error fetching brands:', error.message);
    return [];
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
    console.error('Error fetching reviews:', error.message);
    return { reviews: [], averageRating: 0, numReviews: 0 };
  }
};

const getRelatedProducts = async (productId) => {
  try {
    if (productId && productId.startsWith('flash-')) {
      return [];
    }
    const response = await api.get(`/products/${productId}/related`);
    return response.data || [];
  } catch (error) {
    console.error('Error fetching related products:', error.message);
    return [];
  }
};

// ============ EXPORTS ============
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