import express, { Request, Response } from 'express';
import cors from 'cors'
import 'dotenv/config'
import connectDB from './configs/db';
import  session from 'express-session'
import MongoStore from 'connect-mongo';
import AuthRouter from './Routes/AuthRoute';
import ThumbnailRouter from './Routes/thumbnailRoutes';
import UserRouter from './Routes/userRoutes';
declare module 'express-session' {
  interface SessionData {
    isLoggedIn: boolean;
    userId:string;
  }
}

(async () => {
  await connectDB()
  const app = express();


app.use(cors({
    origin:['http://localhost:5173','http://localhost:3000'],
    credentials:true,

}))

app.use(session({
  secret:process.env.SESSION_SECRET || 'bolbo na',
  resave:false,
  saveUninitialized:true,
  cookie:{maxAge:1000*60*60*24*7},
  store:MongoStore.create({
    mongoUrl:process.env.MONGODB_URL as string,
    collectionName:'sessions'
  })
}))


app.use(express.json())

app.get('/', (req: Request, res: Response) => {
    res.send('Server is Live!');
});


app.use('/api/auth',AuthRouter)
app.use('/api/thumbnail',ThumbnailRouter)
app.use('/api/user',UserRouter)

const port = process.env.PORT || 3000;

  app.listen(port, () => {
      console.log(`Server is running at http://localhost:${port}`);
  });
})();