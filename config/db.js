import mongoose  from "mongoose";
 

const connectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Mongo DB connnected successfully")
    } catch (error) {
        console.log("Errror during mongoDB connection",error);
        process.exit(1);
    }
}

export default connectDB;