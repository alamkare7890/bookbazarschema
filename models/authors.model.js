const mongoose = require('mongoose');

const authorSchema = new mongoose.Schema({
  authorName: {
    type: String,
    required: true,
    trim: true
  },
  bio: {
    type: String,
    maxlength: 500
  },
  age: {
    type: Number,
    min: 2
  },  
  email: {
    type: String,
    unique: true,
    required: true,
    lowercase: true
  },
  books: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Books',    
  }

}, {timestamps});

module.exports = mongoose.model('Author', authorSchema);
