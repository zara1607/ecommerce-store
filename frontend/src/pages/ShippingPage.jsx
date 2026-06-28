import { Link } from 'react-router-dom';  // ← ADD THIS IMPORT (if needed)
import { FiTruck, FiClock, FiGlobe, FiPackage, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import Breadcrumbs from '../components/common/Breadcrumbs';

const ShippingPage = () => {
  const shippingMethods = [
    {
      name: 'Standard Shipping',
      icon: FiTruck,
      price: 'Free on orders over $50',
      time: '3-5 business days',
      features: ['Free tracking', 'Delivery confirmation']
    },
    {
      name: 'Express Shipping',
      icon: FiClock,
      price: '$9.99',
      time: '1-2 business days',
      features: ['Priority handling', 'Real-time tracking', 'SMS updates']
    },
    {
      name: 'International Shipping',
      icon: FiGlobe,
      price: '$19.99',
      time: '5-10 business days',
      features: ['Customs clearance', 'DDP shipping', 'Global tracking']
    },
    {
      name: 'Same Day Delivery',
      icon: FiPackage,
      price: '$14.99',
      time: 'Same day (orders before 2pm)',
      features: ['Local delivery', 'Contactless drop-off', 'Live tracking']
    }
  ];

  const shippingZones = [
    { zone: 'USA', time: '3-5 days', cost: 'Free over $50' },
    { zone: 'Canada', time: '5-7 days', cost: '$14.99' },
    { zone: 'UK & Europe', time: '7-10 days', cost: '$19.99' },
    { zone: 'Asia Pacific', time: '10-14 days', cost: '$24.99' },
    { zone: 'Rest of World', time: '14-21 days', cost: '$29.99' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-gradient-to-r from-primary-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <Breadcrumbs />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Shipping Information</h1>
          <p className="text-xl opacity-90">Fast, reliable shipping to your doorstep.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Shipping Methods */}
        <h2 className="text-3xl font-bold mb-8 text-center">Shipping Methods</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {shippingMethods.map((method, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-primary-50 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <method.icon className="text-2xl text-primary-600" />
              </div>
              <h3 className="font-semibold text-lg">{method.name}</h3>
              <p className="text-sm text-primary-600 font-medium">{method.price}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{method.time}</p>
              <ul className="mt-3 space-y-1 text-xs text-gray-500 dark:text-gray-400">
                {method.features.map((feature, i) => (
                  <li key={i} className="flex items-center justify-center gap-1">
                    <FiCheckCircle className="text-green-500" size={12} /> {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Shipping Zones */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">International Shipping Zones</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-700">
                  <th className="px-4 py-3 text-left text-sm font-semibold">Zone</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Delivery Time</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Shipping Cost</th>
                </tr>
              </thead>
              <tbody>
                {shippingZones.map((zone, idx) => (
                  <tr key={idx} className="border-t dark:border-gray-700">
                    <td className="px-4 py-3">{zone.zone}</td>
                    <td className="px-4 py-3">{zone.time}</td>
                    <td className="px-4 py-3">{zone.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Shipping Policy */}
        <div className="bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-4">Shipping Policy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Order Processing</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Orders are processed within 24 hours of placement. You'll receive a confirmation email with tracking information once your order ships.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Shipping Carriers</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">We partner with UPS, FedEx, DHL, and USPS for reliable delivery. You can choose your preferred carrier at checkout.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Tracking Orders</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Track your order in real-time using the tracking number provided in your shipping confirmation email or through your account dashboard.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Shipping Address</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Please ensure your shipping address is accurate. We cannot be responsible for delays or issues caused by incorrect addresses.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingPage;