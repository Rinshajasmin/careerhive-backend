import { UserRepository } from "./repositories/user.repository";
import { OtpService } from "./services/otp.service";
import { AuthService } from "./services/auth.service";
import { AuthController } from "./controllers/auth.controller";

const userRepository = new UserRepository();
const authService = new AuthService(userRepository);
const otpService = new OtpService(userRepository);

const authController = new AuthController(authService,otpService);


export { authController };