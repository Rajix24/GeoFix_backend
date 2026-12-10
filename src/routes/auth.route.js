import { Router } from "express";
import { checkAuth, loginUser, logoutUser, registerUser } from "../controllers/auth.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/check", authMiddleware, checkAuth);
router.post("/logout", logoutUser);

export default router;
