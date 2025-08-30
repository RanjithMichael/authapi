const express = require('express');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const errorHandler = require('./middlewares/errorHandler');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.send('🚀 AuthAPI is running!');
});

// Auth routes
app.use('/api/auth', authRoutes);

// Error handler
app.use(errorHandler);

module.exports = app;
