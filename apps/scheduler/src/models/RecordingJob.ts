import mongoose, { Schema } from "mongoose";

const recordingJobSchema = new Schema(
  {
    meetingId: { type: Schema.Types.ObjectId, ref: "Meeting", required: true },
    scheduledAt: { type: Date, required: true, index: true },
    status: { type: String, required: true, index: true },
    queueJobId: { type: String, default: null },
  },
  { timestamps: true },
);

export const RecordingJobModel =
  mongoose.models.RecordingJob || mongoose.model("RecordingJob", recordingJobSchema);
