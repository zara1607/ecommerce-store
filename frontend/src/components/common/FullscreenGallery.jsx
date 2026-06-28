import { useState, useEffect } from 'react';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { getPlaceholderImage } from '../../utils/helpers';

const FullscreenGallery = ({ images = [], initialIndex = 0, onClose, productName, category }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isLoading, setIsLoading] = useState(true);

  // Get unique valid images only - NO DUPLICATION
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
    
    // Remove duplicates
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

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && hasMultipleImages) nextImage();
      if (e.key === 'ArrowLeft' && hasMultipleImages) prevImage();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, hasMultipleImages]);

  const nextImage = () => {
    if (hasMultipleImages) {
      setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
      setIsLoading(true);
    }
  };

  const prevImage = () => {
    if (hasMultipleImages) {
      setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
      setIsLoading(true);
    }
  };

  const currentImage = galleryImages[currentIndex] || getPlaceholderImage(category);

  // Get angle label
  const getAngleLabel = (index) => {
    if (!hasMultipleImages) return '';
    const labels = ['Front View', 'Side View', 'Back View', 'Detail View', 'Top View'];
    return labels[index % labels.length] || `View ${index + 1}`;
  };

  return (
    <div className="fixed inset-0 z-[1000] bg-black flex items-center justify-center animate-fadeIn">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-20 text-white hover:text-gray-300 transition-colors"
      >
        <FiX size={32} />
      </button>

      {/* Navigation - Only if multiple images */}
      {hasMultipleImages && (
        <>
          <button
            onClick={prevImage}
            className="absolute left-4 z-20 text-white hover:text-gray-300 p-2 rounded-full bg-black/50 hover:bg-black/70 transition-all duration-300"
          >
            <FiChevronLeft size={32} />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 z-20 text-white hover:text-gray-300 p-2 rounded-full bg-black/50 hover:bg-black/70 transition-all duration-300"
          >
            <FiChevronRight size={32} />
          </button>
        </>
      )}

      {/* Image */}
      <div className="w-full h-full flex items-center justify-center p-12">
        <img
          src={currentImage}
          alt={`${productName || 'Product'} - ${getAngleLabel(currentIndex) || 'Fullscreen View'}`}
          className={`max-w-full max-h-full object-contain transition-opacity duration-300 ${
            isLoading ? 'opacity-0' : 'opacity-100'
          }`}
          onLoad={() => setIsLoading(false)}
          onError={(e) => {
            e.target.src = getPlaceholderImage(category);
          }}
        />
      </div>

      {/* Counter - Only if multiple images */}
      {hasMultipleImages && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white text-sm bg-black/50 px-4 py-2 rounded-full">
          {currentIndex + 1} / {galleryImages.length}
        </div>
      )}

      {/* Single Image Note */}
      {!hasMultipleImages && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white text-sm bg-black/50 px-4 py-2 rounded-full">
          Single View
        </div>
      )}

      {/* Thumbnails - Only if multiple images */}
      {hasMultipleImages && galleryImages.length > 1 && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2">
          {galleryImages.map((img, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                index === currentIndex 
                  ? 'border-white' 
                  : 'border-transparent opacity-50 hover:opacity-100'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default FullscreenGallery;