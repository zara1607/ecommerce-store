import api from './api';

// Product Management
const createProduct = async (productData) => {
  const response = await api.post('/admin/products', productData);
  return response.data;
};

const updateProduct = async (id, productData) => {
  const response = await api.put(`/admin/products/${id}`, productData);
  return response.data;
};

const deleteProduct = async (id) => {
  const response = await api.delete(`/admin/products/${id}`);
  return response.data;
};

// User Management
const getUsers = async () => {
  const response = await api.get('/admin/users');
  return response.data;
};

const updateUserRole = async (id, role) => {
  const response = await api.put(`/admin/users/${id}`, { role });
  return response.data;
};

const deleteUser = async (id) => {
  const response = await api.delete(`/admin/users/${id}`);
  return response.data;
};

// Order Management
const getAllOrders = async () => {
  const response = await api.get('/admin/orders');
  return response.data;
};

// Statistics
const getStats = async () => {
  const response = await api.get('/admin/stats');
  return response.data;
};

const adminService = {
  createProduct,
  updateProduct,
  deleteProduct,
  getUsers,
  updateUserRole,
  deleteUser,
  getAllOrders,
  getStats,
};

export default adminService;