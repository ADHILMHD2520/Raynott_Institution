const mongoose = require('mongoose');

const AdmissionSchema = new mongoose.Schema({
  applicationNo: { type: String, unique: true },
  studentName: { type: String, required: true },
  parentName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  selectedClass: { type: String, required: true },
  preferredLanguage: { type: String },
  documents: [{ type: String }],
  status: {
    type: String,
    enum: ['pending', 'under review', 'interview scheduled', 'accepted', 'rejected'],
    default: 'pending'
  },
  submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Admission', AdmissionSchema);
