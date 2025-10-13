const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { validateOrder } = require('../middleware/validation');

// Protected routes
router.post('/', validateOrder, orderController.createOrder);
router.get('/', orderController.getUserOrders);
router.get('/stats', orderController.getOrderStats);
router.get('/:id', orderController.getOrderById);
router.post('/:id/cancel', orderController.cancelOrder);
router.post('/confirm-payment', orderController.confirmPayment);

module.exports = router;
