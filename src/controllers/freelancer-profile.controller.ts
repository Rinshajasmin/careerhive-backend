import { Request, Response, NextFunction } from "express";
import { IFreelancerProfileService } from "../interfaces/services/freelancer-profile-service.interface";
import { sendSuccess } from "../utils/apiResponse";

export class FreelancerProfileController {
  constructor(private freelancerProfileService: IFreelancerProfileService) {}

  createProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const profile = await this.freelancerProfileService.createProfile(
        req.user.userID,
        req.body
      );
      return sendSuccess(res, 201, "Freelancer profile created successfully", profile);
    } catch (error) {
      next(error);
    }
  };

  getProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const profile = await this.freelancerProfileService.getProfile(req.user.userID);
      return sendSuccess(res, 200, "Freelancer profile fetched successfully", profile);
    } catch (error) {
      next(error);
    }
  };

  updateProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const profile = await this.freelancerProfileService.updateProfile(
        req.user.userID,
        req.body
      );
      return sendSuccess(res, 200, "Freelancer profile updated successfully", profile);
    } catch (error) {
      next(error);
    }
  };

  getAllProfiles = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const profiles = await this.freelancerProfileService.getAllPublicProfiles();
    return sendSuccess(res, 200, "Freelancer profiles fetched successfully", profiles);
  } catch (error) {
    next(error);
  }
};
}