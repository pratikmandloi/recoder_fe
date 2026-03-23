import {
  CreateBucketCommand,
  GetObjectCommand,
  HeadBucketCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { env } from "../config/env.js";
import { logger } from "./logger.js";
import fs from "node:fs/promises";
import path from "node:path";

export const s3 = new S3Client({
  region: env.S3_REGION,
  endpoint: env.S3_ENDPOINT,
  forcePathStyle: env.S3_FORCE_PATH_STYLE,
  credentials: {
    accessKeyId: env.S3_ACCESS_KEY,
    secretAccessKey: env.S3_SECRET_KEY,
  },
});

export const ensureBucket = async () => {
  if (env.USE_LOCAL_STORAGE) {
     await fs.mkdir(path.join(process.cwd(), "uploads"), { recursive: true }).catch(() => {});
     return;
  }
  if (!env.STORAGE_AUTO_CREATE_BUCKET) return;
  try {
    await s3.send(new HeadBucketCommand({ Bucket: env.S3_BUCKET }));
  } catch {
    await s3.send(new CreateBucketCommand({ Bucket: env.S3_BUCKET }));
    logger.info({ bucket: env.S3_BUCKET }, "created storage bucket");
  }
};

export const uploadArtifact = async (key: string, body: Buffer | string, contentType = "text/plain") => {
  if (env.USE_LOCAL_STORAGE) {
     const fullPath = path.join(process.cwd(), "uploads", key);
     await fs.mkdir(path.dirname(fullPath), { recursive: true }).catch(() => {});
     await fs.writeFile(fullPath, body);
     return key;
  }

  await s3.send(
    new PutObjectCommand({
      Bucket: env.S3_BUCKET,
      Key: key,
      Body: body,
      ContentType: contentType,
    }),
  );
  return key;
};

export const createSignedDownloadUrl = async (key: string) => {
  if (env.USE_LOCAL_STORAGE) {
     return `${env.API_BASE_URL}/uploads/${key}`;
  }

  return getSignedUrl(
    s3,
    new GetObjectCommand({
      Bucket: env.S3_BUCKET,
      Key: key,
    }),
    { expiresIn: 60 * 60 },
  );
};
