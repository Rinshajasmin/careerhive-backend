import { UserRole } from "../user.interface"
import { UserDocument } from "../../models/user.model";

export interface IGoogleAuthService {
  getAuthorizationUrl(state: string): string;
  authenticate(
    code: string,
    role?: UserRole
  ): Promise<{ token: string; user: UserDocument }>;
}