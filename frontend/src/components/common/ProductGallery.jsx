import { useState, useRef, useEffect } from 'react';
import { FiX, FiZoomIn, FiZoomOut, FiChevronLeft, FiChevronRight, FiMaximize } from 'react-icons/fi';
import { getPlaceholderImage } from '../../utils/helpers';

const ProductGallery = ({ images = [], productName, category }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);
  const [loadedImages, setLoadedImages] = useState([]);
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });
  const mainImageRef = useRef(null);
  const fullscreenRef = useRef(null);
  const imgRef = useRef(null);

  // Get unique images - NO DUPLICATES
  const getUniqueImages = (imgArray) => {
    if (!imgArray || imgArray.length === 0) {
      return [getPlaceholderImage(category)];
    }
    
    const validImages = imgArray.filter(img => 
      img && 
      !img.includes('placeholder') && 
      !img.includes('via.placeholder') &&
      img.trim() !== ''
    );
    
    const uniqueImages = [];
    const seenUrls = new Set();
    
    for (const img of validImages) {
      const baseUrl = img.split('?')[0];
      if (!seenUrls.has(baseUrl)) {
        seenUrls.add(baseUrl);
        uniqueImages.push(img);
      }
    }
    
    if (uniqueImages.length === 0) {
      return [getPlaceholderImage(category)];
    }
    
    return uniqueImages;
  };

  const galleryImages = getUniqueImages(images);
  const hasMultipleImages = galleryImages.length > 1;

  // Get image dimensions on load
  const handleImageLoad = (e) => {
    const img = e.target;
    setImageDimensions({
      width: img.naturalWidth,
      height: img.naturalHeight
    });
    setLoadedImages(prev => [...prev, currentIndex]);
  };

  // Preload images
  useEffect(() => {
    galleryImages.forEach((src, index) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        setLoadedImages(prev => [...prev, index]);
      };
    });
  }, [galleryImages]);

  const nextImage = () => {
    if (hasMultipleImages) {
      setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
      setIsZoomed(false);
      setImageDimensions({ width: 0, height: 0 });
    }
  };

  const prevImage = () => {
    if (hasMultipleImages) {
      setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
      setIsZoomed(false);
      setImageDimensions({ width: 0, height: 0 });
    }
  };

  const handleThumbnailClick = (index) => {
    setCurrentIndex(index);
    setIsZoomed(false);
    setImageDimensions({ width: 0, height: 0 });
  };

  const handleMouseMove = (e) => {
    if (!isZoomed || !mainImageRef.current) return;
    
    const rect = mainImageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setZoomPosition({
      x: Math.min(Math.max(x, 0), 100),
      y: Math.min(Math.max(y, 0), 100)
    });
  };

  const toggleZoom = () => {
    if (hasMultipleImages) {
      setIsZoomed(!isZoomed);
    }
  };

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      if (fullscreenRef.current) {
        if (fullscreenRef.current.requestFullscreen) {
          fullscreenRef.current.requestFullscreen();
        }
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
    setIsFullscreen(!isFullscreen);
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isFullscreen && hasMultipleImages) {
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
        if (e.key === 'Escape') {
          if (document.exitFullscreen) {
            document.exitFullscreen();
          }
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen, currentIndex, hasMultipleImages]);

  const currentImage = galleryImages[currentIndex] || getPlaceholderImage(category);
  const isLoaded = loadedImages.includes(currentIndex);

  const getAngleLabel = (index) => {
    if (!hasMultipleImages) return '';
    const labels = ['Front View', 'Side View', 'Back View', 'Detail View', 'Top View'];
    return labels[index % labels.length] || `View ${index + 1}`;
  };

  // Determine if image is portrait (taller than wide)
  const isPortrait = imageDimensions.height > imageDimensions.width && imageDimensions.width > 0;
  // Determine if image is very tall (height > 2x width)
  const isVeryTall = imageDimensions.height > imageDimensions.width * 2 && imageDimensions.width > 0;

  return (
    <div className="w-full">
      {/* Main Image Container */}
      <div 
        ref={fullscreenRef}
        className={`relative bg-white dark:bg-gray-800 rounded-lg overflow-hidden ${
          isFullscreen ? 'fixed inset-0 z-[1000] bg-black' : ''
        }`}
        style={{ 
          minHeight: isFullscreen ? '100vh' : '400px',
          maxHeight: isFullscreen ? '100vh' : '600px',
          height: isFullscreen ? '100vh' : 'auto'
        }}
      >
        {isFullscreen && (
          <button
            onClick={toggleFullscreen}
            className="absolute top-4 right-4 z-20 text-white bg-black/50 p-2 rounded-full hover:bg-black/70 transition-colors"
          >
            <FiX size={24} />
          </button>
        )}

        {/* Main Image */}
        <div
          ref={mainImageRef}
          className={`relative w-full ${isFullscreen ? 'h-screen' : 'h-[400px] md:h-[500px] lg:h-[550px]'}`}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => {
            setIsHovering(false);
            setIsZoomed(false);
          }}
        >
          {/* Image Container with proper sizing */}
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
            <div className="relative w-full h-full flex items-center justify-center p-2 md:p-4">
              <img
                ref={imgRef}
                src={currentImage}
                alt={`${productName || 'Product'} - ${getAngleLabel(currentIndex) || 'View'}`}
                className={`transition-opacity duration-300 ${
                  isLoaded ? 'opacity-100' : 'opacity-0'
                } ${isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
                style={{
                  // For very tall images (like watches), use specific sizing
                  width: isVeryTall ? 'auto' : (isPortrait ? 'auto' : '100%'),
                  height: isVeryTall ? '100%' : (isPortrait ? '100%' : 'auto'),
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain',
                  transform: isZoomed ? 'scale(2.5)' : 'scale(1)',
                  transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                  transition: isZoomed ? 'none' : 'transform 0.3s ease'
                }}
                onLoad={handleImageLoad}
                onError={(e) => {
                  e.target.src = getPlaceholderImage(category);
                }}
                loading="lazy"
              />
            </div>
          </div>

          {/* Loading Skeleton */}
          {!isLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          {/* Zoom Indicator */}
          {!isFullscreen && isHovering && !isZoomed && hasMultipleImages && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white text-xs px-3 py-1 rounded-full z-10">
              Hover to zoom
            </div>
          )}

          {/* Single Image Indicator */}
          {!hasMultipleImages && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white text-xs px-3 py-1 rounded-full z-10">
              Single View
            </div>
          )}

          {/* Navigation Arrows */}
          {hasMultipleImages && (
            <>
              <button
                onClick={prevImage}
                className={`absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300 ${
                  isFullscreen ? 'block' : 'hidden md:block'
                }`}
                aria-label="Previous image"
              >
                <FiChevronLeft size={24} />
              </button>
              <button
                onClick={nextImage}
                className={`absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300 ${
                  isFullscreen ? 'block' : 'hidden md:block'
                }`}
                aria-label="Next image"
              >
                <FiChevronRight size={24} />
              </button>
            </>
          )}

          {/* Controls */}
          <div className="absolute bottom-4 right-4 flex gap-2 z-10">
            {hasMultipleImages && (
              <button
                onClick={toggleZoom}
                className="bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300"
                title="Zoom"
              >
                {isZoomed ? <FiZoomOut size={18} /> : <FiZoomIn size={18} />}
              </button>
            )}
            <button
              onClick={toggleFullscreen}
              className="bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300"
              title="Fullscreen"
            >
              <FiMaximize size={18} />
            </button>
          </div>

          {/* Image Counter */}
          {hasMultipleImages && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm z-10">
              {currentIndex + 1} / {galleryImages.length}
            </div>
          )}
        </div>
      </div>

      {/* Thumbnails */}
      {hasMultipleImages && galleryImages.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2 justify-center">
          {galleryImages.map((img, index) => (
            <button
              key={index}
              onClick={() => handleThumbnailClick(index)}
              className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                currentIndex === index 
                  ? 'border-primary-600 shadow-lg ring-2 ring-primary-200' 
                  : 'border-transparent hover:border-gray-300'
              }`}
              aria-label={`View image ${index + 1}`}
            >
              <img
                src={img}
                alt={`${productName || 'Product'} - Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  e.target.src = getPlaceholderImage(category);
                }}
              />
              {currentIndex === index && (
                <div className="absolute inset-0 bg-primary-600/10"></div>
              )}
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[10px] text-center py-0.5">
                {getAngleLabel(index)}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Mobile Swipe Indicators */}
      {hasMultipleImages && galleryImages.length > 1 && (
        <div className="flex justify-center gap-1 mt-3 md:hidden">
          {galleryImages.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'w-6 bg-primary-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      )}

      {/* Single Image Note */}
      {!hasMultipleImages && (
        <div className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
          Only one image available for this product
        </div>
      )}
    </div>
  );
};

export default ProductGallery;