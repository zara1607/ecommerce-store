import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiZap, FiClock } from 'react-icons/fi';
import CountdownTimer from './CountdownTimer';
import ProductCard from './ProductCard';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../redux/slices/productSlice';

const FlashSale = () => {
  const dispatch = useDispatch();
  const { products, isLoading } = useSelector((state) => state.products);
  const [flashProducts, setFlashProducts] = useState([]);
  
  // Set end date to 24 hours from now
  const endDate = new Date().getTime() + 24 * 60 * 60 * 1000;

  // Realistic Flash Sale Products with unique IDs
  const flashSaleProducts = [
    {
      _id: 'flash-iphone-15-pro-max', // Unique ID for navigation
      name: 'Apple iPhone 15 Pro Max 256GB',
      price: 1199,
      discountPrice: 999,
      brand: 'Apple',
      category: 'Smartphones',
      stock: 15,
      rating: 4.8,
      reviews: 120,
      description: 'The ultimate iPhone with A17 Pro chip, titanium design, and pro camera system. Experience unprecedented performance with the new A17 Pro chip featuring a 6-core GPU. The 48MP main camera with quad-pixel sensor captures incredible detail.',
      features: ['A17 Pro Chip', '48MP Main Camera', 'Titanium Design', 'USB-C', '5G Capable', 'iOS 17', 'Face ID'],
      specifications: {
        display: '6.7-inch Super Retina XDR',
        processor: 'A17 Pro',
        ram: '8GB',
        storage: '256GB',
        battery: '4422mAh',
        colors: ['Natural Titanium', 'Blue Titanium', 'White Titanium', 'Black Titanium']
      },
      images: [
        'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500',
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
        'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500',
        'https://images.unsplash.com/photo-1589491165027-4e9d7daeb21d?w=500'
      ],
      isFeatured: true,
      warranty: '1 Year Apple Warranty',
      returnPolicy: '14 Days Return Policy',
      deliveryInfo: 'Free 2-day delivery'
    },
    {
      _id: 'flash-samsung-s24-ultra',
      name: 'Samsung Galaxy S24 Ultra 512GB',
      price: 1299,
      discountPrice: 1099,
      brand: 'Samsung',
      category: 'Smartphones',
      stock: 10,
      rating: 4.7,
      reviews: 98,
      description: 'AI-powered smartphone with S Pen, 200MP camera, and Galaxy AI features. Revolutionize your mobile experience with built-in AI that helps you communicate, create, and accomplish tasks more efficiently.',
      features: ['200MP Camera', 'S Pen Included', 'Galaxy AI', 'Snapdragon 8 Gen 3', '5000mAh Battery', '7 Years Updates'],
      specifications: {
        display: '6.8-inch Dynamic AMOLED 2X',
        processor: 'Snapdragon 8 Gen 3',
        ram: '12GB',
        storage: '512GB',
        battery: '5000mAh',
        colors: ['Titanium Gray', 'Titanium Black', 'Titanium Violet', 'Titanium Yellow']
      },
      images: [
        'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500',
        'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      warranty: '1 Year Samsung Warranty',
      returnPolicy: '15 Days Return Policy',
      deliveryInfo: 'Free 2-day delivery'
    },
    {
      _id: 'flash-sony-wh1000xm5',
      name: 'Sony WH-1000XM5 Headphones',
      price: 399,
      discountPrice: 299,
      brand: 'Sony',
      category: 'Electronics',
      stock: 25,
      rating: 4.6,
      reviews: 85,
      description: 'Industry-leading noise cancellation with exceptional sound quality and premium comfort. The Sony WH-1000XM5 headphones deliver an immersive audio experience with advanced noise-canceling technology.',
      features: ['Noise Cancelling', '30 Hour Battery', 'Touch Controls', 'Multipoint Connection', 'Premium Build'],
      specifications: {
        battery: '30 hours',
        connectivity: 'Bluetooth 5.2',
        noiseCancellation: 'Industry-leading',
        charging: 'USB-C Fast Charging',
        colors: ['Black', 'Silver', 'Midnight Blue']
      },
      images: [
        'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500',
        'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop'
      ],
      isFeatured: false,
      warranty: '1 Year Sony Warranty',
      returnPolicy: '14 Days Return Policy',
      deliveryInfo: 'Free delivery'
    },
    {
      _id: 'flash-macbook-pro-16',
      name: 'Apple MacBook Pro 16 M3 Max',
      price: 3499,
      discountPrice: 2999,
      brand: 'Apple',
      category: 'Laptops',
      stock: 8,
      rating: 4.9,
      reviews: 45,
      description: 'The most powerful MacBook with M3 Max chip, 48GB RAM, 1TB SSD, and stunning Liquid Retina XDR display. Perfect for professionals and creatives who demand the best performance.',
      features: ['M3 Max Chip', '48GB RAM', '1TB SSD', 'Liquid Retina XDR', '22 Hours Battery'],
      specifications: {
        processor: 'Apple M3 Max',
        ram: '48GB',
        storage: '1TB SSD',
        display: '16-inch Liquid Retina XDR',
        graphics: '40-core GPU',
        battery: '22 hours',
        colors: ['Space Black', 'Silver']
      },
      images: [
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      warranty: '1 Year Apple Warranty',
      returnPolicy: '14 Days Return Policy',
      deliveryInfo: 'Free 2-day delivery'
    },
    {
      _id: 'flash-nike-jordan-1',
      name: 'Nike Air Jordan 1 Retro High OG',
      price: 179,
      discountPrice: 139,
      brand: 'Nike',
      category: 'Shoes',
      stock: 30,
      rating: 4.7,
      reviews: 210,
      description: 'Iconic basketball shoes with premium leather, Air-Sole unit, and classic design that never goes out of style. The Air Jordan 1 continues to be a cultural icon.',
      features: ['Premium Leather', 'Air-Sole Unit', 'Cupsole Construction', 'Perforated Toe', 'Wings Logo'],
      specifications: {
        material: 'Leather',
        sole: 'Rubber',
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ['Chicago', 'Black Toe', 'Shadow']
      },
      images: [
        'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500',
        'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&h=500&fit=crop'
      ],
      isFeatured: false,
      warranty: '1 Year Nike Warranty',
      returnPolicy: '30 Days Return Policy',
      deliveryInfo: 'Free delivery'
    },
    {
      _id: 'flash-dyson-airwrap',
      name: 'Dyson Airwrap Styler Complete',
      price: 599,
      discountPrice: 499,
      brand: 'Dyson',
      category: 'Beauty',
      stock: 12,
      rating: 4.6,
      reviews: 78,
      description: 'Revolutionary hair styling tool with air technology for effortless styling without extreme heat damage. Create curls, waves, smooth and volume with the Dyson Airwrap.',
      features: ['Air Technology', '6 Attachments', 'Heat Protection', 'Intelligent Heat Control'],
      specifications: {
        attachments: '6',
        technology: 'Air Styling',
        colors: ['Silver/Nickel', 'Copper']
      },
      images: [
        'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500',
        'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500&h=500&fit=crop'
      ],
      isFeatured: false,
      warranty: '2 Year Dyson Warranty',
      returnPolicy: '30 Days Return Policy',
      deliveryInfo: 'Free delivery'
    },
    {
      _id: 'flash-samsung-watch-6',
      name: 'Samsung Galaxy Watch 6 Classic',
      price: 399,
      discountPrice: 299,
      brand: 'Samsung',
      category: 'Electronics',
      stock: 20,
      rating: 4.5,
      reviews: 67,
      description: 'Premium smartwatch with rotating bezel, advanced health features, and premium design. Track your fitness, sleep, and health with precision.',
      features: ['Rotating Bezel', 'Health Features', 'Premium Design', 'ECG Monitor', 'Blood Oxygen'],
      specifications: {
        display: 'Super AMOLED',
        colors: ['Black', 'Silver'],
        features: ['Heart Rate', 'ECG', 'Blood Oxygen']
      },
      images: [
        'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500',
        'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop'
      ],
      isFeatured: false,
      warranty: '1 Year Samsung Warranty',
      returnPolicy: '14 Days Return Policy',
      deliveryInfo: 'Free delivery'
    },
    {
      _id: 'flash-ps5-digital',
      name: 'PlayStation 5 Digital Edition',
      price: 449,
      discountPrice: 399,
      brand: 'Sony',
      category: 'Gaming',
      stock: 15,
      rating: 4.8,
      reviews: 234,
      description: 'Next-gen gaming console with ultra-fast SSD and 4K gaming capabilities. Experience lightning-fast loading with the custom SSD and immerse yourself in stunning games.',
      features: ['Ultra-Fast SSD', '4K Gaming', 'Ray Tracing', 'Digital Edition', 'DualSense Controller'],
      specifications: {
        storage: '825GB SSD',
        resolution: '4K',
        connectivity: 'WiFi 6, Bluetooth 5.0',
        colors: ['White']
      },
      images: [
        'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=500',
        'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=500&h=500&fit=crop'
      ],
      isFeatured: true,
      warranty: '1 Year Sony Warranty',
      returnPolicy: '14 Days Return Policy',
      deliveryInfo: 'Free delivery'
    }
  ];

  useEffect(() => {
    // Set the flash sale products
    setFlashProducts(flashSaleProducts);
  }, []);

  if (flashProducts.length === 0 && isLoading) {
    return (
      <section className="py-16 bg-gradient-to-r from-red-50 to-orange-50 dark:from-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center h-48">
            <div className="animate-pulse flex flex-col items-center">
              <div className="w-12 h-12 bg-red-200 rounded-full mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-32"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (flashProducts.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-gradient-to-r from-red-50 to-orange-50 dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="bg-red-500 p-3 rounded-full animate-pulse">
                <FiZap className="text-white text-2xl" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-ping"></div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-red-600 flex items-center gap-2">
                Flash Sale
                <span className="text-sm bg-red-500 text-white px-2 py-0.5 rounded-full animate-pulse">
                  🔥 HOT
                </span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Limited time deals - Up to 70% off!
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <FiClock className="text-red-500" />
              <span className="text-sm font-medium">Ends in:</span>
            </div>
            <CountdownTimer targetDate={endDate} />
          </div>
        </div>

        {/* Products Grid - 4 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {flashProducts.map((product, idx) => (
            <div key={product._id} className="relative animate-fadeInUp" style={{ animationDelay: `${idx * 100}ms` }}>
              {/* Flash Sale Badge */}
              <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
                <div className="bg-red-500 text-white px-3 py-1 rounded-md text-xs font-bold animate-pulse flex items-center gap-1">
                  <FiZap size={12} />
                  FLASH SALE
                </div>
                <div className="bg-yellow-500 text-white px-2 py-0.5 rounded-md text-xs font-bold">
                  {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
                </div>
              </div>
              
              {/* Stock Counter */}
              {product.stock <= 15 && product.stock > 0 && (
                <div className="absolute bottom-20 left-2 right-2 z-10">
                  <div className="bg-black/70 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full text-center">
                    🔥 Only {product.stock} left!
                  </div>
                </div>
              )}
              
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        
        {/* View All Button */}
        <div className="text-center mt-8">
          <Link 
            to="/products?sort=-discountPrice" 
            className="btn-primary inline-flex items-center gap-2 px-8 py-3 text-lg hover:scale-105 transition-transform duration-300"
          >
            View All Deals
            <FiZap className="animate-pulse" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FlashSale;