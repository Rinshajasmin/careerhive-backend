import { Request, Response, NextFunction } from "express";
import { IFreelancerProfileService } from "../interfaces/services/freelancer-profile-service.interface";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { HttpStatus } from "../enums/http-status.enum";

export class FreelancerProfileController {
  constructor(private freelancerProfileService: IFreelancerProfileService) {}

  createProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        return sendError(res, HttpStatus.UNAUTHORIZED, "Unauthorized");
      }

      const profile = await this.freelancerProfileService.createProfile(
        req.user.userID,
        req.body
      );
      return sendSuccess(res, HttpStatus.CREATED, "Freelancer profile created successfully", profile);
    } catch (error) {
      next(error);
    }
  };

  getProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        return sendError(res, HttpStatus.UNAUTHORIZED, "Unauthorized");
      }

      const profile = await this.freelancerProfileService.getProfile(req.user.userID);
      return sendSuccess(res, HttpStatus.OK, "Freelancer profile fetched successfully", profile);
    } catch (error) {
      next(error);
    }
  };

  updateProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        return sendError(res, HttpStatus.UNAUTHORIZED, "Unauthorized");
      }

      const profile = await this.freelancerProfileService.updateProfile(
        req.user.userID,
        req.body
      );
      return sendSuccess(res, HttpStatus.OK, "Freelancer profile updated successfully", profile);
    } catch (error) {
      next(error);
    }
  };

  getAllProfiles = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const profiles = await this.freelancerProfileService.getAllPublicProfiles();
      return sendSuccess(res, HttpStatus.OK, "Freelancer profiles fetched successfully", profiles);
    } catch (error) {
      next(error);
    }
  };
}