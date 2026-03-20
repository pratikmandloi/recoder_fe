import fs from "node:fs/promises";
import path from "node:path";
import { chromium, Browser, BrowserContext, Page } from "playwright";
import { getWorkerEnv } from "@mrp/config";

const env = getWorkerEnv();

export class BrowserService {
  private browser: Browser | null = null;
  private context: BrowserContext | null = null;
  private page: Page | null = null;
  private recordingDir = env.VIDEO_RECORDING_DIR || "/tmp/meeting-browser-videos";

  async launch(): Promise<Page | null> {
    if (!env.ENABLE_REAL_BROWSER) {
      return null;
    }

    await fs.mkdir(this.recordingDir, { recursive: true });

    const isHeadless = String(process.env.BROWSER_HEADLESS ?? "false") === "true";

    this.browser = await chromium.launch({
      headless: isHeadless,
      args: [
        "--use-fake-ui-for-media-stream",
        "--autoplay-policy=no-user-gesture-required",
        "--disable-blink-features=AutomationControlled",
      ],
    });

    this.context = await this.browser.newContext({
      viewport: { width: 1440, height: 900 },
      permissions: [], // Intentionally excluding camera and microphone so they are disabled
      recordVideo: {
        dir: this.recordingDir,
        size: { width: 1440, height: 900 },
      },
    });

    this.page = await this.context.newPage();
    return this.page;
  }

  getPage(): Page | null {
    return this.page;
  }

  async getRecordedVideoPath(): Promise<string | null> {
    if (!this.page || !this.page.video()) {
      return null;
    }

    try {
      return await this.page.video()!.path();
    } catch {
      return null;
    }
  }

  async close() {
    await this.page?.close().catch(() => {});
    await this.context?.close().catch(() => {});
    await this.browser?.close().catch(() => {});

    this.page = null;
    this.context = null;
    this.browser = null;
  }
}