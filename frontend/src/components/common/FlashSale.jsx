import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiZap } from 'react-icons/fi';
import CountdownTimer from './CountdownTimer';
import ProductCard from './ProductCard';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../redux/slices/productSlice';

const FlashSale = () => {
  const dispatch = useDispatch();
  const { products, isLoading } = useSelector((state) => state.products);
  const [flashProducts, setFlashProducts] = useState([]);
  
  const endDate = new Date().getTime() + 24 * 60 * 60 * 1000;

  useEffect(() => {
    if (products.length === 0 && !isLoading) {
      dispatch(fetchProducts({ limit: 20 }));
    }
  }, [dispatch, products.length, isLoading]);

  useEffect(() => {
    if (products.length > 0) {
      const discounted = products.filter(p => p.discountPrice && p.discountPrice < p.price);
      setFlashProducts(discounted.slice(0, 4));
    }
  }, [products]);

  // Don't show if no products
  if (flashProducts.length === 0 && products.length === 0) {
    return null;
  }

  // Use regular products if no flash sale items
  const displayProducts = flashProducts.length > 0 ? flashProducts : products.slice(0, 4);

  return (
    <section className="py-16 bg-gradient-to-r from-red-50 to-orange-50 dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-red-500 p-3 rounded-full animate-pulse">
              <FiZap className="text-white text-2xl" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-red-600">Flash Sale</h2>
              <p className="text-gray-600 dark:text-gray-400">Limited time offers</p>
            </div>
          </div>
          <CountdownTimer targetDate={endDate} />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProducts.map((product) => (
            <div key={product._id} className="relative">
              {flashProducts.length > 0 && (
                <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold z-10 animate-pulse">
                  FLASH SALE
                </div>
              )}
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <Link to="/products" className="btn-primary inline-flex items-center gap-2">
            View All Products →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FlashSale;