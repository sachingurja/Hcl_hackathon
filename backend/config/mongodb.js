// backend/config/mongodb.js
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/wellnex_db");
    console.log("✅ DB Connected Successfully");
  } catch (error) {
    console.log("❌ DB Connection Failed");
    console.error(error);
    process.exit(1);
  }
};

export default connectDB;
