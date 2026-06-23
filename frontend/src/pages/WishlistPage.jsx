import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import { formatPrice } from '../utils/helpers';
import toast from 'react-hot-toast';
import api from '../services/api';

const WishlistPage = () => {
  const { user } = useSelector((state) => state.auth);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchWishlist();
    }
  }, [user]);

  const fetchWishlist = async () => {
    try {
      const response = await api.get('/users/wishlist');
      setWishlistItems(response.data);
    } catch (error) {
      toast.error('Failed to load wishlist');
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (productId) => {
    try {
      await api.delete(`/users/wishlist/${productId}`);
      setWishlistItems(wishlistItems.filter(item => item._id !== productId));
      toast.success('Removed from wishlist');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Please Login</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Login to view your wishlist
        </p>
        <Link to="/login" className="btn-primary inline-block">
          Login
        </Link>
      </div>
    );
  }

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <FiHeart className="text-6xl text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-4">Your wishlist is empty</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Start adding items to your wishlist
        </p>
        <Link to="/products" className="btn-primary inline-block">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlistItems.map((product) => (
          <div key={product._id} className="card">
            <Link to={`/product/${product._id}`}>
              <img src={product.images[0]} alt={product.name} className="w-full h-48 object-cover" />
            </Link>
            <div className="p-4">
              <Link to={`/product/${product._id}`}>
                <h3 className="font-semibold mb-1 hover:text-primary-600">{product.name}</h3>
              </Link>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{product.brand}</p>
              <p className="text-xl font-bold text-primary-600 mb-4">
                {formatPrice(product.discountPrice || product.price)}
              </p>
              <div className="flex gap-2">
                <button className="flex-1 btn-primary py-2 text-sm flex items-center justify-center gap-2">
                  <FiShoppingCart /> Add to Cart
                </button>
                <button
                  onClick={() => removeFromWishlist(product._id)}
                  className="p-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-50"
                >
                  <FiHeart />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;