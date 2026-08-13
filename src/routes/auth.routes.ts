import authController from "../controllers/auth.controller";
import { Router } from "express";
import { authenticate } from "../middlewares/auth.middlewares";

const router = Router();

router.post('/register',authController.register);
router.post("/verify-otp", authController.verifyOtp);
router.post('/login',authController.login);
router.get('/profile',authenticate,authController.profile);
router.post('/resend-otp',authController.resendOtp)
export default router;