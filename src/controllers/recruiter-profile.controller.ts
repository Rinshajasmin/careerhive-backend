import { Request, Response, NextFunction } from "express";
import { IRecruiterProfileService } from "../interfaces/services/recruiter-profile-service.interface";
import { sendSuccess } from "../utils/apiResponse";

export class RecruiterProfileController {
  constructor(private recruiterProfileService: IRecruiterProfileService) {}

  createProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const profile = await this.recruiterProfileService.createProfile(
        req.user.userID,
        req.body
      );
      return sendSuccess(res, 201, "Recruiter profile created successfully", profile);
    } catch (error) {
      next(error);
    }
  };

  getProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const profile = await this.recruiterProfileService.getProfile(req.user.userID);
      return sendSuccess(res, 200, "Recruiter profile fetched successfully", profile);
    } catch (error) {
      next(error);
    }
  };

  updateProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const profile = await this.recruiterProfileService.updateProfile(
        req.user.userID,
        req.body
      );
      return sendSuccess(res, 200, "Recruiter profile updated successfully", profile);
    } catch (error) {
      next(error);
    }
  };
}