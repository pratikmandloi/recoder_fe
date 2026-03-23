import "dotenv/config";
import { Worker } from "bullmq";
import { Redis } from "ioredis";
import { JOB_QUEUE_NAME, getWorkerEnv } from "@mrp/config";
import { executeRecordingJob } from "./jobs/executeRecordingJob.js";

const env = getWorkerEnv();
const connection = new Redis(env.REDIS_URL, { maxRetriesPerRequest: null });

const worker = new Worker(
  JOB_QUEUE_NAME,
  async (job) => executeRecordingJob(job.data as { recordingJobId: string; meetingId: string }),
  { connection: connection as any, concurrency: 2 },
);

worker.on("completed", (job) => {
  console.log("worker completed job", job.id);
});

worker.on("failed", (job, err) => {
  console.error("worker failed job", job?.id, err);
});

console.log("recorder-worker running");
