import mongoose from 'mongoose'
const connectDB=async()=>{
    try{
      mongoose.connection.on('connected',()=>{
        console.log('MongoDB connected')
      })
      await mongoose.connect(process.env.MONGODB_URL as string) 
    }catch(error){
      console.log("Error connecting to mongodb: ",error)
    }
}
export default connectDB