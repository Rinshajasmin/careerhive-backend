import { Router } from "express";
import { freelancerProfileController } from "../container";
import { authenticate } from "../middlewares/auth.middlewares";
import { requireFreelancer } from "../middlewares/require-freelancer.middleware"
import { checkUserBlocked } from "../middlewares/checkUserBlocked.middleware";

const router = Router();

router.post(
  "/",
  authenticate,
  checkUserBlocked,
  requireFreelancer,
  freelancerProfileController.createProfile
);

router.get(
  "/",
  authenticate,
  checkUserBlocked,
  requireFreelancer,
  freelancerProfileController.getProfile
);

router.put(
  "/",
  authenticate,
  checkUserBlocked,
  requireFreelancer,
  freelancerProfileController.updateProfile
);

export default router;