import { UserRoles } from "../enums/user-role.enum";
import { UserStatuses } from "../enums/user-status.enum";

export type UserRole = UserRoles;

export type UserStatus = UserStatuses

// export interface ILocation {
//   country: string;
//   state: string;
// }

export interface IUser {
  userName: string;
  email: string;
googleId?: string;
password?: string;  
role: UserRole;
  status: UserStatus;
  //location: ILocation;
  isVerified: boolean;
  //profilePicture?: string;
  isBlocked: boolean;
}