import { Schema, model, HydratedDocument } from "mongoose";
import { IRecruiterProfile } from "../interfaces/recruiter-profile.interface";

export type RecruiterProfileDocument = HydratedDocument<IRecruiterProfile>;

const recruiterProfileSchema = new Schema<IRecruiterProfile>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    profilePic: { type: String, default: "" },
    coverPic: { type: String, default: "" },
    companyName: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: "" },
    website: { type: String, trim: true },
    linkedin: {
      type: String,
      trim: true,
    },

    location: {
  country: {
    type: String,
    trim: true,
  },
  state: {
    type: String,
    trim: true,
  },
},
    totalJobsPosted: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export const RecruiterProfile = model<IRecruiterProfile>(
  "RecruiterProfile",
  recruiterProfileSchema,
);
