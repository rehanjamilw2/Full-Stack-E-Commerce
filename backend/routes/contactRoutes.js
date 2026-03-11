import express from 'express';
import {
  submitMessage,
  getAllMessages,
  getMessageById,
  replyToMessage,
  updateMessageStatus,
  deleteMessage,
  getContactStats,
} from '../controllers/contactController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// Public route - submit message
router.post('/', submitMessage);

// Protected admin routes
router.use(protect);
router.use(admin);

router.get('/stats/overview', getContactStats);
router.route('/')
  .get(getAllMessages);

router.route('/:id')
  .get(getMessageById)
  .delete(deleteMessage);

router.put('/:id/reply', replyToMessage);
router.put('/:id/status', updateMessageStatus);

export default router;
