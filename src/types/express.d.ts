import { jwtPayload } from "../interfaces/jwt.interface";

declare global {
  namespace Express {
    interface Request {
      user?: jwtPayload;
    }
  }
}

export {};