import bcrypt from 'bcrypt';
import { IUser } from '../interfaces/user.interface';
import userRepository from '../repositories/user.repository';
import { UserDocument } from '../models/user.model';

class AuthService{
    async register(userData:IUser):Promise<UserDocument>{
  const existingUser = await userRepository.findByEmail(userData.email);
  if(existingUser){
    throw new Error("Email already exists")
  }
 const hashedPassword = await bcrypt.hash(userData.password,10)
 const newUser = {
    ...userData,
    password:hashedPassword
 }
 const createdUser = await userRepository.create(newUser);
 return createdUser
}

}
export default new AuthService()