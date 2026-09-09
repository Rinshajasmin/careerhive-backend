//import { UserRole } from "./user.interface";
import { UserRoles } from "../enums/user-role.enum";

export interface IRegisterUser {
  userName: string;
  email: string;
  password: string;
  role: UserRoles.FREELANCER | UserRoles.RECRUITER;
}