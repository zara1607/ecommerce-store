import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  FiShoppingCart, FiHeart, FiUser, FiMenu, FiX, 
  FiLogOut, FiUser as FiUserIcon, FiPackage, 
  FiChevronDown, FiChevronUp, FiSearch
} from 'react-icons/fi';
import { logout } from '../../redux/slices/authSlice';
import DarkModeToggle from '../layout/DarkModeToggle';
import toast from 'react-hot-toast';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { user } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userMenuRef = useRef(null);
  const categoriesRef = useRef(null);

  const cartItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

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

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully');
    navigate('/');
    setShowUserMenu(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
      setSearchQuery('');
    }
  };

  const categories = [
    'Electronics', 'Smartphones', 'Laptops', 'Fashion', 
    'Shoes', 'Watches', 'Books', 'Home & Kitchen', 
    'Gaming', 'Beauty', 'Sports', 'Accessories'
  ];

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
              <div className="text-3xl group-hover:rotate-12 transition-transform duration-300">🛍️</div>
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
                  className="w-full px-4 py-2 pl-12 pr-24 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700"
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
                  {showCategories ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
                </button>
                
                {showCategories && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-xl py-2 z-50 animate-fadeInDown">
                    {categories.map((category) => (
                      <Link
                        key={category}
                        to={`/category/${category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
                        onClick={() => setShowCategories(false)}
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        {category}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <DarkModeToggle />
              
              <Link to="/wishlist" className="relative hover:text-primary-600 transition-colors">
                <FiHeart size={22} />
              </Link>
              
              <Link to="/cart" className="relative hover:text-primary-600 transition-colors">
                <FiShoppingCart size={22} />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                    {cartItemsCount}
                  </span>
                )}
              </Link>

              {/* ===== USER PROFILE DROPDOWN - UPDATED ===== */}
              {user ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 hover:text-primary-600 transition-colors"
                  >
                    <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden md:inline text-sm">{user.name.split(' ')[0]}</span>
                    {showUserMenu ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
                  </button>
                  
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-xl py-2 z-50 animate-fadeInDown">
                      {/* User Info */}
                      <div className="px-4 py-3 border-b dark:border-gray-700">
                        <p className="font-semibold text-sm">{user.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{user.email}</p>
                      </div>
                      
                      {/* ===== UPDATED MENU ITEMS ===== */}
                      {/* My Profile */}
                      <Link 
                        to="/profile" 
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm"
                      >
                        <FiUserIcon size={18} />
                        <span>My Profile</span>
                      </Link>
                      
                      {/* My Orders */}
                      <Link 
                        to="/orders" 
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm"
                      >
                        <FiPackage size={18} />
                        <span>My Orders</span>
                      </Link>
                      
                      {/* Divider */}
                      <div className="border-t dark:border-gray-700 my-1"></div>
                      
                      {/* Logout */}
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-red-600 text-sm"
                      >
                        <FiLogOut size={18} />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login" className="btn-primary py-1 px-4 text-sm">
                  Login
                </Link>
              )}

              {/* Mobile Menu Button */}
              <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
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
                    className="w-full px-4 py-2 pl-10 rounded-lg border dark:bg-gray-700"
                  />
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
              </form>
              
              <div className="flex flex-col space-y-3">
                <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-primary-600">Home</Link>
                <Link to="/products" onClick={() => setIsOpen(false)} className="hover:text-primary-600">Shop</Link>
                <Link to="/wishlist" onClick={() => setIsOpen(false)} className="hover:text-primary-600">Wishlist</Link>
                {user && (
                  <>
                    <Link to="/profile" onClick={() => setIsOpen(false)} className="hover:text-primary-600">My Profile</Link>
                    <Link to="/orders" onClick={() => setIsOpen(false)} className="hover:text-primary-600">My Orders</Link>
                    <button onClick={() => { handleLogout(); setIsOpen(false); }} className="text-left text-red-600 hover:text-red-700">
                      Logout
                    </button>
                  </>
                )}
                {!user && (
                  <Link to="/login" onClick={() => setIsOpen(false)} className="btn-primary text-center">Login</Link>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;