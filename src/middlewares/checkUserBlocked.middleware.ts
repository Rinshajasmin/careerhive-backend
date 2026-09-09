import { Request, Response, NextFunction } from "express";
import { UserRepository } from "../repositories/user.repository";
import { HttpStatus } from "../enums/http-status.enum";

const userRepository = new UserRepository();

export const checkUserBlocked = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    // Get the latest user data from the database
    if (!req.user) {
  return res.status(HttpStatus.UNAUTHORIZED).json({
    message: "Unauthorized",
  });
}
    const user = await userRepository.findById(req.user.userID);

    if (!user) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: "User not found",
      });
    }

    // Check whether the user is blocked
    if (user.isBlocked) {
      return res.status(HttpStatus.FORBIDDEN).json({
        message: "Your account has been blocked by the admin",
      });
    }

    // User is not blocked
    next();
  } catch (error) {
    console.error(error)
    return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Failed to verify account status",
    });
  }
};