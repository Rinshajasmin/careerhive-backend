import { Request, Response, NextFunction } from "express";
import { IAuthService } from "../interfaces/services/auth-service.interface";
import { IOtpService } from "../interfaces/services/otp-service.interface";
import { sendSuccess,sendError } from "../utils/apiResponse";
import { HttpStatus } from "../enums/http-status.enum";
//import { ref } from "process";

export class AuthController {
  constructor(
    private authService: IAuthService,
    private otpService: IOtpService
  ) {}

  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.authService.register(req.body);

      return sendSuccess(res,HttpStatus.OK,"OTP sent successfully" );
    } catch (error) {
      next(error);
    }
  };

  resendOtp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.otpService.resendOtp(req.body.email);

     return sendSuccess( res, HttpStatus.OK, "OTP resent successfully" );
    } catch (error) {
      next(error);
    }
  };

  verifyOtp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.otpService.verifyOtp(req.body);
      return sendSuccess( res, HttpStatus.OK, "Email verified successfully. Account created." );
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
      HttpStatus.OK,
      "Password reset OTP sent successfully"
    );
  } catch (error) {
    next(error);
  }
};

verifyForgotPasswordOtp = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await this.otpService.verifyForgotPasswordOtp(req.body);
    return sendSuccess(res, HttpStatus.OK, "OTP verified successfully");
  } catch (error) {
    next(error);
  }
};

resetPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, otp, newPassword } = req.body;

    await this.otpService.resetPassword(email, otp, newPassword);

    return sendSuccess(res, HttpStatus.OK, "Password reset successfully");
  } catch (error) {
    next(error);
  }
};
  login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { accessToken,refreshToken, user } = await this.authService.login(req.body);

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return sendSuccess(res,HttpStatus.OK, "Login successful", user);
  } catch (error) {
    next(error);
  }
};

  logout = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const refreshToken = req.cookies?.refreshToken
      if(refreshToken){
        await this.authService.logout(refreshToken)
      }
      res.clearCookie("accessToken", {
        httpOnly: true,
        sameSite: "lax",
      });
       res.clearCookie("refreshToken", {
        httpOnly: true,
        sameSite: "lax",
      });

     return sendSuccess( res, HttpStatus.OK, "Logged out successfully" );
    } catch (error) {
      next(error);
    }
  };
  refresh = async(req:Request, res:Response, next:NextFunction)=>{
   try{
     const refreshToken = req.cookies?.refreshToken
     if(!refreshToken){
       return sendError(res,HttpStatus.UNAUTHORIZED,"missing refresh token")
     }
     const accessToken = await this.authService.refreshAccessToken(refreshToken);
     res.cookie("accessToken",accessToken,{
        httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
     })
     return sendSuccess(res,HttpStatus.OK,"accesstoken refreshed successfully")
   }catch(error){
     next(error)
   }
  }

 profile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return sendError(res, HttpStatus.UNAUTHORIZED, "Unauthorized");
    }

    const user = await this.authService.getProfile(req.user.userID);
    return sendSuccess(res, HttpStatus.OK, "Profile fetched successfully", user);
  } catch (error) {
    next(error);
  }
};
}