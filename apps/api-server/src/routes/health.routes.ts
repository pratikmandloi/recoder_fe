import { Router } from "express";
import mongoose from "mongoose";
import { redis } from "../lib/redis.js";

export const healthRoutes = Router();

healthRoutes.get("/", async (_req, res) => {
  const redisPing = await redis.ping();
  return res.json({
    ok: true,
    mongo: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    redis: redisPing,
    now: new Date().toISOString(),
  });
});
