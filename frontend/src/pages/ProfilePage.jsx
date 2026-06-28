import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FiUser, FiMail, FiPhone, FiCalendar, FiMapPin, FiCreditCard,
  FiPackage, FiHeart, FiShoppingCart, FiStar, FiAward,
  FiEdit2, FiLock, FiBell, FiShield, FiLogOut, FiCheck,
  FiPlus, FiChevronRight, FiClock, FiTruck, FiCheckCircle,
  FiXCircle, FiAlertCircle, FiHome, FiUserCheck
} from 'react-icons/fi';
import { logout } from '../redux/slices/authSlice';
import { formatPrice } from '../utils/helpers';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';

const ProfilePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isLoading } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);
  const [activeTab, setActiveTab] = useState('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    gender: '',
    dateOfBirth: '',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    }
  });
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [savedCards, setSavedCards] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);

  // Mock data - Replace with actual API calls
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '+1 234 567 890',
        gender: user.gender || 'Male',
        dateOfBirth: user.dateOfBirth || '1995-01-15',
        address: user.address || {
          street: '123 Commerce Street',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA'
        }
      });
    }

    // Mock addresses
    setSavedAddresses([
      {
        id: 1,
        name: 'Home',
        street: '123 Commerce Street',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
        isDefault: true
      },
      {
        id: 2,
        name: 'Office',
        street: '456 Business Ave',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90001',
        country: 'USA',
        isDefault: false
      }
    ]);

    // Mock cards
    setSavedCards([
      {
        id: 1,
        type: 'Visa',
        last4: '4242',
        expiry: '12/25',
        isDefault: true
      },
      {
        id: 2,
        type: 'Mastercard',
        last4: '5555',
        expiry: '08/26',
        isDefault: false
      }
    ]);

    // Mock orders
    setRecentOrders([
      {
        id: 'ORD-001',
        date: '2024-01-15',
        total: 349.99,
        status: 'Delivered',
        items: 3,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100'
      },
      {
        id: 'ORD-002',
        date: '2024-01-10',
        total: 129.99,
        status: 'Shipped',
        items: 2,
        image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=100'
      },
      {
        id: 'ORD-003',
        date: '2024-01-05',
        total: 79.99,
        status: 'Processing',
        items: 1,
        image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=100'
      }
    ]);
  }, [user]);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleUpdateProfile = () => {
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Delivered': return 'text-green-600 bg-green-100';
      case 'Shipped': return 'text-blue-600 bg-blue-100';
      case 'Processing': return 'text-yellow-600 bg-yellow-100';
      case 'Cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Delivered': return <FiCheckCircle className="text-green-600" />;
      case 'Shipped': return <FiTruck className="text-blue-600" />;
      case 'Processing': return <FiClock className="text-yellow-600" />;
      case 'Cancelled': return <FiXCircle className="text-red-600" />;
      default: return <FiAlertCircle className="text-gray-600" />;
    }
  };

  if (isLoading) return <Loader />;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-80 flex-shrink-0">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden sticky top-20">
            {/* Profile Card */}
            <div className="p-6 text-center border-b dark:border-gray-700">
              <div className="relative inline-block">
                <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary-500 to-purple-500 flex items-center justify-center text-4xl text-white mx-auto">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <div className="absolute bottom-0 right-0 bg-green-500 rounded-full p-1 border-2 border-white dark:border-gray-800">
                  <FiCheck className="text-white text-xs" />
                </div>
              </div>
              <h2 className="text-xl font-bold mt-3">{user?.name}</h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{user?.email}</p>
              
              {/* Verification Badges */}
              <div className="flex justify-center gap-2 mt-3">
                <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full flex items-center gap-1">
                  <FiCheck size={12} /> Email Verified
                </span>
                <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded-full flex items-center gap-1">
                  <FiUserCheck size={12} /> Phone Verified
                </span>
              </div>

              {/* Loyalty Level */}
              <div className="mt-4 p-3 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FiAward className="text-amber-500 text-xl" />
                    <span className="font-semibold text-amber-700 dark:text-amber-400">Gold Member</span>
                  </div>
                  <span className="text-xs text-amber-600 dark:text-amber-400">🎯 2,450 pts</span>
                </div>
                <div className="mt-2 w-full bg-amber-200 dark:bg-amber-800 rounded-full h-2">
                  <div className="bg-amber-500 rounded-full h-2" style={{ width: '75%' }}></div>
                </div>
                <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">550 points to Platinum</p>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="p-4">
              {[
                { id: 'overview', label: 'Overview', icon: FiHome },
                { id: 'personal', label: 'Personal Info', icon: FiUser },
                { id: 'addresses', label: 'Addresses', icon: FiMapPin },
                { id: 'payments', label: 'Payment Methods', icon: FiCreditCard },
                { id: 'orders', label: 'Order History', icon: FiPackage },
                { id: 'security', label: 'Security', icon: FiShield },
                { id: 'notifications', label: 'Notifications', icon: FiBell }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    activeTab === item.id
                      ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-semibold'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <item.icon size={20} />
                  <span className="flex-1 text-left">{item.label}</span>
                  <FiChevronRight size={16} className={activeTab === item.id ? 'text-primary-600' : 'text-gray-400'} />
                </button>
              ))}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200 mt-2"
              >
                <FiLogOut size={20} />
                <span>Logout</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Orders', value: recentOrders.length, icon: FiPackage, color: 'bg-blue-500' },
                  { label: 'Wishlist', value: '12', icon: FiHeart, color: 'bg-red-500' },
                  { label: 'Cart Items', value: cartItems.length, icon: FiShoppingCart, color: 'bg-orange-500' },
                  { label: 'Reviews', value: '8', icon: FiStar, color: 'bg-purple-500' }
                ].map((stat, idx) => (
                  <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                        <p className="text-2xl font-bold mt-1">{stat.value}</p>
                      </div>
                      <div className={`${stat.color} p-3 rounded-full`}>
                        <stat.icon className="text-white" size={20} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Profile Completion */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold mb-4">Profile Completion</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Personal Info', completed: true },
                    { label: 'Email Verification', completed: true },
                    { label: 'Phone Verification', completed: true },
                    { label: 'Address Added', completed: true },
                    { label: 'Profile Picture', completed: false }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <span className="text-sm">{item.label}</span>
                      {item.completed ? (
                        <FiCheck className="text-green-500" />
                      ) : (
                        <span className="text-xs text-gray-400">Pending</span>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-4 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-primary-600 rounded-full h-2" style={{ width: '80%' }}></div>
                </div>
                <p className="text-sm text-gray-500 mt-2">80% Complete</p>
              </div>

              {/* Recent Orders */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold">Recent Orders</h3>
                  <Link to="/orders" className="text-primary-600 hover:text-primary-700 text-sm flex items-center gap-1">
                    View All <FiChevronRight size={16} />
                  </Link>
                </div>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:shadow-md transition-shadow">
                      <img src={order.image} alt={order.id} className="w-16 h-16 object-cover rounded-lg" />
                      <div className="flex-1">
                        <p className="font-semibold">{order.id}</p>
                        <p className="text-sm text-gray-500">{new Date(order.date).toLocaleDateString()}</p>
                        <p className="text-sm">{order.items} items • {formatPrice(order.total)}</p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        {order.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Personal Info Tab */}
          {activeTab === 'personal' && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Personal Information</h2>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="btn-primary flex items-center gap-2"
                >
                  <FiEdit2 size={18} />
                  {isEditing ? 'Cancel' : 'Edit Profile'}
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      disabled={!isEditing}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <input
                      type="email"
                      value={formData.email}
                      disabled={true}
                      className="input-field bg-gray-100 dark:bg-gray-700"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      disabled={!isEditing}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Gender</label>
                    <select
                      value={formData.gender}
                      onChange={(e) => setFormData({...formData, gender: e.target.value})}
                      disabled={!isEditing}
                      className="input-field"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Date of Birth</label>
                    <input
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
                      disabled={!isEditing}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Member Since</label>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                      <FiCalendar />
                      <span>January 2024</span>
                    </div>
                  </div>
                </div>

                {/* Address Section */}
                <div className="border-t pt-6">
                  <h3 className="text-lg font-bold mb-4">Default Address</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Street Address</label>
                      <input
                        type="text"
                        value={formData.address.street}
                        onChange={(e) => setFormData({...formData, address: {...formData.address, street: e.target.value}})}
                        disabled={!isEditing}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">City</label>
                      <input
                        type="text"
                        value={formData.address.city}
                        onChange={(e) => setFormData({...formData, address: {...formData.address, city: e.target.value}})}
                        disabled={!isEditing}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">State</label>
                      <input
                        type="text"
                        value={formData.address.state}
                        onChange={(e) => setFormData({...formData, address: {...formData.address, state: e.target.value}})}
                        disabled={!isEditing}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Zip Code</label>
                      <input
                        type="text"
                        value={formData.address.zipCode}
                        onChange={(e) => setFormData({...formData, address: {...formData.address, zipCode: e.target.value}})}
                        disabled={!isEditing}
                        className="input-field"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium mb-2">Country</label>
                      <input
                        type="text"
                        value={formData.address.country}
                        onChange={(e) => setFormData({...formData, address: {...formData.address, country: e.target.value}})}
                        disabled={!isEditing}
                        className="input-field"
                      />
                    </div>
                  </div>
                </div>

                {isEditing && (
                  <div className="flex gap-4 pt-4">
                    <button onClick={handleUpdateProfile} className="btn-primary">Save Changes</button>
                    <button onClick={() => setIsEditing(false)} className="btn-secondary">Cancel</button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Addresses Tab */}
          {activeTab === 'addresses' && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Saved Addresses</h2>
                <button className="btn-primary flex items-center gap-2">
                  <FiPlus size={18} /> Add New Address
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedAddresses.map((address) => (
                  <div key={address.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold">{address.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{address.street}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{address.city}, {address.state} {address.zipCode}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{address.country}</p>
                      </div>
                      {address.isDefault && (
                        <span className="bg-primary-100 text-primary-700 text-xs px-2 py-1 rounded-full">Default</span>
                      )}
                    </div>
                    <div className="flex gap-2 mt-4">
                      <button className="text-sm text-primary-600 hover:text-primary-700">Edit</button>
                      <button className="text-sm text-red-600 hover:text-red-700">Remove</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Payment Methods Tab */}
          {activeTab === 'payments' && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Payment Methods</h2>
                <button className="btn-primary flex items-center gap-2">
                  <FiPlus size={18} /> Add New Card
                </button>
              </div>
              <div className="space-y-4">
                {savedCards.map((card) => (
                  <div key={card.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <FiCreditCard className="text-2xl text-primary-600" />
                      <div>
                        <p className="font-semibold">{card.type} •••• {card.last4}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Expires {card.expiry}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {card.isDefault && (
                        <span className="bg-primary-100 text-primary-700 text-xs px-2 py-1 rounded-full">Default</span>
                      )}
                      <button className="text-sm text-red-600 hover:text-red-700">Remove</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Order History Tab */}
          {activeTab === 'orders' && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Order History</h2>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <img src={order.image} alt={order.id} className="w-16 h-16 object-cover rounded-lg" />
                        <div>
                          <p className="font-semibold">{order.id}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{new Date(order.date).toLocaleDateString()}</p>
                          <p className="text-sm">{order.items} items</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <p className="font-bold">{formatPrice(order.total)}</p>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${getStatusColor(order.status)}`}>
                          {getStatusIcon(order.status)}
                          {order.status}
                        </span>
                        <Link to={`/order/${order.id}`} className="text-primary-600 hover:text-primary-700 text-sm">
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Security Settings</h2>
              <div className="space-y-6">
                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Change Password</h3>
                  <div className="space-y-4">
                    <input type="password" placeholder="Current Password" className="input-field" />
                    <input type="password" placeholder="New Password" className="input-field" />
                    <input type="password" placeholder="Confirm New Password" className="input-field" />
                    <button className="btn-primary">Update Password</button>
                  </div>
                </div>
                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Two-Factor Authentication</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Add an extra layer of security to your account</p>
                  <button className="btn-secondary">Enable 2FA</button>
                </div>
                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Active Sessions</h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Chrome • Windows</p>
                      <p className="text-xs text-gray-500">New York, USA • Current Session</p>
                    </div>
                    <span className="text-xs text-green-600">Active</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Notifications</h2>
              <div className="space-y-4">
                {[
                  { title: 'Order Updates', desc: 'Get notified about your order status', enabled: true },
                  { title: 'Promotions & Offers', desc: 'Receive exclusive deals and discounts', enabled: true },
                  { title: 'Newsletter', desc: 'Weekly updates about new products', enabled: false },
                  { title: 'Security Alerts', desc: 'Get notified about suspicious activities', enabled: true }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between border-b pb-4">
                    <div>
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" checked={item.enabled} className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-300 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;