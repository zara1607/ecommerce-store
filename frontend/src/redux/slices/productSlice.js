import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import productService from '../../services/productService';

// ============ FETCH PRODUCT BY ID - FIXED ============
export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id, { rejectWithValue }) => {
    try {
      if (id && id.startsWith('flash-')) {
        return await productService.getProductById(id);
      }

      const product = await productService.getProductById(id);
      if (product && product._id) {
        return product;
      }

      return null;
    } catch (error) {
      console.error('Error fetching product:', error.message);
      return rejectWithValue(error.message);
    }
  }
);

// ============ OTHER THUNKS ============
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (params, { rejectWithValue }) => {
    try {
      const response = await productService.getProducts(params);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// ===== FETCH PRODUCTS BY CATEGORY =====
export const fetchProductsByCategory = createAsyncThunk(
  'products/fetchProductsByCategory',
  async ({ category, params = {} }, { rejectWithValue }) => {
    try {
      console.log('📱 Fetching products for category:', category);
      const response = await productService.getProductsByCategory(category, params);
      console.log('📦 Products found:', response.products?.length || 0);
      return response;
    } catch (error) {
      console.error('❌ Error fetching category products:', error);
      return rejectWithValue(error.message);
    }
  }
);

export const fetchFeaturedProducts = createAsyncThunk(
  'products/fetchFeaturedProducts',
  async (_, { rejectWithValue }) => {
    try {
      const products = await productService.getFeaturedProducts();
      return products;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const categories = await productService.getCategories();
      return categories;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchBrands = createAsyncThunk(
  'products/fetchBrands',
  async (_, { rejectWithValue }) => {
    try {
      const brands = await productService.getBrands();
      return brands;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addProductReview = createAsyncThunk(
  'products/addProductReview',
  async ({ productId, reviewData }, { rejectWithValue }) => {
    try {
      const response = await productService.addReview(productId, reviewData);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchRelatedProducts = createAsyncThunk(
  'products/fetchRelatedProducts',
  async (productId, { rejectWithValue }) => {
    try {
      if (productId && productId.startsWith('flash-')) {
        return [];
      }
      const products = await productService.getRelatedProducts(productId);
      return products;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// ============ INITIAL STATE ============
const initialState = {
  products: [],
  featuredProducts: [],
  categories: [],
  brands: [],
  currentProduct: null,
  relatedProducts: [],
  isLoading: false,
  isError: false,
  message: '',
  page: 1,
  pages: 1,
  total: 0,
};

// ============ SLICE ============
const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
      state.relatedProducts = [];
    },
    clearProducts: (state) => {
      state.products = [];
      state.page = 1;
      state.pages = 1;
      state.total = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Products
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload?.products || [];
        state.page = action.payload?.page || 1;
        state.pages = action.payload?.pages || 1;
        state.total = action.payload?.total || 0;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })

      // Fetch Product By ID
      .addCase(fetchProductById.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.currentProduct = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentProduct = action.payload;
        state.isError = false;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        state.currentProduct = null;
      })

      // Fetch Products By Category
      .addCase(fetchProductsByCategory.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload?.products || [];
        state.page = action.payload?.page || 1;
        state.pages = action.payload?.pages || 1;
        state.total = action.payload?.total || 0;
      })
      .addCase(fetchProductsByCategory.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })

      // Fetch Featured Products
      .addCase(fetchFeaturedProducts.fulfilled, (state, action) => {
        state.featuredProducts = action.payload || [];
      })

      // Fetch Categories
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload || [];
      })

      // Fetch Brands
      .addCase(fetchBrands.fulfilled, (state, action) => {
        state.brands = action.payload || [];
      })

      // Fetch Related Products
      .addCase(fetchRelatedProducts.fulfilled, (state, action) => {
        state.relatedProducts = action.payload || [];
      })

      // Add Review
      .addCase(addProductReview.fulfilled, (state, action) => {
        if (state.currentProduct && !state.currentProduct._id?.startsWith('flash-')) {
          const review = action.payload?.review;
          if (review) {
            if (!state.currentProduct.reviews) {
              state.currentProduct.reviews = [];
            }
            state.currentProduct.reviews.push(review);
            const total = state.currentProduct.reviews.reduce((sum, r) => sum + r.rating, 0);
            state.currentProduct.averageRating = total / state.currentProduct.reviews.length;
            state.currentProduct.numReviews = state.currentProduct.reviews.length;
          }
        }
      });
  },
});

export const { clearCurrentProduct, clearProducts } = productSlice.actions;
export default productSlice.reducer;