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
  
  const discount = calculateDiscount(product.price, product.discountPrice);
  const stockStatus = getStockStatus(product.stock);
  const displayPrice = product.discountPrice || product.price;

  // Get product images
  const getProductImages = () => {
    if (product.images && product.images.length > 0) {
      return product.images;
    }
    return [getPlaceholderImage(product.category)];
  };

  const images = getProductImages();

  const handleAddToCart = () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }
    
    dispatch(addToCart({
      product: product._id,
      name: product.name,
      image: images[0] || getPlaceholderImage(product.category),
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
      <div className="card group relative overflow-hidden bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
        {/* Badges */}
        <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
          {discount > 0 && (
            <div className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold animate-pulse">
              -{discount}%
            </div>
          )}
          {product.isFeatured && (
            <div className="bg-blue-500 text-white px-2 py-1 rounded-md text-xs font-bold">
              Featured
            </div>
          )}
        </div>
        
        {/* Wishlist Button */}
        <button
          onClick={(e) => { e.preventDefault(); handleWishlist(); }}
          className="absolute top-2 right-2 z-10 p-2 bg-white/90 dark:bg-gray-800/90 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110"
        >
          <FiHeart className={`${isWishlisted ? 'fill-red-500 text-red-500' : ''} transition-colors`} size={18} />
        </button>
        
        {/* Image */}
        <Link to={`/product/${product._id}`}>
          <div className="relative overflow-hidden h-56 bg-gray-100 dark:bg-gray-800">
            <img
              src={images[0] || getPlaceholderImage(product.category)}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
              onError={(e) => {
                e.target.src = getPlaceholderImage(product.category);
              }}
            />
            
            {/* Stock Overlay */}
            {product.stock === 0 && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="bg-red-500 text-white px-4 py-2 rounded-full font-bold">Out of Stock</span>
              </div>
            )}
            
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
              <button
                onClick={(e) => { e.preventDefault(); handleAddToCart(); }}
                disabled={product.stock === 0}
                className="bg-white text-gray-900 p-2.5 rounded-full hover:bg-primary-600 hover:text-white transition-all duration-300 transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                <FiShoppingCart size={18} />
              </button>
              <button
                onClick={(e) => { e.preventDefault(); setShowQuickView(true); }}
                className="bg-white text-gray-900 p-2.5 rounded-full hover:bg-primary-600 hover:text-white transition-all duration-300 transform hover:scale-110 shadow-lg"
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
          
          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <FiStar key={i} size={14} className={i < (product.averageRating || product.rating || 0) ? 'fill-current' : ''} />
              ))}
            </div>
            <span className="text-xs text-gray-500">({product.numReviews || product.reviews || 0})</span>
          </div>
          
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-2 truncate">{product.brand}</p>
          
          {/* Price */}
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
        <QuickViewModal 
          product={{
            ...product,
            images: images,
            averageRating: product.averageRating || product.rating || 0,
            numReviews: product.numReviews || product.reviews || 0
          }} 
          onClose={() => setShowQuickView(false)} 
        />
      )}
    </>
  );
};

export default ProductCard;