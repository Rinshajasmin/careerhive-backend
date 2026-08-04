import { User, UserDocument } from "../models/user.model";
import { IUser } from "../interfaces/user.interface";
class UserRepository {
  async findByEmail(email: string): Promise<UserDocument | null> {
    return  User.findOne({ email }).select("+password");
  }

  async create(userData: IUser): Promise<UserDocument> {
    return User.create(userData);
  }
}

export default new UserRepository();
