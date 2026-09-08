import { Types } from "mongoose";

export interface IEducation {
  degree: string;
  institution: string;
  startYear: number;
  endYear: number;
}

export type AvailabilityStatus = "full-time" | "part-time" | "not-available";
export type ExperienceLevel = "entry" | "intermediate" | "expert";

export interface ILocation {
  country?: string;
  state?: string;
}

export interface IFreelancerProfile {
  userId: Types.ObjectId | string;
  bio?: string;
  profilePic?: string;
  coverPic?: string;
  skills: string[];
  location?:ILocation[];
  hourlyRate?: number;
  availability?: AvailabilityStatus;
  experienceLevel?: ExperienceLevel;
  education?: IEducation[];
  linkedin?: string;
  github?: string;
  totalJobs: number;
}