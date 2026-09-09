import { Request, Response, NextFunction } from "express";
import { IAdminService } from "../interfaces/services/admin-service.interface";
import { UserStatus } from "../interfaces/user.interface";
import { sendSuccess } from "../utils/apiResponse";
import { HttpStatus } from "../enums/http-status.enum";

export class AdminController {
  constructor(
    private adminService: IAdminService
  ) {}

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const adminData = req.body;

      const result = await this.adminService.login(adminData);

      res.cookie("adminToken", result.token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000,
      });

     return sendSuccess( res, HttpStatus.OK, "Admin login successful", { admin: result.admin, } );
    } catch (error) {
      next(error);
    }
  };

  // endpoint responsible for checking the current admin session.
  getCurrentAdmin = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return sendSuccess( res, HttpStatus.OK, "Admin authenticated", req.user );
    } catch (error) {
      next(error);
    }
  };

  logout = async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.clearCookie("adminToken", {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
      });

     return sendSuccess( res, HttpStatus.OK, "Admin logged out successfully" );
    } catch (error) {
      next(error);
    }
  };

  getPendingRecruiters = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const recruiters = await this.adminService.getPendingRecruiters();

      return sendSuccess( res, HttpStatus.OK, "Pending recruiters fetched successfully", recruiters );
    } catch (error) {
      next(error);
    }
  };

  getRecruiters = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const recruiters = await this.adminService.getRecruiters();

      return sendSuccess( res, HttpStatus.OK, "Recruiters fetched successfully", recruiters );
    } catch (error) {
      next(error);
    }
  };

  getFreelancers = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const freelancers = await this.adminService.getFreelancers();

      return sendSuccess( res, HttpStatus.OK, "Freelancers fetched successfully", freelancers );
    } catch (error) {
      next(error);
    }
  };

  updateRecruiterStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { recruiterId } = req.params;
      const { status } = req.body;

      const recruiter = await this.adminService.updateRecruiterStatus(
        recruiterId,
        status as UserStatus
      );

      return sendSuccess( res, HttpStatus.OK, "Recruiter status updated successfully", recruiter );
    } catch (error) {
      next(error);
    }
  };

  updateFreelancerBlockStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId } = req.params;
      const { isBlocked } = req.body;

      const freelancer = await this.adminService.updateFreelancerBlockStatus(
        userId,
        isBlocked
      );

     return sendSuccess( res, HttpStatus.OK,
       isBlocked ? "Freelancer blocked successfully" : "Freelancer unblocked successfully",
        freelancer );
    } catch (error) {
      next(error);
    }
  };
}