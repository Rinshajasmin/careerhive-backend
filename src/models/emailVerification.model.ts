import { Schema, model } from "mongoose";
import { UserRole } from "../interfaces/user.interface";
import { HydratedDocument } from "mongoose";
export type EmailVerificationDocument = HydratedDocument<IEmailVerification>;
import { UserRoles } from "../enums/user-role.enum";

export type VerificationPurpose =
  | "signup"
  | "forgot-password"
  | "change-email";

interface IEmailVerification {
  email: string;
  userName?: string;
  password?: string;
  role?: UserRole;
  otpHash: string;
  purpose: VerificationPurpose;
  expiresAt: Date;
  attempts: number;
}

const emailVerificationSchema = new Schema<IEmailVerification>(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    userName: {
      type: String,
      trim: true,
    },

    password: {
      type: String,
    },

    role: {
      type: String,
      enum: [UserRoles.FREELANCER,UserRoles.RECRUITER],
    },

    otpHash: {
      type: String,
      required: true,
    },

    purpose: {
      type: String,
      enum: ["signup", "forgot-password", "change-email"],
      required: true,
    },

    expiresAt: {
      type: Date,
      required: true,
    },

    attempts: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Automatically remove expired verification records
emailVerificationSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
);

export const EmailVerification = model<IEmailVerification>(
  "EmailVerification",
  emailVerificationSchema
);