import { createUser, getUsers, deleteUser } from "../controller/user.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { Router } from "express";

const router = Router();

router.use(authMiddleware)

router.get("",getUsers)
router.delete("", deleteUser)
router.post("",createUser)

export default router;

