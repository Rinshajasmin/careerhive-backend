import { RecruiterProfileDocument } from "../../models/recruiter-profile.model";
import { IRecruiterProfile } from "../recruiter-profile.interface";

export interface IRecruiterProfileService {
  createProfile(
    userId: string,
    profileData: Omit<IRecruiterProfile, "userId" | "totalJobsPosted">
  ): Promise<RecruiterProfileDocument>;

  getProfile(userId: string): Promise<RecruiterProfileDocument>;

  updateProfile(
    userId: string,
    profileData: Partial<Omit<IRecruiterProfile, "userId" | "totalJobsPosted">>
  ): Promise<RecruiterProfileDocument>;
}