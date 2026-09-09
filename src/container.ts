import { UserRepository } from "./repositories/user.repository";
import { OtpService } from "./services/otp.service";
import { AuthService } from "./services/auth.service";
import { emailService } from "./services/email.service";

import { AuthController } from "./controllers/auth.controller";
import { GoogleAuthService } from "./services/google-auth.service";
import { GoogleAuthController } from "./controllers/google-auth.controller";
import { GoogleAuthProvider } from "./providers/google-auth.provider";
import { EmailVerificationRepository } from "./repositories/email-verification.repository";
import { RefreshTokenRepository } from "./repositories/refresh-token.repository";

import { AdminRepository } from "./repositories/admin.repository";
import { AdminService } from "./services/admin.service";
import { AdminController } from "./controllers/admin.controller";


import { FreelancerProfileRepository } from "./repositories/freelancer-profile.repository";
import { RecruiterProfileRepository } from "./repositories/recruiter-profile.repository";
import { FreelancerProfileService } from "./services/freelancer-profile.service";
import { RecruiterProfileService } from "./services/recruiter-profile.service";
import { FreelancerProfileController } from "./controllers/freelancer-profile.controller";
import { RecruiterProfileController } from "./controllers/recruiter-profile.controller";



const userRepository = new UserRepository();

const emailVerificationRepository =
  new EmailVerificationRepository();

const refreshTokenRepository = new RefreshTokenRepository();

const authService = new AuthService(
  userRepository,
  emailVerificationRepository,
  emailService,
    refreshTokenRepository

);
const otpService = new OtpService(
  userRepository,
  emailVerificationRepository,
  emailService);

const googleAuthProvider = new GoogleAuthProvider();

const googleAuthService = new GoogleAuthService(
  googleAuthProvider,
  userRepository
);

const authController = new AuthController(authService,otpService);



const googleAuthController = new GoogleAuthController(
  googleAuthService
);

const adminRepository = new AdminRepository();

const adminService = new AdminService(
  adminRepository,
    userRepository

);

export const adminController = new AdminController(
  adminService
);


const freelancerProfileRepository = new FreelancerProfileRepository();
const recruiterProfileRepository = new RecruiterProfileRepository();

const freelancerProfileService = new FreelancerProfileService(freelancerProfileRepository);
const recruiterProfileService = new RecruiterProfileService(recruiterProfileRepository);

export const freelancerProfileController = new FreelancerProfileController(freelancerProfileService);
export const recruiterProfileController = new RecruiterProfileController(recruiterProfileService);
export {
  authController,
  googleAuthController,
};