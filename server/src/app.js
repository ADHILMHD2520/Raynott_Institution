const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const mongoose = require('mongoose');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../.env') });

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// API Routes
// Database
mongoose.connect(process.env.DB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err.message));

// API Routes
app.use('/api/v1/auth', require('./routes/auth'));
app.use('/api/v1', require('./routes/forms'));
const apiRoutes = require('./routes/api');
app.use('/api/v1', apiRoutes);


// Serve static files
app.use('/uploads', express.static(path.join(__dirname, '../../uploads')));

// Default route
app.get('/', (req, res) => {
  res.json({
    message: 'Raynott International School API',
    version: '1.0.0',
    status: 'active'
  });
});

// Error middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Something went wrong!'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;