// models/blog.js
// Tutorial #9 - MongoDB Schema and Model

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Define the blog schema
const blogSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  snippet: {
    type: String,
    required: true
  },
  body: {
    type: String,
    required: true
  }
}, { timestamps: true }); // Automatically adds createdAt and updatedAt

// Create and export the model
const Blog = mongoose.model('Blog', blogSchema);
module.exports = Blog;