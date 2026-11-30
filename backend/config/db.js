import mongoose from "mongoose";

const connectDB = async () => {
  const mongoUri =
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/block-health-support";

  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.warn(
      "MongoDB connection failed. Starting in demo mode:",
      error.message,
    );
  }
};

export default connectDB;
