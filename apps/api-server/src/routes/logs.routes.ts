import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { JobEventModel } from "../models/JobEvent.js";

export const logRoutes = Router();

logRoutes.get("/:jobId", requireAuth, async (req, res, next) => {
  try {
    const events = await JobEventModel.find({ recordingJobId: req.params.jobId }).sort({ createdAt: 1 }).lean();
    return res.json({ data: events });
  } catch (error) {
    return next(error);
  }
});
