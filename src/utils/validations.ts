import { UserRoles } from "../enums/user-role.enum";
export const validateName = (name: string): string | null => {
  const trimmedName = name.trim();

  if (!trimmedName) {
    return "Name is required.";
  }

  if (!/^[A-Za-z ]+$/.test(trimmedName)) {
    return "Name can contain only letters and spaces.";
  }

  if (trimmedName.length < 2) {
    return "Name must be at least 2 characters.";
  }

  return null;
};

export const validateEmail = (email: string): string | null => {
  const trimmedEmail = email.trim();

  if (!trimmedEmail) {
    return "Email is required.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(trimmedEmail)) {
    return "Please enter a valid email address.";
  }

  return null;
};

export const validatePassword = (password: string): string | null => {
  if (!password) {
    return "Password is required.";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters.";
  }
   return null;
};

export const validateRole = (
  role: string
): string | null => {
  if (!role) {
    return "Role is required.";
  }

  if (role !== UserRoles.FREELANCER && role !== UserRoles.RECRUITER) {
    return "Invalid role.";
  }

  return null;
};