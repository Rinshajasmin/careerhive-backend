import bcrypt from "bcrypt";
import { IUser } from "../interfaces/user.interface";
import userRepository from "../repositories/user.repository";
import { UserDocument } from "../models/user.model";
import { ILoginUser, LoginResponse } from "../interfaces/login.interface";
import { generateToken } from "../utils/jwt";

class AuthService {
  async register(userData: IUser): Promise<UserDocument> {
    const existingUser = await userRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new Error("Email already exists");
    }
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const newUser = {
      ...userData,
      password: hashedPassword,
    };
    const createdUser = await userRepository.create(newUser);
    return createdUser;
  }
  async login(loginData: ILoginUser): Promise<LoginResponse> {
    const user = await userRepository.findByEmail(loginData.email);
    if (!user) {
      throw new Error("Invalid email or password");
    }
    
    const isPasswordCorrect = await bcrypt.compare(
      loginData.password,
      user.password,
    );
    if (!isPasswordCorrect) {
      throw new Error("Invalid email or password");
    }
    const token = generateToken(user._id.toString(), user.role);
    return {
      token,
      user,
    };
  }
}
export default new AuthService();
