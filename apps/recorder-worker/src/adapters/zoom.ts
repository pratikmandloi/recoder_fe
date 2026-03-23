import { BaseAdapter, type AdapterContext } from "./base.js";
import { sleep } from "@mrp/shared-utils";

const getMonitorTimeoutSeconds = () => {
  const raw = Number(process.env.MOCK_RECORDING_DURATION_SECONDS);
  if (raw && !Number.isNaN(raw) && raw > 0) return raw;
  // Default to 4 hours (14400 seconds) if not specified, allowing the 
  // natural end detection ("Host ended", etc.) to stop the recording cleanly.
  return 14400;
};

export class ZoomAdapter extends BaseAdapter {
  detect(url: string): boolean {
    return /zoom\./i.test(url);
  }

  private async clickJoinFromBrowserIfPresent(context: AdapterContext) {
    if (!context.page) return;

    // Sometimes we need to click "Launch Meeting" first for the browser link to appear
    const launchBtn = context.page.getByRole("button", { name: /launch meeting/i });
    if (await launchBtn.count()) {
      const visible = await launchBtn.first().isVisible().catch(() => false);
      if (visible) {
        await context.log('Zoom "Launch Meeting" button found, clicking it');
        await launchBtn.first().click();
        await context.page.waitForTimeout(1500);
      }
    }

    const joinFromBrowserLink = context.page.getByRole("link", {
      name: /join from (your )?browser/i,
    });

    if (await joinFromBrowserLink.count()) {
      const visible = await joinFromBrowserLink.first().isVisible().catch(() => false);
      if (visible) {
        await context.log('Zoom "Join from browser" link found, clicking it');
        await joinFromBrowserLink.first().click();
        await context.page.waitForTimeout(1500);
      }
    }
  }

  private async fillJoinFormIfPresent(context: AdapterContext) {
    if (!context.page) return;

    const nameInput = context.page
      .locator('input[placeholder*="name" i], input[name="username"], input[id*="name" i]')
      .first();

    if (await nameInput.count()) {
      const visible = await nameInput.isVisible().catch(() => false);
      if (visible && await nameInput.isEditable().catch(() => false)) {
        await context.log("Zoom name input detected, filling participant name");
        await nameInput.fill(context.meeting.botDisplayName || "Meeting Recorder", { timeout: 3000 }).catch(() => {});
      }
    }

    if (context.meeting.passcode) {
      const passcodeInput = context.page
        .locator(
          'input[placeholder*="passcode" i], input[name*="passcode" i], input[type="password"]',
        )
        .first();

      if (await passcodeInput.count()) {
        const visible = await passcodeInput.isVisible().catch(() => false);
        if (visible && await passcodeInput.isEditable().catch(() => false)) {
          await context.log("Zoom passcode input detected, filling passcode");
          await passcodeInput.fill(context.meeting.passcode, { timeout: 3000 }).catch(() => {});
        }
      }
    }

    const joinButton = context.page
      .getByRole("button", {
        name: /join|continue/i,
      })
      .first();

    if (await joinButton.count()) {
      const visible = await joinButton.isVisible().catch(() => false);
      if (visible) {
        await context.log("Zoom join/continue button detected, clicking it");
        await joinButton.click().catch(() => {});
        await context.page.waitForTimeout(1500);
      }
    }
  }

  private async getState(
    context: AdapterContext,
  ): Promise<
    | "joined"
    | "waiting_room"
    | "waiting_for_host"
    | "auth_required"
    | "captcha"
    | "browser_join_unavailable"
    | "join_form"
    | "unknown"
  > {
    if (!context.page) return "unknown";

    const page = context.page;
    const text = await page.locator("body").innerText().catch(() => "");
    const normalized = text.toLowerCase();

    if (
      normalized.includes("waiting room") ||
      normalized.includes("the host will let you in soon")
    ) {
      return "waiting_room";
    }

    if (
      normalized.includes("waiting for host") ||
      normalized.includes("host has another meeting in progress") ||
      normalized.includes("please wait for the host")
    ) {
      return "waiting_for_host";
    }

    if (
      normalized.includes("only authenticated users can join") ||
      normalized.includes("sign in to join") ||
      normalized.includes("sign in with")
    ) {
      return "auth_required";
    }

    if (
      normalized.includes("verify you are human") ||
      normalized.includes("verification required") ||
      normalized.includes("please verify you are human")
    ) {
      return "captcha";
    }

    if (
      normalized.includes("download now") ||
      normalized.includes("launch meeting") ||
      normalized.includes("open zoom meetings")
    ) {
      const browserJoinLink = page.getByRole("link", {
        name: /join from (your )?browser/i,
      });

      const browserJoinVisible =
        (await browserJoinLink.count().catch(() => 0)) > 0 &&
        (await browserJoinLink.first().isVisible().catch(() => false));

      if (!browserJoinVisible) {
        return "browser_join_unavailable";
      }
    }

    const joinFormLocator = page
      .locator('input[placeholder*="name" i], input[name="username"], input[id*="name" i]')
      .first();

    const joinFormPresent =
      (await joinFormLocator.count().catch(() => 0)) > 0 &&
      (await joinFormLocator.isVisible().catch(() => false));

    if (joinFormPresent) {
      return "join_form";
    }

    const joinedSignals = [
      /mute/i,
      /unmute/i,
      /participants/i,
      /chat/i,
      /leave/i,
      /join audio/i,
      /audio by computer/i,
    ];

    const hasJoinedSignal = joinedSignals.some((pattern) => pattern.test(normalized));

    if (hasJoinedSignal || /app\.zoom\.us\/wc/i.test(page.url())) {
      return "joined";
    }

    return "unknown";
  }

