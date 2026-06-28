import { Link } from 'react-router-dom';  // ← ADD THIS IMPORT
import { useState } from 'react';
import { FiShield, FiClock, FiRefreshCw, FiCheckCircle, FiAlertCircle, FiTruck } from 'react-icons/fi';
import Breadcrumbs from '../components/common/Breadcrumbs';

const ReturnsPage = () => {
  const steps = [
    { icon: FiClock, title: '1. Request Return', desc: 'Log in to your account and go to "My Orders". Select the order and click "Return Item".' },
    { icon: FiTruck, title: '2. Ship Back', desc: 'Print the return label and ship the item back to us. Keep the tracking number for reference.' },
    { icon: FiShield, title: '3. Quality Check', desc: 'We inspect the returned item within 2-3 business days of receiving it.' },
    { icon: FiRefreshCw, title: '4. Refund Issued', desc: 'Your refund will be processed within 5-7 business days after inspection.' }
  ];

  const returnPolicy = [
    { condition: 'Items must be unused and in original packaging', icon: FiCheckCircle },
    { condition: '30-day return window from date of delivery', icon: FiClock },
    { condition: 'Proof of purchase required (order number)', icon: FiShield },
    { condition: 'Original tags and labels must be attached', icon: FiCheckCircle },
    { condition: 'Electronic items must be in original condition', icon: FiCheckCircle }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-gradient-to-r from-primary-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <Breadcrumbs />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Returns & Refunds</h1>
          <p className="text-xl opacity-90">We want you to be completely satisfied with your purchase.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Return Policy Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
            <div className="text-4xl mb-3">🔄</div>
            <h3 className="font-semibold text-lg">30-Day Returns</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Return items within 30 days</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
            <div className="text-4xl mb-3">💵</div>
            <h3 className="font-semibold text-lg">Full Refunds</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Money-back guarantee</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
            <div className="text-4xl mb-3">🚚</div>
            <h3 className="font-semibold text-lg">Free Returns</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Free shipping on returns</p>
          </div>
        </div>

        {/* Return Process */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center">How to Return an Item</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
                <div className="w-14 h-14 bg-primary-50 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="text-2xl text-primary-600" />
                </div>
                <h4 className="font-semibold mb-2">{step.title}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Return Conditions */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Return Policy Conditions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {returnPolicy.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <item.icon className="text-green-500" />
                <span className="text-gray-700 dark:text-gray-300">{item.condition}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ About Returns */}
        <div className="bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">How long do refunds take?</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Refunds are processed within 5-7 business days after we receive your return.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Can I exchange an item?</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Yes, we offer exchanges for items of equal value. Contact our support team to initiate an exchange.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">What if I received a defective item?</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">We apologize! Please contact us immediately and we'll arrange a replacement at no extra cost.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Do I need to pay return shipping?</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">We provide free return shipping for most orders. You'll receive a prepaid label with your return authorization.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnsPage;