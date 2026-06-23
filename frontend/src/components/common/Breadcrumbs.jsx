import { Link, useLocation } from 'react-router-dom';
import { FiChevronRight, FiHome } from 'react-icons/fi';
import { getCategoryDisplayName } from '../../utils/categories';

const Breadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);

  if (pathnames.length === 0) return null;

  return (
    <nav className="flex items-center gap-2 text-sm text-white/80 mb-4">
      <Link to="/" className="hover:text-white transition-colors flex items-center gap-1">
        <FiHome size={14} />
        <span>Home</span>
      </Link>
      
      {pathnames.map((path, index) => {
        const isLast = index === pathnames.length - 1;
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
        
        let displayName = path;
        if (pathnames[0] === 'category') {
          displayName = getCategoryDisplayName(path);
        } else if (path === 'product' && index === 1) {
          displayName = 'Product Details';
        }

        return (
          <div key={path} className="flex items-center gap-2">
            <FiChevronRight size={12} />
            {isLast ? (
              <span className="text-white font-semibold">{displayName}</span>
            ) : (
              <Link to={routeTo} className="hover:text-white transition-colors">
                {displayName}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;