import mongoose from "mongoose";
import config from "./config.js";
import ExpressError from "../Utils/ExpressError.js";


async function connectDB() {
  try{
      await mongoose.connect(config.MONGO_URI);
  console.log("Connected to DB");
  }
  catch(err){
    throw new ExpressError(500,'Unable to connect to the database. Please try again later')
    
  }

}

export default connectDB;
