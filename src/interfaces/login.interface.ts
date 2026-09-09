import { UserDocument } from "../models/user.model";

export interface ILoginUser {
    email:string,
    password:string
}
export interface LoginResponse {
 accessToken: string;
  refreshToken: string; 
   user: UserDocument;
}