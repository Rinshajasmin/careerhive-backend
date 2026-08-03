import { User, UserDocument } from "../models/user.model";
import { IUser } from "../interfaces/user.interface";
class UserRepository {
  async findByEmail(email: string): Promise< IUser | null> {
    return  User.findOne({ email });
  }

   async create(userData: IUser): Promise<UserDocument> {
        return User.create(userData);
    }
}

export default new UserRepository();
