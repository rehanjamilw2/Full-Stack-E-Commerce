import express from 'express';
import {
  createOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  markOrderAsPaid,
  cancelOrder,
  getAllOrders,
} from '../controllers/orderController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(protect, getMyOrders)
  .post(protect, createOrder);

router.get('/admin', protect, admin, getAllOrders);

router.route('/:id')
  .get(protect, getOrderById);

router.put('/:id/status', protect, admin, updateOrderStatus);
router.put('/:id/pay', protect, markOrderAsPaid);
router.put('/:id/cancel', protect, cancelOrder);

export default router;
