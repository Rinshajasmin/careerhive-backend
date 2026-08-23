import bcrypt from "bcrypt";
import { IRegisterUser } from "../interfaces/register.interface";
import { generateOtp } from "../utils/otp";
import { EmailVerification } from "../models/emailVerification.model";
import { IUserRepository } from "../interfaces/repositories/user-repository.interface";
import { ILoginUser, LoginResponse } from "../interfaces/login.interface";
import { UserDocument } from "../models/user.model";
import { generateToken } from "../utils/jwt";
import emailService from "./email.service";

export class AuthService {
  constructor(private userRepository: IUserRepository) {}

  async register(userData: IRegisterUser): Promise<void> {
    // 1. Check whether the email is already registered
    const existingUser = await this.userRepository.findByEmail(userData.email);

    if (existingUser) {
      throw new Error("Email already exists");
    }

    // 2. Generate a 6-digit OTP
    const otp = generateOtp();

    // 3. Hash the user's password
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    // 4. Hash the OTP before storing it
    const otpHash = await bcrypt.hash(otp, 10);

    // 5. Remove any previous signup OTP for this email
    await EmailVerification.findOneAndDelete({
      email: userData.email,
      purpose: "signup",
    });

    // 6. Store temporary registration information
    await EmailVerification.create({
      userName: userData.userName,
      email: userData.email,
      password: hashedPassword,
      role: userData.role,
      otpHash,
      purpose: "signup",
      expiresAt: new Date(Date.now() + 1 * 60 * 1000),
      attempts: 0,
    });

    // 7. Send the plain OTP to the user's email
    await emailService.sendOtpEmail(userData.email, otp);
  }

async login(
  loginData: ILoginUser
): Promise<LoginResponse> {
  const user = await this.userRepository.findByEmail(
    loginData.email
  );

  if (!user || !user.password) {
    throw new Error("Invalid email or password");
  }

  const isPasswordCorrect = await bcrypt.compare(
    loginData.password,
    user.password
  );

  if (!isPasswordCorrect) {
    throw new Error("Invalid email or password");
  }

  // Prevent blocked users from logging in
  if (user.isBlocked) {
    throw new Error(
      "Your account has been blocked."
    );
  }

  const token = generateToken(
    user._id.toString(),
    user.role
  );

  return {
    token,
    user,
  };
}
  async getProfile(userId: string): Promise<UserDocument> {
  const user = await this.userRepository.findById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  return user;
}
}