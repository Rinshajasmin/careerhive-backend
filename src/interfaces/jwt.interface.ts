import { UserRole } from "./user.interface"

export interface jwtPayload{
    userID:string,
    role:UserRole
}