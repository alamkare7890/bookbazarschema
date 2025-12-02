import { kMaxLength } from "buffer";
import mongoose  from "mongoose";

const bookSchema = new mongoose.Schema({
    bookname: {
      type: String,
      require: true
    },
    author: {
      type: String,
      require: true,
    }, 
    publishedYear: {
      type: Number
    },  
    genre: {
      type: String,
      enum: ['Fiction', 'Non-Fiction', 'Mystery', 'Fantasy', 'Sci-Fi', 'Romance', 'Other'],
      default: 'Other'
    },
    pages: {
      type: Number
    }
  }, 
  {timestamps}
)

export const Books = mongoose.model("Books", bookSchema)