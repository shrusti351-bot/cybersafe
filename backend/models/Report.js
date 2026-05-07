const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema(
  {
    reportId: { type: String, unique: true, required: true, index: true },
    reporterName: { type: String, default: '', trim: true },
    reporterEmail: { type: String, default: '', trim: true, lowercase: true, index: true },
    isAnonymous: { type: Boolean, default: false },
    fraudType: { type: String, required: true, index: true },
    platform: { type: String, required: true, index: true },
    description: { type: String, required: true },
    incidentDate: { type: Date },
    amountLost: { type: Number, min: 0, default: 0 },
    suspectContact: { type: String, default: '', trim: true },
    screenshotUrl: { type: String, default: '' },
    status: {
      type: String,
      enum: ['new', 'under-review', 'resolved'],
      default: 'new',
      index: true
    },
    createdAt: { type: Date, default: Date.now }
  },
  { timestamps: false }
);

module.exports = mongoose.model('Report', reportSchema);

