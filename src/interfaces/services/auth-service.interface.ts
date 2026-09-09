import { IRegisterUser } from "../register.interface";
import { ILoginUser, LoginResponse } from "../login.interface";
import { UserDocument } from "../../models/user.model";

export interface IAuthService {
  register(userData: IRegisterUser): Promise<void>;
  login(loginData: ILoginUser): Promise<LoginResponse>; 
  logout(refreshTokenValue:string):Promise<void>;
   getProfile(userId: string): Promise<UserDocument>;
   refreshAccessToken(refreshTokenValue: string): Promise<string>;



}