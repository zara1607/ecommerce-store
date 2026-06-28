import Breadcrumbs from '../components/common/Breadcrumbs';

const TermsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-gradient-to-r from-primary-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <Breadcrumbs />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms & Conditions</h1>
          <p className="text-lg opacity-90">Last Updated: January 2024</p>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <div className="prose dark:prose-invert max-w-none">
            <h2>1. Acceptance of Terms</h2>
            <p>By using ShopHub, you agree to these Terms & Conditions. If you do not agree, please do not use our services.</p>

            <h2>2. User Accounts</h2>
            <p>When you create an account with us:</p>
            <ul>
              <li>You are responsible for maintaining account security</li>
              <li>You agree to provide accurate and complete information</li>
              <li>You must notify us immediately of any unauthorized account use</li>
              <li>You are responsible for all activities under your account</li>
            </ul>

            <h2>3. Product Information</h2>
            <p>We strive to provide accurate product descriptions, but we do not warrant that:</p>
            <ul>
              <li>Product descriptions are complete or error-free</li>
              <li>Images perfectly represent the actual product</li>
              <li>Products will be available at all times</li>
            </ul>

            <h2>4. Pricing and Payments</h2>
            <ul>
              <li>All prices are in USD and subject to change</li>
              <li>We reserve the right to correct any pricing errors</li>
              <li>Payment must be completed before order processing</li>
              <li>We accept major credit cards, PayPal, and other secure payment methods</li>
            </ul>

            <h2>5. Shipping and Delivery</h2>
            <ul>
              <li>Delivery times are estimates and not guaranteed</li>
              <li>We are not responsible for delays caused by carriers or customs</li>
              <li>Shipping costs are calculated at checkout</li>
              <li>Free shipping on orders over $50 (domestic only)</li>
            </ul>

            <h2>6. Returns and Refunds</h2>
            <ul>
              <li>30-day return policy on most items</li>
              <li>Items must be unused and in original packaging</li>
              <li>Return shipping costs are the customer's responsibility</li>
              <li>Refunds processed within 5-7 business days of receipt</li>
            </ul>

            <h2>7. Intellectual Property</h2>
            <p>All content on ShopHub is our intellectual property and may not be used without permission.</p>

            <h2>8. Limitation of Liability</h2>
            <p>ShopHub is not liable for any indirect, incidental, or consequential damages arising from use of our services.</p>

            <h2>9. Changes to Terms</h2>
            <p>We reserve the right to update these terms at any time. Continued use constitutes acceptance of the updated terms.</p>

            <h2>10. Contact Us</h2>
            <p>For questions about these terms, contact us at:</p>
            <p><strong>Email:</strong> legal@shophub.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;