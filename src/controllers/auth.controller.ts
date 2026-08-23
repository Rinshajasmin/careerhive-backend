import { Request, Response } from "express";
import { IAuthService } from "../interfaces/services/auth-service.interface";
import { IOtpService } from "../interfaces/services/otp-service.interface";

import {
  validateName,
  validateEmail,
  validatePassword,
  validateRole
} from "../utils/validations";

export class AuthController {
  constructor(
    private authService: IAuthService,
    private otpService: IOtpService
  ) {}

   register =  async (req: Request, res: Response) =>{
    try {
      const userData = req.body;
      const nameError = validateName(userData.userName);

      if (nameError) {
        return res.status(400).json({ message: nameError });
      }
      const emailError = validateEmail(userData.email);

      if (emailError) {
        return res.status(400).json({ message: emailError });
      }
      const passwordError = validatePassword(userData.password);

      if (passwordError) {
        return res.status(400).json({ message: passwordError });
      }
      const roleError = validateRole(userData.role);

      if (roleError) {
        return res.status(400).json({ message: roleError });
      }

      await this.authService.register(userData);

      return res.status(200).json({
        message: "OTP sent successfully",
      });
    } catch (error) {
      return res.status(400).json({
        message: error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

   resendOtp = async(req: Request, res: Response) =>{
    try {
      const { email } = req.body;
      await this.otpService.resendOtp(email);
      return res.status(200).json({
        message: "OTP resent successfully",
      });
    } catch (error) {
      return res.status(400).json({
        message: error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

   verifyOtp=async(req: Request, res: Response)=> {
    try {
      const otpData = req.body;
      await this.otpService.verifyOtp(otpData);
      return res.status(200).json({
        message: "Email verified successfully. Account created.",
      });
    } catch (error) {
      return res.status(400).json({
        message: error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

  //  login =async(req: Request, res: Response) =>{
  //   try {
  //     const userData = req.body;
  //     const user = await this.authService.login(userData);
  //     return res.status(200).json({
  //       message: "login successful",
  //       data: user,
  //     });
  //   } catch (error) {
  //     return res.status(400).json({
  //       message: error instanceof Error ? error.message : "something went wrong",
  //     });
  //   }
  // }

  login = async (req: Request, res: Response) => {
  try {
    const userData = req.body;
    const result = await this.authService.login(userData);

    res.cookie("token", result.token, {
      httpOnly: true,
      secure: false,       // true only in production (needs https)
      sameSite: "lax",
      maxAge: 7*24 * 60 * 60 * 1000, // 1 day
    });

    return res.status(200).json({
      message: "login successful",
      data: { user: result.user }, // no token here anymore
    });
  } catch (error) {
    return res.status(400).json({
      message: error instanceof Error ? error.message : "something went wrong",
    });
  }
};
logout = async (req: Request, res: Response) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
  });

  return res.status(200).json({
    message: "logged out successfully",
  });
};

 profile = async (
  req: Request,
  res: Response
) => {
  try {
    const user = await this.authService.getProfile(
      req.user.userID
    );

    return res.status(200).json({
      message: "Profile fetched successfully",
      user,
    });
  } catch (error) {
    return res.status(404).json({
      message:
        error instanceof Error
          ? error.message
          : "Failed to fetch profile",
    });
  }
};
}