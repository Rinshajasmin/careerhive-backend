import { IGoogleAuthProvider } from "../interfaces/google-auth-provider.interface";
import { IUserRepository } from "../interfaces/repositories/user-repository.interface";
import { generateAccessToken } from "../utils/jwt";
import { UserRole } from "../interfaces/user.interface";
import { GoogleAccountNotFoundError } from "../errors/google-account-not-found.error";
import { IGoogleAuthService } from "../interfaces/services/google-auth-service.interface";
import { UserStatuses } from "../enums/user-status.enum";




export class GoogleAuthService implements IGoogleAuthService {
  constructor(
    private googleAuthProvider: IGoogleAuthProvider,
    private userRepository: IUserRepository
  ) {}

  getAuthorizationUrl(state: string): string {
  return this.googleAuthProvider.getAuthorizationUrl(state);
}

  async authenticate(code: string, role?: UserRole) {
  const googleUser =
    await this.googleAuthProvider.getUserFromCode(code);

  // 1. Check Google ID
  let user = await this.userRepository.findByGoogleId(
    googleUser.googleId
  );

  // 2. If Google ID isn't linked, check email
  if (!user) {
    user = await this.userRepository.findByEmail(
      googleUser.email
    );

    // Existing CareerHive account → link Google
    if (user) {
      user = await this.userRepository.linkGoogleAccount(
        user._id.toString(),
        googleUser.googleId
      );
    }
  }

  // 3. User doesn't exist
  if (!user) {
    // LOGIN
    if (!role) {
  throw new GoogleAccountNotFoundError();
}

    // SIGNUP
    user = await this.userRepository.create({
      userName: googleUser.name,
      email: googleUser.email,
      googleId: googleUser.googleId,
      role,
      status: UserStatuses.ACTIVE,
      // location: {
      //   country: "",
      //   state: "",
      // },
      isVerified: true,
        isBlocked: false,        
     // profilePicture: googleUser.profilePicture || "",
    });
  }

  // 4. Generate CareerHive JWT
  const token = generateAccessToken(
    user._id.toString(),
    user.role
  );

  return {
    token,
    user,
  };
}
}