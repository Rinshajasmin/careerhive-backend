import { Request, Response, NextFunction } from "express";
import {
  validateName,
  validateEmail,
  validatePassword,
  validateRole,
} from "../../utils/validations";

export const validateRegister = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { userName, email, password, role } = req.body;

  const nameError = validateName(userName);
  if (nameError) {
    return res.status(400).json({ message: nameError });
  }

  const emailError = validateEmail(email);
  if (emailError) {
    return res.status(400).json({ message: emailError });
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    return res.status(400).json({ message: passwordError });
  }

  const roleError = validateRole(role);
  if (roleError) {
    return res.status(400).json({ message: roleError });
  }

  next();
};