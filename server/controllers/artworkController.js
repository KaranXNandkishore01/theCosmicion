const { validationResult } = require('express-validator');
const Artwork = require('../models/Artwork');
const { resolveUploadedImageUrl } = require('../middleware/upload');

exports.getArtworks = async (req, res, next) => {
  try {
    const { medium, category, availability, featured, search } = req.query;
    const filter = {};

    if (medium && medium !== 'All') filter.medium = medium;
    if (category && category !== 'All') filter.category = category;
    if (featured === 'true') filter.featured = true;

    if (availability && availability !== 'All') {
      if (availability === 'Original') {
        filter.isOriginal = true;
        filter.inStock = true;
      } else if (availability === 'Print') {
        filter.isOriginal = false;
        filter.inStock = true;
      } else if (availability === 'Sold') {
        filter.inStock = false;
      }
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const artworks = await Artwork.find(filter).sort({ featured: -1, createdAt: -1 });
    res.json(artworks);
  } catch (err) {
    next(err);
  }
};

exports.getArtworkById = async (req, res, next) => {
  try {
    const artwork = await Artwork.findById(req.params.id);
    if (!artwork) {
      return res.status(404).json({ message: 'Artwork not found' });
    }
    res.json(artwork);
  } catch (err) {
    next(err);
  }
};

exports.createArtwork = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
    }

    let images = [];
    if (req.files && req.files.length > 0) {
      images = await Promise.all(req.files.map((f) => resolveUploadedImageUrl(f, 'themistos-artworks')));
    } else if (req.body.images) {
      images = Array.isArray(req.body.images) ? req.body.images : [req.body.images];
    }

    if (images.length === 0) {
      return res.status(400).json({ message: 'At least one artwork image is required' });
    }

    const artwork = await Artwork.create({
      title: req.body.title,
      description: req.body.description,
      medium: req.body.medium,
      category: req.body.category,
      dimensions: req.body.dimensions,
      paperType: req.body.paperType || '300gsm Arches Hot-Pressed Cotton',
      price: Number(req.body.price),
      isOriginal: req.body.isOriginal === 'false' ? false : Boolean(req.body.isOriginal ?? true),
      inStock: req.body.inStock === 'false' ? false : Boolean(req.body.inStock ?? true),
      featured: req.body.featured === 'true' || req.body.featured === true,
      images,
    });

    res.status(201).json(artwork);
  } catch (err) {
    next(err);
  }
};

exports.updateArtwork = async (req, res, next) => {
  try {
    const artwork = await Artwork.findById(req.params.id);
    if (!artwork) {
      return res.status(404).json({ message: 'Artwork not found' });
    }

    const fields = [
      'title',
      'description',
      'medium',
      'category',
      'dimensions',
      'paperType',
      'price',
      'isOriginal',
      'inStock',
      'featured',
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        if (field === 'price') artwork[field] = Number(req.body[field]);
        else if (['isOriginal', 'inStock', 'featured'].includes(field)) {
          artwork[field] = req.body[field] === 'false' ? false : Boolean(req.body[field]);
        } else {
          artwork[field] = req.body[field];
        }
      }
    });

    if (req.files && req.files.length > 0) {
      const uploaded = await Promise.all(
        req.files.map((f) => resolveUploadedImageUrl(f, 'themistos-artworks'))
      );
      artwork.images = uploaded;
    } else if (req.body.images && Array.isArray(req.body.images) && req.body.images.length > 0) {
      artwork.images = req.body.images;
    }

    await artwork.save();
    res.json(artwork);
  } catch (err) {
    next(err);
  }
};

exports.deleteArtwork = async (req, res, next) => {
  try {
    const artwork = await Artwork.findByIdAndDelete(req.params.id);
    if (!artwork) {
      return res.status(404).json({ message: 'Artwork not found' });
    }
    res.json({ message: 'Artwork deleted', id: req.params.id });
  } catch (err) {
    next(err);
  }
};
