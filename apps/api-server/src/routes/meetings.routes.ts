import { Router } from "express";
import { createMeetingSchema } from "@mrp/shared-types";
import { requireAuth, AuthedRequest } from "../middleware/auth.js";
import { MeetingModel } from "../models/Meeting.js";
import { createJobForMeeting } from "../services/jobs.service.js";

export const meetingRoutes = Router();

meetingRoutes.get("/", requireAuth, async (req, res, next) => {
  try {
    const { platform, status } = req.query;
    const query: Record<string, unknown> = {};

    if (platform) query.platform = platform;
    if (status) query.status = status;

    const meetings = await MeetingModel.find(query)
      .sort({ scheduledStart: 1 })
      .populate("clientId")
      .lean();

    return res.json({ data: meetings });
  } catch (error) {
    return next(error);
  }
});

meetingRoutes.get("/:id", requireAuth, async (req, res, next) => {
  try {
    const meeting = await MeetingModel.findById(req.params.id)
      .populate("clientId")
      .lean();

    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    return res.json({ data: meeting });
  } catch (error) {
    return next(error);
  }
});

meetingRoutes.post("/", requireAuth, async (req: AuthedRequest, res, next) => {
  try {
    const input = createMeetingSchema.parse(req.body);

    const meeting = await MeetingModel.create({
      ...input,
      scheduledStart: new Date(input.scheduledStart),
      expectedEnd: new Date(input.expectedEnd),
      createdBy: req.user?.email ?? "system",
      status: "validated",
    });

    const job = await createJobForMeeting(String(meeting._id));

    return res.status(201).json({ data: { meeting, job } });
  } catch (error) {
    return next(error);
  }
});

meetingRoutes.patch("/:id", requireAuth, async (req, res, next) => {
  try {
    const updates = createMeetingSchema.partial().parse(req.body);

    const normalized = {
      ...updates,
      ...(updates.scheduledStart
        ? { scheduledStart: new Date(updates.scheduledStart) }
        : {}),
      ...(updates.expectedEnd
        ? { expectedEnd: new Date(updates.expectedEnd) }
        : {}),
    };

    const meeting = await MeetingModel.findByIdAndUpdate(
      req.params.id,
      normalized,
      { new: true },
    )
      .populate("clientId")
      .lean();

    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    return res.json({ data: meeting });
  } catch (error) {
    return next(error);
  }
});