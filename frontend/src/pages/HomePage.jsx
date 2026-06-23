import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import HeroCarousel from '../components/common/HeroCarousel';
import FlashSale from '../components/common/FlashSale';
import Newsletter from '../components/common/Newsletter';
import ProductCard from '../components/common/ProductCard';
import { fetchProducts, fetchCategories, fetchFeaturedProducts } from '../redux/slices/productSlice';

const HomePage = () => {
  const dispatch = useDispatch();
  const { products, featuredProducts, isLoading, isError } = useSelector((state) => state.products);
  const [featured, setFeatured] = useState([]);
  const [trending, setTrending] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);

  useEffect(() => {
    // Fetch data with timeout
    const timeoutId = setTimeout(() => {
      dispatch(fetchProducts({ limit: 12 }));
      dispatch(fetchCategories());
      dispatch(fetchFeaturedProducts());
    }, 100);
    
    return () => clearTimeout(timeoutId);
  }, [dispatch]);

  useEffect(() => {
    if (featuredProducts && featuredProducts.length > 0) {
      setFeatured(featuredProducts.slice(0, 4));
    }
    
    if (products && products.length > 0) {
      const trendingProducts = [...products].sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
      setTrending(trendingProducts.slice(0, 4));
      setBestSellers(products.slice(0, 4));
    }
  }, [products, featuredProducts]);

  // Force loading to stop after 5 seconds even if still loading
  useEffect(() => {
    const timer = setTimeout(() => {
      if (isLoading) {
        // If still loading after 5 seconds, dispatch again
        dispatch(fetchProducts({ limit: 12 }));
        dispatch(fetchFeaturedProducts());
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [isLoading, dispatch]);

  const SectionHeader = ({ title, subtitle }) => (
    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
        {title}
      </h2>
      <p className="text-gray-600 dark:text-gray-400 text-lg">{subtitle}</p>
    </div>
  );

  // Show loading state with timeout
  if (isLoading && products.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mb-4"></div>
        <p className="text-gray-600 dark:text-gray-400">Loading amazing products...</p>
        <p className="text-sm text-gray-400 mt-2">This may take a moment</p>
      </div>
    );
  }

  // Show products even if there's an error (using mock data)
  const displayProducts = products.length > 0 ? products : [];

  return (
    <div>
      <HeroCarousel />
      <FlashSale />
      
      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <SectionHeader title="Featured Products" subtitle="Hand-picked just for you" />
          {featured.length === 0 && displayProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No products available. Please check your backend connection.</p>
              <button 
                onClick={() => {
                  dispatch(fetchProducts({ limit: 12 }));
                  dispatch(fetchFeaturedProducts());
                }} 
                className="btn-primary mt-4"
              >
                Retry Loading
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(featured.length > 0 ? featured : displayProducts.slice(0, 4)).map((product, idx) => (
                <div key={product._id || idx}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <SectionHeader title="Trending Now" subtitle="Most popular items this week" />
          {trending.length === 0 && displayProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No trending products available</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(trending.length > 0 ? trending : displayProducts.slice(4, 8)).map((product, idx) => (
                <div key={product._id || idx}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <SectionHeader title="Best Sellers" subtitle="Customer favorites" />
          {bestSellers.length === 0 && displayProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No best sellers available</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(bestSellers.length > 0 ? bestSellers : displayProducts.slice(8, 12)).map((product, idx) => (
                <div key={product._id || idx}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Newsletter />
    </div>
  );
};

export default HomePage;