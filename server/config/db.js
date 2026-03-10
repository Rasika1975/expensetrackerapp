import mongoose from "mongoose";

mongoose.set('strictQuery', true);

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL )
    console.log("Connected to MongoDB successfully");
  }
    catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    process.exit(1);
    }
};

export default connectDb;