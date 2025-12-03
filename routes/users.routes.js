import express from "express";
import { loginUser, registerUser, verifyToken, getCurrentUser, logout, forgotPassword, resetPassword} from "../controllers/user.controller.js"

const router = express.Router()

router.post("/register", registerUser)
router.get("/verify-token", verifyToken)
router.post("/login", loginUser)
router.post("/logout", logout)
router.get("/get-current-user", getCurrentUser)
router.get("/forget-password", forgotPassword)
router.get("/reset-password", resetPassword)

export default router;