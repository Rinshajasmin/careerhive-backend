import { AppError } from "./AppError";
import { HttpStatus } from "../enums/http-status.enum";


export class NotFoundError extends AppError {
  constructor(message = "Resource not found") {
    super(message, HttpStatus.NOT_FOUND);
    this.name = "NotFoundError";
  }
}