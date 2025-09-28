import { Router } from "express";
import { handleLogin } from "../controller/login.controller.js";
const router = Router()

router.post('', handleLogin)

export default router;