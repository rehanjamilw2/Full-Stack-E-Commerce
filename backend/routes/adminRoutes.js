import express from 'express';
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  banUser,
  getDashboardStats,
} from '../controllers/adminController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.use(admin);

router.get('/stats', getDashboardStats);

router.route('/users')
  .get(getAllUsers);

router.route('/users/:id')
  .get(getUserById)
  .put(updateUser);

router.put('/users/:id/ban', banUser);
router.delete('/users/:id', deleteUser);

export default router;
