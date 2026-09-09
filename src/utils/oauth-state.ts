import crypto from "crypto";
import { UserRole } from "../interfaces/user.interface";
import { UserRoles } from "../enums/user-role.enum";

import { BadRequestError } from "../errors/Badrequest.error";

const OAUTH_STATE_SECRET = process.env.OAUTH_STATE_SECRET!;

export type OAuthPurpose = "signup" | "login";

export interface OAuthStateData {
  purpose: OAuthPurpose;
  role?: UserRole;
}

export function generateOAuthState(
  purpose: OAuthPurpose,
  role?: UserRole
): string {
  const nonce = crypto.randomBytes(16).toString("hex");

  if (purpose === "signup" && !role) {
    throw new BadRequestError("Role is required for signup");
  }

  const data = role
    ? `${purpose}.${role}.${nonce}`
    : `${purpose}.${nonce}`;

  const signature = crypto
    .createHmac("sha256", OAUTH_STATE_SECRET)
    .update(data)
    .digest("hex");

  return `${data}.${signature}`;
}

export function verifyOAuthState(
  state: string
): OAuthStateData {
  const parts = state.split(".");

  if (parts.length !== 3 && parts.length !== 4) {
    throw new BadRequestError("Invalid OAuth state");
  }

  let purpose: OAuthPurpose;
  let role: UserRole | undefined;
  let nonce: string;
  let signature: string;
  let data: string;

  if (parts.length === 3) {
    // login.nonce.signature
    const rawPurpose = parts[0];
    const rawNonce = parts[1];
    const rawSignature = parts[2];

    if (rawPurpose !== "login") {
      throw new BadRequestError("Invalid OAuth purpose");
    }

    purpose = "login";
    nonce = rawNonce;
    signature = rawSignature;

    data = `${purpose}.${nonce}`;
  } else {
    // signup.role.nonce.signature
    const rawPurpose = parts[0];
    const rawRole = parts[1];
    const rawNonce = parts[2];
    const rawSignature = parts[3];

    if (rawPurpose !== "signup") {
      throw new BadRequestError("Invalid OAuth purpose");
    }

    if (
      rawRole !== UserRoles.FREELANCER &&
      rawRole !== UserRoles.RECRUITER
    ) {
      throw new BadRequestError("Invalid user role");
    }

    purpose = "signup";
    role = rawRole;
    nonce = rawNonce;
    signature = rawSignature;

    data = `${purpose}.${role}.${nonce}`;
  }

  const expectedSignature = crypto
    .createHmac("sha256", OAUTH_STATE_SECRET)
    .update(data)
    .digest("hex");

  if (
    !crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    )
  ) {
    throw new BadRequestError("Invalid OAuth state");
  }

  return {
    purpose,
    role,
  };
}