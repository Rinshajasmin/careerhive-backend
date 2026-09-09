import {
  Request,
  Response,
  NextFunction,
} from "express";
import logger from "../config/logger";

import { GoogleAccountNotFoundError } from "../errors/google-account-not-found.error";

import { AppError } from "../errors/AppError";

import { sendError } from "../utils/apiResponse";
import { HttpStatus } from "../enums/http-status.enum";

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
logger.error(`${error.name}: ${error.message}`);

 if (error instanceof GoogleAccountNotFoundError) {
  return sendError(
    res,
    HttpStatus.NOT_FOUND,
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
  HttpStatus.INTERNAL_SERVER_ERROR,
  error.message || "Something went wrong"
);
};