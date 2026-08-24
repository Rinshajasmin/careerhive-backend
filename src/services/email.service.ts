import nodemailer from "nodemailer";
import { IEmailService } from "../interfaces/services/email-service.interface";


class EmailService  implements IEmailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });
  }

  async sendOtpEmail(
    email: string,
    otp: string
  ): Promise<void> {
    await this.transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "CareerHive Email Verification",
      html: `
        <div style="font-family: Arial, sans-serif;">
          <h2>Welcome to CareerHive!</h2>

          <p>Your email verification code is:</p>

          <h1>${otp}</h1>

          <p>
            This OTP will expire in 5 minutes.
          </p>

          <p>
            If you did not request this, you can safely ignore this email.
          </p>
        </div>
      `,
    });
  }
}

export const emailService = new EmailService();