import { Response } from "express";
import { HttpStatus } from "../enums/http-status.enum";

export const sendSuccess = <T>(
  res: Response,
  statusCode: HttpStatus,
  message: string,
  data?: T
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

export const sendError = (
  res: Response,
  statusCode: HttpStatus,
  message: string,
  code?: string
) => {
  return res.status(statusCode).json({
    success: false,
    message,
    ...(code && { code }),
  });
};