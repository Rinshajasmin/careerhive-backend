import { User, UserDocument } from "../models/user.model";
import { IUser, UserStatus } from "../interfaces/user.interface";
import { IUserRepository } from "../interfaces/repositories/user-repository.interface";
import { NotFoundError } from "../errors/Notfound.error";
import { UserRoles } from "../enums/user-role.enum";
import { UserStatuses } from "../enums/user-status.enum";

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
    throw new NotFoundError("User not found");
  }

  return user;
}

  async create(userData: IUser): Promise<UserDocument> {
    return User.create(userData);
  }

  async findPendingRecruiters(): Promise<UserDocument[]> {
  return User.find({
    role: UserRoles.RECRUITER,
    status: UserStatuses.PENDING,
  });
  
}
async findRecruiters(): Promise<UserDocument[]> {
  return User.find({
    role: UserRoles.RECRUITER ,
  });
}

async findFreelancers(): Promise<UserDocument[]> {
  return User.find({
    role: UserRoles.FREELANCER,
  });
}
async updateStatus(
  userId: string,
  status: UserStatus
): Promise<UserDocument> {
  const user = await User.findByIdAndUpdate(
    userId,
    { status },
    { new: true }
  );

  if (!user) {
    throw new NotFoundError("User not found");
  }

  return user;
}

async updateBlockStatus(
  userId: string,
  isBlocked: boolean
): Promise<UserDocument> {
  const user = await User.findByIdAndUpdate(
    userId,
    { isBlocked },
    { new: true }
  );

  if (!user) {
    throw new NotFoundError("User not found");
  }

  return user;
}

async findById(
  userId: string
): Promise<UserDocument | null> {
  return User.findById(userId);
}
async updatePassword(
  email: string,
  hashedPassword: string
): Promise<UserDocument> {
  const user = await User.findOneAndUpdate(
    { email },
    { password: hashedPassword },
    { new: true }
  ).select("+password");

  if (!user) {
    throw new NotFoundError("User not found");
  }

  return user;
}
}