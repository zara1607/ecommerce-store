import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  FiHome, FiShoppingBag, FiGrid, FiInfo, FiMail, FiPhone, 
  FiMapPin, FiChevronUp, FiHeart, FiShoppingCart, FiPackage,
  FiShield, FiTruck, FiRefreshCw, FiHeadphones,
  FiFacebook, FiInstagram, FiTwitter, FiGithub, FiYoutube,
  FiLinkedin, FiClock, FiLock, FiHelpCircle, FiFileText
} from 'react-icons/fi';
import { 
  FaCcVisa, 
  FaCcMastercard, 
  FaCcPaypal, 
  FaCcAmex 
} from 'react-icons/fa';
import { SiGooglepay } from 'react-icons/si';
import toast from 'react-hot-toast';
import api from '../../services/api';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  // Back to Top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Categories click - scroll to categories section on homepage
  const handleCategoriesClick = (e) => {
    e.preventDefault();
    navigate('/');
    // Scroll to categories section after navigation
    setTimeout(() => {
      const categoriesSection = document.getElementById('categories-section');
      if (categoriesSection) {
        categoriesSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // Newsletter subscription
  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }
    
    setIsSubscribing(true);
    try {
      const response = await api.post('/newsletter/subscribe', { email });
      toast.success(response.data.message || 'Subscribed successfully! 🎉');
      setEmail('');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Subscription failed. Please try again.');
    } finally {
      setIsSubscribing(false);
    }
  };

  // Handle protected route navigation
  const handleProtectedNavigation = (path) => {
    if (!user) {
      toast.error('Please login to access this page');
      navigate('/login');
      return;
    }
    navigate(path);
  };

  // Category links with proper routing
  const categoryLinks = [
    { name: 'Electronics', path: '/category/electronics' },
    { name: 'Smartphones', path: '/category/smartphones' },
    { name: 'Laptops', path: '/category/laptops' },
    { name: 'Gaming', path: '/category/gaming' },
    { name: 'Fashion', path: '/category/fashion' },
    { name: 'Shoes', path: '/category/shoes' },
    { name: 'Beauty', path: '/category/beauty' },
    { name: 'Books', path: '/category/books' },
    { name: 'Home & Kitchen', path: '/category/home-&-kitchen' },
    { name: 'Sports', path: '/category/sports' },
    { name: 'Watches', path: '/category/watches' },
    { name: 'Accessories', path: '/category/accessories' }
  ];

  // Quick links with proper routing
  const quickLinks = [
    { name: 'Home', path: '/', icon: FiHome, protected: false },
    { name: 'Shop', path: '/products', icon: FiShoppingBag, protected: false },
    { name: 'Categories', path: '/', icon: FiGrid, protected: false, onClick: handleCategoriesClick },
    { name: 'About Us', path: '/about', icon: FiInfo, protected: false },
    { name: 'Contact', path: '/contact', icon: FiMail, protected: false },
    { name: 'FAQ', path: '/faq', icon: FiHelpCircle, protected: false }
  ];

  // Customer service links with protected routes
  const customerServiceLinks = [
    { name: 'My Orders', path: '/orders', protected: true },
    { name: 'Wishlist', path: '/wishlist', protected: true },
    { name: 'Cart', path: '/cart', protected: false },
    { name: 'Returns & Refunds', path: '/returns', protected: false },
    { name: 'Shipping Policy', path: '/shipping', protected: false },
    { name: 'Privacy Policy', path: '/privacy', protected: false },
    { name: 'Terms & Conditions', path: '/terms', protected: false },
    { name: 'Help Center', path: '/help', protected: false }
  ];

  // Social media links (open in new tab)
  const socialLinks = [
    { icon: FiFacebook, url: 'https://facebook.com/shophub', color: 'hover:text-[#1877f2]' },
    { icon: FiInstagram, url: 'https://instagram.com/shophub', color: 'hover:text-[#e4405f]' },
    { icon: FiTwitter, url: 'https://twitter.com/shophub', color: 'hover:text-[#1da1f2]' },
    { icon: FiLinkedin, url: 'https://linkedin.com/company/shophub', color: 'hover:text-[#0a66c2]' },
    { icon: FiGithub, url: 'https://github.com/shophub', color: 'hover:text-[#333]' },
    { icon: FiYoutube, url: 'https://youtube.com/shophub', color: 'hover:text-[#ff0000]' }
  ];

  // Payment method icons
  const paymentIcons = [
    { icon: FaCcVisa, label: 'Visa' },
    { icon: FaCcMastercard, label: 'Mastercard' },
    { icon: FaCcPaypal, label: 'PayPal' },
    { icon: FaCcAmex, label: 'American Express' },
    { icon: SiGooglepay, label: 'Google Pay' }
  ];

  // Trust badges
  const trustBadges = [
    { icon: FiShield, label: 'Secure Payments', color: 'text-green-500' },
    { icon: FiTruck, label: 'Fast Delivery', color: 'text-blue-500' },
    { icon: FiRefreshCw, label: 'Easy Returns', color: 'text-orange-500' },
    { icon: FiHeadphones, label: '24/7 Support', color: 'text-purple-500' }
  ];

  // Handle link click with protection if needed
  const handleLinkClick = (e, link) => {
    if (link.protected && !user) {
      e.preventDefault();
      toast.error('Please login to access this page');
      navigate('/login');
    }
  };

  return (
    <footer className="bg-gray-900 text-white mt-auto relative">
      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-50 bg-primary-600 hover:bg-primary-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 ${
          showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
        aria-label="Back to top"
      >
        <FiChevronUp size={24} />
      </button>

      {/* Trust Badges Row */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {trustBadges.map((badge, idx) => (
              <div key={idx} className="flex items-center justify-center gap-3 text-sm text-gray-300">
                <badge.icon className={`${badge.color} text-2xl`} />
                <span>{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand & Contact */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="text-3xl">🛍️</div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent">
                ShopHub
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Your one-stop destination for quality products, best prices, and exceptional service.
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              {/* Address - Opens Google Maps */}
              <a 
                href="https://maps.google.com/?q=123+Commerce+Street+New+York+NY+10001"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <FiMapPin className="text-primary-400" />
                <span>123 Commerce Street, New York, NY 10001</span>
              </a>
              {/* Phone - Opens dialer */}
              <a 
                href="tel:+1234567890"
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <FiPhone className="text-primary-400" />
                <span>+1 234 567 890</span>
              </a>
              {/* Email - Opens email client */}
              <a 
                href="mailto:support@shophub.com"
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <FiMail className="text-primary-400" />
                <span>support@shophub.com</span>
              </a>
              <div className="flex items-center gap-3">
                <FiClock className="text-primary-400" />
                <span>Mon - Sat: 9AM - 9PM</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  {link.onClick ? (
                    <button
                      onClick={link.onClick}
                      className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm w-full text-left"
                    >
                      <link.icon size={14} />
                      {link.name}
                    </button>
                  ) : (
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm"
                    >
                      <link.icon size={14} />
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Categories</h3>
            <ul className="space-y-2">
              {categoryLinks.slice(0, 6).map((category) => (
                <li key={category.name}>
                  <Link
                    to={category.path}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Customer Service</h3>
            <ul className="space-y-2">
              {customerServiceLinks.map((link) => (
                <li key={link.name}>
                  {link.protected ? (
                    <button
                      onClick={() => handleProtectedNavigation(link.path)}
                      className="text-gray-400 hover:text-white transition-colors text-sm w-full text-left"
                    >
                      {link.name}
                    </button>
                  ) : (
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to get exclusive offers and updates
            </p>
            <form onSubmit={handleNewsletterSubmit} className="mb-6">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                  required
                />
                <button
                  type="submit"
                  disabled={isSubscribing}
                  className="btn-primary py-2 px-4 text-sm whitespace-nowrap disabled:opacity-50"
                >
                  {isSubscribing ? 'Subscribing...' : 'Subscribe'}
                </button>
              </div>
            </form>

            {/* Social Media */}
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-400 mb-3">Follow Us</h4>
              <div className="flex gap-3">
                {socialLinks.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-gray-400 hover:text-white transition-all duration-300 text-xl ${social.color} hover:scale-110`}
                    aria-label={social.icon.name}
                  >
                    <social.icon />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods & Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Payment Methods */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400">Secure Payment:</span>
              <div className="flex gap-3 text-2xl">
                {paymentIcons.map((payment, idx) => (
                  <payment.icon key={idx} className="text-gray-400 hover:text-white transition-colors" title={payment.label} />
                ))}
              </div>
            </div>

            {/* Copyright */}
            <div className="text-center">
              <p className="text-sm text-gray-400">
                &copy; {currentYear} ShopHub. All rights reserved.
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Made with ❤️ for better shopping experience
              </p>
            </div>

            {/* Trust Badge */}
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <FiLock className="text-green-400" />
              <span>SSL Secure</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;