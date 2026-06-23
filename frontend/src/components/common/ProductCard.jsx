import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiShoppingCart, FiHeart, FiEye, FiStar } from 'react-icons/fi';
import { addToCart } from '../../redux/slices/cartSlice';
import { formatPrice, calculateDiscount, getStockStatus, getPlaceholderImage } from '../../utils/helpers';
import QuickViewModal from './QuickViewModal';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [showQuickView, setShowQuickView] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  const discount = calculateDiscount(product.price, product.discountPrice);
  const stockStatus = getStockStatus(product.stock);
  const displayPrice = product.discountPrice || product.price;
  
  // Get image source with fallback
  const getImageSrc = () => {
    if (imageError || !product.images || !product.images[0]) {
      return getPlaceholderImage(product.category);
    }
    return product.images[0];
  };

  const handleAddToCart = () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }
    
    dispatch(addToCart({
      product: product._id,
      name: product.name,
      image: product.images?.[0] || getPlaceholderImage(product.category),
      price: displayPrice,
      quantity: 1,
      stock: product.stock
    }));
    toast.success('Added to cart!');
  };

  const handleWishlist = () => {
    if (!user) {
      toast.error('Please login to add to wishlist');
      return;
    }
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <>
      <div className="card group relative overflow-hidden bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
        {/* Badges */}
        {discount > 0 && (
          <div className="absolute top-2 left-2 z-10">
            <div className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold animate-pulse">
              -{discount}%
            </div>
          </div>
        )}
        
        {product.stock <= 5 && product.stock > 0 && (
          <div className="absolute top-2 right-2 z-10">
            <div className="bg-orange-500 text-white px-2 py-1 rounded-md text-xs font-bold">
              Only {product.stock} left
            </div>
          </div>
        )}
        
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/50 z-10 flex items-center justify-center">
            <span className="bg-red-500 text-white px-4 py-2 rounded-full font-bold">Out of Stock</span>
          </div>
        )}
        
        {/* Image */}
        <Link to={`/product/${product._id}`}>
          <div className="relative overflow-hidden h-56 bg-gray-200 dark:bg-gray-700">
            <img
              src={getImageSrc()}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              onError={() => setImageError(true)}
              loading="lazy"
              decoding="async"
            />
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
              <button
                onClick={(e) => { e.preventDefault(); handleAddToCart(); }}
                disabled={product.stock === 0}
                className="bg-white text-gray-900 p-2 rounded-full hover:bg-primary-600 hover:text-white transition-all duration-300 transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                <FiShoppingCart size={18} />
              </button>
              <button
                onClick={(e) => { e.preventDefault(); handleWishlist(); }}
                className="bg-white text-gray-900 p-2 rounded-full hover:bg-primary-600 hover:text-white transition-all duration-300 transform hover:scale-110 shadow-lg"
              >
                <FiHeart size={18} className={isWishlisted ? 'fill-red-500 text-red-500' : ''} />
              </button>
              <button
                onClick={(e) => { e.preventDefault(); setShowQuickView(true); }}
                className="bg-white text-gray-900 p-2 rounded-full hover:bg-primary-600 hover:text-white transition-all duration-300 transform hover:scale-110 shadow-lg"
              >
                <FiEye size={18} />
              </button>
            </div>
          </div>
        </Link>
        
        {/* Content */}
        <div className="p-4">
          <Link to={`/product/${product._id}`}>
            <h3 className="font-semibold text-lg mb-1 hover:text-primary-600 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          
          <div className="flex items-center gap-1 mb-2">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <FiStar key={i} size={14} className={i < (product.averageRating || 0) ? 'fill-current' : ''} />
              ))}
            </div>
            <span className="text-xs text-gray-500">({product.numReviews || 0})</span>
          </div>
          
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-2 truncate">{product.brand}</p>
          
          <div className="flex items-center gap-2 mb-2">
            {product.discountPrice ? (
              <>
                <span className="text-2xl font-bold text-primary-600">
                  {formatPrice(product.discountPrice)}
                </span>
                <span className="text-gray-500 line-through text-sm">
                  {formatPrice(product.price)}
                </span>
              </>
            ) : (
              <span className="text-2xl font-bold text-primary-600">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
          
          <p className={`text-xs mb-3 ${stockStatus.color}`}>{stockStatus.text}</p>
          
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
          >
            <FiShoppingCart size={16} />
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
      
      {showQuickView && (
        <QuickViewModal product={product} onClose={() => setShowQuickView(false)} />
      )}
    </>
  );
};

export default ProductCard;