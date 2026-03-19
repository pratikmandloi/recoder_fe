import mongoose from "mongoose";
import { env } from "../config/env.js";
import { logger } from "./logger.js";

export const connectMongo = async () => {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  mongoose.set("strictQuery", true);
  await mongoose.connect(env.MONGODB_URI);
  logger.info("connected to mongo");
  return mongoose.connection;
};
