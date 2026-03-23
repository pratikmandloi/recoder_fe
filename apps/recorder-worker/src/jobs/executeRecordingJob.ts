import { randomUUID } from "node:crypto";
import { getWorkerEnv } from "@mrp/config";
import { resolveAdapter } from "../adapters/index.js";
import { captureFailureScreenshot } from "../services/screenshotService.js";
import { BrowserService } from "../services/browserService.js";
import { RecordingService } from "../services/recordingService.js";
import {
  fetchMeeting,
  logEvent,
  sendWorkerHeartbeat,
  updateJobStatus,
  uploadArtifact,
} from "../services/apiClient.js";

const env = getWorkerEnv();

export const executeRecordingJob = async ({
  recordingJobId,
  meetingId,
}: {
  recordingJobId: string;
  meetingId: string;
}) => {
  const workerName = `worker-${randomUUID().slice(0, 8)}`;
  const browserService = new BrowserService();
  const recordingService = new RecordingService();

  let page: Awaited<ReturnType<BrowserService["launch"]>> | null = null;
  let meeting: Awaited<ReturnType<typeof fetchMeeting>> | null = null;
  let monitorDurationSeconds = 0;

  const log = async (
    message: string,
    metadata: Record<string, unknown> = {},
    status: string = "active",
  ) => {
    await logEvent(recordingJobId, message, workerName, status);
    if (Object.keys(metadata).length > 0) {
      console.log("[worker-log]", message, metadata);
    }
  };

  try {
    meeting = await fetchMeeting(meetingId);
    page = await browserService.launch();
    const adapter = resolveAdapter(meeting.joinUrl);

    const context = {
      page,
      meeting,
      jobId: recordingJobId,
      log,
    };

    await sendWorkerHeartbeat({
      workerName,
      status: "assigned",
      currentJobId: recordingJobId,
      platform: meeting.platform,
      message: "Worker assigned",
    });
    await updateJobStatus(recordingJobId, "assigned");

    await adapter.prepare(context);
    await updateJobStatus(recordingJobId, "preparing");

    await updateJobStatus(recordingJobId, "joining");
    await adapter.join(context);

    await log("Meeting join flow completed");
    await updateJobStatus(recordingJobId, "joined");

    await sendWorkerHeartbeat({
      workerName,
      status: "joined",
      currentJobId: recordingJobId,
      platform: meeting.platform,
      message: "Worker joined meeting flow",
    });

    const artifactPath = await recordingService.start(recordingJobId, meeting.title);

    if (!env.USE_MOCK_RECORDING) {
      await browserService.startPageRecording(artifactPath);
    }

    await log("Recording started", {
      artifactPath,
      mockMode: env.USE_MOCK_RECORDING,
    });

    await updateJobStatus(recordingJobId, "recording");

    await sendWorkerHeartbeat({
      workerName,
      status: "recording",
      currentJobId: recordingJobId,
      platform: meeting.platform,
      message: "Recording started",
    });

    const monitorResult = await adapter.monitor(context);
    monitorDurationSeconds = monitorResult.durationSeconds;

    await adapter.leave(context).catch(() => {});

    let videoPath: string | null = null;
    if (!env.USE_MOCK_RECORDING) {
      await browserService.stopPageRecording();
      videoPath = await browserService.getRecordedVideoPath().catch(() => null);
    }

    await browserService.close().catch(() => {});

    let artifact;

    if (env.USE_MOCK_RECORDING) {
      artifact = await recordingService.stopFromMock(monitorDurationSeconds);
    } else {
      if (!videoPath) {
        throw new Error("No browser video file was produced by Playwright.");
      }

      artifact = await recordingService.stopFromVideo(
        videoPath,
        monitorDurationSeconds,
      );
    }

    await updateJobStatus(recordingJobId, "uploading", {
      uploadStatus: "uploading",
    });

    const extension = artifact.contentType === "video/mp4" ? "mp4" : "txt";
    const storageKey = `recordings/${meeting.platform}/${recordingJobId}/${Date.now()}-artifact.${extension}`;

    await uploadArtifact({
      recordingJobId,
      meetingId,
      storageKey,
      body:
        artifact.contentType === "video/mp4"
          ? artifact.body.toString("base64")
          : artifact.body.toString("utf8"),
      fileSize: artifact.fileSize,
      duration: artifact.durationSeconds,
      contentType: artifact.contentType,
      encoding: artifact.contentType === "video/mp4" ? "base64" : "utf8",
    });

    await updateJobStatus(recordingJobId, "completed", {
      uploadStatus: "uploaded",
    });

    await sendWorkerHeartbeat({
      workerName,
      status: "completed",
      currentJobId: recordingJobId,
      platform: meeting.platform,
      message: "Worker completed job",
    });
  } catch (error) {
    console.error(`[worker] worker failed job ${recordingJobId}`, error);

    const screenshotPath = await captureFailureScreenshot(page, recordingJobId).catch(
      () => null,
    );

    const failureMessage =
      error instanceof Error ? error.message : "Unknown worker error";

    await updateJobStatus(recordingJobId, "failed", {
      failureReason: failureMessage,
      uploadStatus: "failed",
    }).catch(() => {});

    await sendWorkerHeartbeat({
      workerName,
      status: "failed",
      currentJobId: recordingJobId,
      platform: meeting?.platform ?? "",
      message: failureMessage,
    }).catch(() => {});

    if (screenshotPath) {
      await log("Failure screenshot captured", { screenshotPath }, "failed").catch(
        () => {},
      );
    }

    try {
      await browserService.close();
    } catch {}

    throw error;
  }
};