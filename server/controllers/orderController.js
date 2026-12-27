const { validationResult } = require('express-validator');
const Order = require('../models/Order');
const Artwork = require('../models/Artwork');

const stripeSecret = process.env.STRIPE_SECRET_KEY;
const stripe = stripeSecret ? require('stripe')(stripeSecret) : null;

/**
 * Create a Stripe PaymentIntent (or integration-ready demo session if STRIPE_SECRET_KEY is not set).
 */
exports.createPaymentIntent = async (req, res, next) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    let totalAmount = 0;
    for (const item of items) {
      const artwork = await Artwork.findById(item.artworkId);
      if (!artwork) {
        return res.status(404).json({ message: `Artwork not found: ${item.artworkId}` });
      }
      if (!artwork.inStock) {
        return res.status(400).json({ message: `"${artwork.title}" is no longer available` });
      }
      totalAmount += artwork.price * (Number(item.quantity) || 1);
    }

    if (stripe) {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(totalAmount * 100),
        currency: 'usd',
        automatic_payment_methods: { enabled: true },
      });
      return res.json({
        mode: 'stripe',
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id,
        totalAmount,
      });
    }

    return res.json({
      mode: 'demo',
      clientSecret: `demo_secret_${Date.now()}`,
      paymentIntentId: `demo_pi_${Date.now()}`,
      totalAmount,
    });
  } catch (err) {
    next(err);
  }
};

exports.createOrder = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
    }

    const { customerInfo, items, paymentIntentId } = req.body;
    const verifiedItems = [];
    let totalAmount = 0;

    for (const item of items) {
      const artwork = await Artwork.findById(item.artworkId || item.artwork);
      if (!artwork) {
        return res.status(404).json({ message: 'One or more artworks could not be found' });
      }
      if (!artwork.inStock) {
        return res.status(400).json({ message: `"${artwork.title}" is already sold` });
      }
      const qty = artwork.isOriginal ? 1 : Math.max(1, Number(item.quantity) || 1);
      verifiedItems.push({
        artwork: artwork._id,
        title: artwork.title,
        price: artwork.price,
        quantity: qty,
        image: artwork.images[0] || '',
        isOriginal: artwork.isOriginal,
      });
      totalAmount += artwork.price * qty;

      if (artwork.isOriginal) {
        artwork.inStock = false;
        await artwork.save();
      }
    }

    const order = await Order.create({
      customerInfo,
      items: verifiedItems,
      totalAmount,
      paymentStatus: 'paid',
      orderStatus: 'Processing',
      paymentIntentId: paymentIntentId || `demo_pi_${Date.now()}`,
    });

    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

exports.getOrders = async (_req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

exports.trackOrder = async (req, res, next) => {
  try {
    const { orderNumber, email } = req.query;
    if (!orderNumber || !email) {
      return res.status(400).json({ message: 'Order number and email are required' });
    }
    const order = await Order.findOne({
      orderNumber: orderNumber.trim().toUpperCase(),
      'customerInfo.email': email.trim().toLowerCase(),
    });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (err) {
    next(err);
  }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { orderStatus, paymentStatus } = req.body;
    const update = {};
    if (orderStatus) update.orderStatus = orderStatus;
    if (paymentStatus) update.paymentStatus = paymentStatus;

    const order = await Order.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (err) {
    next(err);
  }
};
