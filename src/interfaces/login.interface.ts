import { UserDocument } from "../models/user.model";

export interface ILoginUser {
    email:string,
    password:string
}
export interface LoginResponse {
  token: string;
  user: UserDocument;
}