import { IVerifyOtp } from "../verify-otp.interface";

export interface IOtpService {
  verifyOtp(otpData: IVerifyOtp): Promise<void>;
  resendOtp(email: string): Promise<void>;

  sendForgotPasswordOtp(email: string): Promise<void>;

  verifyForgotPasswordOtp(
    otpData: IVerifyOtp
  ): Promise<void>;

  resetPassword(email: string, otp: string, newPassword: string): Promise<void>;
}