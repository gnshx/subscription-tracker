import mongoose from "mongoose";
import { MONGO_DB_URI } from "../config/env.js";

if (!MONGO_DB_URI) {
    throw new Error("MONGO_DB_URI is not defined in environment variables");
}

const connecttoDB = async () => {
    try {
        await mongoose.connect(MONGO_DB_URI);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);
    }
};

export default connecttoDB;