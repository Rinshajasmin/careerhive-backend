import { UserDocument } from "../../models/user.model";
import { IUser } from "../user.interface";

export interface IUserRepository {
  findByEmail(email: string): Promise<UserDocument | null>;
  findByGoogleId(googleId: string): Promise<UserDocument | null>;
  create(userData: IUser): Promise<UserDocument>;

  linkGoogleAccount(
  userId: string,
  googleId: string
): Promise<UserDocument>;
}