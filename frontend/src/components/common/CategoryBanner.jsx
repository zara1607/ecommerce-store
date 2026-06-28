import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const CategoryBanner = ({ category, productCount, image, bgColor }) => {
  return (
    <Link 
      to={`/products?category=${category}`}
      className="group relative overflow-hidden rounded-2xl shadow-lg h-40 md:h-48"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt={category}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className={`absolute inset-0 bg-gradient-to-r ${bgColor || 'from-black/60 to-black/30'}`}></div>
      </div>
      
      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center p-6 text-white">
        <h3 className="text-xl md:text-2xl font-bold mb-1">{category}</h3>
        <p className="text-xs md:text-sm opacity-90 mb-2">{productCount} Products Available</p>
        <span className="inline-flex items-center gap-1 text-xs md:text-sm font-semibold group-hover:gap-2 transition-all">
          Shop Now <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </Link>
  );
};

export default CategoryBanner;