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
import { UserRoles } from "../enums/user-role.enum";

import { generateAccessToken } from "../utils/jwt";
import { UnauthorizedError } from "../errors/Unauthorized.error";
import { NotFoundError } from "../errors/Notfound.error";

import { BadRequestError } from "../errors/Badrequest.error";

export class AdminService implements IAdminService {
  constructor(
    private adminRepository: IAdminRepository,
    private userRepository: IUserRepository
  ) {}

  async login(loginData: IAdminLogin): Promise<AdminLoginResponse> {
    const admin = await this.adminRepository.findByEmail(loginData.email);

    if (!admin || !admin.password) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const isPasswordCorrect = await bcrypt.compare(
      loginData.password,
      admin.password
    );

    if (!isPasswordCorrect) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const token = generateAccessToken(admin._id.toString(), UserRoles.ADMIN);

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
    return this.userRepository.updateStatus(recruiterId, status);
  }

  async updateFreelancerBlockStatus(
    userId: string,
    isBlocked: boolean
  ): Promise<UserDocument> {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundError("User not found");
    }

    if (user.role !== UserRoles.FREELANCER) {
      throw new BadRequestError("This user is not a freelancer");
    }

    return this.userRepository.updateBlockStatus(userId, isBlocked);
  }
}