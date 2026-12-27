const mongoose = require('mongoose');

const artworkSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Artwork title is required'],
      trim: true,
      maxlength: 120,
    },
    description: {
      type: String,
      required: [true, 'Artwork description is required'],
      trim: true,
      maxlength: 2000,
    },
    medium: {
      type: String,
      required: [true, 'Medium is required'],
      enum: ['Graphite', 'Charcoal', 'Ink', 'Colored Pencil'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Portrait', 'Architecture', 'Nature', 'Abstract'],
    },
    dimensions: {
      type: String,
      required: [true, 'Dimensions are required'],
      trim: true,
    },
    paperType: {
      type: String,
      default: '300gsm Arches Hot-Pressed Cotton',
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    isOriginal: {
      type: Boolean,
      default: true,
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    images: {
      type: [String],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'At least one artwork image is required',
      },
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Artwork', artworkSchema);
