import { RecordingJobModel } from "../models/RecordingJob.js";
import { MeetingModel } from "../models/Meeting.js";
import { RecordingModel } from "../models/Recording.js";

export const getDashboardSummary = async () => {
  const [totalMeetings, scheduledJobs, liveJobs, completedRecordings, failedJobs] = await Promise.all([
    MeetingModel.countDocuments(),
    RecordingJobModel.countDocuments({ status: { $in: ["scheduled", "queued", "assigned", "preparing"] } }),
    RecordingJobModel.countDocuments({ status: { $in: ["joining", "waiting_room", "joined", "recording", "uploading"] } }),
    RecordingModel.countDocuments(),
    RecordingJobModel.countDocuments({ status: { $in: ["failed", "upload_failed", "worker_crashed", "permission_denied", "host_absent"] } }),
  ]);
  return { totalMeetings, scheduledJobs, liveJobs, completedRecordings, failedJobs };
};
