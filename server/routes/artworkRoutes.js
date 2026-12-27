const express = require('express');
const { body } = require('express-validator');
const {
  getArtworks,
  getArtworkById,
  createArtwork,
  updateArtwork,
  deleteArtwork,
} = require('../controllers/artworkController');
const { protect, requireAdmin } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

const router = express.Router();

router.get('/', getArtworks);
router.get('/:id', getArtworkById);

router.post(
  '/',
  protect,
  requireAdmin,
  upload.array('images', 5),
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('medium').isIn(['Graphite', 'Charcoal', 'Ink', 'Colored Pencil']).withMessage('Invalid medium'),
    body('category').isIn(['Portrait', 'Architecture', 'Nature', 'Abstract']).withMessage('Invalid category'),
    body('dimensions').trim().notEmpty().withMessage('Dimensions are required'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a valid positive number'),
  ],
  createArtwork
);

router.put('/:id', protect, requireAdmin, upload.array('images', 5), updateArtwork);
router.delete('/:id', protect, requireAdmin, deleteArtwork);

module.exports = router;
