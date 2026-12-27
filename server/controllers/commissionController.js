const { validationResult } = require('express-validator');
const Commission = require('../models/Commission');
const { resolveUploadedImageUrl } = require('../middleware/upload');
const { calculateCommissionEstimate } = require('../utils/pricing');

exports.createCommission = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
    }

    let referenceImageUrl = req.body.referenceImageUrl || '';
    if (req.file) {
      referenceImageUrl = await resolveUploadedImageUrl(req.file, 'themistos-commissions');
    }

    if (!referenceImageUrl) {
      return res.status(400).json({ message: 'Please upload a reference photo for your commission' });
    }

    const { style, size, subjectCount, framingOption, clientName, clientEmail, notes } = req.body;
    const { estimatedPrice, turnaroundDays } = calculateCommissionEstimate({
      style,
      size,
      subjectCount,
      framingOption,
    });

    const commission = await Commission.create({
      clientName,
      clientEmail,
      style,
      size,
      subjectCount: Number(subjectCount) || 1,
      referenceImageUrl,
      framingOption: framingOption || 'Unframed rolled',
      notes: notes || '',
      estimatedPrice,
      turnaroundDays,
      status: 'Pending',
    });

    res.status(201).json(commission);
  } catch (err) {
    next(err);
  }
};

exports.getCommissions = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = status && status !== 'All' ? { status } : {};
    const commissions = await Commission.find(filter).sort({ createdAt: -1 });
    res.json(commissions);
  } catch (err) {
    next(err);
  }
};

exports.trackCommission = async (req, res, next) => {
  try {
    const { code, email } = req.query;
    if (!code || !email) {
      return res.status(400).json({ message: 'Tracking code and client email are required' });
    }
    const commission = await Commission.findOne({
      trackingCode: code.trim().toUpperCase(),
      clientEmail: email.trim().toLowerCase(),
    });
    if (!commission) {
      return res.status(404).json({ message: 'No matching commission found' });
    }
    res.json(commission);
  } catch (err) {
    next(err);
  }
};

exports.updateCommissionStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowed = ['Pending', 'Sketching', 'Review', 'Shipped'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: 'Invalid commission status' });
    }

    const commission = await Commission.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!commission) {
      return res.status(404).json({ message: 'Commission not found' });
    }
    res.json(commission);
  } catch (err) {
    next(err);
  }
};

exports.deleteCommission = async (req, res, next) => {
  try {
    const commission = await Commission.findByIdAndDelete(req.params.id);
    if (!commission) {
      return res.status(404).json({ message: 'Commission not found' });
    }
    res.json({ message: 'Commission removed', id: req.params.id });
  } catch (err) {
    next(err);
  }
};
