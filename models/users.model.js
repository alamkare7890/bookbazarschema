import { kMaxLength } from "buffer";
import mongoose  from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
      type: String,
      require: [true, "Please fill up name"],
      maxlength: 50,
      trim: true
    },
    email: {
      type: String,
      require: [true, "Please fill up email"],
      maxlength: 200,
      trim: true,
      unique: true
    }, 
    role:{
      type: String,
      enum: ["USER", "ADMIN", "PUBLISHER", "AUTHOR", "MANAGER"],
    },
    password: {
      type: String,
      require: true,
    },
    isVarfied: Boolean
  }, 
  {timestamps}
)

export const Users = mongoose.model("Users", userSchema)