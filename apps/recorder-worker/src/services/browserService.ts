import fs from "node:fs/promises";
import path from "node:path";
import { spawn, ChildProcess } from "node:child_process";
import { chromium, Browser, BrowserContext, Page } from "playwright";
import { getWorkerEnv } from "@mrp/config";

const env = getWorkerEnv();

export class BrowserService {
  private browser: Browser | null = null;
  private context: BrowserContext | null = null;
  private page: Page | null = null;
  private recordingPath: string | null = null;
  private ffmpegProcess: ChildProcess | null = null;

  async launch(): Promise<Page | null> {
    if (!env.ENABLE_REAL_BROWSER) {
      return null;
    }

    const videoDir = process.env.VIDEO_RECORDING_DIR || "/tmp/meeting-browser-videos";
    await fs.mkdir(videoDir, { recursive: true }).catch(() => {});

    const isHeadless = String(process.env.BROWSER_HEADLESS ?? "false") === "true";

    this.browser = await chromium.launch({
      headless: isHeadless,
      args: [
        "--use-fake-ui-for-media-stream",
        "--auto-select-desktop-capture-source=Entire screen",
        "--auto-select-tab-capture-source-by-title=Meet",
        "--autoplay-policy=no-user-gesture-required",
        "--disable-blink-features=AutomationControlled",
      ],
    });

    this.context = await this.browser.newContext({
      viewport: { width: 1440, height: 900 },
      permissions: [], // Intentionally excluding camera and microphone so they are disabled
    });

    this.page = await this.context.newPage();
    return this.page;
  }

  getPage(): Page | null {
    return this.page;
  }

  async startPageRecording(artifactPath: string) {
    if (!this.page) return;
    this.recordingPath = artifactPath;
    
    await fs.mkdir(path.dirname(artifactPath), { recursive: true }).catch(() => {});
    await fs.writeFile(artifactPath, Buffer.alloc(0)).catch(() => {});

    const method = process.env.RECORDING_METHOD || 'ffmpeg';

    if (method === 'ffmpeg') {
      const isMac = process.platform === 'darwin';
      const display = process.env.DISPLAY || ':99';
      
      let ffmpegArgs: string[] = [];
      if (isMac) {
         ffmpegArgs = [
           '-y',
           '-f', 'avfoundation',
           '-framerate', '30',
           '-i', '1:none',
           '-c:v', 'libx264',
           '-preset', 'veryfast',
           artifactPath
         ];
      } else {
         ffmpegArgs = [
           '-y',
           '-f', 'x11grab',
           '-video_size', '1440x900',
           '-framerate', '30',
           '-i', display,
           '-f', 'pulse',
           '-i', 'default',
           '-c:v', 'libx264',
           '-preset', 'veryfast',
           '-c:a', 'aac',
           artifactPath
         ];
      }

      this.ffmpegProcess = spawn('ffmpeg', ffmpegArgs);
      
      this.ffmpegProcess.on('error', (err) => {
        console.error(`[ffmpeg] Failed to start: ${err.message}. Make sure ffmpeg is installed.`);
      });

      this.ffmpegProcess.stderr?.on('data', (d) => {
        const msg = d.toString();
        if (msg.includes('Error') || msg.includes('failed')) {
          console.error(`[ffmpeg] ${msg}`);
        }
      });
      
      this.ffmpegProcess.on('close', (code) => {
        console.log(`[ffmpeg] exited with code ${code}`);
      });
    }
  }

  async stopPageRecording() {
    if (!this.page) return;
    
    if (this.ffmpegProcess) {
      this.ffmpegProcess.kill('SIGINT');
      await new Promise(r => setTimeout(r, 2000));
      this.ffmpegProcess = null;
    }
  }

  async getRecordedVideoPath(): Promise<string | null> {
    return this.recordingPath;
  }

  async close() {
    await this.stopPageRecording().catch(() => {});

    await this.page?.close().catch(() => {});
    await this.context?.close().catch(() => {});
    await this.browser?.close().catch(() => {});

    this.page = null;
    this.context = null;
    this.browser = null;
    this.ffmpegProcess = null;
  }
}