import {
  Request,
  Response,
  NextFunction,
} from "express";
import logger from "../config/logger";

import { GoogleAccountNotFoundError } from "../errors/google-account-not-found.error";

import { AppError } from "../errors/AppError";

import { sendError } from "../utils/apiResponse";

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
logger.error(`${error.name}: ${error.message}`);

  if (error instanceof GoogleAccountNotFoundError) {
    return sendError(
      res,
      404,
      error.message,
      error.code
    );
  }

  if (error instanceof AppError) {
    return sendError(
      res,
      error.statusCode,
      error.message
    );
  }

  return sendError(
    res,
    500,
    error.message || "Something went wrong"
  );
};