import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { jwtPayload } from "../interfaces/jwt.interface";
import { HttpStatus } from "../enums/http-status.enum";


export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(HttpStatus.UNAUTHORIZED).json({
      message: "Unauthorized",
    });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string,
    ) as jwtPayload;
    req.user = decoded;

    next();
  } catch (error) {
    console.error(error)
    return res.status(HttpStatus.UNAUTHORIZED).json({
      message: "Invalid or expired token",
    });
  }
};