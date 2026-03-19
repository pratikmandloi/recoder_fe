import axios from "axios";
import { getWorkerEnv } from "@mrp/config";

const env = getWorkerEnv();

export const apiClient = axios.create({
  baseURL: env.API_BASE_URL,
  timeout: 15000,
  headers: {
    Authorization: `Bearer ${env.ADMIN_API_TOKEN}`,
    "Content-Type": "application/json",
  },
});

export const updateJobStatus = async (
  recordingJobId: string,
  status: string,
  extra: Record<string, unknown> = {},
) => {
  await apiClient.patch(`/jobs/${recordingJobId}/status`, {
    status,
    ...extra,
  });
};

export const sendWorkerHeartbeat = async (payload: Record<string, unknown>) => {
  await apiClient.post("/workers/heartbeat", payload);
};

export const uploadArtifact = async (payload: Record<string, unknown>) => {
  await apiClient.post("/workers/artifact", payload);
};

export const fetchMeeting = async (meetingId: string) => {
  const { data } = await apiClient.get(`/meetings/${meetingId}`);
  if (!data?.data) throw new Error("Meeting not found from API");
  return data.data;
};

export const logEvent = async (
  recordingJobId: string,
  message: string,
  workerName: string,
  status: string,
) => {
  await sendWorkerHeartbeat({
    currentJobId: recordingJobId,
    workerName,
    message,
    status,
  });
};