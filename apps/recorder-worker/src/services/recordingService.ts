import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { getWorkerEnv } from "@mrp/config";

const env = getWorkerEnv();

export class RecordingService {
  private artifactPath = "";
  private startedAt = 0;
  private meetingTitle = "";

  async start(jobId: string, meetingTitle: string) {
    await fs.mkdir(env.TEMP_RECORDING_DIR, { recursive: true });

    this.startedAt = Date.now();
    this.meetingTitle = meetingTitle;

    if (env.USE_MOCK_RECORDING) {
      this.artifactPath = path.join(
        env.TEMP_RECORDING_DIR,
        `${jobId}-${randomUUID()}.txt`,
      );

      const seed = [
        `Recording artifact for ${meetingTitle}`,
        `Mock recording mode: true`,
        `Started at: ${new Date(this.startedAt).toISOString()}`,
        "",
      ].join("\n");

      await fs.writeFile(this.artifactPath, seed, "utf8");
      return this.artifactPath;
    }

    this.artifactPath = path.join(
      env.TEMP_RECORDING_DIR,
      `${jobId}-${randomUUID()}.webm`,
    );

    return this.artifactPath;
  }

  async stopFromMock(durationSeconds?: number) {
    const stoppedAt = Date.now();
    const computedDurationSeconds = Math.max(
      1,
      Math.round((stoppedAt - this.startedAt) / 1000),
    );

    const finalDurationSeconds =
      durationSeconds && durationSeconds > 0
        ? durationSeconds
        : computedDurationSeconds;

    const finalLine = [
      `Stopped at: ${new Date(stoppedAt).toISOString()}`,
      `Duration seconds: ${finalDurationSeconds}`,
    ].join("\n");

    await fs.appendFile(this.artifactPath, `\n${finalLine}\n`, "utf8");

    const body = await fs.readFile(this.artifactPath);
    return {
      artifactPath: this.artifactPath,
      body,
      fileSize: body.byteLength,
      durationSeconds: finalDurationSeconds,
      contentType: "text/plain",
    };
  }

  async stopFromVideo(videoPath: string, durationSeconds?: number) {
    const stoppedAt = Date.now();
    const computedDurationSeconds = Math.max(
      1,
      Math.round((stoppedAt - this.startedAt) / 1000),
    );

    const finalDurationSeconds =
      durationSeconds && durationSeconds > 0
        ? durationSeconds
        : computedDurationSeconds;

    const body = await fs.readFile(videoPath);
    const fileName = path.basename(videoPath);
    const finalArtifactPath = path.join(env.TEMP_RECORDING_DIR, fileName);

    if (videoPath !== finalArtifactPath) {
      await fs.copyFile(videoPath, finalArtifactPath);
    }

    return {
      artifactPath: finalArtifactPath,
      body,
      fileSize: body.byteLength,
      durationSeconds: finalDurationSeconds,
      contentType: "video/webm",
    };
  }
}