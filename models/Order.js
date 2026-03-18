const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderId:   { type: String, required: true },
  userEmail: { type: String, required: true },
  userName:  { type: String, required: true },
  items: [
    {
      id:       Number,
      name:     String,
      price:    Number,
      qty:      Number,
      category: String,
      image:    String,
    }
  ],
  total:  { type: Number, required: true },
  status: { type: String, default: 'Order Placed' },
  date:   { type: String },
  time:   { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);