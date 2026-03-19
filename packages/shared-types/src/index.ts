import { z } from "zod";

export const platforms = ["zoom", "google_meet", "teams", "webex"] as const;
export type Platform = (typeof platforms)[number];

export const jobStatuses = [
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
] as const;
export type JobStatus = (typeof jobStatuses)[number];

export const meetingStatuses = [
  "draft",
  "validated",
  "scheduled",
  "completed",
  "cancelled",
] as const;
export type MeetingStatus = (typeof meetingStatuses)[number];

export const createMeetingSchema = z.object({
  title: z.string().min(3),
  platform: z.enum(platforms),
  joinUrl: z.string().url(),
  botDisplayName: z.string().min(2).optional().default("Meeting Recorder"),
  passcode: z.string().optional().default(""),
  registrationInfo: z.string().optional().default(""),
  timezone: z.string().min(2).default("Asia/Kolkata"),
  scheduledStart: z.string().datetime(),
  expectedEnd: z.string().datetime(),
  notes: z.string().optional().default(""),
  clientId: z.string().min(1),
});
export type CreateMeetingInput = z.infer<typeof createMeetingSchema>;

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const createJobSchema = z.object({
  meetingId: z.string().min(1),
  scheduledAt: z.string().datetime().optional(),
});
export type CreateJobInput = z.infer<typeof createJobSchema>;

export interface DashboardSummary {
  totalMeetings: number;
  scheduledJobs: number;
  liveJobs: number;
  completedRecordings: number;
  failedJobs: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}