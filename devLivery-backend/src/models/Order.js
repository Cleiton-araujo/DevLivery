import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  orderItems: [
    {
      title: { type: String, required: true },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true },
      product: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Product' }
    }
  ],
  shippingAddress: {
    street: { type: String, required: true },
    number: { type: String, required: true },
    neighborhood: { type: String, required: true },
    city: { type: String, required: true }
  },
  paymentMethod: { type: String, required: true, default: 'Dinheiro' },
  totalPrice: { type: Number, required: true, default: 0.0 },
  status: { type: String, required: true, enum: ['pending', 'preparing', 'shipped', 'delivered'], default: 'pending' }
}, {
  timestamps: true
});

const Order = mongoose.model('Order', orderSchema);
export default Order;