export interface IGoogleUser {
  googleId: string;
  email: string;
  name: string;
  profilePicture?: string;
}

export interface IGoogleAuthProvider {
  getAuthorizationUrl(state: string): string;

  getUserFromCode(code: string): Promise<IGoogleUser>;
}