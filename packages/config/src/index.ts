import { z } from "zod";

const booleanFromEnv = z.preprocess((value) => {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    return ["true", "1", "yes", "y"].includes(value.toLowerCase());
  }
  return false;
}, z.boolean());

export const apiEnvSchema = z.object({
  NODE_ENV: z.string().default("development"),
  API_PORT: z.coerce.number().default(4000),
  API_BASE_URL: z.string().url().default("http://localhost:4000"),
  FRONTEND_URL: z.string().url().default("http://localhost:3000"),
  MONGODB_URI: z.string().min(1),
  REDIS_URL: z.string().min(1),
  ADMIN_EMAIL: z.string().email(),
  ADMIN_PASSWORD: z.string().min(6),
  ADMIN_API_TOKEN: z.string().min(10),
  JWT_SECRET: z.string().min(10),
  STORAGE_PROVIDER: z.string().default("s3"),
  S3_ENDPOINT: z.string().url(),
  S3_REGION: z.string().default("us-east-1"),
  S3_ACCESS_KEY: z.string().min(1),
  S3_SECRET_KEY: z.string().min(1),
  S3_BUCKET: z.string().min(1),
  S3_FORCE_PATH_STYLE: booleanFromEnv.default(true),
  STORAGE_AUTO_CREATE_BUCKET: booleanFromEnv.default(true),
  USE_LOCAL_STORAGE: booleanFromEnv.default(false),
});

export const workerEnvSchema = apiEnvSchema.extend({
  HEARTBEAT_INTERVAL_MS: z.coerce.number().default(10000),
  USE_MOCK_RECORDING: booleanFromEnv.default(true),
  ENABLE_REAL_BROWSER: booleanFromEnv.default(false),
  TEMP_RECORDING_DIR: z.string().default("/tmp/meeting-recordings"),
});

export const nextEnvSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string().url().default("http://localhost:4000"),
});

export type ApiEnv = z.infer<typeof apiEnvSchema>;
export type WorkerEnv = z.infer<typeof workerEnvSchema>;
export type NextEnv = z.infer<typeof nextEnvSchema>;

export const getApiEnv = () => apiEnvSchema.parse(process.env);
export const getWorkerEnv = () => workerEnvSchema.parse(process.env);
export const getNextEnv = () => nextEnvSchema.parse(process.env);

export const JOB_QUEUE_NAME = "recording-jobs";
