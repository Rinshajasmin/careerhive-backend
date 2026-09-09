import {
  RecruiterProfile,
  RecruiterProfileDocument,
} from "../models/recruiter-profile.model";
import { IRecruiterProfile } from "../interfaces/recruiter-profile.interface";
import { IRecruiterProfileRepository } from "../interfaces/repositories/recruiter-profile-repository.interface";

import { NotFoundError } from "../errors/Notfound.error";

export class RecruiterProfileRepository implements IRecruiterProfileRepository {
  async findByUserId(userId: string): Promise<RecruiterProfileDocument | null> {
    return RecruiterProfile.findOne({ userId });
  }

  async create(profileData: IRecruiterProfile): Promise<RecruiterProfileDocument> {
    return RecruiterProfile.create(profileData);
  }

  async update(
    userId: string,
    profileData: Partial<IRecruiterProfile>
  ): Promise<RecruiterProfileDocument> {
    const profile = await RecruiterProfile.findOneAndUpdate(
      { userId },
      profileData,
      { new: true }
    );

    if (!profile) {
      throw new NotFoundError("Recruiter profile not found");
    }

    return profile;
  }

  async incrementTotalJobsPosted(userId: string): Promise<RecruiterProfileDocument> {
    const profile = await RecruiterProfile.findOneAndUpdate(
      { userId },
      { $inc: { totalJobsPosted: 1 } },
      { new: true }
    );

    if (!profile) {
      throw new NotFoundError("Recruiter profile not found");
    }

    return profile;
  }
}