import { IAdminRepository } from "../interfaces/repositories/admin-repository.interface";
import { Admin, IAdmin } from "../models/admin.model";

export class AdminRepository implements IAdminRepository {
  async findByEmail(email: string): Promise<IAdmin | null> {
    return await Admin.findOne({
      email: email.toLowerCase(),
    });
  }
}