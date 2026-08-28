import { Request, Response, NextFunction } from "express";
import { IAuthService } from "../interfaces/services/auth-service.interface";
import { IOtpService } from "../interfaces/services/otp-service.interface";
import { sendSuccess } from "../utils/apiResponse";

export class AuthController {
  constructor(
    private authService: IAuthService,
    private otpService: IOtpService
  ) {}

  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.authService.register(req.body);

      return sendSuccess(res,200,"OTP sent successfully" );
    } catch (error) {
      next(error);
    }
  };

  resendOtp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.otpService.resendOtp(req.body.email);

     return sendSuccess( res, 200, "OTP resent successfully" );
    } catch (error) {
      next(error);
    }
  };

  verifyOtp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.otpService.verifyOtp(req.body);
      return sendSuccess( res, 200, "Email verified successfully. Account created." );
    } catch (error) {
      next(error);
    }
  };


  forgotPassword = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email } = req.body;

    await this.otpService.sendForgotPasswordOtp(email);

    return sendSuccess(
      res,
      200,
      "Password reset OTP sent successfully"
    );
  } catch (error) {
    next(error);
  }
};

verifyForgotPasswordOtp = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await this.otpService.verifyForgotPasswordOtp(req.body);
    return sendSuccess(res, 200, "OTP verified successfully");
  } catch (error) {
    next(error);
  }
};

resetPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, otp, newPassword } = req.body;

    await this.otpService.resetPassword(email, otp, newPassword);

    return sendSuccess(res, 200, "Password reset successfully");
  } catch (error) {
    next(error);
  }
};
  login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { token, user } = await this.authService.login(req.body);

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    return sendSuccess(res, 200, "Login successful", user);
  } catch (error) {
    next(error);
  }
};

  logout = async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.clearCookie("token", {
        httpOnly: true,
        sameSite: "lax",
      });

     return sendSuccess( res, 200, "Logged out successfully" );
    } catch (error) {
      next(error);
    }
  };

  profile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await this.authService.getProfile(req.user.userID);
      return sendSuccess(res,200,"Profile fetched successfully", user);
      } catch (error) {
      next(error);
      }
   };
}