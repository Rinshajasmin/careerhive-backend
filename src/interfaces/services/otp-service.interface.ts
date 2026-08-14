import { IVerifyOtp } from "../verify-otp.interface";

export interface IOtpService {
  verifyOtp(otpData: IVerifyOtp): Promise<void>;
  resendOtp(email: string): Promise<void>;
}