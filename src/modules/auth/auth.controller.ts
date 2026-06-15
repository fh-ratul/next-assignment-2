import type { Request, Response } from "express";
import { authService } from "./auth.service";

const signup=async(req:Request, res:Response)=>{
    try {

        const result=await authService.signupIntodb(req.body);
        res.status(201).json({
      message: "User registered successfully",
      data: result.rows[0],
    });
        
    } catch (error:any) {
        res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
    }
}

export const authController={
    signup,
}