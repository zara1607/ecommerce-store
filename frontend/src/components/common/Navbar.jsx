import { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  FiShoppingCart,
  FiHeart,
  FiUser,
  FiMenu,
  FiX,
  FiLogOut,
  FiSettings,
  FiPackage,
  FiMapPin,
  FiSearch,
  FiChevronDown,
} from 'react-icons/fi';
import { logout } from '../../redux/slices/authSlice';
import DarkModeToggle from '../layout/DarkModeToggle';
import toast from 'react-hot-toast';

const EnhancedNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCategories, setShowCategories] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const { user } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);

  const categories = useMemo(
    () => [
      'Smartphones',
      'Laptops',
      'Electronics',
      'Fashion',
      'Shoes',
      'Watches',
      'Books',
      'Home & Kitchen',
      'Gaming',
      'Beauty',
      'Sports',
      'Accessories',
    ],
    []
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userMenuRef = useRef(null);
  const categoriesRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
      if (categoriesRef.current && !categoriesRef.current.contains(event.target)) {
        setShowCategories(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const cartItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white text-sm py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div className="hidden md:flex items-center gap-6">
              <span>📞 +1 234 567 890</span>
              <span>✉️ support@shophub.com</span>
            </div>
            <div className="flex items-center gap-4 mx-auto md:mx-0">
              <span>🔥 Free Shipping on Orders Over $50</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white dark:bg-gray-800 shadow-lg sticky top-0 z-50 transition-shadow duration-300">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="text-3xl group-hover:rotate-12 transition-transform duration-300">
                🛍️
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                ShopHub
              </span>
            </Link>

            {/* Search Bar - Desktop */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 pl-12 pr-24 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <button
                  type="submit"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-1 rounded-md transition-colors"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Navigation Icons */}
            <div className="flex items-center gap-4">
              {/* Categories Dropdown */}
              <div className="hidden lg:block relative" ref={categoriesRef}>
                <button
                  onClick={() => setShowCategories(!showCategories)}
                  className="flex items-center gap-1 text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors"
                >
                  <span>Categories</span>
                  <FiChevronDown
                    className={`transition-transform duration-200 ${
                      showCategories ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {showCategories && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-xl py-2 z-50 animate-fadeInDown border border-gray-100 dark:border-gray-700">
                    {categories.map((cat) => (
                      <Link
                        key={cat}
                        to={`/category/${cat.toLowerCase().replace(/\s+/g, '-')}`}
                        onClick={() => setShowCategories(false)}
                        className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <DarkModeToggle />

              <Link
                to="/wishlist"
                className="relative text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors"
              >
                <FiHeart size={22} />
              </Link>

              <Link
                to="/cart"
                className="relative text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors"
              >
                <FiShoppingCart size={22} />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                    {cartItemsCount}
                  </span>
                )}
              </Link>

              {/* User Menu */}
              {user ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors"
                  >
                    <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full flex items-center justify-center text-white">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden md:inline">
                      {user.name?.split(' ')[0]}
                    </span>
                    <FiChevronDown
                      className={`transition-transform duration-200 ${
                        showUserMenu ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-xl py-2 z-50 animate-fadeInDown border border-gray-100 dark:border-gray-700">
                      <div className="px-4 py-3 border-b dark:border-gray-700">
                        <p className="font-semibold text-gray-800 dark:text-white">
                          {user.name}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {user.email}
                        </p>
                      </div>

                      <Link
                        to="/profile"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-3 px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <FiUser /> My Profile
                      </Link>

                      <Link
                        to="/orders"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-3 px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <FiPackage /> My Orders
                      </Link>

                      <Link
                        to="/profile?tab=addresses"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-3 px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <FiMapPin /> Saved Addresses
                      </Link>

                      <Link
                        to="/profile?tab=settings"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-3 px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <FiSettings /> Account Settings
                      </Link>

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-red-600"
                      >
                        <FiLogOut /> Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login" className="btn-primary py-1 px-4">
                  Login
                </Link>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden text-gray-700 dark:text-gray-300"
              >
                {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden py-4 border-t dark:border-gray-700 animate-slideDown">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="mb-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-2 pl-10 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  />
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
              </form>

              {/* Mobile Links */}
              <div className="flex flex-col space-y-3">
                <Link
                  to="/"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-primary-600 text-gray-700 dark:text-gray-300"
                >
                  Home
                </Link>

                <Link
                  to="/products"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-primary-600 text-gray-700 dark:text-gray-300"
                >
                  Shop
                </Link>

                <Link
                  to="/wishlist"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-primary-600 text-gray-700 dark:text-gray-300"
                >
                  Wishlist
                </Link>

                {/* Mobile Categories */}
                <div className="pt-2">
                  <p className="font-semibold text-gray-800 dark:text-white mb-2">
                    Categories
                  </p>
                  <div className="flex flex-col space-y-2 pl-2">
                    {categories.map((cat) => (
                      <Link
                        key={cat}
                        to={`/category/${cat.toLowerCase().replace(/\s+/g, '-')}`}
                        onClick={() => setIsOpen(false)}
                        className="hover:text-primary-600 text-gray-700 dark:text-gray-300"
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                </div>

                {user?.role === 'admin' && (
                  <Link
                    to="/admin"
                    onClick={() => setIsOpen(false)}
                    className="hover:text-primary-600 text-gray-700 dark:text-gray-300"
                  >
                    Admin Dashboard
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default EnhancedNavbar;