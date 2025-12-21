import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import db from "./utils/db_connect.js"
import userRouter from "./routes/users.routes.js"
import cookieParser from "cookie-parser"
// dotenv 
dotenv.config()

db();

const app = express();

// Give Access to frontend url
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"],
  methods: ["GET", "POST", "DELETE", "PUT"]
}))

// Get json format data
app.use(express.json())

// For url encode like {Masum%20Alam}
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())
app.use("/api/v1/users", userRouter)

//Defining Port Ffrom ENV
const port = process.env.PORT || 8000;




// App reunning in port 
app.listen(port, () =>{
  console.log(`Example app listening on port ${port}`);
})