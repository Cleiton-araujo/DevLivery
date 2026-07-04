import Order from '../models/Order.js';

// @desc    Criar novo pedido
// @route   POST /api/orders
export const addOrderItems = async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod, totalPrice } = req.body;

  if (orderItems && orderItems.length === 0) {
    return res.status(400).json({ message: 'Nenhum item no pedido' });
  } else {
    try {
      const order = new Order({
        user: req.user._id, // Pego do middleware protect
        orderItems,
        shippingAddress,
        paymentMethod,
        totalPrice
      });

      const createdOrder = await order.save();
      res.status(201).json(createdOrder);
    } catch (error) {
      res.status(400).json({ message: 'Erro ao criar pedido', error: error.message });
    }
  }
};

// @desc    Buscar pedidos do usuário logado
// @route   GET /api/orders/my-orders
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar seus pedidos', error: error.message });
  }
};

// @desc    Listar todos os pedidos (Painel do Administrador/Cozinha)
// @route   GET /api/orders
export const getOrders = async (req, res) => {
  try {
    // .populate traz o nome do usuário associado ao pedido
    const orders = await Order.find({}).populate('user', 'name email');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar painel de pedidos', error: error.message });
  }
};

// @desc    Atualizar status do pedido
// @route   PATCH /api/orders/:id/status
export const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.body.id || req.params.id);

    if (order) {
      order.status = req.body.status;
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Pedido não encontrado' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar status', error: error.message });
  }
};