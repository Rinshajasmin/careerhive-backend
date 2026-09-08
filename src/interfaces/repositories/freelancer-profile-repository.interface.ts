import { FreelancerProfileDocument } from "../../models/freelancer-profile.model";
import { IFreelancerProfile } from "../freelancer-profile.interface";

export interface IFreelancerProfileRepository {
  findByUserId(userId: string): Promise<FreelancerProfileDocument | null>;

  create(profileData: IFreelancerProfile): Promise<FreelancerProfileDocument>;

  update(
    userId: string,
    profileData: Partial<IFreelancerProfile>
  ): Promise<FreelancerProfileDocument>;

  incrementTotalJobs(userId: string): Promise<FreelancerProfileDocument>;

  findAllPublic(): Promise<FreelancerProfileDocument[]>;
}