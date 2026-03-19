import { Router } from "express";
import { WorkerSessionModel } from "../models/WorkerSession.js";
import { appendJobEvent } from "../services/jobs.service.js";

export const workerRoutes = Router();

workerRoutes.post("/heartbeat", async (req, res, next) => {
  try {
    const { workerName, status, currentJobId, platform, message } = req.body as Record<string, string>;
    const session = await WorkerSessionModel.findOneAndUpdate(
      { workerName },
      {
        workerName,
        status,
        currentJobId: currentJobId || null,
        platform: platform || "",
        heartbeatAt: new Date(),
      },
      { new: true, upsert: true },
    );
    if (currentJobId && message) {
      await appendJobEvent(currentJobId, "worker_heartbeat", message, { workerName, status });
    }
    return res.json({ data: session });
  } catch (error) {
    return next(error);
  }
});

workerRoutes.post("/artifact", async (req, res, next) => {
  try {
    const {
      recordingJobId,
      meetingId,
      storageKey,
      body,
      fileSize,
      duration,
      contentType,
      encoding,
    } = req.body;

    const bodyBuffer =
      encoding === "base64"
        ? Buffer.from(body, "base64")
        : Buffer.from(body, "utf8");

    const { saveRecordingArtifact } = await import("../services/storage.service.js");

    const recording = await saveRecordingArtifact({
      recordingJobId,
      meetingId,
      storageKey,
      body: bodyBuffer,
      fileSize,
      duration,
      contentType,
    });

    return res.status(201).json({ data: recording });
  } catch (error) {
    return next(error);
  }
});