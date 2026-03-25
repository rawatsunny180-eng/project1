const mongoose = require('mongoose');

const CropSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  cost: {
    type: Number,
    required: true,
  },
  // ADDED THIS NEW FIELD
  quantity: {
    type: String,
    required: true,
  },
  farmer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  status: {
    type: String,
    enum: ['On Sale', 'Sold'],
    default: 'On Sale',
  },
}, { timestamps: true });

module.exports = mongoose.model('Crop', CropSchema);