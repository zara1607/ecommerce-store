import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { 
  FiShoppingCart, FiHeart, FiShare2, FiMinus, FiPlus, 
  FiStar, FiTruck, FiShield, FiRefreshCw, FiCheck, 
  FiClock, FiUsers, FiEye, FiThumbsUp, FiMaximize
} from 'react-icons/fi';
import { fetchProductById, fetchRelatedProducts, clearCurrentProduct } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import { formatPrice, calculateDiscount, getStockStatus, getPlaceholderImage } from '../utils/helpers';
import ProductGallery from '../components/common/ProductGallery';
import FullscreenGallery from '../components/common/FullscreenGallery';
import ProductCard from '../components/common/ProductCard';
import ReviewSystem from '../components/common/ReviewSystem';
import RecentlyViewed from '../components/common/RecentlyViewed';
import Loader from '../components/common/Loader';
import toast from 'react-hot-toast';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentProduct: product, relatedProducts, isLoading } = useSelector((state) => state.products);
  const { user } = useSelector((state) => state.auth);
  
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showFullscreen, setShowFullscreen] = useState(false);

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
      dispatch(fetchRelatedProducts(id));
      window.scrollTo(0, 0);
    }
    
    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [dispatch, id]);

  useEffect(() => {
    if (product && product._id) {
      const recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
      const filtered = recentlyViewed.filter(p => p._id !== product._id);
      filtered.unshift(product);
      localStorage.setItem('recentlyViewed', JSON.stringify(filtered.slice(0, 8)));
    }
  }, [product]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Loader />
      </div>
    );
  }

  if (!product || !product._id) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          The product you're looking for doesn't exist or has been removed.
        </p>
        <button onClick={() => navigate('/products')} className="btn-primary">
          Browse Products
        </button>
      </div>
    );
  }

  const discount = calculateDiscount(product.price, product.discountPrice);
  const displayPrice = product.discountPrice || product.price;
  const stockStatus = getStockStatus(product.stock);

  // Ensure product has at least 3 images
  const getProductImages = () => {
    if (product.images && product.images.length > 0) {
      const validImages = product.images.filter(img => 
        img && !img.includes('placeholder') && !img.includes('via.placeholder')
      );
      // Ensure we have at least 3 images
      while (validImages.length < 3) {
        validImages.push(validImages[0] || getPlaceholderImage(product.category));
      }
      return validImages.slice(0, 3);
    }
    return [
      getPlaceholderImage(product.category),
      getPlaceholderImage(product.category),
      getPlaceholderImage(product.category)
    ];
  };

  const productImages = getProductImages();

  const handleQuantityChange = (type) => {
    if (type === 'increase' && quantity < product.stock) {
      setQuantity(quantity + 1);
    } else if (type === 'decrease' && quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }

    dispatch(addToCart({
      product: product._id,
      name: product.name,
      image: productImages[0] || getPlaceholderImage(product.category),
      price: displayPrice,
      quantity: quantity,
      stock: product.stock
    }));
    toast.success(`Added ${quantity} item(s) to cart!`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setTimeout(() => navigate('/cart'), 500);
  };

  const handleWishlist = () => {
    if (!user) {
      toast.error('Please login to add to wishlist');
      navigate('/login');
      return;
    }
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out ${product.name}`,
        url: `${window.location.origin}/product/${product._id}`
      });
    } else {
      navigator.clipboard.writeText(`${window.location.origin}/product/${product._id}`);
      toast.success('Link copied to clipboard!');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="mb-6 text-sm text-gray-600 dark:text-gray-400">
        <span className="cursor-pointer hover:text-primary-600" onClick={() => navigate('/')}>Home</span>
        <span className="mx-2">/</span>
        <span className="cursor-pointer hover:text-primary-600" onClick={() => navigate('/products')}>Products</span>
        <span className="mx-2">/</span>
        <span className="text-gray-900 dark:text-white">{product.name}</span>
      </div>

      {/* Product Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Product Gallery - Now with 3 unique images */}
        <div>
          <ProductGallery
            images={productImages}
            productName={product.name}
            category={product.category}
          />
          
          <button
            onClick={() => setShowFullscreen(true)}
            className="mt-2 text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1 transition-colors"
          >
            <FiMaximize size={16} />
            View Fullscreen
          </button>
        </div>

        {/* Product Info - Rest remains the same */}
        <div>
          {/* Brand */}
          <p className="text-primary-600 font-semibold mb-2">{product.brand}</p>
          
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          
          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <FiStar key={i} className={i < (product.averageRating || 0) ? 'fill-current' : ''} />
              ))}
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {product.averageRating?.toFixed(1) || 0} ({product.numReviews || 0} reviews)
            </span>
          </div>
          
          {/* Price */}
          <div className="mb-4">
            {product.discountPrice ? (
              <>
                <span className="text-4xl font-bold text-primary-600">{formatPrice(product.discountPrice)}</span>
                <span className="text-xl text-gray-500 line-through ml-3">{formatPrice(product.price)}</span>
                <span className="ml-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  Save {formatPrice(product.price - product.discountPrice)}
                </span>
              </>
            ) : (
              <span className="text-4xl font-bold text-primary-600">{formatPrice(product.price)}</span>
            )}
          </div>
          
          {/* Stock Status */}
          <div className={`mb-4 p-3 rounded-lg ${
            stockStatus.color.includes('green') ? 'bg-green-50 dark:bg-green-900/20' : 
            stockStatus.color.includes('orange') ? 'bg-orange-50 dark:bg-orange-900/20' : 
            'bg-red-50 dark:bg-red-900/20'
          }`}>
            <p className={stockStatus.color}>{stockStatus.text}</p>
          </div>
          
          {/* Description */}
          <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">{product.description}</p>
          
          {/* Features */}
          {product.features && product.features.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Key Features:</h3>
              <ul className="grid grid-cols-2 gap-2">
                {product.features.slice(0, 6).map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <FiCheck className="text-green-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          {/* Specifications */}
          {product.specifications && Object.keys(product.specifications).length > 0 && (
            <div className="mb-6 bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Specifications:</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-1 border-b border-gray-200 dark:border-gray-700 last:border-0">
                    <span className="text-gray-600 dark:text-gray-400 capitalize">{key}:</span>
                    <span className="font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Quantity Selector */}
          {product.stock > 0 && (
            <div className="flex items-center gap-4 mb-6">
              <span className="font-semibold">Quantity:</span>
              <div className="flex items-center border rounded-lg">
                <button
                  onClick={() => handleQuantityChange('decrease')}
                  disabled={quantity <= 1}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 transition-colors"
                >
                  <FiMinus />
                </button>
                <span className="w-12 text-center">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange('increase')}
                  disabled={quantity >= product.stock}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 transition-colors"
                >
                  <FiPlus />
                </button>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {product.stock} items available
              </span>
            </div>
          )}
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 btn-primary py-3 flex items-center justify-center gap-2 disabled:opacity-50 text-lg"
            >
              <FiShoppingCart size={22} />
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <button
              onClick={handleBuyNow}
              disabled={product.stock === 0}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 disabled:opacity-50 text-lg"
            >
              Buy Now
            </button>
          </div>
          
          {/* Action Icons */}
          <div className="flex gap-4 pt-4 border-t">
            <button
              onClick={handleWishlist}
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 transition-colors"
            >
              <FiHeart className={isWishlisted ? 'fill-red-500 text-red-500' : ''} size={20} />
              {isWishlisted ? 'Added to Wishlist' : 'Add to Wishlist'}
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 transition-colors"
            >
              <FiShare2 size={20} />
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mb-12">
        <div className="border-b flex gap-6 overflow-x-auto">
          {['description', 'specifications', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 px-1 text-sm font-medium capitalize whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab 
                  ? 'border-primary-600 text-primary-600' 
                  : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900'
              }`}
            >
              {tab === 'description' && 'Description'}
              {tab === 'specifications' && 'Specifications'}
              {tab === 'reviews' && `Reviews (${product.numReviews || 0})`}
            </button>
          ))}
        </div>
        
        <div className="py-6">
          {activeTab === 'description' && (
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{product.description}</p>
              {product.features && (
                <div className="mt-4">
                  <h4 className="font-semibold mb-2">Key Features:</h4>
                  <ul className="list-disc list-inside space-y-1">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="text-gray-600 dark:text-gray-400">{feature}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
          
          {activeTab === 'specifications' && product.specifications && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400 capitalize">{key}:</span>
                  <span className="font-medium">{value}</span>
                </div>
              ))}
            </div>
          )}
          
          {activeTab === 'reviews' && (
            <ReviewSystem 
              productId={product._id}
              reviews={product.reviews || []}
              onAddReview={(reviewData) => {
                // Handle review submission
                dispatch(addProductReview({ productId: product._id, reviewData }))
                  .unwrap()
                  .then(() => {
                    toast.success('Review submitted successfully!');
                    dispatch(fetchProductById(product._id));
                  })
                  .catch((err) => {
                    toast.error(err || 'Failed to submit review');
                  });
              }}
            />
          )}
        </div>
      </div>

      {/* Delivery & Returns Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg mb-12">
        <div className="flex items-center gap-3">
          <FiTruck className="text-2xl text-primary-600" />
          <div>
            <h4 className="font-semibold">Free Delivery</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {product.deliveryInfo || 'Free delivery on orders over $50'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <FiShield className="text-2xl text-primary-600" />
          <div>
            <h4 className="font-semibold">Secure Payment</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">100% secure transactions</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <FiRefreshCw className="text-2xl text-primary-600" />
          <div>
            <h4 className="font-semibold">Easy Returns</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {product.returnPolicy || '30-day return policy'}
            </p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts && relatedProducts.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      )}

      {/* Recently Viewed */}
      <RecentlyViewed />

      {/* Fullscreen Gallery Modal */}
      {showFullscreen && (
        <FullscreenGallery
          images={productImages}
          productName={product.name}
          category={product.category}
          onClose={() => setShowFullscreen(false)}
        />
      )}
    </div>
  );
};

// Add missing import
import { addProductReview } from '../redux/slices/productSlice';

export default ProductDetailsPage;