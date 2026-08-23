import bcrypt from "bcrypt";

import { IAdminRepository } from "../interfaces/repositories/admin-repository.interface";
import { IAdminService } from "../interfaces/services/admin-service.interface";
import { IUserRepository } from "../interfaces/repositories/user-repository.interface";
import {
  IAdminLogin,
  AdminLoginResponse,
} from "../interfaces/admin-login.interface";
import { UserStatus } from "../interfaces/user.interface";
import { UserDocument } from "../models/user.model";

import { generateToken } from "../utils/jwt";

export class AdminService implements IAdminService {
  constructor(
    private adminRepository: IAdminRepository,
      private userRepository: IUserRepository

  ) {}

  async login(
    loginData: IAdminLogin
  ): Promise<AdminLoginResponse> {
    const admin = await this.adminRepository.findByEmail(
      loginData.email
    );

    if (!admin || !admin.password) {
      throw new Error("Invalid email or password");
    }

    const isPasswordCorrect = await bcrypt.compare(
      loginData.password,
      admin.password
    );

    if (!isPasswordCorrect) {
      throw new Error("Invalid email or password");
    }

    const token = generateToken(
      admin._id.toString(),
      "admin"
    );

    return {
      token,
      admin,
    };
    
  }
  async getPendingRecruiters() {
  return this.userRepository.findPendingRecruiters();
}
async getRecruiters() {
  return this.userRepository.findRecruiters();
}

async getFreelancers(): Promise<UserDocument[]> {
  return this.userRepository.findFreelancers();
}

async updateRecruiterStatus(
  recruiterId: string,
  status: UserStatus
): Promise<UserDocument> {
  return this.userRepository.updateStatus(
    recruiterId,
    status
  );
}

async updateFreelancerBlockStatus(
  userId: string,
  isBlocked: boolean
): Promise<UserDocument> {
  const user = await this.userRepository.findById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  if (user.role !== "freelancer") {
    throw new Error("This user is not a freelancer");
  }

  return this.userRepository.updateBlockStatus(
    userId,
    isBlocked
  );
}

}