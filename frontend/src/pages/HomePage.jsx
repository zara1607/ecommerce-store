import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiTrendingUp, FiZap, FiStar } from 'react-icons/fi';
import HeroCarousel from '../components/common/HeroCarousel';
import FlashSale from '../components/common/FlashSale';
import FeaturedProducts from '../components/common/FeaturedProducts';
import Newsletter from '../components/common/Newsletter';
import ProductCard from '../components/common/ProductCard';
import { fetchProducts, fetchCategories } from '../redux/slices/productSlice';

const HomePage = () => {
  const dispatch = useDispatch();
  const { products, isLoading } = useSelector((state) => state.products);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);

  useEffect(() => {
    dispatch(fetchProducts({ limit: 50 }));
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    if (products && products.length > 0) {
      const availableProducts = [...products];

      // ===== 1. SELECT TRENDING PRODUCTS (Highest Rated) =====
      const trending = availableProducts
        .filter(p => p.averageRating >= 4.0)
        .sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));

      const selectedTrending = trending.slice(0, 8);

      // Remove trending products from available pool
      const remainingAfterTrending = availableProducts.filter(
        p => !selectedTrending.some(t => t._id === p._id)
      );

      // ===== 2. SELECT BEST SELLERS (Most Reviews) =====
      const bestSelling = remainingAfterTrending
        .filter(p => p.numReviews >= 20)
        .sort((a, b) => (b.numReviews || 0) - (a.numReviews || 0));

      const selectedBestSellers = bestSelling.slice(0, 4);

      // Remove best sellers from available pool
      const remainingAfterBestSellers = remainingAfterTrending.filter(
        p => !selectedBestSellers.some(b => b._id === p._id)
      );

      // ===== 3. SELECT NEW ARRIVALS (Newest Products) =====
      const newest = remainingAfterBestSellers
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      const selectedNewArrivals = newest.slice(0, 4);

      // ===== 4. SET ALL SECTIONS =====
      setTrendingProducts(selectedTrending);
      setBestSellers(selectedBestSellers);
      setNewArrivals(selectedNewArrivals);

    } else {
      // Fallback products when database is empty
      setTrendingProducts(getFallbackTrending());
      setBestSellers(getFallbackBestSellers());
      setNewArrivals(getFallbackNewArrivals());
    }
  }, [products]);

  // ===== FALLBACK PRODUCTS (When database is empty) =====
  const getFallbackTrending = () => [
    {
      _id: 'trending-iphone-15',
      name: 'Apple iPhone 15 Pro Max 256GB',
      price: 1199,
      discountPrice: 1099,
      brand: 'Apple',
      category: 'Smartphones',
      stock: 45,
      rating: 4.8,
      reviews: 120,
      description: 'The ultimate iPhone with A17 Pro chip, titanium design, and pro camera system.',
      images: [
        'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500',
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500'
      ],
      isFeatured: true,
      features: ['A17 Pro Chip', '48MP Main Camera', 'Titanium Design']
    },
    {
      _id: 'trending-samsung-s24',
      name: 'Samsung Galaxy S24 Ultra 512GB',
      price: 1299,
      discountPrice: 1199,
      brand: 'Samsung',
      category: 'Smartphones',
      stock: 35,
      rating: 4.7,
      reviews: 98,
      description: 'AI-powered smartphone with S Pen, 200MP camera, and Galaxy AI features.',
      images: [
        'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500',
        'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      features: ['200MP Camera', 'S Pen Included', 'Galaxy AI']
    },
    {
      _id: 'trending-macbook-pro',
      name: 'Apple MacBook Pro 16 M3 Max',
      price: 3499,
      discountPrice: 3199,
      brand: 'Apple',
      category: 'Laptops',
      stock: 20,
      rating: 4.9,
      reviews: 45,
      description: 'The most powerful MacBook with M3 Max chip, 48GB RAM, and 1TB SSD.',
      images: [
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      features: ['M3 Max Chip', '48GB RAM', '1TB SSD']
    },
    {
      _id: 'trending-sony-headphones',
      name: 'Sony WH-1000XM5 Headphones',
      price: 399,
      discountPrice: 349,
      brand: 'Sony',
      category: 'Electronics',
      stock: 80,
      rating: 4.6,
      reviews: 85,
      description: 'Industry-leading noise cancellation with exceptional sound quality.',
      images: [
        'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500',
        'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      features: ['Noise Cancelling', '30 Hour Battery', 'Touch Controls']
    },
    {
      _id: 'trending-nike-jordan',
      name: 'Nike Air Jordan 1 Retro High OG',
      price: 179,
      discountPrice: 159,
      brand: 'Nike',
      category: 'Shoes',
      stock: 100,
      rating: 4.7,
      reviews: 210,
      description: 'Iconic basketball shoes with premium leather and Air-Sole unit.',
      images: [
        'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500',
        'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      features: ['Premium Leather', 'Air-Sole Unit', 'Cupsole Construction']
    },
    {
      _id: 'trending-ps5',
      name: 'PlayStation 5 Digital Edition',
      price: 449,
      discountPrice: 399,
      brand: 'Sony',
      category: 'Gaming',
      stock: 25,
      rating: 4.8,
      reviews: 234,
      description: 'Next-gen gaming console with ultra-fast SSD and 4K gaming.',
      images: [
        'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=500',
        'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      features: ['Ultra-Fast SSD', '4K Gaming', 'Ray Tracing']
    },
    {
      _id: 'trending-dyson-airwrap',
      name: 'Dyson Airwrap Styler Complete',
      price: 599,
      discountPrice: 499,
      brand: 'Dyson',
      category: 'Beauty',
      stock: 15,
      rating: 4.6,
      reviews: 78,
      description: 'Revolutionary hair styling tool with air technology.',
      images: [
        'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500',
        'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      features: ['Air Technology', '6 Attachments', 'Heat Protection']
    },
    {
      _id: 'trending-galaxy-watch',
      name: 'Samsung Galaxy Watch 6 Classic',
      price: 399,
      discountPrice: 349,
      brand: 'Samsung',
      category: 'Electronics',
      stock: 60,
      rating: 4.5,
      reviews: 67,
      description: 'Premium smartwatch with rotating bezel and health features.',
      images: [
        'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500',
        'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      features: ['Rotating Bezel', 'Health Features', 'Premium Design']
    }
  ];

  const getFallbackBestSellers = () => [
    {
      _id: 'bestseller-atomic-habits',
      name: 'Atomic Habits by James Clear',
      price: 24.99,
      discountPrice: 18.99,
      brand: 'Penguin Random House',
      category: 'Books',
      stock: 200,
      rating: 4.9,
      reviews: 1500,
      description: 'Tiny Changes, Remarkable Results. #1 New York Times bestseller.',
      images: [
        'https://images.unsplash.com/photo-1589998059171-988d887df646?w=500',
        'https://images.unsplash.com/photo-1589998059171-988d887df646?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      features: ['Hardcover', '320 Pages', 'ISBN: 978-0735211292']
    },
    {
      _id: 'bestseller-rolex',
      name: 'Rolex Submariner Date',
      price: 10500,
      discountPrice: 9999,
      brand: 'Rolex',
      category: 'Watches',
      stock: 8,
      rating: 4.9,
      reviews: 32,
      description: 'Iconic luxury diver\'s watch with Oystersteel construction.',
      images: [
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      features: ['Oystersteel', 'Cerachrom Bezel', 'Date Display']
    },
    {
      _id: 'bestseller-kitchenaid',
      name: 'KitchenAid Professional Stand Mixer',
      price: 349,
      discountPrice: 299,
      brand: 'KitchenAid',
      category: 'Home & Kitchen',
      stock: 40,
      rating: 4.8,
      reviews: 156,
      description: 'Premium stand mixer with 5-quart capacity and 10-speed control.',
      images: [
        'https://images.unsplash.com/photo-1585515320310-259814577e6a?w=500',
        'https://images.unsplash.com/photo-1585515320310-259814577e6a?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      features: ['5-Quart Capacity', '10-Speed Control', 'Tilt-Head Design']
    },
    {
      _id: 'bestseller-adidas',
      name: 'Adidas Ultraboost 22 Running Shoes',
      price: 179,
      discountPrice: 149,
      brand: 'Adidas',
      category: 'Shoes',
      stock: 90,
      rating: 4.6,
      reviews: 145,
      description: 'Responsive Boost cushioning for all-day comfort.',
      images: [
        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      features: ['Boost Midsole', 'Primeknit Upper', 'Continental Rubber']
    }
  ];

  const getFallbackNewArrivals = () => [
    {
      _id: 'newarrival-pixel-9',
      name: 'Google Pixel 9 Pro 256GB',
      price: 999,
      discountPrice: 899,
      brand: 'Google',
      category: 'Smartphones',
      stock: 40,
      rating: 4.6,
      reviews: 87,
      description: 'The most advanced Pixel with Google AI, pro camera system, and 7 years of updates.',
      images: [
        'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500',
        'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      features: ['Google AI', 'Pro Camera', '7 Years Updates']
    },
    {
      _id: 'newarrival-dell-xps',
      name: 'Dell XPS 16 Ultra 9 64GB',
      price: 2899,
      discountPrice: 2699,
      brand: 'Dell',
      category: 'Laptops',
      stock: 20,
      rating: 4.7,
      reviews: 38,
      description: 'Premium ultrabook with Intel Core Ultra 9 and 64GB RAM.',
      images: [
        'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500',
        'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      features: ['Intel Core Ultra 9', '64GB RAM', '2TB SSD']
    },
    {
      _id: 'newarrival-bose-ultra',
      name: 'Bose QuietComfort Ultra Headphones',
      price: 429,
      discountPrice: 399,
      brand: 'Bose',
      category: 'Electronics',
      stock: 75,
      rating: 4.7,
      reviews: 92,
      description: 'Immersive audio with spatial noise cancellation and premium comfort.',
      images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      features: ['Spatial Audio', 'Noise Cancellation', '24-hour Battery']
    },
    {
      _id: 'newarrival-rolex-daytona',
      name: 'Rolex Daytona Chronograph',
      price: 15000,
      discountPrice: 14500,
      brand: 'Rolex',
      category: 'Watches',
      stock: 8,
      rating: 4.9,
      reviews: 28,
      description: 'Legendary chronograph with premium design and great performance.',
      images: [
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      features: ['Automatic Movement', 'Chronograph', 'Premium Design']
    }
  ];

  if (isLoading && products.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mb-4"></div>
        <p className="text-gray-600 dark:text-gray-400">Loading amazing products...</p>
      </div>
    );
  }

  const SectionHeader = ({ title, subtitle, icon, viewAllLink = '/products' }) => (
    <div className="flex flex-wrap items-center justify-between mb-8">
      <div className="flex items-center gap-3">
        {icon && <div className="text-2xl">{icon}</div>}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
            {title}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm">{subtitle}</p>
        </div>
      </div>
      <Link
        to={viewAllLink}
        className="text-primary-600 hover:text-primary-700 flex items-center gap-2 group font-semibold text-sm"
      >
        <span>View All</span>
        <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );

  // Category data for banners with CORRECT URLs
  const categories = [
    { name: 'Electronics', slug: 'electronics', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80' },
    { name: 'Smartphones', slug: 'smartphones', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80' },
    { name: 'Laptops', slug: 'laptops', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80' },
    { name: 'Fashion', slug: 'fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80' },
    { name: 'Shoes', slug: 'shoes', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80' },
    { name: 'Watches', slug: 'watches', image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&q=80' },
    { name: 'Books', slug: 'books', image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80' },
    { name: 'Home & Kitchen', slug: 'home-kitchen', image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80' }
  ];

  return (
    <div>
      <HeroCarousel />

      {/* Featured Products - Uses separate component with its own products */}
      <FeaturedProducts />

      {/* Flash Sale - Uses separate component with its own products */}
      <FlashSale />

      {/* Trending Now Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Trending Now"
            subtitle="Most popular items this week"
            icon="🔥"
          />

          {trendingProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No trending products available</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {trendingProducts.slice(0, 8).map((product, idx) => (
                <div
                  key={product._id}
                  className="relative animate-fadeInUp"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="absolute top-2 left-2 z-10">
                    <div className="bg-orange-500 text-white px-3 py-1 rounded-md text-xs font-bold flex items-center gap-1 animate-pulse">
                      <FiTrendingUp size={12} />
                      Trending
                    </div>
                  </div>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Best Sellers"
            subtitle="Customer favorites"
            icon="⭐"
          />

          {bestSellers.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No best sellers available</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {bestSellers.slice(0, 4).map((product, idx) => (
                <div
                  key={product._id}
                  className="relative animate-fadeInUp"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="absolute top-2 left-2 z-10">
                    <div className="bg-green-500 text-white px-3 py-1 rounded-md text-xs font-bold flex items-center gap-1">
                      ⭐ Best Seller
                    </div>
                  </div>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="New Arrivals"
            subtitle="Fresh products just added"
            icon="✨"
          />

          {newArrivals.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No new arrivals available</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {newArrivals.slice(0, 4).map((product, idx) => (
                <div
                  key={product._id}
                  className="relative animate-fadeInUp"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="absolute top-2 left-2 z-10">
                    <div className="bg-blue-500 text-white px-3 py-1 rounded-md text-xs font-bold flex items-center gap-1">
                      ✨ New
                    </div>
                  </div>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Category Banners */}
      <section
        id="categories-section"
        className="py-16 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
              Shop by Category
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Find exactly what you're looking for
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/category/${category.slug}`}
                className="group relative overflow-hidden rounded-2xl shadow-lg h-40 md:h-48 transition-all duration-500 transform hover:scale-105"
              >
                <div className="absolute inset-0">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                </div>
                <div className="absolute inset-0 flex flex-col justify-end p-4 text-white">
                  <h3 className="text-xl md:text-2xl font-bold mb-1">{category.name}</h3>
                  <p className="text-sm opacity-90">Shop Now →</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/products" className="btn-primary inline-flex items-center gap-2">
              View All Categories <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
};

export default HomePage;