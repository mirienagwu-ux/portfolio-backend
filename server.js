// server.js — Application entry point
// COMP229 Assignment 2 - Portfolio Backend

require('dotenv').config();

const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const createError = require('http-errors');

const connectDB = require('./config/db');

// Routers
const referenceRoutes = require('./routes/reference.routes');
const projectRoutes = require('./routes/project.routes');
const serviceRoutes = require('./routes/service.routes');
const userRoutes = require('./routes/user.routes');
const authRoutes = require('./routes/auth.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB Atlas (database: portfolio)
connectDB();

// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health-check / root route
app.get('/', (req, res) => {
  res.json({ success: true, message: 'Portfolio Backend API is running.' });
});

// API routes
app.use('/api/references', referenceRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);

// Catch unmatched routes and forward a 404 to the error handler
app.use((req, res, next) => {
  next(createError(404, 'Resource not found.'));
});

// Global error handler — registered as the LAST middleware
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error.'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
