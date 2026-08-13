import { UserRole } from "./user.interface";

export interface IRegisterUser {
  userName: string;
  email: string;
  password: string;
  role: "freelancer" | "recruiter";
}