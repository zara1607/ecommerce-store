import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyOrders } from '../redux/slices/orderSlice';
import Loader from '../components/common/Loader';
import { formatPrice } from '../utils/helpers';
import { ORDER_STATUS_COLORS } from '../utils/constants';

const OrderHistoryPage = () => {
  const dispatch = useDispatch();
  const { orders, isLoading } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  if (isLoading) return <Loader />;

  if (orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">No Orders Yet</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          You haven't placed any orders yet.
        </p>
        <Link to="/products" className="btn-primary inline-block">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>
      
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            <div className="p-4 border-b bg-gray-50 dark:bg-gray-700 flex flex-wrap justify-between items-center">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Order ID: {order._id}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Placed: {new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${ORDER_STATUS_COLORS[order.status]}`}>
                  {order.status}
                </span>
              </div>
            </div>
            
            <div className="p-4">
              {order.orderItems.map((item, idx) => (
                <div key={idx} className="flex gap-4 mb-4 last:mb-0">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p>Quantity: {item.quantity}</p>
                    <p>Price: {formatPrice(item.price)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
              
              <div className="border-t pt-4 mt-4 flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Total: {formatPrice(order.totalPrice)}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Payment: {order.paymentMethod}
                  </p>
                </div>
                <Link to={`/order/${order._id}`} className="text-primary-600 hover:text-primary-700">
                  View Details →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistoryPage;