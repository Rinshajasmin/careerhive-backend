import { AppError } from "./AppError";

export class UnauthorizedError extends AppError {
  constructor(message = "Invalid credentials") {
    super(message, 401);
    this.name = "UnauthorizedError";
  }
}