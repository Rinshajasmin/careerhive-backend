import { Schema, model, HydratedDocument } from "mongoose";
import {
  IFreelancerProfile,
  AvailabilityStatus,
  ExperienceLevel,
} from "../interfaces/freelancer-profile.interface";

export type FreelancerProfileDocument = HydratedDocument<IFreelancerProfile>;

const educationSchema = new Schema(
  {
    degree: { type: String, required: true, trim: true },
    institution: { type: String, required: true, trim: true },
    startYear: { type: Number, required: true },
    endYear: { type: Number, required: true },
  },
  { _id: false }
);

const freelancerProfileSchema = new Schema<IFreelancerProfile>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    bio: { type: String, trim: true, default: "" },
    profilePic: { type: String, default: "" },
    coverPic: { type: String, default: "" },
    skills: { type: [String], default: [] },
    hourlyRate: { type: Number },
    availability: {
      type: String,
      enum: ["full-time", "part-time", "not-available"] satisfies AvailabilityStatus[],
    },
    experienceLevel: {
      type: String,
      enum: ["entry", "intermediate", "expert"] satisfies ExperienceLevel[],
    },
    
    location: {
      country: {
        type: String,
      },
      state: {
        type: String,
      },
    },
    linkedin: {
  type: String,
  trim: true,
},
github: {
  type: String,
  trim: true,
},
    education: { type: [educationSchema], default: [] },
    
    totalJobs: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const FreelancerProfile = model<IFreelancerProfile>(
  "FreelancerProfile",
  freelancerProfileSchema
);