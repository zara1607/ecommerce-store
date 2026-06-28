import { useState, useEffect } from 'react';
import { FiAward, FiTarget, FiEye, FiUsers, FiTruck, FiShield, FiStar, FiTrendingUp } from 'react-icons/fi';
import Breadcrumbs from '../components/common/Breadcrumbs';

const AboutPage = () => {
  const [stats, setStats] = useState({
    customers: '2.5M+',
    products: '50K+',
    orders: '1.2M+',
    satisfaction: '98%'
  });

  const values = [
    {
      icon: FiAward,
      title: 'Quality First',
      description: 'We never compromise on quality. Every product is carefully vetted before reaching our customers.'
    },
    {
      icon: FiTarget,
      title: 'Customer Centric',
      description: 'Our customers are at the heart of everything we do. Your satisfaction is our top priority.'
    },
    {
      icon: FiEye,
      title: 'Innovation',
      description: 'We constantly evolve and innovate to bring you the best shopping experience possible.'
    },
    {
      icon: FiUsers,
      title: 'Community',
      description: 'We believe in building a community of happy shoppers who trust and love our brand.'
    }
  ];

  const services = [
    { icon: FiTruck, title: 'Fast Delivery', desc: 'Free delivery on orders over $50' },
    { icon: FiShield, title: 'Secure Shopping', desc: '100% secure payment protection' },
    { icon: FiStar, title: 'Quality Products', desc: 'Curated selection of premium products' },
    { icon: FiTrendingUp, title: 'Best Prices', desc: 'Price match guarantee' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-primary-600 to-purple-600 text-white py-16">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <Breadcrumbs />
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About ShopHub</h1>
            <p className="text-xl opacity-90">
              We're on a mission to revolutionize online shopping by delivering quality, value, and exceptional service to millions of customers worldwide.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {Object.entries(stats).map(([key, value]) => (
            <div key={key} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
              <div className="text-3xl font-bold text-primary-600 mb-1">{value}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 capitalize">{key}</div>
            </div>
          ))}
        </div>

        {/* Our Story */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Founded in 2024, ShopHub started with a simple mission: to make quality products accessible to everyone at fair prices. 
              What began as a small online store has grown into a trusted shopping destination for millions of customers across the globe.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-4">
              Today, we offer a curated selection of products across 12 categories, from electronics to fashion, home goods to beauty. 
              We work directly with manufacturers and trusted suppliers to ensure every product meets our high standards of quality and value.
            </p>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold mb-4 text-primary-600">Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              To create the most trusted and convenient online shopping experience, offering quality products at the best prices 
              while maintaining the highest standards of customer service and satisfaction.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold mb-4 text-primary-600">Our Vision</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              To become the world's most customer-centric online marketplace, where every shopping experience is seamless, 
              enjoyable, and exceeds expectations.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
                <div className="inline-flex p-3 bg-primary-50 dark:bg-primary-900/20 rounded-full mb-4">
                  <value.icon className="text-3xl text-primary-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-8 text-center">What We Offer</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <div key={idx} className="text-center">
                <div className="inline-flex p-3 bg-gray-50 dark:bg-gray-700 rounded-full mb-3">
                  <service.icon className="text-2xl text-primary-600" />
                </div>
                <h4 className="font-semibold">{service.title}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;