import { Schema, model, HydratedDocument } from "mongoose";
import { IUser } from "../interfaces/user.interface";
import { UserRoles } from "../enums/user-role.enum";
import { UserStatuses } from "../enums/user-status.enum";

// A MongoDB document managed by Mongoose. It includes all IUser fields plus database-specific fields (_id, timestamps, Mongoose methods, etc.).
export type UserDocument = HydratedDocument<IUser>;

const userSchema = new Schema<IUser>(
  {
    userName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: false,
      select: false, // Hide password by default
    },
    googleId: {
  type: String,
  unique: true,
  sparse: true,
},

    role: {
      type: String,
      enum: [UserRoles.FREELANCER, UserRoles.RECRUITER],
      default: UserRoles.FREELANCER,
    },

    status: {
      type: String,
      enum: Object.values(UserStatuses),
      default: UserStatuses.ACTIVE,
    },

    // location: {
    //   country: {
    //     type: String,
    //   },
    //   state: {
    //     type: String,
    //   },
    // },

    // profilePicture: {
    //   type: String,
    //   default: "",
    // },
    isBlocked: {
  type: Boolean,
  default: false,
},

    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export const User = model<IUser>("User", userSchema);