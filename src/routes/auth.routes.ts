import {authController,googleAuthController }from "../container";
import { Router } from "express";
import { authenticate } from "../middlewares/auth.middlewares";
//import { requireApprovedRecruiter } from "../middlewares/recruiterApproval.middleware";
import { checkUserBlocked } from "../middlewares/checkUserBlocked.middleware";
import { validateRegister } from "../middlewares/validations/auth.validation";


const router = Router();

router.post('/register',  validateRegister,authController.register);
router.post("/verify-otp", authController.verifyOtp);
router.post("/forgot-password", authController.forgotPassword);
router.post("/verify-forgot-password-otp", authController.verifyForgotPasswordOtp);
router.post("/reset-password", authController.resetPassword);
router.post('/login',authController.login);
router.post("/logout", authController.logout);

router.get("/google", googleAuthController.startGoogleAuth);
router.get("/google/callback",googleAuthController.googleCallback);

router.post('/refresh',authController.refresh)
// router.get(
//   "/test-access",
//   authenticate,
//   requireApprovedRecruiter,
//   (req, res) => {
//     return res.status(200).json({
//       message: "You are an approved recruiter. Access granted.",
//     });
//   }
// ); // test route

router.get('/profile',authenticate,checkUserBlocked,authController.profile);
router.post('/resend-otp',authController.resendOtp)
export default router;