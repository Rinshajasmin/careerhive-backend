import { Router } from "express";
import { adminController } from "../container";


import { adminAuthenticate } from "../middlewares/adminAuth.middleware";

const router = Router();


router.post("/login",adminController.login);
router.get("/me",adminAuthenticate,adminController.getCurrentAdmin);
router.get("/recruiters",adminAuthenticate,adminController.getRecruiters);
router.get("/freelancers",adminAuthenticate,adminController.getFreelancers);
router.get("/recruiters/pending",adminAuthenticate,adminController.getPendingRecruiters);
router.patch("/recruiters/:recruiterId/status",adminAuthenticate,adminController.updateRecruiterStatus);
router.patch("/freelancers/:userId/block-status", adminAuthenticate,adminController.updateFreelancerBlockStatus);
router.post("/logout",adminController.logout);

export default router;