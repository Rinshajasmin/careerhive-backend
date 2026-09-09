import { Request, Response, NextFunction } from "express";
import { UserRoles } from "../enums/user-role.enum";
import { HttpStatus } from "../enums/http-status.enum";

export const requireFreelancer = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.user) {
    return res.status(HttpStatus.UNAUTHORIZED).json({
      message: "Unauthorized",
    });
  }
  if (req.user.role !== UserRoles.FREELANCER) {
    return res.status(HttpStatus.FORBIDDEN).json({
      message: "Access denied. Freelancers only.",
    });
  }

  next();
};