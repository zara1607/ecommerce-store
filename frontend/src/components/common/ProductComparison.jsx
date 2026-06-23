import { useState, useEffect } from 'react';
import { FiX, FiCheck, FiX as FiClose } from 'react-icons/fi';
import { formatPrice } from '../../utils/helpers';

const ProductComparison = ({ products, onClose }) => {
  const [compareProducts, setCompareProducts] = useState(products);

  const removeProduct = (productId) => {
    const updated = compareProducts.filter(p => p._id !== productId);
    setCompareProducts(updated);
    if (updated.length === 0) {
      onClose();
    }
  };

  // Get all unique features from all products
  const allFeatures = compareProducts.reduce((acc, product) => {
    if (product.features) {
      product.features.forEach(f => {
        if (!acc.includes(f)) acc.push(f);
      });
    }
    return acc;
  }, []);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 p-4 border-b flex justify-between items-center">
          <h2 className="text-2xl font-bold">Product Comparison</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FiX size={24} />
          </button>
        </div>
        
        <div className="p-6 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left p-3 bg-gray-50 dark:bg-gray-700 rounded-l-lg">Features</th>
                {compareProducts.map(product => (
                  <th key={product._id} className="p-3 text-center min-w-[200px] relative">
                    <button
                      onClick={() => removeProduct(product._id)}
                      className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
                    >
                      <FiX size={16} />
                    </button>
                    <img src={product.images[0]} alt={product.name} className="w-24 h-24 object-cover mx-auto rounded-lg mb-2" />
                    <p className="font-semibold text-sm">{product.name}</p>
                    <p className="text-xs text-gray-500">{product.brand}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-3 font-semibold bg-gray-50 dark:bg-gray-700">Price</td>
                {compareProducts.map(product => (
                  <td key={product._id} className="p-3 text-center">
                    <span className="font-bold text-primary-600">
                      {formatPrice(product.discountPrice || product.price)}
                    </span>
                    {product.discountPrice && (
                      <span className="text-xs text-gray-500 line-through ml-2">
                        {formatPrice(product.price)}
                      </span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold bg-gray-50 dark:bg-gray-700">Rating</td>
                {compareProducts.map(product => (
                  <td key={product._id} className="p-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <span className="text-yellow-400">★</span>
                      <span>{product.averageRating || 0}</span>
                      <span className="text-xs text-gray-500">({product.numReviews || 0})</span>
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold bg-gray-50 dark:bg-gray-700">Stock</td>
                {compareProducts.map(product => (
                  <td key={product._id} className="p-3 text-center">
                    <span className={product.stock > 0 ? 'text-green-600' : 'text-red-600'}>
                      {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold bg-gray-50 dark:bg-gray-700">Features</td>
                {compareProducts.map(product => (
                  <td key={product._id} className="p-3">
                    <ul className="space-y-1">
                      {product.features && product.features.slice(0, 5).map((feature, idx) => (
                        <li key={idx} className="text-sm text-gray-600 dark:text-gray-400">• {feature}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductComparison;