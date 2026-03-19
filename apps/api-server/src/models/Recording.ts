import mongoose, { Schema, InferSchemaType } from "mongoose";

const recordingSchema = new Schema(
  {
    meetingId: { type: Schema.Types.ObjectId, ref: "Meeting", required: true, index: true },
    recordingJobId: { type: Schema.Types.ObjectId, ref: "RecordingJob", required: true, index: true },
    storageKey: { type: String, required: true },
    publicOrSignedUrl: { type: String, default: "" },
    fileSize: { type: Number, default: 0 },
    duration: { type: Number, default: 0 },
    uploadedAt: { type: Date, default: null },
    uploadStatus: { type: String, default: "uploaded" },
    contentType: { type: String, default: "text/plain" },
  },
  { timestamps: true },
);

export type RecordingDocument = InferSchemaType<typeof recordingSchema>;
export const RecordingModel = mongoose.models.Recording || mongoose.model("Recording", recordingSchema);
