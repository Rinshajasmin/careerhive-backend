import { Router } from "express";
import { recruiterProfileController } from "../container";
import { authenticate } from "../middlewares/auth.middlewares";
import { requireApprovedRecruiter } from "../middlewares/recruiterApproval.middleware";
import { checkUserBlocked } from "../middlewares/checkUserBlocked.middleware";

const router = Router();

router.post(
  "/",
  authenticate,
  checkUserBlocked,
  requireApprovedRecruiter,
  recruiterProfileController.createProfile
);

router.get(
  "/",
  authenticate,
  checkUserBlocked,
  requireApprovedRecruiter,
  recruiterProfileController.getProfile
);

router.put(
  "/",
  authenticate,
  checkUserBlocked,
  requireApprovedRecruiter,
  recruiterProfileController.updateProfile
);

export default router;