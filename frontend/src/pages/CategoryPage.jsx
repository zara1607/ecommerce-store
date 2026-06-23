import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiArrowLeft, FiGrid, FiList } from 'react-icons/fi';
import { fetchProductsByCategory, clearProducts } from '../redux/slices/productSlice';
import ProductCard from '../components/common/ProductCard';
import Loader from '../components/common/Loader';
import Breadcrumbs from '../components/common/Breadcrumbs';

const CategoryPage = () => {
  const { category } = useParams();
  const dispatch = useDispatch();
  const { products, isLoading, total, page, pages } = useSelector((state) => state.products);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('-createdAt');

  // Get category display name
  const getCategoryDisplay = (cat) => {
    if (!cat) return '';
    return cat.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  useEffect(() => {
    // Fetch products for this category
    dispatch(fetchProductsByCategory({ 
      category, 
      params: { sort: sortBy, limit: 12 } 
    }));
    window.scrollTo(0, 0);
    
    return () => {
      // Don't clear products on unmount to avoid flash
      // dispatch(clearProducts());
    };
  }, [dispatch, category, sortBy]);

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const handlePageChange = (newPage) => {
    dispatch(fetchProductsByCategory({ 
      category, 
      params: { page: newPage, sort: sortBy, limit: 12 } 
    }));
    window.scrollTo(0, 0);
  };

  // Show loading state
  if (isLoading && products.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs />
        <div className="flex flex-col justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading {getCategoryDisplay(category)} products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumbs />
      
      {/* Category Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2 gradient-text">
          {getCategoryDisplay(category)}
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          {total} products found in this category
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div className="flex items-center gap-4">
          <Link to="/products" className="btn-secondary flex items-center gap-2 text-sm">
            <FiArrowLeft /> Back to All Products
          </Link>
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

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold mb-2">No products found</h3>
          <p className="text-gray-600 dark:text-gray-400">No products available in this category</p>
          <Link to="/products" className="btn-primary mt-4 inline-block">
            Browse All Products
          </Link>
        </div>
      ) : (
        <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'} gap-6`}>
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}

      {/* Pagination */}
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
  );
};

export default CategoryPage;