import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiArrowLeft, FiGrid, FiList } from 'react-icons/fi';
import { fetchProductsByCategory, fetchProducts, clearProducts } from '../redux/slices/productSlice';
import ProductCard from '../components/common/ProductCard';
import Breadcrumbs from '../components/common/Breadcrumbs';

const CategoryPage = () => {
  const { category } = useParams();
  const dispatch = useDispatch();
  const { products, isLoading, total, page, pages } = useSelector((state) => state.products);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('-createdAt');

  // Map URL slug to database category name
  const getCategoryForApi = (slug) => {
    if (!slug) return '';
    const categoryMap = {
      'electronics': 'Electronics',
      'smartphones': 'Smartphones',
      'laptops': 'Laptops',
      'fashion': 'Fashion',
      'shoes': 'Shoes',
      'watches': 'Watches',
      'books': 'Books',
      'home-&-kitchen': 'Home & Kitchen',
      'home-kitchen': 'Home & Kitchen',
      'gaming': 'Gaming',
      'beauty': 'Beauty',
      'sports': 'Sports',
      'accessories': 'Accessories'
    };
    return categoryMap[slug.toLowerCase()] || slug;
  };

  const getCategoryDisplay = (slug) => {
    if (!slug) return '';
    const displayMap = {
      'electronics': 'Electronics',
      'smartphones': 'Smartphones',
      'laptops': 'Laptops',
      'fashion': 'Fashion',
      'shoes': 'Shoes',
      'watches': 'Watches',
      'books': 'Books',
      'home-&-kitchen': 'Home & Kitchen',
      'home-kitchen': 'Home & Kitchen',
      'gaming': 'Gaming',
      'beauty': 'Beauty',
      'sports': 'Sports',
      'accessories': 'Accessories'
    };
    return displayMap[slug.toLowerCase()] || slug;
  };

  // Check if this is the aggregated Electronics category
  const isAggregatedCategory = (slug) => {
    return slug?.toLowerCase() === 'electronics';
  };

  useEffect(() => {
    if (category) {
      const categoryName = getCategoryForApi(category);
      console.log('🔍 Fetching category:', categoryName);
      
      // For Electronics, fetch all products and filter
      if (isAggregatedCategory(category)) {
        dispatch(fetchProducts({ 
          limit: 50,
          sort: sortBy
        }));
      } else {
        // Regular category fetch
        dispatch(fetchProductsByCategory({ 
          category: categoryName, 
          params: { sort: sortBy, limit: 12 } 
        }));
      }
    }
    window.scrollTo(0, 0);
  }, [dispatch, category, sortBy]);

  // For Electronics, filter products to show only Smartphones, Laptops, Gaming
  const getDisplayProducts = () => {
    if (!isAggregatedCategory(category)) {
      return products;
    }
    const electronicsCategories = ['Smartphones', 'Laptops', 'Gaming'];
    return products.filter(p => electronicsCategories.includes(p.category));
  };

  const displayProducts = getDisplayProducts();
  const displayTotal = displayProducts.length;

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const handlePageChange = (newPage) => {
    const categoryName = getCategoryForApi(category);
    if (isAggregatedCategory(category)) {
      dispatch(fetchProducts({ 
        limit: 50,
        sort: sortBy,
        page: newPage
      }));
    } else {
      dispatch(fetchProductsByCategory({ 
        category: categoryName, 
        params: { page: newPage, sort: sortBy, limit: 12 } 
      }));
    }
    window.scrollTo(0, 0);
  };

  if (isLoading && products.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading products...</p>
        </div>
      </div>
    );
  }

  const displayName = getCategoryDisplay(category);

  return (
    <div>
      <div className="relative h-48 md:h-64 overflow-hidden bg-gradient-to-r from-primary-600 to-purple-600">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-4">
            <Breadcrumbs />
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">{displayName}</h1>
            <p className="text-white/90 text-lg">{displayTotal} products available</p>
            {isAggregatedCategory(category) && (
              <p className="text-white/70 text-sm mt-1">Includes Smartphones, Laptops & Gaming</p>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-4">
            <Link to="/products" className="btn-secondary flex items-center gap-2 text-sm">
              <FiArrowLeft /> Back to All Products
            </Link>
            {isAggregatedCategory(category) && (
              <div className="flex gap-2">
                <Link to="/category/smartphones" className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                  Smartphones
                </Link>
                <Link to="/category/laptops" className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                  Laptops
                </Link>
                <Link to="/category/gaming" className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                  Gaming
                </Link>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-4">
            <select
              value={sortBy}
              onChange={handleSortChange}
              className="input-field w-40"
            >
              <option value="-createdAt">Newest First</option>
              <option value="price">Price: Low to High</option>
              <option value="-price">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
              <option value="-name">Name: Z to A</option>
            </select>
            
            <div className="flex border rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
              >
                <FiGrid />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
              >
                <FiList />
              </button>
            </div>
          </div>
        </div>

        {displayProducts.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📱</div>
            <h3 className="text-xl font-semibold mb-2">No products found</h3>
            <p className="text-gray-600 dark:text-gray-400">No products available in {displayName} category</p>
            <p className="text-sm text-gray-500 mt-2">Try checking other categories or browse all products</p>
            <div className="flex gap-4 justify-center mt-6">
              <Link to="/products" className="btn-primary inline-block">
                Browse All Products
              </Link>
              <Link to="/" className="btn-secondary inline-block">
                Go Home
              </Link>
            </div>
          </div>
        ) : (
          <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'} gap-6`}>
            {displayProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        {pages > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className="p-2 rounded-lg border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              Previous
            </button>
            <div className="flex gap-2">
              {[...Array(Math.min(pages, 5))].map((_, i) => {
                const pageNum = i + 1;
                return (
                  <button
                    key={i}
                    onClick={() => handlePageChange(pageNum)}
                    className={`w-10 h-10 rounded-lg ${
                      page === pageNum 
                        ? 'bg-primary-600 text-white' 
                        : 'border hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === pages}
              className="p-2 rounded-lg border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;