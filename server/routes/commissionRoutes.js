const express = require('express');
const { body } = require('express-validator');
const {
  createCommission,
  getCommissions,
  trackCommission,
  updateCommissionStatus,
  deleteCommission,
} = require('../controllers/commissionController');
const { protect, requireAdmin } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

const router = express.Router();

router.get('/track', trackCommission);

router.post(
  '/',
  upload.single('referenceImage'),
  [
    body('clientName').trim().notEmpty().withMessage('Client name is required'),
    body('clientEmail').isEmail().withMessage('Valid email is required'),
    body('style')
      .isIn(['Realistic Graphite', 'Expressive Charcoal', 'Fine Line Ink'])
      .withMessage('Invalid sketch style'),
    body('size').isIn(['A4', 'A3', 'A2', 'Custom']).withMessage('Invalid paper size'),
    body('subjectCount').optional().isInt({ min: 1, max: 10 }).withMessage('Subjects must be 1 to 10'),
    body('framingOption')
      .optional()
      .isIn(['Unframed rolled', 'Classic black frame', 'Gallery oak frame'])
      .withMessage('Invalid framing option'),
  ],
  createCommission
);

router.get('/', protect, requireAdmin, getCommissions);
router.patch('/:id/status', protect, requireAdmin, updateCommissionStatus);
router.delete('/:id', protect, requireAdmin, deleteCommission);

module.exports = router;
