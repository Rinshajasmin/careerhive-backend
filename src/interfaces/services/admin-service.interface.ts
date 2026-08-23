import {
  IAdminLogin,
  AdminLoginResponse,
} from "../admin-login.interface";
import { UserStatus } from "../user.interface";

import { UserDocument } from "../../models/user.model";

export interface IAdminService {
  login(
    loginData: IAdminLogin
  ): Promise<AdminLoginResponse>;
  
    getPendingRecruiters(): Promise<UserDocument[]>;

    getRecruiters(): Promise<UserDocument[]>;

    getFreelancers(): Promise<UserDocument[]>;

    updateRecruiterStatus(
    recruiterId: string,
    status: UserStatus
  ): Promise<UserDocument>;

   updateFreelancerBlockStatus(
    userId: string,
    isBlocked: boolean
  ): Promise<UserDocument>;

}