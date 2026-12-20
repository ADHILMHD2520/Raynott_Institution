const express = require('express');
const { body, validationResult } = require('express-validator');
const Admission = require('../models/Admission');
const Enquiry = require('../models/Enquiry');
const auth = require('../middleware/auth');

const router = express.Router();

const adminOnly = (req, res, next) => {
  if (!['admin', 'teacher'].includes(req.user.role)) {
    return res.status(403).json({ success: false, msg: 'Access denied' });
  }
  next();
};

// POST /api/v1/admissions/apply
router.post('/admissions/apply', [
  body('studentName').notEmpty().withMessage('Student name is required'),
  body('parentName').notEmpty().withMessage('Parent name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').notEmpty().withMessage('Phone number is required'),
  body('selectedClass').notEmpty().withMessage('Selected class is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const { studentName, parentName, email, phone, selectedClass, preferredLanguage } = req.body;
    const application = await Admission.create({
      applicationNo: 'RIS' + Date.now(),
      studentName, parentName, email, phone, selectedClass, preferredLanguage
    });
    res.status(201).json({ success: true, message: 'Application submitted successfully', data: application });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/v1/admissions/status/:applicationNo
router.get('/admissions/status/:applicationNo', async (req, res) => {
  try {
    const app = await Admission.findOne({ applicationNo: req.params.applicationNo })
      .select('applicationNo studentName selectedClass status submittedAt');
    if (!app) return res.status(404).json({ success: false, msg: 'Application not found' });
    res.json({ success: true, data: app });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/v1/admissions  (admin)
router.get('/admissions', auth, adminOnly, async (req, res) => {
  const list = await Admission.find().sort({ submittedAt: -1 });
  res.json({ success: true, data: list });
});

// PUT /api/v1/admissions/:id/status  (admin)
router.put('/admissions/:id/status', auth, adminOnly, async (req, res) => {
  try {
    const updated = await Admission.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ success: false, msg: 'Not found' });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// POST /api/v1/enquiries  (enquiry, contact, campus-visit, ptm, career)
router.post('/enquiries', [
  body('type').isIn(['enquiry', 'contact', 'campus-visit', 'ptm', 'career']),
  body('data').isObject()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
    const saved = await Enquiry.create({ type: req.body.type, data: req.body.data });
    res.status(201).json({ success: true, data: saved });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/v1/enquiries?type=career  (admin)
router.get('/enquiries', auth, adminOnly, async (req, res) => {
  const filter = req.query.type ? { type: req.query.type } : {};
  const list = await Enquiry.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, data: list });
});

module.exports = router;
