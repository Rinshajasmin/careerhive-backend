import { AppError } from "./AppError";
import { HttpStatus } from "../enums/http-status.enum";


export class ForbiddenError extends AppError {
  constructor(message = "Access denied") {
    super(message, HttpStatus.FORBIDDEN);
    this.name = "ForbiddenError";
  }
}