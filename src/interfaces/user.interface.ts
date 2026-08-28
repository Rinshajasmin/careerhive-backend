export type UserRole = "freelancer" | "recruiter" | "admin";

export type UserStatus = "active" | "suspended" | "deleted"|"pending";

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