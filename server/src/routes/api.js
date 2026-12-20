const express = require('express');
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/v1
// @desc    API Info
// @access  Public
router.get('/', (req, res) => {
  res.json({
    message: 'Raynott International School API Endpoints',
    endpoints: {
      auth: {
        'POST /auth/register': 'Register new user',
        'POST /auth/login': 'Login user',
        'GET /auth/me': 'Get current user'
      },
      admissions: {
        'GET /admissions/open': 'Get open admissions',
        'POST /admissions/apply': 'Submit admission application',
        'GET /admissions/status/:id': 'Get application status'
      },
      academics: {
        'GET /academics/programs': 'Get academic programs',
        'GET /academics/syllabus': 'Get syllabus',
        'GET /academics/calendar': 'Get academic calendar'
      },
      facilities: {
        'GET /facilities': 'Get all facilities',
        'GET /facilities/:id': 'Get specific facility'
      }
    }
  });
});

// @route   GET /api/v1/admissions/open
// @desc    Get open admissions
// @access  Public
router.get('/admissions/open', async (req, res) => {
  try {
    const admissions = {
      open: true,
      academicYear: '2026-2027',
      nextDeadline: '2026-12-31',
      classesAvailable: ['Pre-Primary', 'Primary', 'Middle', 'Secondary']
    };
    res.json({ success: true, data: admissions });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   POST /api/v1/admissions/apply
// @desc    Submit admission application
// @access  Public
router.post('/admissions/apply', [
  body('studentName').notEmpty().withMessage('Student name is required'),
  body('parentName').notEmpty().withMessage('Parent name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').notEmpty().withMessage('Phone number is required'),
  body('selectedClass').notEmpty().withMessage('Selected class is required'),
  body('preferredLanguage').optional().isString()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { studentName, parentName, email, phone, selectedClass } = req.body;

    const application = {
      id: Date.now().toString(),
      studentName,
      parentName,
      email,
      phone,
      selectedClass,
      status: 'pending',
      submittedAt: new Date().toISOString()
    };

    res.json({
      success: true,
      message: 'Application submitted successfully',
      data: application
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/v1/admissions/status/:id
// @desc    Get application status
// @access  Public
router.get('/admissions/status/:id', async (req, res) => {
  try {
    const { id } = req.params;
    // In real implementation, fetch from database
    const application = {
      id,
      studentName: 'Sample Student',
      status: 'under review',
      submittedAt: '2026-01-15',
      documents: ['birth-certificate', 'transfer-certificate', 'medical-report'],
      requirementsCompleted: true
    };
    res.json({ success: true, data: application });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/v1/academics/programs
// @desc    Get academic programs
// @access  Public
router.get('/academics/programs', async (req, res) => {
  try {
    const programs = [
      {
        name: 'Pre-Primary Education',
        level: 'Nursery - LKG',
        philosophy: 'Play-based learning for curious minds',
        features: ['Activity-based learning', 'Language development', 'Social skills']
      },
      {
        name: 'Primary Education',
        level: '1st - 5th',
        philosophy: 'Foundation for lifelong learning',
        features: ['Conceptual understanding', 'Reading & writing programs', 'Mathematical thinking']
      },
      {
        name: 'Middle School',
        level: '6th - 8th',
        philosophy: 'Developing critical thinking',
        features: ['Subject enrichment', 'Project-based learning', 'Competitive exam prep']
      },
      {
        name: 'Secondary Education',
        level: '9th - 10th',
        philosophy: 'Academic excellence and holistic development',
        features: ['Board exam preparation', 'Skill development', 'College counseling']
      },
      {
        name: 'Senior Secondary Education',
        level: '11th - 12th',
        philosophy: 'Specialized career pathways',
        features: ['Science, Commerce, Arts streams', 'Higher education preparation', 'Vocational training']
      }
    ];
    res.json({ success: true, data: programs });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/v1/academics/calendar
// @desc    Get academic calendar
// @access  Public
router.get('/academics/calendar', async (req, res) => {
  try {
    const calendar = {
      term1: { start: '2026-04-01', end: '2026-06-30' },
      term2: { start: '2026-07-01', end: '2026-10-15' },
      term3: { start: '2026-10-16', end: '2026-03-31' },
      holidays: ['2026-08-15', '2026-10-02', '2026-12-25', '2026-01-26']
    };
    res.json({ success: true, data: calendar });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/v1/facilities
// @desc    Get all facilities
// @access  Public
router.get('/facilities', async (req, res) => {
  try {
    const facilities = [
      { id: 1, name: 'Smart Classrooms', category: 'academic', description: 'Technology-enabled learning spaces' },
      { id: 2, name: 'Library & Learning Resource Centre', category: 'academic', description: 'Digital library with 20,000+ books' },
      { id: 3, name: 'Science & Computer Labs', category: 'academic', description: 'Well-equipped practical labs' },
      { id: 4, name: 'Sports Complex', category: 'recreation', description: 'Multi-court indoor sports facility' },
      { id: 5, name: 'Auditorium', category: 'recreation', description: '300-seat performance auditorium' },
      { id: 6, name: 'Cafeteria', category: 'recreation', description: 'Healthy dining options' }
    ];
    res.json({ success: true, data: facilities });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;