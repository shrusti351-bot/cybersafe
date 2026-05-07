const mongoose = require('mongoose');

const tipSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    category: { type: String, default: '' },
    language: { type: String, default: 'en', index: true },
    isActive: { type: Boolean, default: true, index: true },
    scheduledDate: { type: Date, index: true }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

module.exports = mongoose.model('Tip', tipSchema);

