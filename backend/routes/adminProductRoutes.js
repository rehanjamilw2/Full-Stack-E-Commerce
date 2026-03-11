import express from 'express';
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadProductImage,
  deleteProductImage,
} from '../controllers/adminProductController.js';
import { protect, admin } from '../middleware/auth.js';
import { upload, handleMulterError } from '../middleware/upload.js';

const router = express.Router();

router.use(protect);
router.use(admin);

router.post('/upload', upload.single('image'), handleMulterError, uploadProductImage);
router.delete('/upload/:id', deleteProductImage);

router.route('/')
  .get(getAllProducts)
  .post(createProduct);

router.route('/:id')
  .put(updateProduct)
  .delete(deleteProduct);

export default router;
