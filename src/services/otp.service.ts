import bcrypt from "bcrypt";
import { IVerifyOtp } from "../interfaces/verify-otp.interface";
import { IOtpService } from "../interfaces/services/otp-service.interface";
import { generateOtp } from "../utils/otp";
import { IUserRepository } from "../interfaces/repositories/user-repository.interface";
//import {emailService} from "./email.service";
import { IEmailVerificationRepository } from "../interfaces/repositories/email-verification-repository.interface";
import { IEmailService } from "../interfaces/services/email-service.interface";
import { NotFoundError } from "../errors/Notfound.error";
import { UnauthorizedError } from "../errors/Unauthorized.error";
import { BadRequestError } from "../errors/Badrequest.error";
import { validatePassword } from "../utils/validations";
import { UserRoles } from "../enums/user-role.enum";
import { UserStatuses } from "../enums/user-status.enum";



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
      throw new NotFoundError("Signup request not found");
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
      throw new UnauthorizedError("Invalid OTP");
    }

    if (verification.expiresAt < new Date()) {
      await this.emailVerificationRepository.deleteById(
  verification._id.toString()
);

      throw new UnauthorizedError("OTP has expired");
    }

    const isOtpValid = await bcrypt.compare(
      otpData.otp,
      verification.otpHash
    );

    if (!isOtpValid) {
      throw new UnauthorizedError("Invalid OTP");
    }

    await this.userRepository.create({
      userName: verification.userName!,
      email: verification.email,
      password: verification.password!,
      role: verification.role!,
      status:
      verification.role === UserRoles.RECRUITER
    ? UserStatuses.PENDING
    : UserStatuses.ACTIVE,
      // location: {
      //   country: "",
      //   state: "",
      // },
      isVerified: true,
      isBlocked: false,
      //profilePicture: "",
    });

    await this.emailVerificationRepository.deleteById(
  verification._id.toString()
);
  }

  async sendForgotPasswordOtp(email: string): Promise<void> {
  // Check whether the user exists
  const user = await this.userRepository.findByEmail(email);

  if (!user) {
    throw new NotFoundError("No account found with this email");
  }

  // Remove any previous forgot-password OTP
  await this.emailVerificationRepository
    .deleteForgotPasswordVerification(email);

  // Generate a new OTP
  const otp = generateOtp();

  // Hash the OTP
  const otpHash = await bcrypt.hash(otp, 10);

  // Set OTP expiry time
  const expiresAt = new Date(
    Date.now() + 1 * 60 * 1000
  );

  // Store OTP in database
  await this.emailVerificationRepository
    .createForgotPasswordVerification({
      email,
      otpHash,
      expiresAt,
      attempts: 0,
    });

  // Send OTP to email
  await this.emailService.sendOtpEmail(email, otp);
}
async verifyForgotPasswordOtp(
  otpData: IVerifyOtp
): Promise<void> {

  // Find forgot-password verification record
  const verification =
    await this.emailVerificationRepository
      .findForgotPasswordVerification(otpData.email);

  if (!verification) {
    throw new UnauthorizedError("Invalid OTP");
  }

  // Check OTP expiration
  if (verification.expiresAt < new Date()) {
    await this.emailVerificationRepository.deleteById(
      verification._id.toString()
    );

    throw new UnauthorizedError("OTP has expired");
  }

  // Compare entered OTP with hashed OTP
  const isOtpValid = await bcrypt.compare(
    otpData.otp,
    verification.otpHash
  );

  if (!isOtpValid) {
    throw new UnauthorizedError("Invalid OTP");
  }
}
async resetPassword(
  email: string,
  otp: string,
  newPassword: string
): Promise<void> {
  const verification =
    await this.emailVerificationRepository.findForgotPasswordVerification(email);

  if (!verification) {
    throw new NotFoundError("OTP verification not found or expired");
  }

  const isOtpValid = await bcrypt.compare(otp, verification.otpHash);

  if (!isOtpValid) {
    throw new UnauthorizedError("Invalid OTP");
  }

  const passwordError = validatePassword(newPassword);
  if (passwordError) {
    throw new BadRequestError(passwordError);
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  await this.userRepository.updatePassword(email, hashedPassword);

  await this.emailVerificationRepository.deleteForgotPasswordVerification(email);
}

  
}