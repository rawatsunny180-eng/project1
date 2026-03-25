const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['Farmer', 'Company'],
    required: true,
  },
  location: {
    type: String,
    // Required only for farmers
    required: function() { return this.role === 'Farmer'; },
    trim: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);