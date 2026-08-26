import { IRecruiterProfileRepository } from "../interfaces/repositories/recruiter-profile-repository.interface";
import { IRecruiterProfile } from "../interfaces/recruiter-profile.interface";
import { IRecruiterProfileService } from "../interfaces/services/recruiter-profile-service.interface";
import { RecruiterProfileDocument } from "../models/recruiter-profile.model";
import { validateCompanyName, validateWebsite } from "../utils/profile-validations";
import { BadRequestError } from "../errors/Badrequest.error";
import { ConflictError } from "../errors/Conflict.error";
import { NotFoundError } from "../errors/Notfound.error";

export class RecruiterProfileService implements IRecruiterProfileService {
  constructor(private recruiterProfileRepository: IRecruiterProfileRepository) {}

  async createProfile(
    userId: string,
    profileData: Omit<IRecruiterProfile, "userId" | "totalJobsPosted">
  ): Promise<RecruiterProfileDocument> {
    const existingProfile = await this.recruiterProfileRepository.findByUserId(userId);

    if (existingProfile) {
      throw new ConflictError("Recruiter profile already exists");
    }

    const nameError = validateCompanyName(profileData.companyName);
    if (nameError) {
      throw new BadRequestError(nameError);
    }

    if (profileData.website) {
      const websiteError = validateWebsite(profileData.website);
      if (websiteError) {
        throw new BadRequestError(websiteError);
      }
    }

    return this.recruiterProfileRepository.create({
      ...profileData,
      userId,
      totalJobsPosted: 0,
    });
  }

  async getProfile(userId: string): Promise<RecruiterProfileDocument> {
    const profile = await this.recruiterProfileRepository.findByUserId(userId);

    if (!profile) {
      throw new NotFoundError("Recruiter profile not found");
    }

    return profile;
  }

  async updateProfile(
    userId: string,
    profileData: Partial<Omit<IRecruiterProfile, "userId" | "totalJobsPosted">>
  ): Promise<RecruiterProfileDocument> {
    if (profileData.companyName !== undefined) {
      const nameError = validateCompanyName(profileData.companyName);
      if (nameError) {
        throw new BadRequestError(nameError);
      }
    }

    if (profileData.website !== undefined) {
      const websiteError = validateWebsite(profileData.website);
      if (websiteError) {
        throw new BadRequestError(websiteError);
      }
    }

    return this.recruiterProfileRepository.update(userId, profileData);
  }
}