import { AppError } from "./AppError";
import { HttpStatus } from "../enums/http-status.enum";


export class ConflictError extends AppError {
  constructor(message = "Resource already exists") {
    super(message, HttpStatus.CONFLICT);
    this.name = "ConflictError";
  }
}