  override async join(context: AdapterContext): Promise<void> {
    // Attempt to bypass the app launch prompt by using the /wc/join/ path directly
    let targetUrl = context.meeting.joinUrl;
    if (targetUrl.includes("/j/")) {
      targetUrl = targetUrl.replace("/j/", "/wc/join/");
    }

    await context.log("Zoom adapter joining standard browser flow", {
      originalUrl: context.meeting.joinUrl,
      targetUrl,
    });

    if (!context.page) {
      await sleep(750);
      return;
    }

    const page = context.page;

    await page.goto(targetUrl, {
      waitUntil: "domcontentloaded",
      timeout: 30_000,
    });

    await page.waitForTimeout(2000);

    await this.clickJoinFromBrowserIfPresent(context);
    await this.fillJoinFormIfPresent(context);

    for (let attempt = 1; attempt <= 10; attempt += 1) {
      const state = await this.getState(context);

      await context.log("Zoom join state detected", {
        attempt,
        state,
        currentUrl: page.url(),
      });

      if (state === "joined" || state === "waiting_room" || state === "waiting_for_host") {
        return;
      }

      if (state === "auth_required") {
        throw new Error(
          "Zoom web join requires authentication or sign-in for this meeting/account.",
        );
      }

      if (state === "captcha") {
        throw new Error("Zoom web join is blocked by CAPTCHA or verification.");
      }

      if (state === "browser_join_unavailable") {
        throw new Error(
          'Zoom browser join is unavailable for this meeting/account ("Join from browser" not available).',
        );
      }

      if (state === "join_form") {
        await this.fillJoinFormIfPresent(context);
      }

      await page.waitForTimeout(1500);
    }

    throw new Error("Zoom join flow timed out before reaching a joined or waiting state.");
  }

  override async monitor(
    context: AdapterContext,
  ): Promise<{ ended: boolean; durationSeconds: number }> {
    const monitorTimeoutSeconds = getMonitorTimeoutSeconds();
    const startedAt = Date.now();

    await context.log("Monitoring Zoom meeting session", {
      monitorTimeoutSeconds,
    });

    if (!context.page) {
      await sleep(monitorTimeoutSeconds * 1000);
      return { ended: true, durationSeconds: monitorTimeoutSeconds };
    }

    const page = context.page;
    const deadline = Date.now() + monitorTimeoutSeconds * 1000;
    const expectedEndMs = new Date(context.meeting.expectedEnd).getTime();

    while (Date.now() < deadline) {
      const text = await page.locator("body").innerText().catch(() => "");
      const normalized = text.toLowerCase();

      if (
        normalized.includes("this meeting has been ended") ||
        normalized.includes("you have been removed") ||
        normalized.includes("meeting has ended") ||
        normalized.includes("host has ended this meeting")
      ) {
        const durationSeconds = Math.max(
          1,
          Math.round((Date.now() - startedAt) / 1000),
        );

        await context.log("Zoom meeting end detected", { durationSeconds });

        return { ended: true, durationSeconds };
      }

      if (Date.now() >= expectedEndMs) {
        const durationSeconds = Math.max(
          1,
          Math.round((Date.now() - startedAt) / 1000),
        );

        await context.log("Scheduled expectedEnd time reached", { durationSeconds });

        return { ended: true, durationSeconds };
      }

      await page.waitForTimeout(3000);
    }

    const durationSeconds = Math.max(
      1,
      Math.round((Date.now() - startedAt) / 1000),
    );

    await context.log("Zoom monitor timeout reached", { durationSeconds });

    return { ended: true, durationSeconds };
  }

  override async leave(context: AdapterContext): Promise<void> {
    await context.log("Leaving Zoom meeting");

    if (!context.page) return;

    const leaveButton = context.page.getByRole("button", { name: /leave/i }).first();

    if (await leaveButton.count()) {
      const visible = await leaveButton.isVisible().catch(() => false);
      if (visible) {
        await leaveButton.click().catch(() => {});
        await context.page.waitForTimeout(1000);
      }
    }
  }
}