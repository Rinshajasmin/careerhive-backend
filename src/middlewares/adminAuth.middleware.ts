import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { jwtPayload } from "../interfaces/jwt.interface";
import { UserRoles } from "../enums/user-role.enum";

export const adminAuthenticate = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.cookies.adminToken;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string,
    ) as jwtPayload;

    if (decoded.role !== UserRoles.ADMIN) {
      return res.status(403).json({
        message: "Admin access denied",
      });
    }

    req.user = decoded;

    next();
  } catch (error) {
    console.error(error)
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};