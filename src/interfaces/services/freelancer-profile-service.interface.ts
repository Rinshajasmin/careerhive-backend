import { FreelancerProfileDocument } from "../../models/freelancer-profile.model";
import { IFreelancerProfile } from "../freelancer-profile.interface";

export interface IFreelancerProfileService {
  createProfile(
    userId: string,
    profileData: Omit<IFreelancerProfile, "userId" | "totalJobs">
  ): Promise<FreelancerProfileDocument>;

  getProfile(userId: string): Promise<FreelancerProfileDocument>;

  updateProfile(
    userId: string,
    profileData: Partial<Omit<IFreelancerProfile, "userId" | "totalJobs">>
  ): Promise<FreelancerProfileDocument>;

  getAllPublicProfiles(): Promise<FreelancerProfileDocument[]>;
}