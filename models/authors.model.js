import mongoose  from "mongoose";


const authorSchema = new mongoose.Schema({
  authorName: {
    type: String,
    required: true
  },
  profileImage: {
    type: String,
    required: true
  },
  bio: {
    type: String,
    maxlength: 500
  },
  age: {
    type: Number,
    min: 2
  },  
  writtenByAuthors: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: 'Book'
  }

}, {timestamps});

export const Author = mongoose.model('Author', authorSchema);
