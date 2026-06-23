import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FiX, FiShoppingCart, FiHeart, FiMinus, FiPlus, FiStar, FiShare2 } from 'react-icons/fi';
import { addToCart } from '../../redux/slices/cartSlice';
import { formatPrice, calculateDiscount, getStockStatus, getPlaceholderImage } from '../../utils/helpers';
import toast from 'react-hot-toast';

const QuickViewModal = ({ product, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [imageError, setImageError] = useState(false);
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  if (!product) return null;

  const discount = calculateDiscount(product.price, product.discountPrice);
  const displayPrice = product.discountPrice || product.price;
  const stockStatus = getStockStatus(product.stock);

  const getImageSrc = (img) => {
    if (imageError || !img) {
      return getPlaceholderImage(product.category);
    }
    return img;
  };

  const handleAddToCart = () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }
    
    dispatch(addToCart({
      product: product._id,
      name: product.name,
      image: product.images[0] || getPlaceholderImage(product.category),
      price: displayPrice,
      quantity: quantity,
      stock: product.stock
    }));
    toast.success(`Added ${quantity} item(s) to cart!`);
    onClose();
  };

  const handleBuyNow = () => {
    handleAddToCart();
    onClose();
    window.location.href = '/cart';
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scaleIn">
        <div className="sticky top-0 bg-white dark:bg-gray-800 p-4 border-b flex justify-between items-center rounded-t-2xl">
          <h2 className="text-2xl font-bold">Quick View</h2>
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
              <FiX size={24} />
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Images */}
            <div>
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden mb-4">
                <img
                  src={getImageSrc(product.images[activeImage] || product.images[0])}
                  alt={product.name}
                  className="w-full h-80 object-contain"
                  onError={() => setImageError(true)}
                />
              </div>
              {product.images && product.images.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${
                        activeImage === idx ? 'border-primary-600' : 'border-transparent'
                      }`}
                    >
                      <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" onError={() => setImageError(true)} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              {discount > 0 && (
                <div className="inline-block bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold mb-3">
                  -{discount}% OFF
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-2">{product.brand}</p>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className={i < (product.averageRating || 0) ? 'fill-current' : ''} />
                  ))}
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  ({product.numReviews || 0} reviews)
                </span>
              </div>
              
              <div className="mb-4">
                {product.discountPrice ? (
                  <>
                    <span className="text-3xl font-bold text-primary-600">{formatPrice(product.discountPrice)}</span>
                    <span className="text-lg text-gray-500 line-through ml-2">{formatPrice(product.price)}</span>
                  </>
                ) : (
                  <span className="text-3xl font-bold text-primary-600">{formatPrice(product.price)}</span>
                )}
              </div>
              
              <div className={`mb-4 p-3 rounded-lg ${
                stockStatus.color.includes('green') ? 'bg-green-50 dark:bg-green-900/20' : 
                stockStatus.color.includes('orange') ? 'bg-orange-50 dark:bg-orange-900/20' : 
                'bg-red-50 dark:bg-red-900/20'
              }`}>
                <p className={stockStatus.color}>{stockStatus.text}</p>
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 mb-6 line-clamp-3">
                {product.description}
              </p>
              
              <div className="flex items-center gap-4 mb-6">
                <span className="font-semibold">Quantity:</span>
                <div className="flex items-center border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
                  >
                    <FiMinus />
                  </button>
                  <span className="w-12 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
                  >
                    <FiPlus />
                  </button>
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {product.stock} available
                </span>
              </div>
              
              <div className="flex gap-4 mb-6">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="flex-1 btn-primary py-3 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <FiShoppingCart size={20} />
                  Add to Cart
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 disabled:opacity-50"
                >
                  Buy Now
                </button>
              </div>
              
              <div className="border-t pt-4 space-y-2">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-semibold">Category:</span> {product.category}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-semibold">Brand:</span> {product.brand}
                </p>
                {product.warranty && (
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    <span className="font-semibold">Warranty:</span> {product.warranty}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;