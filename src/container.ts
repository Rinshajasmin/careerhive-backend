import { UserRepository } from "./repositories/user.repository";
import { OtpService } from "./services/otp.service";
import { AuthService } from "./services/auth.service";
import { AuthController } from "./controllers/auth.controller";
import { GoogleAuthService } from "./services/google-auth.service";
import { GoogleAuthController } from "./controllers/google-auth.controller";
import { GoogleAuthProvider } from "./providers/google-auth.provider";


const userRepository = new UserRepository();
const authService = new AuthService(userRepository);
const otpService = new OtpService(userRepository);

const googleAuthProvider = new GoogleAuthProvider();

const googleAuthService = new GoogleAuthService(
  googleAuthProvider,
  userRepository
);

const authController = new AuthController(authService,otpService);



const googleAuthController = new GoogleAuthController(
  googleAuthService
);

export {
  authController,
  googleAuthController,
};