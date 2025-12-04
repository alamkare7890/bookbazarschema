import express from "express"
import dotenv from 'dotenv'
import cors from "cors"
import db from "./utils/db_connect.js"
import cookieParser from "cookie-parser"



dotenv.config()

db();

const app = express()

app.use(cors({
    origin: "http://localhost:5473",
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
    methods: ["GET", "POST", "DELETE", "PUT"]
}))

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())

const port = process.env.PORT || 8000 // Not to use => 80, 443, 21, 22, 23




import userRouter from "./routes/user.routes.js"

app.use("/api/v1/users", userRouter);



app.listen(process.env.PORT, () => {
  console.log(`My app listening on port ${port}`)
})