import { Request, Response } from "express";
import { IAdminService } from "../interfaces/services/admin-service.interface";
import { UserStatus } from "../interfaces/user.interface";

export class AdminController {
  constructor(
    private adminService: IAdminService
  ) {}

  login = async (
    req: Request,
    res: Response
  ) => {
    try {
      const adminData = req.body;

      const result = await this.adminService.login(
        adminData
      );

      res.cookie("adminToken", result.token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      return res.status(200).json({
        message: "Admin login successful",
        data: {
          admin: result.admin,
        },
      });
    } catch (error) {
      return res.status(400).json({
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong",
      });
    }
  };


//endpoint responsible for checking the current admin session.
getCurrentAdmin = async (
  req: Request,
  res: Response
) => {
  try {
    return res.status(200).json({
      message: "Admin authenticated",
      admin: req.user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get admin information",
    });
  }
};
logout = async (
  req: Request,
  res: Response
) => {
  res.clearCookie("adminToken", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
  });

  return res.status(200).json({
    message: "Admin logged out successfully",
  });
};
getPendingRecruiters = async (
  req: Request,
  res: Response
) => {
  try {
    const recruiters =
      await this.adminService.getPendingRecruiters();

    return res.status(200).json({
      message: "Pending recruiters fetched successfully",
      data: recruiters,
    });
  } catch (error) {
    return res.status(500).json({
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong",
    });
  }
};
getRecruiters = async (
  req: Request,
  res: Response
) => {
  try {
    const recruiters =
      await this.adminService.getRecruiters();

    return res.status(200).json({
      message: "Recruiters fetched successfully",
      data: recruiters,
    });
  } catch (error) {
    return res.status(500).json({
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong",
    });
  }
};

getFreelancers = async (
  req: Request,
  res: Response
) => {
  try {
    const freelancers =
      await this.adminService.getFreelancers();

    return res.status(200).json({
      message: "Freelancers fetched successfully",
      data: freelancers,
    });
  } catch (error) {
    return res.status(500).json({
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong",
    });
  }
};

updateRecruiterStatus = async (
  req: Request,
  res: Response
) => {
  try {
    const { recruiterId } = req.params;
    const { status } = req.body;

    const recruiter =
      await this.adminService.updateRecruiterStatus(
        recruiterId,
        status as UserStatus
      );

    return res.status(200).json({
      message: "Recruiter status updated successfully",
      data: recruiter,
    });
  } catch (error) {
    return res.status(400).json({
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong",
    });
  }
};

updateFreelancerBlockStatus = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId } = req.params;
    const { isBlocked } = req.body;

    const freelancer =
      await this.adminService.updateFreelancerBlockStatus(
        userId,
        isBlocked
      );

    return res.status(200).json({
      message: isBlocked
        ? "Freelancer blocked successfully"
        : "Freelancer unblocked successfully",
      data: freelancer,
    });
  } catch (error) {
    return res.status(400).json({
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong",
    });
  }
};
}