import { IRegisterUser } from "../register.interface";
import { ILoginUser, LoginResponse } from "../login.interface";

export interface IAuthService {
  register(userData: IRegisterUser): Promise<void>;
  login(loginData: ILoginUser): Promise<LoginResponse>;
}