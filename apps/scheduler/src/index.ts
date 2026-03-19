import "dotenv/config";
import mongoose from "mongoose";
import { Queue } from "bullmq";
import { JOB_QUEUE_NAME, getApiEnv } from "@mrp/config";
import { RecordingJobModel } from "./models/RecordingJob.js";
import { MeetingModel } from "./models/Meeting.js";
import Redis from "ioredis";

const env = getApiEnv();
const redis = new Redis(env.REDIS_URL, { maxRetriesPerRequest: null });
const queue = new Queue(JOB_QUEUE_NAME, { connection: redis });

const connectMongo = async () => {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(env.MONGODB_URI);
};

const scheduleDueJobs = async () => {
  const now = new Date();
  const horizon = new Date(now.getTime() + 10 * 60 * 1000);
  const dueJobs = await RecordingJobModel.find({
    status: { $in: ["scheduled", "validated"] },
    scheduledAt: { $lte: horizon },
  }).populate("meetingId");

  for (const job of dueJobs) {
    const meetingRef = job.meetingId as unknown as { _id?: string } | string;
    const meetingId = typeof meetingRef === "string" ? meetingRef : String(meetingRef._id);
    const delay = Math.max(job.scheduledAt.getTime() - now.getTime(), 0);

    const queueJob = await queue.add(
      "recording-job",
      {
        recordingJobId: String(job._id),
        meetingId,
      },
      {
        delay,
        removeOnComplete: 100,
        removeOnFail: 100,
        jobId: `recording-${job._id}`,
      },
    );

    job.status = "queued";
    job.queueJobId = queueJob.id ?? null;
    await job.save();

    await MeetingModel.findByIdAndUpdate(meetingId, { status: "scheduled" });
  }
};

const bootstrap = async () => {
  await connectMongo();
  await scheduleDueJobs();
  setInterval(scheduleDueJobs, 30000);
  console.log("scheduler running");
};

bootstrap().catch((error) => {
  console.error(error);
  process.exit(1);
});
