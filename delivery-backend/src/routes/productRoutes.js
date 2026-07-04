import express from 'express';
import { getProducts, createProduct } from '../controllers/productController.js';
import { protect, admin } from '../middlewares/authMiddleware.js';

const router = express.Router();

// GET /api/products -> Qualquer usuário (visitante ou logado) pode ver o cardápio
// POST /api/products -> Precisa estar logado (protect) E ser administrador (admin)
router.route('/')
  .get(getProducts)
  .post(protect, admin, createProduct);

export default router;