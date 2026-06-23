import { useState, useEffect, useRef } from 'react';
import { FiImage } from 'react-icons/fi';
import { getPlaceholderImage } from '../../utils/helpers';

const LazyImage = ({ src, alt, className, fallbackSrc, category, ...props }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const imgRef = useRef();
  const placeholderRef = useRef();

  // Get the image source with fallback
  const getImageSrc = () => {
    if (hasError) {
      return fallbackSrc || getPlaceholderImage(category);
    }
    // Check if it's a placeholder URL
    if (src && (src.includes('via.placeholder.com') || src.includes('placeholder'))) {
      return getPlaceholderImage(category);
    }
    return src || getPlaceholderImage(category);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: '50px' }
    );

    if (placeholderRef.current) {
      observer.observe(placeholderRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isInView && src && !src.includes('via.placeholder.com') && !src.includes('placeholder')) {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        setIsLoaded(true);
      };
      img.onerror = () => {
        setHasError(true);
      };
    } else if (isInView) {
      // If it's a placeholder URL, just show it
      setIsLoaded(true);
    }
  }, [isInView, src]);

  const imageSrc = getImageSrc();

  return (
    <div ref={placeholderRef} className="relative overflow-hidden" {...props}>
      {!isLoaded && isInView && (
        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse">
          <div className="flex items-center justify-center h-full">
            <FiImage className="text-gray-400 text-4xl" />
          </div>
        </div>
      )}
      {isInView && (
        <img
          ref={imgRef}
          src={imageSrc}
          alt={alt || 'Product image'}
          className={`${className} ${isLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}
          loading="lazy"
          decoding="async"
          onError={() => setHasError(true)}
        />
      )}
      {!isInView && (
        <div className="bg-gray-100 dark:bg-gray-800 animate-pulse" style={{ height: '100%', minHeight: '200px' }}>
          <div className="flex items-center justify-center h-full">
            <FiImage className="text-gray-400 text-4xl" />
          </div>
        </div>
      )}
    </div>
  );
};

export default LazyImage;