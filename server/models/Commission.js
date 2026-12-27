const mongoose = require('mongoose');
const crypto = require('crypto');

const commissionSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
      maxlength: 100,
    },
    clientEmail: {
      type: String,
      required: [true, 'Client email is required'],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    style: {
      type: String,
      required: [true, 'Sketch style is required'],
      enum: ['Realistic Graphite', 'Expressive Charcoal', 'Fine Line Ink'],
    },
    size: {
      type: String,
      required: [true, 'Paper size is required'],
      enum: ['A4', 'A3', 'A2', 'Custom'],
    },
    subjectCount: {
      type: Number,
      required: true,
      min: [1, 'At least 1 subject is required'],
      max: [10, 'Maximum 10 subjects per piece'],
      default: 1,
    },
    referenceImageUrl: {
      type: String,
      required: [true, 'Reference photo is required'],
    },
    framingOption: {
      type: String,
      required: true,
      enum: ['Unframed rolled', 'Classic black frame', 'Gallery oak frame'],
      default: 'Unframed rolled',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 1500,
      default: '',
    },
    estimatedPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    turnaroundDays: {
      type: Number,
      default: 10,
    },
    status: {
      type: String,
      enum: ['Pending', 'Sketching', 'Review', 'Shipped'],
      default: 'Pending',
    },
    trackingCode: {
      type: String,
      unique: true,
      default: () => `COM-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Commission', commissionSchema);
