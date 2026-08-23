import bcrypt from "bcrypt";
import { IVerifyOtp } from "../interfaces/verify-otp.interface";
import { IOtpService } from "../interfaces/services/otp-service.interface";
import { generateOtp } from "../utils/otp";
import { EmailVerification } from "../models/emailVerification.model";
import { IUserRepository } from "../interfaces/repositories/user-repository.interface";
import emailService from "./email.service";

export class OtpService implements IOtpService {
    constructor(
    private userRepository: IUserRepository
  ) {}

  async resendOtp(email: string): Promise<void> {
    const verification = await EmailVerification.findOne({
      email,
      purpose: "signup",
    });

    if (!verification) {
      throw new Error("Signup request not found");
    }

    const otp = generateOtp();

    const otpHash = await bcrypt.hash(otp, 10);

    verification.otpHash = otpHash;
    verification.expiresAt = new Date(
      Date.now() + 1 * 60 * 1000
    );
    verification.attempts = 0;

    await verification.save();

    await emailService.sendOtpEmail(email, otp);
  }

  async verifyOtp(otpData: IVerifyOtp): Promise<void> {
    const verification = await EmailVerification.findOne({
      email: otpData.email,
      purpose: "signup",
    });

    if (!verification) {
      throw new Error("Invalid OTP");
    }

    if (verification.expiresAt < new Date()) {
      await EmailVerification.deleteOne({
        _id: verification._id,
      });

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

    await EmailVerification.deleteOne({
      _id: verification._id,
    });
  }
}