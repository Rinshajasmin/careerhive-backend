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

   login =async(req: Request, res: Response) =>{
    try {
      const userData = req.body;
      const user = await this.authService.login(userData);
      return res.status(200).json({
        message: "login successful",
        data: user,
      });
    } catch (error) {
      return res.status(400).json({
        message: error instanceof Error ? error.message : "something went wrong",
      });
    }
  }

  async profile(req: Request, res: Response) {
    return res.status(200).json({
      message: "Protected route accessed successfully",
      user: req.user,
    });
  }
}