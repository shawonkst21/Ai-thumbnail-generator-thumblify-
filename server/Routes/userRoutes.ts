import  express from "express";
import { getThumbnailByID, getUsersThumbnails } from "../controllers/userController";

const UserRouter=express.Router();

UserRouter.get('/thumbnails',getUsersThumbnails)
UserRouter.get('/thumbnail/:id',getThumbnailByID)
export default UserRouter