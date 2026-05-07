const mongoose = require('mongoose');

const learningModuleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ['phishing', 'password', 'social-engineering', 'browsing', 'upi-fraud', 'identity-theft'],
      required: true,
      index: true
    },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      required: true,
      index: true
    },
    content: { type: String, default: '' },
    videoUrl: { type: String, default: '' },
    readTime: { type: Number, min: 0, default: 0 },
    tags: { type: [String], default: [] },
    language: { type: String, default: 'en', index: true }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

module.exports = mongoose.model('LearningModule', learningModuleSchema);

