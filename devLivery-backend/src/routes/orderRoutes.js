import express from 'express';
import { addOrderItems, getMyOrders, getOrders, updateOrderStatus } from '../controllers/orderController.js';
import { protect, admin } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Rotas mistas/protegidas
router.route('/')
  .post(protect, addOrderItems) // Cliente logado faz pedido
  .get(protect, admin, getOrders); // Só admin lista todos os pedidos

router.route('/my-orders').get(protect, getMyOrders); // Cliente logado vê seu histórico

router.route('/:id/status').patch(protect, admin, updateOrderStatus); // Só admin muda o status

export default router;