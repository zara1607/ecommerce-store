import express from 'express';
import {
  getProducts,
  getProductById,
  getProductsByCategory,
  getFeaturedProducts,
  getCategories,
  getBrands,
  addProductReview,
  getProductReviews,
  getRelatedProducts,
} from '../controllers/productController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(getProducts);
router.route('/featured').get(getFeaturedProducts);
router.route('/categories').get(getCategories);
router.route('/brands').get(getBrands);
router.route('/category/:category').get(getProductsByCategory);
router.route('/:id/related').get(getRelatedProducts);
router.route('/:id/reviews').get(getProductReviews).post(protect, addProductReview);
router.route('/:id').get(getProductById);

export default router;