// app.js
// Main application combining all tutorials

// Tutorial #2 - Node.js Basics (require modules)
const express = require('express');
const mongoose = require('mongoose');
const blogRoutes = require('./routes/blogRoutes');
const logger = require('./middleware/logger');
require('dotenv').config();

// Tutorial #6 - Express Apps
const app = express();

// Connect to MongoDB
// Tutorial #9 - MongoDB Connection
const dbURI = process.env.MONGODB_URI;
mongoose.connect(dbURI)
  .then(result => {
    console.log('Connected to MongoDB');
    // Listen for requests only after DB connection
    app.listen(process.env.PORT || 3000);
    console.log(`Server running on port ${process.env.PORT || 3000}`);
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    console.error('Error code:', err.code);
    console.error('Error code name:', err.codeName);
  });

// Tutorial #7 - View Engines (EJS)
app.set('view engine', 'ejs');

// Tutorial #8 - Middleware
// Morgan middleware for logging
const morgan = require('morgan');
app.use(morgan('dev'));

// Serve static files (CSS, images, etc.)
app.use(express.static('public'));

// Middleware to parse form data
// Tutorial #10 - POST requests
app.use(express.urlencoded({ extended: true }));

// Custom middleware
app.use(logger);

// Tutorial #3 & #4 - Routes and Responses
// Homepage redirect
app.get('/', (req, res) => {
  res.redirect('/blogs');
});

// About page
app.get('/about', (req, res) => {
  res.render('about', { title: 'About' });
});

// Tutorial #11 - Use blog routes
app.use('/blogs', blogRoutes);

// 404 page (must be at the bottom)
app.use((req, res) => {
  res.status(404).render('404', { title: '404' });
});