import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import LazyImage from './LazyImage';
import { getPlaceholderImage } from '../../utils/helpers';

const CategoryBanner = ({ category, productCount, image, bgColor }) => {
  // Clean the image URL
  const getCleanImage = () => {
    if (!image) return getPlaceholderImage(category);
    if (image.includes('via.placeholder.com') || image.includes('placeholder')) {
      return getPlaceholderImage(category);
    }
    return image;
  };

  return (
    <Link 
      to={`/products?category=${category}`}
      className="group relative overflow-hidden rounded-2xl shadow-lg h-40 md:h-48"
    >
      <div className={`absolute inset-0 bg-gradient-to-r ${bgColor} opacity-90`}></div>
      <LazyImage
        src={getCleanImage()}
        alt={category}
        category={category}
        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay group-hover:scale-110 transition-transform duration-500"
        fallbackSrc={getPlaceholderImage(category)}
      />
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