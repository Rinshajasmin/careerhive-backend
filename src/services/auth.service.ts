import bcrypt from "bcrypt";
import { IRegisterUser } from "../interfaces/register.interface";
import { generateOtp } from "../utils/otp";
import { IUserRepository } from "../interfaces/repositories/user-repository.interface";
import { ILoginUser, LoginResponse } from "../interfaces/login.interface";
import { User, UserDocument } from "../models/user.model";
// import {emailService} from "./email.service";
import { generateAccessToken, generateRefreshTokenValue, hashToken } from "../utils/jwt";
import { IRefreshTokenRepository } from "../interfaces/repositories/refresh-token-repository.interface";
import { IEmailVerificationRepository } from "../interfaces/repositories/email-verification-repository.interface";
import { IEmailService } from "../interfaces/services/email-service.interface";
import { ConflictError } from "../errors/Conflict.error";
import { UnauthorizedError } from "../errors/Unauthorized.error";
import { ForbiddenError } from "../errors/Forbidden.error";
import { NotFoundError } from "../errors/Notfound.error";


export class AuthService {
  constructor(
    private userRepository: IUserRepository,
    private emailVerificationRepository: IEmailVerificationRepository,
    private emailService: IEmailService,
    private refreshTokenRepository: IRefreshTokenRepository

  ) {}

  async register(userData: IRegisterUser): Promise<void> {
    // 1. Check whether the email is already registered
    const existingUser = await this.userRepository.findByEmail(userData.email);

    if (existingUser) {
      throw new ConflictError("Email already exists");
    }

    // 2. Generate a 6-digit OTP
    const otp = generateOtp();

    // 3. Hash the user's password
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    // 4. Hash the OTP before storing it
    const otpHash = await bcrypt.hash(otp, 10);

    // Remove any previous signup OTP for this email
    await this.emailVerificationRepository.deleteSignupVerification(
  userData.email
);

await this.emailVerificationRepository.createSignupVerification({
  userName: userData.userName,
  email: userData.email,
  password: hashedPassword,
  role: userData.role,
  otpHash,
  expiresAt: new Date(Date.now() + 1 * 60 * 1000),
  attempts: 0,
});

    // 7. Send the plain OTP to the user's email
    await this.emailService.sendOtpEmail(userData.email, otp);
  }

async login(
  loginData: ILoginUser
): Promise<LoginResponse> {
  
  const user = await this.userRepository.findByEmail(
    loginData.email
  );
    console.log("USER FOUND:", user);

  
  if (!user || !user.password) {
    throw new UnauthorizedError("Invalid email or password");
  }

  const isPasswordCorrect = await bcrypt.compare(
    loginData.password,
    user.password
  );

  if (!isPasswordCorrect) {
    throw new UnauthorizedError("Invalid email or password");
  }

  // Prevent blocked users from logging in
  if (user.isBlocked) {
    throw new ForbiddenError(
      "Your account has been blocked."
    );
  }

 const accessToken = generateAccessToken(
  user._id.toString(),
  user.role
);

const refreshTokenValue = generateRefreshTokenValue();
const refreshTokenHash = hashToken(refreshTokenValue);

await this.refreshTokenRepository.create({
  userId: user._id.toString(),
  tokenHash: refreshTokenHash,
  expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
});

return {
  accessToken,
  refreshToken: refreshTokenValue, // raw value goes to the client, only the hash is stored
  user,
};
}
  async getProfile(userId: string): Promise<UserDocument> {
  const user = await this.userRepository.findById(userId);

  if (!user) {
    throw new NotFoundError("User not found");
  }

  return user;
}

async logout(refreshTokenValue: string): Promise<void> {
  const tokenHash = hashToken(refreshTokenValue);
  await this.refreshTokenRepository.deleteByTokenHash(tokenHash);
}

async refreshAccessToken(refreshTokenValue:string):Promise<string>{
   const tokenHash = hashToken(refreshTokenValue);
   const storedToken = await this.refreshTokenRepository.findByTokenHash(tokenHash);

   if(!storedToken){
    throw new UnauthorizedError("invalid or expired refresh token")

   }

   const user = await this.userRepository.findById(storedToken.userId.toString())

   if(!user){
    throw new NotFoundError("user not found ")
   }

   return generateAccessToken(user._id.toString(),user.role)
}
}