import { Router } from "express";
import UserController from "../controllers/user.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", authMiddleware, UserController.getAll);
router.post("/", authMiddleware, UserController.createUser);
router.get("/:email", authMiddleware, UserController.getOneUser);
router.put("/:email", authMiddleware, UserController.updateUser);
router.delete("/:email", authMiddleware, UserController.deleteUser);

export default router;
