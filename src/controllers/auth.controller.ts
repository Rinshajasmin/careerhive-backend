import { Request,Response } from "express";
import authService from "../services/auth.service";

class AuthController{
    async register(req:Request,res:Response){
        try {
            const userData = req.body;
            const createdUser = await authService.register(userData);
            return res.status(201).json({
                message:"User created Successfully",
                data:createdUser
            })
        } catch (error) {
            return res.status(400).json({
                message: error instanceof Error? error.message:"Something went wrong"
            })
        }
       
    }

}
 export default new AuthController()