import { AppError } from "./AppError";
import { HttpStatus } from "../enums/http-status.enum";


export class BadRequestError extends AppError {
  constructor(message = "Bad request") {
    super(message, HttpStatus.BAD_REQUEST);
    this.name = "BadRequestError";
  }
}