import { NavLink, Outlet } from 'react-router-dom';
import { FiHome, FiPackage, FiUsers, FiShoppingBag, FiBarChart2 } from 'react-icons/fi';

const AdminLayout = () => {
  const navItems = [
    { to: '/admin', icon: FiBarChart2, label: 'Dashboard' },
    { to: '/admin/products', icon: FiPackage, label: 'Products' },
    { to: '/admin/users', icon: FiUsers, label: 'Users' },
    { to: '/admin/orders', icon: FiShoppingBag, label: 'Orders' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 shadow-md">
        <div className="p-4">
          <h2 className="text-xl font-bold text-primary-600 mb-6">Admin Panel</h2>
          <nav className="space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`
                }
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 overflow-x-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;