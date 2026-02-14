import mongoose from "mongoose";
import { DB_CONFIG } from "./constants.js";

export const connectDB = async () => {
  try {
    console.log("MongoDB Connection Attempt...");

    await mongoose.connect(DB_CONFIG.uri, DB_CONFIG.options);
    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    console.warn("Continuing without database - some features may not work");
  }
};

export const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    console.log("✅ MongoDB Disconnected");
  } catch (error) {
    console.error("❌ MongoDB Disconnection Error:", error.message);
  }
};
