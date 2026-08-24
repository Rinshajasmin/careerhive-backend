import { IRegisterUser } from "../register.interface";

export interface IEmailVerificationRepository {
  deleteSignupVerification(email: string): Promise<void>;

  createSignupVerification(data: {
    userName: string;
    email: string;
    password: string;
    role: IRegisterUser["role"];
    otpHash: string;
    expiresAt: Date;
    attempts: number;
  }): Promise<void>;

  findSignupVerification(email: string): Promise<any>;

updateOtp(
  email: string,
  otpHash: string,
  expiresAt: Date
): Promise<void>;

deleteById(id: string): Promise<void>;
}