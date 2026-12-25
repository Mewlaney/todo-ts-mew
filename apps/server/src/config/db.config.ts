import mongoose from "mongoose";
import env from "./env.config.js";


const connectDB = async()=>{
    const connectionInstance = await mongoose.connect(env.mongo_uri);
     console.log("MongoDB connected");
}


export default connectDB