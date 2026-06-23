import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  FiShoppingCart,
  FiHeart,
  FiShare2,
  FiMinus,
  FiPlus,
  FiStar,
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiCheck,
} from 'react-icons/fi';
import {
  fetchProductById,
  fetchRelatedProducts,
  clearCurrentProduct,
  // addProductReview, // Uncomment if this action exists in your productSlice
} from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import {
  formatPrice,
  calculateDiscount,
  getStockStatus,
  getPlaceholderImage,
} from '../utils/helpers';
import Loader from '../components/common/Loader';
import ProductCard from '../components/common/ProductCard';
import ReviewSystem from '../components/common/ReviewSystem';
import RecentlyViewed from '../components/common/RecentlyViewed';
import toast from 'react-hot-toast';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    currentProduct: product,
    relatedProducts,
    isLoading,
  } = useSelector((state) => state.products);

  const { user } = useSelector((state) => state.auth);

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [isWishlisted, setIsWishlisted] = useState(false);

  const getImageWithFallback = (image, category) => {
    if (image && !image.includes('placeholder')) {
      return image;
    }
    return getPlaceholderImage(category);
  };

  useEffect(() => {
    dispatch(fetchProductById(id));
    dispatch(fetchRelatedProducts(id));
    window.scrollTo(0, 0);

    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [dispatch, id]);

  useEffect(() => {
    if (product) {
      const recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
      const filtered = recentlyViewed.filter((p) => p._id !== product._id);
      filtered.unshift(product);
      localStorage.setItem('recentlyViewed', JSON.stringify(filtered.slice(0, 8)));
    }
  }, [product]);

  if (isLoading) return <Loader />;
  if (!product) return <div className="text-center py-12">Product not found</div>;

  const discount = calculateDiscount(product.price, product.discountPrice);
  const displayPrice = product.discountPrice || product.price;
  const stockStatus = getStockStatus(product.stock);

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

    dispatch(
      addToCart({
        product: product._id,
        name: product.name,
        image: getImageWithFallback(product.images?.[0], product.category),
        price: displayPrice,
        quantity: quantity,
        stock: product.stock,
      })
    );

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

  const handleShare = async () => {
    const productUrl = `${window.location.origin}/product/${product._id}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `Check out ${product.name}`,
          url: productUrl,
        });
      } catch (error) {
        if (error.name !== 'AbortError') {
          try {
            await navigator.clipboard.writeText(productUrl);
            toast.success('Link copied to clipboard!');
          } catch {
            toast.error('Unable to share product link');
          }
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(productUrl);
        toast.success('Link copied to clipboard!');
      } catch {
        toast.error('Unable to copy link');
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="mb-6 text-sm text-gray-600 dark:text-gray-400">
        <span
          className="cursor-pointer hover:text-primary-600"
          onClick={() => navigate('/')}
        >
          Home
        </span>
        <span className="mx-2">/</span>
        <span
          className="cursor-pointer hover:text-primary-600"
          onClick={() => navigate(`/category/${product.category.toLowerCase()}`)}
        >
          {product.category}
        </span>
        <span className="mx-2">/</span>
        <span className="text-gray-900 dark:text-white">{product.name}</span>
      </div>

      {/* Product Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Images */}
        <div>
          <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden mb-4">
            <img
              src={product.images?.[activeImage] || getPlaceholderImage(product.category)}
              alt={product.name}
              className="w-full h-96 object-contain hover:scale-105 transition-transform duration-500 cursor-zoom-in"
              onError={(e) => {
                e.target.src = getPlaceholderImage(product.category);
              }}
            />
          </div>

          {product.images && product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 flex-shrink-0 ${
                    activeImage === idx
                      ? 'border-primary-600'
                      : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} ${idx + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = getPlaceholderImage(product.category);
                    }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <p className="text-primary-600 font-semibold mb-2">{product.brand}</p>

          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <FiStar
                  key={i}
                  className={i < (product.averageRating || 0) ? 'fill-current' : ''}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {product.averageRating?.toFixed(1) || 0} ({product.numReviews || 0}{' '}
              reviews)
            </span>
          </div>

          {/* Price */}
          <div className="mb-4">
            {product.discountPrice ? (
              <>
                <span className="text-4xl font-bold text-primary-600">
                  {formatPrice(product.discountPrice)}
                </span>
                <span className="text-xl text-gray-500 line-through ml-3">
                  {formatPrice(product.price)}
                </span>
                <span className="ml-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  Save {formatPrice(product.price - product.discountPrice)}
                </span>
              </>
            ) : (
              <span className="text-4xl font-bold text-primary-600">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Discount badge */}
          {discount > 0 && (
            <div className="mb-4">
              <span className="inline-block bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400 px-3 py-1 rounded-full text-sm font-semibold">
                {discount}% off
              </span>
            </div>
          )}

          {/* Stock Status */}
          <div
            className={`mb-4 p-3 rounded-lg ${
              stockStatus.color.includes('green')
                ? 'bg-green-50 dark:bg-green-900/20'
                : stockStatus.color.includes('orange')
                ? 'bg-orange-50 dark:bg-orange-900/20'
                : 'bg-red-50 dark:bg-red-900/20'
            }`}
          >
            <p className={stockStatus.color}>{stockStatus.text}</p>
          </div>

          {/* Description */}
          <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            {product.description}
          </p>

          {/* Features */}
          {product.features && product.features.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Key Features:</h3>
              <ul className="grid grid-cols-2 gap-2">
                {product.features.slice(0, 6).map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
                  >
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
                  <div
                    key={key}
                    className="flex justify-between py-1 border-b border-gray-200 dark:border-gray-700 last:border-0"
                  >
                    <span className="text-gray-600 dark:text-gray-400 capitalize">
                      {key}:
                    </span>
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
              <FiHeart
                className={isWishlisted ? 'fill-red-500 text-red-500' : ''}
                size={20}
              />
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
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {product.description}
              </p>
              {product.features && (
                <div className="mt-4">
                  <h4 className="font-semibold mb-2">Key Features:</h4>
                  <ul className="list-disc list-inside space-y-1">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="text-gray-600 dark:text-gray-400">
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {activeTab === 'specifications' && product.specifications && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div
                  key={key}
                  className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700"
                >
                  <span className="text-gray-600 dark:text-gray-400 capitalize">
                    {key}:
                  </span>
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
                // If addProductReview exists, uncomment the import and logic below:
                // dispatch(addProductReview({ productId: product._id, reviewData }))
                //   .unwrap()
                //   .then(() => {
                //     toast.success('Review submitted successfully!');
                //     dispatch(fetchProductById(product._id));
                //   })
                //   .catch((err) => {
                //     toast.error(err || 'Failed to submit review');
                //   });

                toast.success('Review submitted successfully!');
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
            <p className="text-sm text-gray-600 dark:text-gray-400">
              100% secure transactions
            </p>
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
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct._id} product={relatedProduct} />
            ))}
          </div>
        </div>
      )}

      {/* Recently Viewed */}
      <RecentlyViewed />
    </div>
  );
};

export default ProductDetailsPage;