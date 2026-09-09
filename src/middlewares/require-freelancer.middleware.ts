import { Request, Response, NextFunction } from "express";
import { UserRoles } from "../enums/user-role.enum";

export const requireFreelancer = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (req.user.role !== UserRoles.FREELANCER) {
    return res.status(403).json({
      message: "Access denied. Freelancers only.",
    });
  }

  next();
};