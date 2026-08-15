import { User, UserDocument } from "../models/user.model";
import { IUser } from "../interfaces/user.interface";
import { IUserRepository } from "../interfaces/repositories/user-repository.interface";

export class UserRepository implements IUserRepository {
  async findByEmail(email: string): Promise<UserDocument | null> {
    return User.findOne({ email }).select("+password");
  }
  async findByGoogleId(googleId: string): Promise<UserDocument | null> {
  return User.findOne({ googleId });
}

async linkGoogleAccount(
  userId: string,
  googleId: string
): Promise<UserDocument> {
  const user = await User.findByIdAndUpdate(
    userId,
    { googleId },
    { new: true }
  );

  if (!user) {
    throw new Error("User not found");
  }

  return user;
}

  async create(userData: IUser): Promise<UserDocument> {
    return User.create(userData);
  }
}