import { OAuth2Client } from "google-auth-library";
import { IGoogleAuthProvider } from "../interfaces/google-auth-provider.interface";
import { IGoogleUser } from "../interfaces/google.user.interface"
import { UnauthorizedError } from "../errors/Unauthorized.error";

export class GoogleAuthProvider implements IGoogleAuthProvider {
  private client: OAuth2Client;

  constructor() {
    this.client = new OAuth2Client(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_CALLBACK_URL
    );
  }

 getAuthorizationUrl(state: string): string {
  return this.client.generateAuthUrl({
    access_type: "offline",
    scope: ["openid", "email", "profile"],
    prompt: "select_account",
    state,
  });
}

  async getUserFromCode(code: string): Promise<IGoogleUser> {
    const { tokens } = await this.client.getToken(code);

    if (!tokens.id_token) {
      throw new UnauthorizedError("Google authentication failed");
    }

    const ticket = await this.client.verifyIdToken({
      idToken: tokens.id_token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (!payload || !payload.sub || !payload.email) {
      throw new UnauthorizedError("Invalid Google user information");
    }

    return {
      googleId: payload.sub,
      email: payload.email,
      name: payload.name || "",
     // profilePicture: payload.picture,
    };
  }
}