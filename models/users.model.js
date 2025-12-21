import mongoose  from "mongoose";
import express from "express";
import bcrypt from "bcryptjs";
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
      enum: ["USER", "ADMIN", "PUBLISHER"],
      default: "USER"
    },
    password: {
      type: String,
      require: true,
    },
    isVerified: Boolean, 
    verificationToken: String,
    passwordResetToken: String,
    passwordResetExpiry: String
  }, 
  {timestamps : true}
)

//hook password for hashing

userSchema.pre("save", async function(){
  if(this.isModified("password")){
    // hashing
    const hashedPass = bcrypt.hash(this.password, 10);
    this.password = hashedPass;
  }
});

const User = mongoose.model("User", userSchema);

export default User;