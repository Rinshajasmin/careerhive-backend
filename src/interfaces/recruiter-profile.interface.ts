import { Types } from "mongoose";


export interface IRecruiterProfile {
  userId: Types.ObjectId | string;
  profilePic?: string;
  coverPic?: string;
  companyName: string;
  description?: string;
  website?: string;
  totalJobsPosted: number;
}