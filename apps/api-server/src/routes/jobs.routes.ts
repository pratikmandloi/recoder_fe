import { Router } from "express";
import { createJobSchema } from "@mrp/shared-types";
import { requireAuth } from "../middleware/auth.js";
import { RecordingJobModel } from "../models/RecordingJob.js";
import { createJobForMeeting, updateJobStatus } from "../services/jobs.service.js";

export const jobRoutes = Router();

jobRoutes.get("/", requireAuth, async (req, res, next) => {
  try {
    const { status, platform } = req.query;
    const query: Record<string, unknown> = {};
    if (status) query.status = status;
    const jobs = await RecordingJobModel.find(query)
      .sort({ scheduledAt: 1 })
      .populate({
        path: "meetingId",
        match: platform ? { platform } : undefined,
      })
      .lean();
    return res.json({ data: jobs.filter((job) => job.meetingId) });
  } catch (error) {
    return next(error);
  }
});

jobRoutes.post("/", requireAuth, async (req, res, next) => {
  try {
    const input = createJobSchema.parse(req.body);
    const job = await createJobForMeeting(input.meetingId, input.scheduledAt);
    return res.status(201).json({ data: job });
  } catch (error) {
    return next(error);
  }
});

jobRoutes.patch("/:id/status", async (req, res, next) => {
  try {
    const { status, failureReason, uploadStatus, queueJobId, botProfileId, workerSessionId } = req.body as Record<string, string>;
    const job = await updateJobStatus(req.params.id, status, {
      ...(failureReason ? { failureReason } : {}),
      ...(uploadStatus ? { uploadStatus } : {}),
      ...(queueJobId ? { queueJobId } : {}),
      ...(botProfileId ? { botProfileId } : {}),
      ...(workerSessionId ? { workerSessionId } : {}),
    });
    return res.json({ data: job });
  } catch (error) {
    return next(error);
  }
});
