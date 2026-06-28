import Breadcrumbs from '../components/common/Breadcrumbs';

const PrivacyPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-gradient-to-r from-primary-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <Breadcrumbs />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-lg opacity-90">Last Updated: January 2024</p>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <div className="prose dark:prose-invert max-w-none">
            <h2>1. Information We Collect</h2>
            <p>We collect information you provide directly, such as when you create an account, make a purchase, or contact us. This includes:</p>
            <ul>
              <li>Name and contact information (email, phone number, address)</li>
              <li>Payment information (processed securely through our payment partners)</li>
              <li>Order history and preferences</li>
              <li>Communications with our support team</li>
            </ul>

            <h2>2. How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul>
              <li>Process and fulfill your orders</li>
              <li>Send order updates and shipping confirmations</li>
              <li>Improve our products and services</li>
              <li>Personalize your shopping experience</li>
              <li>Send marketing communications (you can opt out anytime)</li>
            </ul>

            <h2>3. Data Security</h2>
            <p>We implement industry-standard security measures to protect your personal information:</p>
            <ul>
              <li>SSL encryption for all data transmission</li>
              <li>Secure servers with restricted access</li>
              <li>Regular security audits and updates</li>
              <li>PCI compliance for payment processing</li>
            </ul>

            <h2>4. Cookies</h2>
            <p>We use cookies to enhance your browsing experience and analyze site traffic. You can manage cookie preferences in your browser settings.</p>

            <h2>5. Third-Party Services</h2>
            <p>We work with trusted third-party services for payment processing, shipping, and analytics. These partners have their own privacy policies.</p>

            <h2>6. Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access your personal information</li>
              <li>Update or correct your information</li>
              <li>Delete your account and data</li>
              <li>Opt out of marketing communications</li>
            </ul>

            <h2>7. Contact Us</h2>
            <p>If you have any questions about our privacy policy, please contact us at:</p>
            <p><strong>Email:</strong> privacy@shophub.com</p>
            <p><strong>Address:</strong> 123 Commerce Street, New York, NY 10001</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;