import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FiShoppingCart, FiCheck } from 'react-icons/fi';
import { addToCart } from '../../redux/slices/cartSlice';
import { formatPrice } from '../../utils/helpers';
import toast from 'react-hot-toast';

const FrequentlyBoughtTogether = ({ products }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [selectedProducts, setSelectedProducts] = useState(
    products.map(() => true)
  );

  const toggleProduct = (index) => {
    const newSelected = [...selectedProducts];
    newSelected[index] = !newSelected[index];
    setSelectedProducts(newSelected);
  };

  const totalPrice = products.reduce((sum, product, index) => {
    if (selectedProducts[index]) {
      return sum + (product.discountPrice || product.price);
    }
    return sum;
  }, 0);

  const totalDiscount = products.reduce((sum, product, index) => {
    if (selectedProducts[index] && product.discountPrice) {
      return sum + (product.price - product.discountPrice);
    }
    return 0;
  }, 0);

  const handleAddAllToCart = () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }

    products.forEach((product, index) => {
      if (selectedProducts[index]) {
        dispatch(addToCart({
          product: product._id,
          name: product.name,
          image: product.images[0],
          price: product.discountPrice || product.price,
          quantity: 1,
          stock: product.stock
        }));
      }
    });
    toast.success('Added all items to cart!');
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold mb-4">Frequently Bought Together</h3>
      
      <div className="space-y-3">
        {products.map((product, index) => (
          <div key={product._id} className="flex items-center gap-4">
            <input
              type="checkbox"
              checked={selectedProducts[index]}
              onChange={() => toggleProduct(index)}
              className="w-5 h-5 text-primary-600 rounded"
            />
            <img src={product.images[0]} alt={product.name} className="w-16 h-16 object-cover rounded" />
            <div className="flex-1">
              <p className="font-semibold text-sm">{product.name}</p>
              <p className="text-primary-600 font-bold">
                {formatPrice(product.discountPrice || product.price)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t mt-4 pt-4">
        <div className="flex justify-between items-center mb-3">
          <span className="text-gray-600">Total Price:</span>
          <span className="text-2xl font-bold text-primary-600">
            {formatPrice(totalPrice)}
          </span>
        </div>
        {totalDiscount > 0 && (
          <div className="text-sm text-green-600 mb-3">
            Save {formatPrice(totalDiscount)} by buying together!
          </div>
        )}
        <button onClick={handleAddAllToCart} className="btn-primary w-full">
          <FiShoppingCart className="inline mr-2" />
          Add All to Cart
        </button>
      </div>
    </div>
  );
};

export default FrequentlyBoughtTogether;