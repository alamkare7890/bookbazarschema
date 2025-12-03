import mongoose  from "mongoose";

const bookSchema = new mongoose.Schema({
    bookname: {
      type: String,
      require: true
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Author',
      required: true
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
    },
    price:{ 
      type: Number, 
      required: true 
    }
  }, 
  {timestamps}
)

export const Books = mongoose.model("Books", bookSchema)