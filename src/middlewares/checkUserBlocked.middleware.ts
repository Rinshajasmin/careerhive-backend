import { Request, Response, NextFunction } from "express";
import { UserRepository } from "../repositories/user.repository";

const userRepository = new UserRepository();

export const checkUserBlocked = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    // Get the latest user data from the database
    const user = await userRepository.findById(req.user.userID);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Check whether the user is blocked
    if (user.isBlocked) {
      return res.status(403).json({
        message: "Your account has been blocked by the admin",
      });
    }

    // User is not blocked
    next();
  } catch (error) {
    console.error(error)
    return res.status(500).json({
      message: "Failed to verify account status",
    });
  }
};