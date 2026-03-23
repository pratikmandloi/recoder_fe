import { Page } from "playwright";
import { sleep } from "@mrp/shared-utils";

export interface AdapterContext {
  page: Page | null;
  meeting: {
  _id: string;
  title: string;
  platform: string;
  joinUrl: string;
  botDisplayName?: string;
  passcode?: string;
  notes?: string;
  expectedEnd: string;
};
  jobId: string;
  log: (message: string, metadata?: Record<string, unknown>) => Promise<void>;
}

export interface PlatformAdapter {
  detect(url: string): boolean;
  prepare(context: AdapterContext): Promise<void>;
  join(context: AdapterContext): Promise<void>;
  monitor(context: AdapterContext): Promise<{ ended: boolean; durationSeconds: number }>;
  leave(context: AdapterContext): Promise<void>;
}

const getMockDurationSeconds = () => {
  const raw = Number(process.env.MOCK_RECORDING_DURATION_SECONDS ?? "30");
  if (Number.isNaN(raw) || raw <= 0) return 30;
  return raw;
};

export abstract class BaseAdapter implements PlatformAdapter {
  abstract detect(url: string): boolean;

  async prepare(context: AdapterContext): Promise<void> {
    await context.log("Preparing browser session");
  }

  async join(context: AdapterContext): Promise<void> {
    await context.log("Joining browser meeting", {
      platform: context.meeting.platform,
      joinUrl: context.meeting.joinUrl,
    });

    if (!context.page) {
      await sleep(500);
      return;
    }

    await context.page.goto(context.meeting.joinUrl, {
      waitUntil: "domcontentloaded",
      timeout: 30_000,
    });

    await context.page.waitForTimeout(1500);

    const currentUrl = context.page.url();
    const title = await context.page.title().catch(() => "");

    await context.log("Browser page loaded", {
      currentUrl,
      title,
    });
  }

  async monitor(context: AdapterContext): Promise<{ ended: boolean; durationSeconds: number }> {
    const mockDurationSeconds = getMockDurationSeconds();

    await context.log("Monitoring meeting session", {
      mockMode: true,
      mockDurationSeconds,
    });

    const startedAt = Date.now();

    if (context.page) {
      await context.page.waitForTimeout(mockDurationSeconds * 1000);
    } else {
      await sleep(mockDurationSeconds * 1000);
    }

    const durationSeconds = Math.max(
      1,
      Math.round((Date.now() - startedAt) / 1000),
    );

    return { ended: true, durationSeconds };
  }

  async leave(context: AdapterContext): Promise<void> {
    await context.log("Leaving meeting");
  }
}