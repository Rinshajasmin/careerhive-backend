import { IFreelancerProfileRepository } from "../interfaces/repositories/freelancer-profile-repository.interface";
import { IFreelancerProfile } from "../interfaces/freelancer-profile.interface";
import { IFreelancerProfileService } from "../interfaces/services/freelancer-profile-service.interface";
import { FreelancerProfileDocument } from "../models/freelancer-profile.model";
import { validateHourlyRate, validateSkills } from "../utils/profile-validations";
import { BadRequestError } from "../errors/Badrequest.error";
import { ConflictError } from "../errors/Conflict.error";
import { NotFoundError } from "../errors/Notfound.error";
import { UserStatuses } from "../enums/user-status.enum";


export class FreelancerProfileService implements IFreelancerProfileService {
  constructor(private freelancerProfileRepository: IFreelancerProfileRepository) {}

  async createProfile(
    userId: string,
    profileData: Omit<IFreelancerProfile, "userId" | "totalJobs">
  ): Promise<FreelancerProfileDocument> {
    const existingProfile = await this.freelancerProfileRepository.findByUserId(userId);

    if (existingProfile) {
      throw new ConflictError("Freelancer profile already exists");
    }

    const skillsError = validateSkills(profileData.skills);
    if (skillsError) {
      throw new BadRequestError(skillsError);
    }

    if (profileData.hourlyRate !== undefined) {
      const rateError = validateHourlyRate(profileData.hourlyRate);
      if (rateError) {
        throw new BadRequestError(rateError);
      }
    }

    return this.freelancerProfileRepository.create({
      ...profileData,
      userId,
      totalJobs: 0,
    });
  }

  async getProfile(userId: string): Promise<FreelancerProfileDocument> {
    const profile = await this.freelancerProfileRepository.findByUserId(userId);

    if (!profile) {
      throw new NotFoundError("Freelancer profile not found");
    }

    return profile;
  }

  async updateProfile(
    userId: string,
    profileData: Partial<Omit<IFreelancerProfile, "userId" | "totalJobs">>
  ): Promise<FreelancerProfileDocument> {
    if (profileData.skills !== undefined) {
      const skillsError = validateSkills(profileData.skills);
      if (skillsError) {
        throw new BadRequestError(skillsError);
      }
    }

    if (profileData.hourlyRate !== undefined) {
      const rateError = validateHourlyRate(profileData.hourlyRate);
      if (rateError) {
        throw new BadRequestError(rateError);
      }
    }

    return this.freelancerProfileRepository.update(userId, profileData);
  }

  // freelancer-profile.service.ts
async getAllPublicProfiles(): Promise<FreelancerProfileDocument[]> {
  const profiles = await this.freelancerProfileRepository.findAllPublic();

  return profiles.filter((profile) => {
    const populatedUser = profile.userId as unknown as { status?: string } | null;
    return populatedUser?.status === UserStatuses.ACTIVE;
  });
}
}