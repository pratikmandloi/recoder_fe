import { Types } from "mongoose";
import { RecordingJobModel } from "../models/RecordingJob.js";
import { JobEventModel } from "../models/JobEvent.js";
import { MeetingModel } from "../models/Meeting.js";

export const createJobForMeeting = async (meetingId: string, scheduledAt?: string) => {
  const meeting = await MeetingModel.findById(meetingId);
  if (!meeting) throw new Error("Meeting not found");
  const job = await RecordingJobModel.create({
    meetingId: meeting._id,
    scheduledAt: scheduledAt ? new Date(scheduledAt) : meeting.scheduledStart,
    status: "scheduled",
    uploadStatus: "pending",
  });
  await JobEventModel.create({
    recordingJobId: job._id,
    eventType: "job_created",
    message: "Recording job created",
    metadata: { meetingId },
  });
  return job;
};

export const appendJobEvent = async (
  recordingJobId: string | Types.ObjectId,
  eventType: string,
  message: string,
  metadata: Record<string, unknown> = {},
) => {
  await JobEventModel.create({ recordingJobId, eventType, message, metadata });
};

export const updateJobStatus = async (
  recordingJobId: string,
  status: string,
  extras: Record<string, unknown> = {},
) => {
  const updates: Record<string, unknown> = { status, ...extras };
  if (status === "recording" && !updates.startedAt) updates.startedAt = new Date();
  if (["completed", "failed", "upload_failed", "worker_crashed"].includes(status) && !updates.endedAt) {
    updates.endedAt = new Date();
  }
  const job = await RecordingJobModel.findByIdAndUpdate(recordingJobId, updates, { new: true });
  if (!job) throw new Error("Recording job not found");
  await appendJobEvent(recordingJobId, status, `Job moved to ${status}`, extras);
  return job;
};
