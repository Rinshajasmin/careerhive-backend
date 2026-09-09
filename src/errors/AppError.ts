import { HttpStatus } from "../enums/http-status.enum";

export class AppError extends Error {
  statusCode: HttpStatus;

  constructor(message: string, statusCode: HttpStatus) {
    super(message);
    this.statusCode = statusCode;
    this.name = "AppError";
  }
}