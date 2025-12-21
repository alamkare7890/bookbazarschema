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
    publishcation: {
      type: String,
      require: true
    },  
    publishedYear: {
      type: Number
    },  
    genre: {
      type: String,
      enum: ['Fiction', 'Non-Fiction', 'Mystery', 'Fantasy', 'Sci-Fi', 'Romance', 'Other'],
      default: 'Other'
    },
    chapters: {
      type: Number
    },
    pages: {
      type: Number
    },
    price:{ 
      type: Number, 
      required: true 
    }
  }, 
  {timestamps: true}
)


const Book = mongoose.model("Book", bookSchema);

export default Book;