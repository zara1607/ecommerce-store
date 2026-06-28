import { useState } from 'react';
import { Link } from 'react-router-dom';  // ← ADD THIS IMPORT
import { FiChevronDown, FiChevronUp, FiSearch, FiHelpCircle } from 'react-icons/fi';
import Breadcrumbs from '../components/common/Breadcrumbs';

const FAQPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedIndex, setExpandedIndex] = useState(null);

  const faqCategories = [
    {
      name: 'Orders & Payment',
      icon: '💳',
      questions: [
        {
          q: 'How do I place an order?',
          a: 'Simply browse our products, select the items you want, add them to your cart, and proceed to checkout. You\'ll need to provide shipping information and choose a payment method to complete your order.'
        },
        {
          q: 'What payment methods do you accept?',
          a: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Google Pay, Apple Pay, and Cash on Delivery (for select locations).'
        },
        {
          q: 'Is it safe to use my credit card on your site?',
          a: 'Yes, absolutely! We use industry-standard SSL encryption to protect your payment information. We never store your credit card details on our servers.'
        },
        {
          q: 'Can I modify my order after placing it?',
          a: 'You can modify your order within 1 hour of placing it. Contact our support team immediately with your order number and the changes you\'d like to make.'
        }
      ]
    },
    {
      name: 'Shipping & Delivery',
      icon: '🚚',
      questions: [
        {
          q: 'How long does shipping take?',
          a: 'Standard shipping takes 3-5 business days. Express shipping delivers in 1-2 business days. Free shipping is available on orders over $50.'
        },
        {
          q: 'Do you ship internationally?',
          a: 'Yes, we ship to over 50 countries worldwide. International shipping times vary by destination and typically take 5-10 business days.'
        },
        {
          q: 'How can I track my order?',
          a: 'You\'ll receive a tracking number via email once your order ships. You can also track your order in your account dashboard under "My Orders".'
        },
        {
          q: 'What if my package is lost or damaged?',
          a: 'If your package is lost or arrives damaged, please contact our support team within 48 hours. We\'ll either send a replacement or issue a full refund.'
        }
      ]
    },
    {
      name: 'Returns & Refunds',
      icon: '🔄',
      questions: [
        {
          q: 'What is your return policy?',
          a: 'We offer a 30-day return policy on most items. Products must be unused, in original packaging, and accompanied by proof of purchase.'
        },
        {
          q: 'How do I return an item?',
          a: 'To initiate a return, log into your account, go to "My Orders", select the order, and click "Return Item". Follow the instructions to complete the return process.'
        },
        {
          q: 'How long do refunds take?',
          a: 'Refunds are processed within 5-7 business days after we receive and inspect the returned item. The refund will be credited to your original payment method.'
        },
        {
          q: 'Do I have to pay for return shipping?',
          a: 'If the return is due to our error (wrong item, defective product), we\'ll cover the shipping cost. For other returns, shipping fees are the customer\'s responsibility.'
        }
      ]
    },
    {
      name: 'Account & Security',
      icon: '🔒',
      questions: [
        {
          q: 'How do I create an account?',
          a: 'Click on the "Login" button in the top right corner and select "Create Account". Fill in your details, verify your email, and you\'re all set!'
        },
        {
          q: 'I forgot my password. What should I do?',
          a: 'Click on "Forgot Password" on the login page. You\'ll receive an email with instructions to reset your password. Follow the link to create a new password.'
        },
        {
          q: 'How do I change my account information?',
          a: 'Log into your account, go to "My Profile", and click "Edit Profile". You can update your name, email, phone number, and address from there.'
        },
        {
          q: 'Is my personal information secure?',
          a: 'Yes, we take data security seriously. We use encryption and secure servers to protect your personal information. We never share your data with third parties without your consent.'
        }
      ]
    },
    {
      name: 'Products & Stock',
      icon: '📦',
      questions: [
        {
          q: 'Are all products genuine?',
          a: 'Yes, we source all products directly from authorized distributors and manufacturers. We guarantee 100% authentic products.'
        },
        {
          q: 'What if a product is out of stock?',
          a: 'If a product is out of stock, you can sign up for stock alerts. You\'ll receive a notification when the product is back in stock.'
        },
        {
          q: 'Can I see product reviews?',
          a: 'Absolutely! Every product page includes customer reviews and ratings. We encourage all customers to leave honest reviews to help others make informed decisions.'
        },
        {
          q: 'What is your price match policy?',
          a: 'If you find a lower price on a competitor\'s site, we\'ll match it. Simply contact our support team with proof of the lower price before making your purchase.'
        }
      ]
    }
  ];

  const toggleQuestion = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const filteredCategories = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(q =>
      q.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.a.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <Breadcrumbs />
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-xl opacity-90">
              Find answers to the most common questions about shopping at ShopHub.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search for answers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
          </div>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-8">
          {filteredCategories.map((category, catIdx) => (
            <div key={catIdx} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
              <div className="p-6 border-b dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{category.icon}</span>
                  <h2 className="text-2xl font-bold">{category.name}</h2>
                </div>
              </div>
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {category.questions.map((item, idx) => {
                  const questionIndex = `${catIdx}-${idx}`;
                  const isExpanded = expandedIndex === questionIndex;
                  
                  return (
                    <div key={idx}>
                      <button
                        onClick={() => toggleQuestion(questionIndex)}
                        className="w-full px-6 py-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors flex justify-between items-center"
                      >
                        <span className="font-medium">{item.q}</span>
                        {isExpanded ? <FiChevronUp /> : <FiChevronDown />}
                      </button>
                      {isExpanded && (
                        <div className="px-6 pb-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-16">
            <FiHelpCircle className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No results found</h3>
            <p className="text-gray-500 dark:text-gray-400">Try searching with different keywords</p>
          </div>
        )}

        {/* Contact Support */}
        <div className="mt-12 bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold mb-2">Still have questions?</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Our support team is here to help you 24/7.
          </p>
          <Link to="/contact" className="btn-primary inline-block">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;