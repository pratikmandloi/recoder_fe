import mongoose, { Schema } from "mongoose";

const meetingSchema = new Schema(
  {
    title: String,
    platform: String,
    joinUrl: String,
    scheduledStart: Date,
    expectedEnd: Date,
    status: String,
  },
  { timestamps: true },
);

export const MeetingModel = mongoose.models.Meeting || mongoose.model("Meeting", meetingSchema);
