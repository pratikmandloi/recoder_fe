import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { RecordingModel } from "../models/Recording.js";

export const recordingRoutes = Router();

recordingRoutes.get("/", requireAuth, async (_req, res, next) => {
  try {
    const recordings = await RecordingModel.find().sort({ createdAt: -1 }).populate("meetingId recordingJobId").lean();
    return res.json({ data: recordings });
  } catch (error) {
    return next(error);
  }
});
