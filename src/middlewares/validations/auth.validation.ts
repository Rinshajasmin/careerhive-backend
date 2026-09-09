import { Request, Response, NextFunction } from "express";
import {
  validateName,
  validateEmail,
  validatePassword,
  validateRole,
} from "../../utils/validations";
import { HttpStatus } from "../../enums/http-status.enum";

export const validateRegister = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { userName, email, password, role } = req.body;

  const nameError = validateName(userName);
  if (nameError) {
    return res.status(HttpStatus.BAD_REQUEST).json({ message: nameError });
  }

  const emailError = validateEmail(email);
  if (emailError) {
    return res.status(HttpStatus.BAD_REQUEST).json({ message: emailError });
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    return res.status(HttpStatus.BAD_REQUEST).json({ message: passwordError });
  }

  const roleError = validateRole(role);
  if (roleError) {
    return res.status(HttpStatus.BAD_REQUEST).json({ message: roleError });
  }

  next();
};