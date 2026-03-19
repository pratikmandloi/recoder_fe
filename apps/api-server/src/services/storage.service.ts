import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { env } from "../config/env.js";
import { s3, uploadArtifact } from "../lib/storage.js";
import { RecordingModel } from "../models/Recording.js";

export const saveRecordingArtifact = async ({
  meetingId,
  recordingJobId,
  storageKey,
  body,
  fileSize,
  duration,
  contentType = "text/plain",
}: {
  meetingId: string;
  recordingJobId: string;
  storageKey: string;
  body: Buffer | string;
  fileSize: number;
  duration: number;
  contentType?: string;
}) => {
  await uploadArtifact(storageKey, body, contentType);
  const signedUrl = await getSignedUrl(
    s3,
    new GetObjectCommand({
      Bucket: env.S3_BUCKET,
      Key: storageKey,
    }),
    { expiresIn: 60 * 60 },
  );
  const recording = await RecordingModel.create({
    meetingId,
    recordingJobId,
    storageKey,
    publicOrSignedUrl: signedUrl,
    fileSize,
    duration,
    uploadedAt: new Date(),
    uploadStatus: "uploaded",
    contentType,
  });
  return recording;
};
