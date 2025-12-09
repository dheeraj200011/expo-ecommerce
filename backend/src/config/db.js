import mongoose from "mongoose";
import { ENV } from "../../env.js";

const db = async () => {
  if (!ENV.MONGO_URI) {
    console.error("MONGO_URI is not defined in your environment variables");
    process.exit(1);
  }

  try {
    await mongoose.connect(ENV.MONGO_URI);
    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection error:", error);
  }
};

export default db;
