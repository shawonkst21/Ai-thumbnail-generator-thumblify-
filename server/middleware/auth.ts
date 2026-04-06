import { Request,Response,NextFunction} from "express";
const protect=async(req:Request,res:Response,next:NextFunction)=>{
    if(!req.session.isLoggedIn)
    {
        return res.status(401)
        .json({message:'YOU are not logged in'})
    }
    next();
}
export default protect;
