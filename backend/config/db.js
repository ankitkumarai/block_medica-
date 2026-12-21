import mongoose from "mongoose";

const buildMongoUri = () => {
  let uri =
    process.env.MONGODB_URI ||
    "mongodb://127.0.0.1:27017/block-health-support";

  const username = process.env.MONGODB_USERNAME?.trim();
  const password = process.env.MONGODB_PASSWORD;

  if (username) {
    uri = uri
      .replace("<db_username>", encodeURIComponent(username))
      .replace("<username>", encodeURIComponent(username));
  }

  if (password) {
    uri = uri
      .replace("<db_password>", encodeURIComponent(password))
      .replace("<password>", encodeURIComponent(password));
  }

  return uri;
};

const connectDB = async () => {
  const mongoUri = buildMongoUri();

  if (
    mongoUri.includes("<db_username>") ||
    mongoUri.includes("<db_password>") ||
    mongoUri.includes("<username>") ||
    mongoUri.includes("<password>")
  ) {
    console.warn(
      "MongoDB Atlas credentials not set yet in backend/.env. Starting in demo mode.",
    );
    return;
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(
      `MongoDB connected successfully (${conn.connection.host}/${conn.connection.name})`,
    );
  } catch (error) {
    console.warn(
      "MongoDB connection failed. Starting in demo mode:",
      error.message,
    );
  }
};

export default connectDB;
