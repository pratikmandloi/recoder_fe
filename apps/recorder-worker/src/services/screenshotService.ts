import fs from "node:fs/promises";
import path from "node:path";
import { Page } from "playwright";
import { getWorkerEnv } from "@mrp/config";

const env = getWorkerEnv();

export const captureFailureScreenshot = async (page: Page | null, jobId: string) => {
  if (!page) return null;
  await fs.mkdir(env.TEMP_RECORDING_DIR, { recursive: true });
  const target = path.join(env.TEMP_RECORDING_DIR, `${jobId}-failure.png`);
  await page.screenshot({ path: target, fullPage: true });
  return target;
};
