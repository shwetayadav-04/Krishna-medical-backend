const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

router.post('/', async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.status(201).json({ message: 'Order placed!', order });
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.get('/:email', async (req, res) => {
  try {
    const orders = await Order.find({ userEmail: req.params.email }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.patch('/:orderId/cancel', async (req, res) => {
  try {
    const order = await Order.findOneAndUpdate(
      { orderId: req.params.orderId },
      { status: 'Cancelled' },
      { new: true }
    );
    res.json({ message: 'Order cancelled.', order });
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;