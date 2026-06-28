import { Link } from 'react-router-dom';
import { FiHelpCircle, FiMail, FiPhone, FiMessageCircle, FiBookOpen, FiShield, FiTruck, FiRefreshCw } from 'react-icons/fi';
import Breadcrumbs from '../components/common/Breadcrumbs';

const HelpPage = () => {
  const helpTopics = [
    { icon: FiBookOpen, title: 'Getting Started', desc: 'Learn how to create an account and place your first order', link: '/faq' },
    { icon: FiTruck, title: 'Shipping & Delivery', desc: 'Track your orders and learn about shipping options', link: '/shipping' },
    { icon: FiRefreshCw, title: 'Returns & Refunds', desc: 'Learn about our return policy and how to return items', link: '/returns' },
    { icon: FiShield, title: 'Account Security', desc: 'Keep your account safe and secure', link: '/faq' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-gradient-to-r from-primary-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <Breadcrumbs />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Help Center</h1>
          <p className="text-xl opacity-90">How can we help you?</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Help Topics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {helpTopics.map((topic, idx) => (
            <Link key={idx} to={topic.link} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-primary-50 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <topic.icon className="text-2xl text-primary-600" />
              </div>
              <h3 className="font-semibold">{topic.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{topic.desc}</p>
            </Link>
          ))}
        </div>

        {/* Contact Options */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-6">Still Need Help?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <FiMail className="text-4xl text-primary-600 mx-auto mb-3" />
              <h4 className="font-semibold">Email Us</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">support@shophub.com</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Response within 24 hours</p>
            </div>
            <div>
              <FiPhone className="text-4xl text-primary-600 mx-auto mb-3" />
              <h4 className="font-semibold">Call Us</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">+1 234 567 890</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Mon-Sat, 9AM-9PM</p>
            </div>
            <div>
              <FiMessageCircle className="text-4xl text-primary-600 mx-auto mb-3" />
              <h4 className="font-semibold">Live Chat</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">Chat with our support team</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Available 24/7</p>
            </div>
          </div>
          <Link to="/contact" className="btn-primary inline-block mt-6">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;  // ← This was missing