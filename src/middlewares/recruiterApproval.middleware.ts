import { Request, Response, NextFunction } from "express";
import { UserRepository } from "../repositories/user.repository";
import { UserRoles } from "../enums/user-role.enum";
import { UserStatuses } from "../enums/user-status.enum";


const userRepository = new UserRepository();

export const requireApprovedRecruiter = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Make sure the authenticated user is a recruiter
    if (req.user.role !== UserRoles.RECRUITER) {
      return res.status(403).json({
        message: "Access denied. Recruiters only.",
      });
    }

    // Get the latest user data from the database
    const user = await userRepository.findById(
      req.user.userID
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Only approved recruiters can continue
    if (user.status !== UserStatuses.ACTIVE) {
      return res.status(403).json({
        message:
          user.status === UserStatuses.PENDING
            ? "Your recruiter account is pending admin approval"
            : "Your recruiter account is not active",
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      message: "Failed to verify recruiter approval status",
    });
  }
};