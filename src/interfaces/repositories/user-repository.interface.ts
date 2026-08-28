import { UserDocument } from "../../models/user.model";
import { IUser, UserStatus } from "../user.interface";
export interface IUserRepository {
  findByEmail(email: string): Promise<UserDocument | null>;
  findByGoogleId(googleId: string): Promise<UserDocument | null>;
  create(userData: IUser): Promise<UserDocument>;

  linkGoogleAccount(
  userId: string,
  googleId: string
): Promise<UserDocument>;

  findPendingRecruiters(): Promise<UserDocument[]>;

  findRecruiters(): Promise<UserDocument[]>;
  findFreelancers(): Promise<UserDocument[]>;
  
  updateStatus(
  userId: string,
  status: UserStatus
): Promise<UserDocument>;

updateBlockStatus(
  userId: string,
  isBlocked: boolean
): Promise<UserDocument>;

findById(
  userId: string
): Promise<UserDocument | null>;

updatePassword(email: string, hashedPassword: string): Promise<UserDocument>;}
