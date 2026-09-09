import { Request, Response } from "express";
import { UserRole } from "../interfaces/user.interface";
import { GoogleAccountNotFoundError } from "../errors/google-account-not-found.error";
import { generateOAuthState, verifyOAuthState } from "../utils/oauth-state";
import { IGoogleAuthService } from "../interfaces/services/google-auth-service.interface";
import { UserRoles } from "../enums/user-role.enum";
import { HttpStatus } from "../enums/http-status.enum";



export class GoogleAuthController {
   constructor(private googleAuthService: IGoogleAuthService)  {}

  startGoogleAuth = (req: Request, res: Response) => {
    const { role } = req.query;

    let state: string;

    // Google signup
    if (role === UserRoles.FREELANCER || role === UserRoles.RECRUITER) {
      state = generateOAuthState("signup", role as UserRole);
    }

    // Google login
    else if (role === undefined) {
      state = generateOAuthState("login");
    }

    // Invalid role
    else {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: "Invalid user role",
      });
    }

    const url = this.googleAuthService.getAuthorizationUrl(state);

    return res.redirect(url);
  };

  googleCallback = async (req: Request, res: Response) => {
    try {
      const { code, state } = req.query;

      if (typeof code !== "string") {
        return res.status(HttpStatus.BAD_REQUEST).json({
          message: "Google authorization code is missing",
        });
      }

      if (typeof state !== "string") {
        return res.status(HttpStatus.BAD_REQUEST).json({
          message: "OAuth state is missing",
        });
      }

      // Verify the OAuth state
      const { purpose, role } = verifyOAuthState(state);

      // Signup requires a role
      if (purpose === "signup") {
        if (!role) {
          return res.status(HttpStatus.BAD_REQUEST).json({
            message: "User role is missing",
          });
        }

        const result = await this.googleAuthService.authenticate(code, role);

        res.cookie("token", result.token, {
          httpOnly: true,
          secure: false,
          sameSite: "lax",
          maxAge: 24 * 60 * 60 * 1000,
        });

        return res.redirect(
          `${process.env.FRONTEND_URL}/auth/google/success`,
        );
      }

      // Login does not require a role
      const result = await this.googleAuthService.authenticate(code);

      res.cookie("token", result.token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000,
      });

      return res.redirect(
        `${process.env.FRONTEND_URL}/auth/google/success`,
      );
    } catch (error) {
      if (error instanceof GoogleAccountNotFoundError) {
        return res.redirect(
          `${process.env.FRONTEND_URL}/login?error=${error.code}`,
        );
      }

      return res.redirect(
        `${process.env.FRONTEND_URL}/login?error=google_auth_failed`,
      );
    }
  };
}