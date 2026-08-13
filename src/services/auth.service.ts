import bcrypt from "bcrypt";
// import { IUser } from "../interfaces/user.interface";
import { IVerifyOtp } from "../interfaces/verify-otp.interface";
import { IRegisterUser } from "../interfaces/register.interface";
import { generateOtp } from "../utils/otp";
import { EmailVerification } from "../models/emailVerification.model";
import userRepository from "../repositories/user.repository";
// import { UserDocument } from "../models/user.model";
import { ILoginUser, LoginResponse } from "../interfaces/login.interface";
import { generateToken } from "../utils/jwt";
import emailService from "./email.service";

class AuthService {
  async register(userData: IRegisterUser): Promise<void> {
  // 1. Check whether the email is already registered
  const existingUser = await userRepository.findByEmail(userData.email);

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
    expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    attempts: 0,
  });

  // 7. Send the plain OTP to the user's email
  await emailService.sendOtpEmail(userData.email, otp);
}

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
  verification.expiresAt = new Date(Date.now() + 5 * 60 * 1000);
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

  // Check OTP expiration
  if (verification.expiresAt < new Date()) {
    await EmailVerification.deleteOne({
      _id: verification._id,
    });

    throw new Error("OTP has expired");
  }

  // Compare entered OTP with stored hash
  const isOtpValid = await bcrypt.compare(
    otpData.otp,
    verification.otpHash
  );

  if (!isOtpValid) {
    throw new Error("Invalid OTP");
  }

  // Create the actual user
  await userRepository.create({
    userName: verification.userName!,
    email: verification.email,
    password: verification.password!,
    role: verification.role!,
    status: "active",
    location: {
      country: "",
      state: "",
    },
    isVerified: true,
    profilePicture: "",
  });

  // Delete the temporary verification record
  await EmailVerification.deleteOne({
    _id: verification._id,
  });
}
  async login(loginData: ILoginUser): Promise<LoginResponse> {
    const user = await userRepository.findByEmail(loginData.email);
    if (!user) {
      throw new Error("Invalid email or password");
    }
    
    const isPasswordCorrect = await bcrypt.compare(
      loginData.password,
      user.password,
    );
    if (!isPasswordCorrect) {
      throw new Error("Invalid email or password");
    }
    const token = generateToken(user._id.toString(), user.role);
    return {
      token,
      user,
    };
  }
}
export default new AuthService();
