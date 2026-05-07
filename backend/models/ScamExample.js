const mongoose = require('mongoose');

const scamExampleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['lottery', 'phishing', 'otp-fraud', 'job-scam', 'romance-scam', 'investment-scam', 'impersonation'],
      required: true,
      index: true
    },
    platform: {
      type: String,
      enum: ['whatsapp', 'email', 'sms', 'phone-call', 'website', 'social-media'],
      required: true,
      index: true
    },
    exampleText: { type: String, required: true },
    redFlags: { type: [String], default: [] },
    howToIdentify: { type: [String], default: [] },
    whatToDo: { type: [String], default: [] },
    isFeatured: { type: Boolean, default: false, index: true },
    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'approved',
      index: true
    },
    language: { type: String, default: 'en', index: true }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

module.exports = mongoose.model('ScamExample', scamExampleSchema);

