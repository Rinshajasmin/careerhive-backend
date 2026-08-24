import bcrypt from "bcrypt";
import { IVerifyOtp } from "../interfaces/verify-otp.interface";
import { IOtpService } from "../interfaces/services/otp-service.interface";
import { generateOtp } from "../utils/otp";
import { IUserRepository } from "../interfaces/repositories/user-repository.interface";
import {emailService} from "./email.service";
import { IEmailVerificationRepository } from "../interfaces/repositories/email-verification-repository.interface";
import { IEmailService } from "../interfaces/services/email-service.interface";

export class OtpService implements IOtpService {
    constructor(
    private userRepository: IUserRepository,
    private emailVerificationRepository: IEmailVerificationRepository,
    private emailService: IEmailService
  
  ) {}

  async resendOtp(email: string): Promise<void> {
   const verification =
  await this.emailVerificationRepository.findSignupVerification(email);

    if (!verification) {
      throw new Error("Signup request not found");
    }

    const otp = generateOtp();

    const otpHash = await bcrypt.hash(otp, 10);

   await this.emailVerificationRepository.updateOtp(
  email,
  otpHash,
  new Date(Date.now() + 1 * 60 * 1000)
);

    await this.emailService.sendOtpEmail(email, otp);
  }

  async verifyOtp(otpData: IVerifyOtp): Promise<void> {
    const verification =
  await this.emailVerificationRepository.findSignupVerification(
    otpData.email
  );

    if (!verification) {
      throw new Error("Invalid OTP");
    }

    if (verification.expiresAt < new Date()) {
      await this.emailVerificationRepository.deleteById(
  verification._id.toString()
);

      throw new Error("OTP has expired");
    }

    const isOtpValid = await bcrypt.compare(
      otpData.otp,
      verification.otpHash
    );

    if (!isOtpValid) {
      throw new Error("Invalid OTP");
    }

    await this.userRepository.create({
      userName: verification.userName!,
      email: verification.email,
      password: verification.password!,
      role: verification.role!,
      status:
      verification.role === "recruiter"
    ? "pending"
    : "active",
      location: {
        country: "",
        state: "",
      },
      isVerified: true,
      isBlocked: false,
      profilePicture: "",
    });

    await this.emailVerificationRepository.deleteById(
  verification._id.toString()
);
  }
}