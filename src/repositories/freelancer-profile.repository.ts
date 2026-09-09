import {
  FreelancerProfile,
  FreelancerProfileDocument,
} from "../models/freelancer-profile.model";
import { IFreelancerProfile } from "../interfaces/freelancer-profile.interface";
import { IFreelancerProfileRepository } from "../interfaces/repositories/freelancer-profile-repository.interface";

import { NotFoundError } from "../errors/Notfound.error";

export class FreelancerProfileRepository implements IFreelancerProfileRepository {
  async findByUserId(userId: string): Promise<FreelancerProfileDocument | null> {
    return FreelancerProfile.findOne({ userId });
  }

  async create(profileData: IFreelancerProfile): Promise<FreelancerProfileDocument> {
    return FreelancerProfile.create(profileData);
  }

  async update(
    userId: string,
    profileData: Partial<IFreelancerProfile>
  ): Promise<FreelancerProfileDocument> {
    const profile = await FreelancerProfile.findOneAndUpdate(
      { userId },
      profileData,
      { new: true }
    );

    if (!profile) {
      throw new NotFoundError("Freelancer profile not found");
    }

    return profile;
  }

  async incrementTotalJobs(userId: string): Promise<FreelancerProfileDocument> {
    const profile = await FreelancerProfile.findOneAndUpdate(
      { userId },
      { $inc: { totalJobs: 1 } },
      { new: true }
    );

    if (!profile) {
      throw new NotFoundError("Freelancer profile not found");
    }

    return profile;
  }

  async findAllPublic(): Promise<FreelancerProfileDocument[]> {
  return FreelancerProfile.find()
    .populate("userId", "userName profilePicture status")
    .sort({ createdAt: -1 });
}
}