const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const profileRoutes = require('./routes/profileRoutes');
const errorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/notFound');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Logging
if (process.env.NODE_ENV !== 'test') {
    app.use(morgan('dev'));
}

// Routes
app.use('/api/profiles', profileRoutes);

// Base route
app.get('/', (req, res) => {
    res.send('GitHub Profile Analyzer API is running...');
});

// 404 handler
app.use(notFound);

// Centralized error handler
app.use(errorHandler);

module.exports = app;
