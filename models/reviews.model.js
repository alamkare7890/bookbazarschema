import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }, 
    reviewRating: {
      type: Number,
      min: 1,
      max: 5,
      require: true
    }, 
    commentText:{
      type: String,
      require: true
    }
  },
  {timestamps: true}
)
const Review = mongoose.model('Review', reviewSchema);
export default Review;