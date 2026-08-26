import { RecruiterProfileDocument } from "../../models/recruiter-profile.model";
import { IRecruiterProfile } from "../recruiter-profile.interface";

export interface IRecruiterProfileRepository {
  findByUserId(userId: string): Promise<RecruiterProfileDocument | null>;

  create(profileData: IRecruiterProfile): Promise<RecruiterProfileDocument>;

  update(
    userId: string,
    profileData: Partial<IRecruiterProfile>
  ): Promise<RecruiterProfileDocument>;

  incrementTotalJobsPosted(userId: string): Promise<RecruiterProfileDocument>;
}