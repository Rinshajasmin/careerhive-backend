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
    async login(req:Request,res:Response){
        try{
        const userData = req.body;
        const user = await authService.login(userData);
        return res.status(200).json({
            message:"login successful",
            data:user
        })
        }
        catch(error){
           return res.status(400).json({
            message: error instanceof Error?error.message:"something went erong",
            
           })
        }
    }

}
 export default new AuthController()