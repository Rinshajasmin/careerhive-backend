//import { EmailVerification } from "../models/emailVerification.model";
import { IEmailVerificationRepository } from "../interfaces/repositories/email-verification-repository.interface";
import { IRegisterUser } from "../interfaces/register.interface";
import { EmailVerification, EmailVerificationDocument } from "../models/emailVerification.model";

export class EmailVerificationRepository
  implements IEmailVerificationRepository
{
  async deleteSignupVerification(email: string): Promise<void> {
    await EmailVerification.findOneAndDelete({
      email,
      purpose: "signup",
    });
  }

  async createSignupVerification(data: {
    userName: string;
    email: string;
    password: string;
    role: IRegisterUser["role"];
    otpHash: string;
    expiresAt: Date;
    attempts: number;
  }): Promise<void> {
    await EmailVerification.create({
      ...data,
      purpose: "signup",
    });
  }
  async findSignupVerification(email: string): Promise<EmailVerificationDocument | null> {
  return EmailVerification.findOne({
    email,
    purpose: "signup",
  });
}

async updateOtp(
  email: string,
  otpHash: string,
  expiresAt: Date
): Promise<void> {
  await EmailVerification.findOneAndUpdate(
    {
      email,
      purpose: "signup",
    },
    {
      otpHash,
      expiresAt,
      attempts: 0,
    }
  );
}

// forgot - password
async deleteForgotPasswordVerification(
    email: string
  ): Promise<void> {
    await EmailVerification.findOneAndDelete({
      email,
      purpose: "forgot-password",
    });
  }

  async createForgotPasswordVerification(data: {
    email: string;
    otpHash: string;
    expiresAt: Date;
    attempts: number;
  }): Promise<void> {
    await EmailVerification.create({
      ...data,
      purpose: "forgot-password",
    });
  }

  async findForgotPasswordVerification(
    email: string
  ): Promise<EmailVerificationDocument | null> {
    return EmailVerification.findOne({
      email,
      purpose: "forgot-password",
    });
  }

  async updateForgotPasswordOtp(
    email: string,
    otpHash: string,
    expiresAt: Date
  ): Promise<void> {
    await EmailVerification.findOneAndUpdate(
      {
        email,
        purpose: "forgot-password",
      },
      {
        otpHash,
        expiresAt,
        attempts: 0,
      }
    );
  }

async deleteById(id: string): Promise<void> {
  await EmailVerification.deleteOne({
    _id: id,
  });
}
}