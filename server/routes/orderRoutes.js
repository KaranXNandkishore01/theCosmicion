const express = require('express');
const { body } = require('express-validator');
const {
  createPaymentIntent,
  createOrder,
  getOrders,
  trackOrder,
  updateOrderStatus,
} = require('../controllers/orderController');
const { protect, requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/track', trackOrder);
router.post('/create-payment-intent', createPaymentIntent);

router.post(
  '/',
  [
    body('customerInfo.name').trim().notEmpty().withMessage('Customer name is required'),
    body('customerInfo.email').isEmail().withMessage('Valid email is required'),
    body('customerInfo.address').trim().notEmpty().withMessage('Shipping address is required'),
    body('customerInfo.city').trim().notEmpty().withMessage('City is required'),
    body('customerInfo.postalCode').trim().notEmpty().withMessage('Postal code is required'),
    body('customerInfo.country').trim().notEmpty().withMessage('Country is required'),
    body('items').isArray({ min: 1 }).withMessage('At least one item is required'),
  ],
  createOrder
);

router.get('/', protect, requireAdmin, getOrders);
router.patch('/:id/status', protect, requireAdmin, updateOrderStatus);

module.exports = router;
