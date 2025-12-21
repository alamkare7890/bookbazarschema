import express from "express"
import { registerUser, verifyToken, loginUser, logout, getCurrentUser, forgotPassword, resetPassword} from "../controllers/users.controller.js"
import { isLoggedIn } from "../middlewares/auth.middleware.js"

const router = express.Router();

router.post("/register", registerUser)
router.get("/verify-token", verifyToken)
router.post("/login", loginUser)
router.post("/logout", isLoggedIn, logout)
router.get("/get-current-user", isLoggedIn, getCurrentUser)
router.get("/forget-password", forgotPassword)
router.get("/reset-password", isLoggedIn, resetPassword)

export default router;
