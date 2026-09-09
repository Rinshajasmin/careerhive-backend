import { AppError } from "./AppError";
import { HttpStatus } from "../enums/http-status.enum";


export class UnauthorizedError extends AppError {
  constructor(message = "Invalid credentials") {
    super(message, HttpStatus.UNAUTHORIZED);
    this.name = "UnauthorizedError";
  }
}