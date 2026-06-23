import { Link } from 'react-router-dom';
import { FiHome, FiSearch, FiArrowLeft } from 'react-icons/fi';

const NotFoundPage = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 px-4">
      <div className="text-center max-w-2xl">
        {/* Animated 404 */}
        <div className="relative mb-8">
          <div className="text-9xl font-bold text-primary-600 animate-float">404</div>
          <div className="absolute -top-4 -right-4 text-6xl animate-spin-slow">🔍</div>
          <div className="absolute -bottom-4 -left-4 text-4xl animate-pulse">😕</div>
        </div>
        
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
          Oops! Page Not Found
        </h1>
        
        <p className="text-gray-600 dark:text-gray-400 text-lg mb-2">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <p className="text-gray-500 dark:text-gray-500 mb-8">
          Let's get you back on track.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/" 
            className="btn-primary inline-flex items-center gap-2 px-6 py-3"
          >
            <FiHome size={18} />
            Back to Home
          </Link>
          <Link 
            to="/products" 
            className="btn-secondary inline-flex items-center gap-2 px-6 py-3"
          >
            <FiSearch size={18} />
            Browse Products
          </Link>
          <button 
            onClick={() => window.history.back()}
            className="btn-secondary inline-flex items-center gap-2 px-6 py-3"
          >
            <FiArrowLeft size={18} />
            Go Back
          </button>
        </div>
        
        {/* Helpful Links */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            You might be looking for:
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/products?category=Electronics" className="text-sm text-primary-600 hover:text-primary-700">
              Electronics
            </Link>
            <span className="text-gray-300">•</span>
            <Link to="/products?category=Smartphones" className="text-sm text-primary-600 hover:text-primary-700">
              Smartphones
            </Link>
            <span className="text-gray-300">•</span>
            <Link to="/products?category=Fashion" className="text-sm text-primary-600 hover:text-primary-700">
              Fashion
            </Link>
            <span className="text-gray-300">•</span>
            <Link to="/products?category=Books" className="text-sm text-primary-600 hover:text-primary-700">
              Books
            </Link>
            <span className="text-gray-300">•</span>
            <Link to="/products" className="text-sm text-primary-600 hover:text-primary-700">
              All Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;