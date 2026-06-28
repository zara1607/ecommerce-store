import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../redux/slices/productSlice';
import ProductCard from './ProductCard';

const FeaturedProducts = () => {
  const dispatch = useDispatch();
  const { products, isLoading } = useSelector((state) => state.products);
  const [featuredProducts, setFeaturedProducts] = useState([]);

  // Premium featured products (different from Flash Sale and Trending)
  const premiumFeaturedProducts = [
    {
      _id: 'featured-iphone-15-pro',
      name: 'Apple iPhone 15 Pro 256GB',
      price: 1099,
      discountPrice: 999,
      brand: 'Apple',
      category: 'Smartphones',
      stock: 45,
      rating: 4.8,
      reviews: 95,
      description: 'Professional-grade iPhone with A17 Pro chip, advanced camera system, and lightweight titanium design.',
      images: [
        'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500',
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
        'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500'
      ],
      isFeatured: true,
      badge: 'Editor\'s Choice',
      features: ['A17 Pro Chip', '48MP Main Camera', 'Titanium Design']
    },
    {
      _id: 'featured-dell-xps-14',
      name: 'Dell XPS 14 Ultra 7 32GB',
      price: 1699,
      discountPrice: 1599,
      brand: 'Dell',
      category: 'Laptops',
      stock: 30,
      rating: 4.7,
      reviews: 38,
      description: 'Powerful 14-inch laptop with Intel Core Ultra 7, great performance, and premium build.',
      images: [
        'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500',
        'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      badge: 'Premium Pick',
      features: ['Intel Core Ultra 7', '32GB RAM', '1TB SSD']
    },
    {
      _id: 'featured-bose-qc-45',
      name: 'Bose QuietComfort 45 Headphones',
      price: 329,
      discountPrice: 279,
      brand: 'Bose',
      category: 'Electronics',
      stock: 80,
      rating: 4.6,
      reviews: 72,
      description: 'Great noise-canceling headphones with premium comfort and sound quality.',
      images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      badge: 'Top Rated',
      features: ['Noise Cancelling', '24-hour Battery', 'Comfortable Fit']
    },
    {
      _id: 'featured-puma-rsx',
      name: 'Puma RS-X Sneakers',
      price: 129,
      discountPrice: 99,
      brand: 'Puma',
      category: 'Shoes',
      stock: 90,
      rating: 4.4,
      reviews: 89,
      description: 'Retro-inspired sneakers with RS cushioning and bold design.',
      images: [
        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      badge: 'Style Icon',
      features: ['RS Cushioning', 'Retro Design', 'Mesh Upper']
    },
    {
      _id: 'featured-omega-speedmaster',
      name: 'Omega Speedmaster Professional',
      price: 6800,
      discountPrice: 6299,
      brand: 'Omega',
      category: 'Watches',
      stock: 15,
      rating: 4.8,
      reviews: 28,
      description: 'The legendary Moonwatch with manual-winding movement and timeless design.',
      images: [
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      badge: 'Luxury',
      features: ['Manual-Winding', 'Tachymeter Bezel', 'Sapphire Crystal']
    },
    {
      _id: 'featured-xbox-series-s',
      name: 'Xbox Series S 512GB',
      price: 299,
      discountPrice: 269,
      brand: 'Microsoft',
      category: 'Gaming',
      stock: 35,
      rating: 4.5,
      reviews: 189,
      description: 'Compact gaming console with great performance and value.',
      images: [
        'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=500',
        'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      badge: 'Great Value',
      features: ['512GB SSD', '4K Gaming', 'Quick Resume']
    },
    {
      _id: 'featured-lamer-cream',
      name: 'La Mer Crème de la Mer',
      price: 395,
      discountPrice: 349,
      brand: 'La Mer',
      category: 'Beauty',
      stock: 40,
      rating: 4.7,
      reviews: 67,
      description: 'Luxurious moisturizing cream with great hydration and rejuvenation.',
      images: [
        'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500',
        'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      badge: 'Luxury Skincare',
      features: ['Deep Hydration', 'Anti-Aging', 'Premium Ingredients']
    },
    {
      _id: 'featured-levis-jeans',
      name: "Levi's 501 Original Jeans",
      price: 89,
      discountPrice: 69,
      brand: "Levi's",
      category: 'Fashion',
      stock: 120,
      rating: 4.5,
      reviews: 234,
      description: 'Classic straight fit jeans with timeless design and great comfort.',
      images: [
        'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500',
        'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      badge: 'Classic',
      features: ['100% Cotton', 'Straight Fit', '5 Pockets']
    }
  ];

  useEffect(() => {
    if (products && products.length > 0) {
      // Try to get featured products from database
      const featured = products.filter(p => p.isFeatured === true);
      if (featured.length > 0) {
        setFeaturedProducts(featured.slice(0, 8));
      } else {
        setFeaturedProducts(premiumFeaturedProducts);
      }
    } else {
      setFeaturedProducts(premiumFeaturedProducts);
    }
  }, [products]);

  if (featuredProducts.length === 0 && isLoading) {
    return (
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center h-48">
            <div className="animate-pulse flex flex-col items-center">
              <div className="w-12 h-12 bg-gray-200 rounded-full mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-32"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (featuredProducts.length === 0) {
    return null;
  }

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
              Featured Products
            </h2>
            <p className="text-gray-600 dark:text-gray-400">Hand-picked premium products just for you</p>
          </div>
          <Link 
            to="/products" 
            className="text-primary-600 hover:text-primary-700 flex items-center gap-2 group font-semibold"
          >
            <span>View All</span>
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {featuredProducts.slice(0, 8).map((product, idx) => (
            <div 
              key={product._id} 
              className="relative animate-fadeInUp" 
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {product.badge && (
                <div className="absolute top-2 left-2 z-10">
                  <div className="bg-primary-600 text-white px-3 py-1 rounded-md text-xs font-bold uppercase">
                    {product.badge}
                  </div>
                </div>
              )}
              {product.discountPrice && (
                <div className="absolute top-12 left-2 z-10">
                  <div className="bg-red-500 text-white px-2 py-0.5 rounded-md text-xs font-bold">
                    {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
                  </div>
                </div>
              )}
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;