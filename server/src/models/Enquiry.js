const mongoose = require('mongoose');

// One collection for: enquiry, contact, campus-visit, ptm, career forms
const EnquirySchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['enquiry', 'contact', 'campus-visit', 'ptm', 'career'],
    required: true
  },
  data: { type: mongoose.Schema.Types.Mixed, required: true },
  status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Enquiry', EnquirySchema);
