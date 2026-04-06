import { Request,Response } from "express"
import User from "../modals/user";
import bcrypt from "bcrypt"

export const registerUser=async(req:Request,res:Response)=>{
  try {
    const {name,email,password}=req.body;

    //find user by email
    const user=await User.findOne({email})
    if(user)
    {
        return res.status(400).json({message:'user already created'})
    }
    //encrypt the password
    const salt=await bcrypt.genSalt(10)
    const hasPassword=await bcrypt.hash(password,salt)

    const newUser=new User({
        name,email,password:hasPassword
    })
    await newUser.save()

    //setting user data in sessions
    req.session.isLoggedIn=true;
    req.session.userId=newUser._id;

    return res.json({
        message:"account created successfully",
        user:{
            id:newUser._id,
            name:newUser.name,
            email:newUser.email
        }   
    })
  } catch (error:any) {
      console.log("error in register user",error.message)
      return res.status(500).json({message:'internal server error'})
  }
}


export const loginUser=async(req:Request,res:Response)=>{
    try {
        const {email,password}=req.body;
        const user=await User.findOne({email});
        if(!user)
        {
            return res.status(400).json({message:'invalid credentials'})
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch)
        {
            return res.status(400).json({message:'invalid credentials'})
        }
        req.session.isLoggedIn=true;
        req.session.userId=user._id;
        return res.json({
            message:"login successful",
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        })
    } catch (error:any) {
         console.log("error in login user",error.message)
      return res.status(500).json({message:'internal server error'})
    }
}

export const logoutUser=async(req:Request,res:Response)=>{
    try {
        req.session.destroy((err:any)=>{
            if(err)
            {
                console.log("error in logout user",err.message)
                return res.status(500).json({message:'internal server error'})
            }
            return res.json({message:"logout successful"})
        })
    } catch (error:any) {
        console.log("error in logout user",error.message)
        return res.status(500).json({message:'internal server error'})
    }
}

export const verifyUser=async(req:Request,res:Response)=>{
    try {
        if(!req.session.isLoggedIn) {
            return res.status(401).json({message:'unauthorized'})
        }
        const user=await User.findById(req.session.userId).select('-password');
        if(!user)
        {
            return res.status(401).json({message:'unauthorized'})
        }
        return res.json({user})
    } catch (error:any) {
        console.log("error in verify user",error.message)
        return res.status(500).json({message:'internal server error'})
    }   
}