import { IAdmin } from "../models/admin.model";

export interface IAdminLogin {
  email: string;
  password: string;
}

export interface AdminLoginResponse {
  token: string;
  admin: IAdmin;
}