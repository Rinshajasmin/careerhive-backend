import { Request, Response, NextFunction } from "express";
import { UserRepository } from "../repositories/user.repository";
import { UserRoles } from "../enums/user-role.enum";
import { UserStatuses } from "../enums/user-status.enum";
import logger from "../config/logger";
import { HttpStatus } from "../enums/http-status.enum";

const userRepository = new UserRepository();

export const requireApprovedRecruiter = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Make sure the authenticated user is a recruiter
    if (!req.user) {
    return res.status(HttpStatus.UNAUTHORIZED).json({
      message: "Unauthorized",
    });
  }
    if (req.user.role !== UserRoles.RECRUITER) {
      return res.status(HttpStatus.FORBIDDEN).json({
        message: "Access denied. Recruiters only.",
      });
    }

    // Get the latest user data from the database
    const user = await userRepository.findById(
      req.user.userID
    );

    if (!user) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "User not found",
      });
    }

    // Only approved recruiters can continue
    if (user.status !== UserStatuses.ACTIVE) {
      return res.status(HttpStatus.FORBIDDEN).json({
        message:
          user.status === UserStatuses.PENDING
            ? "Your recruiter account is pending admin approval"
            : "Your recruiter account is not active",
      });
    }

    next();
  } catch (error) {
  logger.error("Recruiter approval check failed:", error);
  return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
    message: "Failed to verify recruiter approval status",
  });
}
};