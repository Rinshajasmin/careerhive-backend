import { Request, Response, NextFunction } from "express";
import { IRecruiterProfileService } from "../interfaces/services/recruiter-profile-service.interface";
import { sendSuccess,sendError } from "../utils/apiResponse";
import { HttpStatus } from "../enums/http-status.enum";

export class RecruiterProfileController {
  constructor(private recruiterProfileService: IRecruiterProfileService) {}

  createProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        return sendError(res, HttpStatus.UNAUTHORIZED, "Unauthorized");
      }
      const profile = await this.recruiterProfileService.createProfile(
        req.user.userID,
        req.body
      );
      return sendSuccess(res, HttpStatus.CREATED, "Recruiter profile created successfully", profile);
    } catch (error) {
      next(error);
    }
  };

  getProfile = async (req: Request, res: Response, next: NextFunction) => {
    try { 
      if (!req.user) {
        return sendError(res, HttpStatus.UNAUTHORIZED, "Unauthorized");
      }

      const profile = await this.recruiterProfileService.getProfile(req.user.userID);
      return sendSuccess(res, HttpStatus.OK, "Recruiter profile fetched successfully", profile);
    } catch (error) {
      next(error);
    }
  };

  updateProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
       if (!req.user) {
        return sendError(res, HttpStatus.UNAUTHORIZED, "Unauthorized");
      }
      const profile = await this.recruiterProfileService.updateProfile(
        req.user.userID,
        req.body
      );
      return sendSuccess(res, HttpStatus.OK, "Recruiter profile updated successfully", profile);
    } catch (error) {
      next(error);
    }
  };
}