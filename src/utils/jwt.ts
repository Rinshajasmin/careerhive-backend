import jwt from "jsonwebtoken";
import crypto from "crypto";

export const generateAccessToken = (userID: string, role: string): string => {
  return jwt.sign(
    {
      userID,
      role,
    },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "15m",
    }
  );
};

export const generateRefreshTokenValue = (): string => {
  return crypto.randomBytes(40).toString("hex");
};

export const hashToken = (token: string): string => {
  return crypto.createHash("sha256").update(token).digest("hex");
};