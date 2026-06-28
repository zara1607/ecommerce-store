import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight, FiShoppingBag } from 'react-icons/fi';

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const slides = [
    {
      id: 1,
      title: "Summer Sale Extravaganza",
      subtitle: "Up to 70% Off on Selected Items",
      description: "Shop the latest trends at unbeatable prices",
      buttonText: "Shop Now",
      buttonLink: "/products",
      image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&q=80",
      mobileImage: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80",
      bgGradient: "from-pink-600/80 to-rose-600/80"
    },
    {
      id: 2,
      title: "Electronics Bonanza",
      subtitle: "Latest Gadgets at Best Prices",
      description: "iPhone 15 Pro, Samsung S24, MacBook M3 and more",
      buttonText: "Explore Electronics",
      buttonLink: "/products?category=Electronics",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200&q=80",
      mobileImage: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80",
      bgGradient: "from-blue-600/80 to-cyan-600/80"
    },
    {
      id: 3,
      title: "Premium Fashion Collection",
      subtitle: "Upgrade Your Wardrobe",
      description: "Designer brands, exclusive collections",
      buttonText: "Shop Fashion",
      buttonLink: "/products?category=Fashion",
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&q=80",
      mobileImage: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80",
      bgGradient: "from-purple-600/80 to-indigo-600/80"
    },
    {
      id: 4,
      title: "Flash Sale 🔥",
      subtitle: "Limited Time Offer",
      description: "Grab your favorites before they're gone",
      buttonText: "View Deals",
      buttonLink: "/products?sort=-discountPrice",
      image: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=1200&q=80",
      mobileImage: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=600&q=80",
      bgGradient: "from-red-600/80 to-orange-600/80"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isTransitioning) {
        setIsTransitioning(true);
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setTimeout(() => setIsTransitioning(false), 1000);
      }
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length, isTransitioning]);

  const nextSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setTimeout(() => setIsTransitioning(false), 1000);
    }
  };

  const prevSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      setTimeout(() => setIsTransitioning(false), 1000);
    }
  };

  return (
    <div className="relative h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 transform ${
            index === currentSlide ? 'translate-x-0 opacity-100 z-10' : 'translate-x-full opacity-0 z-0'
          }`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <picture>
              <source media="(max-width: 640px)" srcSet={slide.mobileImage} />
              <source media="(min-width: 641px)" srcSet={slide.image} />
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </picture>
            {/* Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgGradient}`}></div>
            {/* Additional Overlay for better text readability */}
            <div className="absolute inset-0 bg-black/20"></div>
          </div>

          {/* Content */}
          <div className="relative h-full flex items-center z-10">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl text-white">
                <span className="text-sm font-semibold uppercase tracking-wider bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full inline-block mb-4 animate-fadeInUp">
                  {slide.subtitle}
                </span>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 animate-fadeInUp animation-delay-200 leading-tight">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-xl lg:text-2xl mb-8 opacity-90 animate-fadeInUp animation-delay-400">
                  {slide.description}
                </p>
                <Link
                  to={slide.buttonLink}
                  className="inline-flex items-center gap-2 bg-white text-gray-900 hover:bg-gray-100 px-6 md:px-8 py-2 md:py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 animate-fadeInUp animation-delay-600 shadow-lg"
                >
                  <FiShoppingBag />
                  {slide.buttonText}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300 z-20 backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <FiChevronLeft size={20} className="md:w-6 md:h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300 z-20 backdrop-blur-sm"
        aria-label="Next slide"
      >
        <FiChevronRight size={20} className="md:w-6 md:h-6" />
      </button>
      
      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 ${
              index === currentSlide ? 'w-8 bg-white' : 'w-2 h-2 bg-white/50'
            } h-2 rounded-full`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;