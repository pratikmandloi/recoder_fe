import mongoose, { Schema, InferSchemaType } from "mongoose";

const jobEventSchema = new Schema(
  {
    recordingJobId: { type: Schema.Types.ObjectId, ref: "RecordingJob", required: true, index: true },
    eventType: { type: String, required: true, index: true },
    message: { type: String, required: true },
    metadata: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

export type JobEventDocument = InferSchemaType<typeof jobEventSchema>;
export const JobEventModel = mongoose.models.JobEvent || mongoose.model("JobEvent", jobEventSchema);
