import mongoose, { Schema, InferSchemaType } from "mongoose";

const recordingJobSchema = new Schema(
  {
    meetingId: { type: Schema.Types.ObjectId, ref: "Meeting", required: true, index: true },
    botProfileId: { type: Schema.Types.ObjectId, ref: "BotProfile", default: null },
    workerSessionId: { type: Schema.Types.ObjectId, ref: "WorkerSession", default: null },
    scheduledAt: { type: Date, required: true, index: true },
    startedAt: { type: Date, default: null },
    endedAt: { type: Date, default: null },
    retryCount: { type: Number, default: 0 },
    status: {
      type: String,
      enum: [
        "draft",
        "validated",
        "scheduled",
        "queued",
        "assigned",
        "preparing",
        "joining",
        "waiting_room",
        "joined",
        "recording",
        "uploading",
        "completed",
        "failed",
        "permission_denied",
        "host_absent",
        "upload_failed",
        "worker_crashed",
      ],
      default: "scheduled",
      index: true,
    },
    failureReason: { type: String, default: "" },
    uploadStatus: { type: String, default: "pending" },
    queueJobId: { type: String, default: null },
  },
  { timestamps: true },
);

export type RecordingJobDocument = InferSchemaType<typeof recordingJobSchema>;
export const RecordingJobModel =
  mongoose.models.RecordingJob || mongoose.model("RecordingJob", recordingJobSchema);
