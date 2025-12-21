import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();


const db = () => {
    mongoose.connect(process.env.MONGODB_URL) // connection string
        .then(() => {
            console.log("Database Connected!! 😍");
        })
        .catch((err) => {
            console.log("Error while connecting to the database 🥺", err);
            console.log(process.env.MONGODB_URL);
        })
}


export default db;

