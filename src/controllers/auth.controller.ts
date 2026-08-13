import { Request,Response } from "express";
import authService from "../services/auth.service";
import {
  validateName,
  validateEmail,
  validatePassword,
  validateRole
} from "../utils/validations";


class AuthController{
   async register(req: Request, res: Response) {
  try {
    const userData = req.body;
    const nameError = validateName(userData.userName);

     if (nameError) {
        return res.status(400).json({
          message: nameError,
        });
      }
      const emailError = validateEmail(userData.email);

      if (emailError) {
        return res.status(400).json({
          message: emailError,
        });
      }
    const passwordError = validatePassword(userData.password);

      if (passwordError) {
        return res.status(400).json({
          message: passwordError,
        });
      }
    const roleError = validateRole(userData.role);

if (roleError) {
  return res.status(400).json({
    message: roleError,
  });
}

    await authService.register(userData);

    return res.status(200).json({
      message: "OTP sent successfully",
    });
  } catch (error) {
    return res.status(400).json({
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong",
    });
  }
}
async resendOtp(req: Request, res: Response) {
  try {
    const { email } = req.body;

    await authService.resendOtp(email);

    return res.status(200).json({
      message: "OTP resent successfully",
    });
  } catch (error) {
    return res.status(400).json({
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong",
    });
  }
}
async verifyOtp(req: Request, res: Response) {
  try {
    const otpData = req.body;

    await authService.verifyOtp(otpData);

    return res.status(200).json({
      message: "Email verified successfully. Account created.",
    });
  } catch (error) {
    return res.status(400).json({
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong",
    });
  }
}
    async login(req:Request,res:Response){
        try{
        const userData = req.body;
        const user = await authService.login(userData);
        return res.status(200).json({
            message:"login successful",
            data:user
        })
        }
        catch(error){
           return res.status(400).json({
            message: error instanceof Error?error.message:"something went erong",
            
           })
        }
    }
    async profile(req: Request, res: Response) {
    return res.status(200).json({
        message: "Protected route accessed successfully",
        user: req.user
    });
}

}
 export default new AuthController()