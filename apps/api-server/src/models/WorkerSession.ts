import mongoose, { Schema, InferSchemaType } from "mongoose";

const workerSessionSchema = new Schema(
  {
    workerName: { type: String, required: true, unique: true },
    status: { type: String, default: "idle" },
    currentJobId: { type: Schema.Types.ObjectId, ref: "RecordingJob", default: null },
    platform: { type: String, default: "" },
    heartbeatAt: { type: Date, default: null },
    notes: { type: String, default: "" },
  },
  { timestamps: true },
);

export type WorkerSessionDocument = InferSchemaType<typeof workerSessionSchema>;
export const WorkerSessionModel =
  mongoose.models.WorkerSession || mongoose.model("WorkerSession", workerSessionSchema);
