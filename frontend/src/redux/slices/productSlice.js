import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import productService from '../../services/productService';

// Initial mock data for immediate display
const initialMockProducts = [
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
    images: ['https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop'],
    isFeatured: true,
    averageRating: 4.8,
    numReviews: 120,
    features: ['A17 Pro Chip', '48MP Main Camera', 'Titanium Design']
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
    images: ['https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop'],
    isFeatured: true,
    averageRating: 4.7,
    numReviews: 98,
    features: ['200MP Camera', 'S Pen Included', 'Galaxy AI']
  },
  {
    _id: '3',
    name: 'MacBook Pro 16-inch M3 Max',
    slug: 'macbook-pro-16-m3-max',
    description: 'The most powerful MacBook Pro with M3 Max chip, 48GB RAM, and 1TB SSD.',
    price: 3499,
    discountPrice: 3299,
    category: 'Laptops',
    brand: 'Apple',
    stock: 25,
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop'],
    isFeatured: true,
    averageRating: 4.9,
    numReviews: 45,
    features: ['M3 Max Chip', '48GB RAM', '1TB SSD']
  },
  {
    _id: '4',
    name: 'Sony WH-1000XM5 Headphones',
    slug: 'sony-wh-1000xm5',
    description: 'Industry-leading noise cancellation, 30-hour battery life, and exceptional sound quality.',
    price: 399,
    discountPrice: 349,
    category: 'Electronics',
    brand: 'Sony',
    stock: 100,
    images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop'],
    isFeatured: true,
    averageRating: 4.6,
    numReviews: 85,
    features: ['Noise Cancelling', '30 Hour Battery', 'Touch Controls']
  }
];

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (params, { fulfillWithValue }) => {
    try {
      const response = await productService.getProducts(params);
      return fulfillWithValue(response);
    } catch (error) {
      console.warn('⚠️ Using mock products');
      return fulfillWithValue({
        products: initialMockProducts,
        total: initialMockProducts.length,
        pages: 1,
        page: 1
      });
    }
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id, { fulfillWithValue }) => {
    try {
      const product = await productService.getProductById(id);
      return fulfillWithValue(product || initialMockProducts[0]);
    } catch (error) {
      console.warn('⚠️ Using mock product');
      const mockProduct = initialMockProducts.find(p => p._id === id) || initialMockProducts[0];
      return fulfillWithValue(mockProduct);
    }
  }
);

export const fetchProductsByCategory = createAsyncThunk(
  'products/fetchProductsByCategory',
  async ({ category, params = {} }, { fulfillWithValue }) => {
    try {
      const response = await productService.getProductsByCategory(category, params);
      return fulfillWithValue(response);
    } catch (error) {
      console.warn('⚠️ Using mock category products');
      const filtered = initialMockProducts.filter(p => p.category.toLowerCase() === category.toLowerCase());
      return fulfillWithValue({
        products: filtered,
        total: filtered.length,
        pages: 1,
        page: 1,
        category
      });
    }
  }
);

export const fetchFeaturedProducts = createAsyncThunk(
  'products/fetchFeaturedProducts',
  async (_, { fulfillWithValue }) => {
    try {
      const products = await productService.getFeaturedProducts();
      return fulfillWithValue(products || initialMockProducts.filter(p => p.isFeatured));
    } catch (error) {
      console.warn('⚠️ Using mock featured products');
      return fulfillWithValue(initialMockProducts.filter(p => p.isFeatured));
    }
  }
);

export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async (_, { fulfillWithValue }) => {
    try {
      const categories = await productService.getCategories();
      return fulfillWithValue(categories || ['Smartphones', 'Laptops', 'Electronics', 'Fashion', 'Shoes', 'Watches', 'Books', 'Home & Kitchen', 'Gaming', 'Beauty', 'Sports', 'Accessories']);
    } catch (error) {
      console.warn('⚠️ Using mock categories');
      return fulfillWithValue(['Smartphones', 'Laptops', 'Electronics', 'Fashion', 'Shoes', 'Watches', 'Books', 'Home & Kitchen', 'Gaming', 'Beauty', 'Sports', 'Accessories']);
    }
  }
);

export const fetchBrands = createAsyncThunk(
  'products/fetchBrands',
  async (_, { fulfillWithValue }) => {
    try {
      const brands = await productService.getBrands();
      return fulfillWithValue(brands || []);
    } catch (error) {
      return fulfillWithValue([]);
    }
  }
);

export const addProductReview = createAsyncThunk(
  'products/addProductReview',
  async ({ productId, reviewData }, { rejectWithValue }) => {
    try {
      return await productService.addReview(productId, reviewData);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchRelatedProducts = createAsyncThunk(
  'products/fetchRelatedProducts',
  async (productId, { fulfillWithValue }) => {
    try {
      const products = await productService.getRelatedProducts(productId);
      return fulfillWithValue(products || []);
    } catch (error) {
      console.warn('⚠️ Using mock related products');
      return fulfillWithValue(initialMockProducts.filter(p => p._id !== productId).slice(0, 4));
    }
  }
);

const initialState = {
  products: initialMockProducts,
  featuredProducts: initialMockProducts.filter(p => p.isFeatured),
  categories: ['Smartphones', 'Laptops', 'Electronics', 'Fashion', 'Shoes', 'Watches', 'Books', 'Home & Kitchen', 'Gaming', 'Beauty', 'Sports', 'Accessories'],
  brands: [],
  currentProduct: initialMockProducts[0],
  relatedProducts: [],
  isLoading: false,
  isError: false,
  message: '',
  page: 1,
  pages: 1,
  total: initialMockProducts.length,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
    clearProducts: (state) => {
      state.products = [];
      state.page = 1;
      state.pages = 1;
      state.total = 0;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload) {
          state.products = action.payload.products || initialMockProducts;
          state.page = action.payload.page || 1;
          state.pages = action.payload.pages || 1;
          state.total = action.payload.total || initialMockProducts.length;
        }
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.isLoading = false;
        state.products = initialMockProducts;
        state.total = initialMockProducts.length;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentProduct = action.payload || initialMockProducts[0];
      })
      .addCase(fetchProductById.rejected, (state) => {
        state.isLoading = false;
        state.currentProduct = initialMockProducts[0];
      })
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload) {
          state.products = action.payload.products || [];
          state.page = action.payload.page || 1;
          state.pages = action.payload.pages || 1;
          state.total = action.payload.total || 0;
        }
      })
      .addCase(fetchProductsByCategory.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(fetchFeaturedProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.featuredProducts = action.payload || initialMockProducts.filter(p => p.isFeatured);
      })
      .addCase(fetchFeaturedProducts.rejected, (state) => {
        state.isLoading = false;
        state.featuredProducts = initialMockProducts.filter(p => p.isFeatured);
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload || ['Smartphones', 'Laptops', 'Electronics', 'Fashion', 'Shoes', 'Watches', 'Books', 'Home & Kitchen', 'Gaming', 'Beauty', 'Sports', 'Accessories'];
      })
      .addCase(fetchRelatedProducts.fulfilled, (state, action) => {
        state.relatedProducts = action.payload || [];
      });
  },
});

export const { clearCurrentProduct, clearProducts } = productSlice.actions;
export default productSlice.reducer;