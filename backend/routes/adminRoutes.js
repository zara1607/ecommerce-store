import express from 'express';
import {
  createProduct,
  updateProduct,
  deleteProduct,
  getUsers,
  updateUserRole,
  deleteUser,
  getAllOrders,
  getStats,
} from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

router.use(protect, admin);

// Products
router.route('/products').post(createProduct);
router.route('/products/:id').put(updateProduct).delete(deleteProduct);

// Users
router.route('/users').get(getUsers);
router.route('/users/:id').put(updateUserRole).delete(deleteUser);

// Orders
router.route('/orders').get(getAllOrders);

// Stats
router.route('/stats').get(getStats);

export default router;