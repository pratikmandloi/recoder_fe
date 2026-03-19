import mongoose, { Schema, InferSchemaType } from "mongoose";

const meetingSchema = new Schema(
  {
    title: { type: String, required: true },
    platform: {
      type: String,
      required: true,
      enum: ["zoom", "google_meet", "teams", "webex"],
      index: true,
    },
    joinUrl: { type: String, required: true },
    botDisplayName: { type: String, default: "Meeting Recorder" },
    passcode: { type: String, default: "" },
    registrationInfo: { type: String, default: "" },
    timezone: { type: String, default: "Asia/Kolkata" },
    scheduledStart: { type: Date, required: true, index: true },
    expectedEnd: { type: Date, required: true },
    notes: { type: String, default: "" },
    clientId: { type: Schema.Types.ObjectId, ref: "Client", required: true },
    createdBy: { type: String, default: "system" },
    status: {
      type: String,
      enum: ["draft", "validated", "scheduled", "completed", "cancelled"],
      default: "validated",
      index: true,
    },
  },
  { timestamps: true },
);

export type MeetingDocument = InferSchemaType<typeof meetingSchema>;
export const MeetingModel =
  mongoose.models.Meeting || mongoose.model("Meeting", meetingSchema);