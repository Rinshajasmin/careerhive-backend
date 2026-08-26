import { Request, Response, NextFunction } from "express";

export const requireFreelancer = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (req.user.role !== "freelancer") {
    return res.status(403).json({
      message: "Access denied. Freelancers only.",
    });
  }

  next();
};